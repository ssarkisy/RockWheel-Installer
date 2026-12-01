#!/bin/bash
# The Linux release's AppImage (README, "The Linux AppImage"), after
#
#   cargo xtask build --bundles appimage
#
# on Ubuntu 22.04 x86_64, the oldest system it runs on (glibc 2.35). Tauri's
# bundler leaves the AppDir linuxdeploy filled (the app, WebKitGTK, GTK and
# the libraries they take from Ubuntu); this script
#
#   1. takes OpenSSL (libssl.so.3, libcrypto.so.3) out of the AppDir: TLS is
#      the system's, as on a Mac and Windows, so its security fixes come with
#      the system's updates. Every system the AppImage runs on (glibc 2.35
#      and later: Ubuntu 22.04, Debian 12, Fedora, Arch, SteamOS) has
#      OpenSSL 3, whose ABI is stable; its CA certificates were the system's
#      already;
#   2. writes the notices of the bundled libraries into the AppDir
#      (usr/share/doc/rockwheel/): each library's Ubuntu package, its
#      version and source package, its copyright file, and the licence texts
#      (LGPL and GPL among them), with where their exact sources are;
#   3. packs the AppDir again with appimagetool 1.9.1 and the type2 runtime
#      of the 20251108 release, both checked by SHA-256, instead of the
#      runtime appimagetool would download from `continuous`. The type2
#      runtime is static: the AppImage needs no libfuse2, only fusermount3.
#
# Usage: scripts/appimage.sh [<out file>]
# The tools are kept in $XDG_CACHE_HOME/rockwheel-appimage (or
# RW_APPIMAGE_TOOLS, a folder that already has them).
set -euo pipefail
cd "$(dirname "$0")/.."

RUNTIME_URL=https://github.com/AppImage/type2-runtime/releases/download/20251108/runtime-x86_64
RUNTIME_SHA256=2fca8b443c92510f1483a883f60061ad09b46b978b2631c807cd873a47ec260d
TOOL_URL=https://github.com/AppImage/appimagetool/releases/download/1.9.1/appimagetool-x86_64.AppImage
TOOL_SHA256=ed4ce84f0d9caff66f50bcca6ff6f35aae54ce8135408b3fa33abfc3cb384eb0

target=${CARGO_TARGET_DIR:-target}
bundle=$target/release/bundle/appimage
out=${1:-$bundle/RockWheel-linux-x86_64.AppImage}
[ "$(uname -m)" = x86_64 ] || { echo "appimage.sh: x86_64 only" >&2; exit 1; }
shopt -s nullglob
dirs=("$bundle"/*.AppDir)
[ ${#dirs[@]} -eq 1 ] || { echo "appimage.sh: expected one AppDir in $bundle, found ${#dirs[@]}" >&2; exit 1; }
appdir=${dirs[0]}
[ -x "$appdir/usr/bin/RockWheel" ] || { echo "appimage.sh: $appdir has no usr/bin/RockWheel" >&2; exit 1; }

tools=${RW_APPIMAGE_TOOLS:-${XDG_CACHE_HOME:-$HOME/.cache}/rockwheel-appimage}
mkdir -p "$tools"
fetch() { # url sha256 file
  local f=$tools/$3
  if [ ! -f "$f" ] || ! echo "$2  $f" | sha256sum -c --status -; then
    curl -sSfL -o "$f.part" "$1"
    mv "$f.part" "$f"
  fi
  echo "$2  $f" | sha256sum -c --quiet - || { echo "appimage.sh: $3 isn't the pinned file" >&2; exit 1; }
}
fetch "$RUNTIME_URL" "$RUNTIME_SHA256" runtime-x86_64
fetch "$TOOL_URL" "$TOOL_SHA256" appimagetool-x86_64.AppImage

# --- 1. the system's OpenSSL, not a copy, nor linuxdeploy's copy of its
# package's notice
rm -f "$appdir"/usr/lib/libssl.so* "$appdir"/usr/lib/libcrypto.so*
rm -rf "$appdir/usr/share/doc/libssl3"
if find "$appdir" -name 'libssl.so*' -o -name 'libcrypto.so*' | grep -q .; then
  echo "appimage.sh: OpenSSL is still in the AppDir" >&2
  exit 1
fi

# --- 2. the bundled libraries' notices
doc=$appdir/usr/share/doc/rockwheel
rm -rf "$doc"
mkdir -p "$doc/copyright" "$doc/licenses"
arch_dir=$(gcc -dumpmachine 2>/dev/null || echo x86_64-linux-gnu)
declare -A pkgs=()
while IFS= read -r -d '' f; do
  name=$(basename "$f")
  rel=${f#"$appdir"}
  pkg=""
  # linuxdeploy puts libraries flat in usr/lib, and modules (GTK's, GIO's,
  # gdk-pixbuf's) under usr/lib/<their folder>, without the multiarch folder
  for p in "$rel" "/usr/lib/$arch_dir/${rel#/usr/lib/}" "/usr/lib/$arch_dir/$name" "/lib/$arch_dir/$name" "/usr/lib/$name" "/lib/$name"; do
    pkg=$(dpkg -S "$p" 2>/dev/null | head -1 | cut -d: -f1) && [ -n "$pkg" ] && break
  done
  if [ -z "$pkg" ]; then
    echo "appimage.sh: no Ubuntu package has $rel" >&2
    exit 1
  fi
  pkgs[$pkg]=1
done < <(find "$appdir/usr/lib" "$appdir/usr/libexec" -type f \( -name '*.so*' -o -perm -u+x \) -print0 2>/dev/null)
{
  echo "The libraries in this AppImage beside RockWheel's own program come unchanged"
  echo "from these Ubuntu 22.04 packages, built for x86_64. Each one's copyright"
  echo "and licence is in copyright/<package>; the licence texts are in licenses/."
  echo "WebKitGTK, GTK, GLib, libsoup and others among them are under the GNU"
  echo "Lesser General Public License: you may replace them with your own builds"
  echo "(extract the AppImage with --appimage-extract and change usr/lib)."
  echo
  echo "Their source code, for exactly these versions, is Ubuntu's source package"
  echo "named in the third column, at https://launchpad.net/ubuntu/+source/<source>/<version>,"
  echo "and on request from the RockWheel project (https://github.com/ssarkisy/RockWheel/issues)."
  echo
  printf '%-40s %-36s %s\n' package version "source package and version"
  for p in $(printf '%s\n' "${!pkgs[@]}" | sort); do
    dpkg-query -W -f '${Package}\t${Version}\t${source:Package} ${source:Version}\n' "$p" | awk -F'\t' '{ printf "%-40s %-36s %s\n", $1, $2, $3 }'
    base=${p%%:*}
    if [ -f "/usr/share/doc/$base/copyright" ]; then
      cp "/usr/share/doc/$base/copyright" "$doc/copyright/$base"
    fi
  done
} > "$doc/bundled-libraries.txt"
for l in LGPL-2 LGPL-2.1 LGPL-3 GPL-2 GPL-3 Apache-2.0 BSD MPL-2.0; do
  [ -f "/usr/share/common-licenses/$l" ] && cp "/usr/share/common-licenses/$l" "$doc/licenses/$l"
done
echo "appimage.sh: ${#pkgs[@]} Ubuntu packages' libraries listed in $doc/bundled-libraries.txt"

# --- 3. packed with the pinned runtime
tool=$tools/appimagetool
if [ ! -x "$tool/AppRun" ]; then
  rm -rf "$tool" "$tools/x"
  mkdir -p "$tools/x"
  cp "$tools/appimagetool-x86_64.AppImage" "$tools/x/tool"
  # A copy, with the AppImage magic (bytes 8-10) zeroed: Rosetta's binfmt
  # entry in a Mac's Linux VM won't run it otherwise; the runtime doesn't
  # read them
  printf '\0\0\0' | dd of="$tools/x/tool" bs=1 seek=8 count=3 conv=notrunc status=none
  chmod +x "$tools/x/tool"
  (cd "$tools/x" && ./tool --appimage-extract >/dev/null)
  mv "$tools/x/squashfs-root" "$tool"
  rm -rf "$tools/x"
fi
rm -f "$out"
ARCH=x86_64 "$tool/AppRun" --no-appstream --runtime-file "$tools/runtime-x86_64" "$appdir" "$out"
chmod +x "$out"
sha256sum "$out"
