//! A picture made into the parts the iPod would make of it: the large
//! picture, the 200 px frame, Cover Flow's slide, a list row's cover and the
//! frame's colour, in the screen's RGB565, by the firmware's own sizes and
//! rounding (covers_table.c, itunesdb.c, list_covers.c, cover_palette.c).

use image::{DynamicImage, ImageReader, RgbaImage};
use std::io::Cursor;

/// The screens the covers are made for
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Screen {
    /// the large picture's box: ITUNESDB_LARGE_SIDE, the screen's height
    pub side: u32,
    /// Cover Flow's slide: ITUNESDB_SLIDE_SIZE, two fifths of the screen's
    /// width (the stock centre's size); 136 and 99 in firmware up to 2.2
    pub slide: u32,
    /// a list row's cover: LINE_COVER_SIZE
    pub row: u32,
}

/// The iPod Video's 320x240 screen and the iPod photo's 220x176
pub const VIDEO: Screen = Screen { side: 240, slide: 128, row: 36 };
pub const PHOTO: Screen = Screen { side: 176, slide: 88, row: 32 };
/// the frame's box, the same on both
pub const FRAME_SIDE: u32 = 200;

/// covers_fit(): the size a picture fw by fh takes in a box w by h, its shape
/// kept
pub fn fit(fw: u32, fh: u32, w: u32, h: u32) -> (u32, u32) {
    if fw == 0 || fh == 0 {
        return (w, h);
    }
    let (fw, fh, w, h) = (fw as u64, fh as u64, w as u64, h as u64);
    if w * fh > h * fw {
        (((h * fw + fh / 2) / fh) as u32, h as u32)
    } else {
        (w as u32, ((w * fh + fw / 2) / fw) as u32)
    }
}

/// covers_slide_fit(): a slide side pixels a side of a frame fw by fh, a pixel
/// at least each way
pub fn slide_fit(fw: u32, fh: u32, side: u32) -> (u32, u32) {
    if fw == 0 || fh == 0 {
        return (side, side);
    }
    let (mut w, mut h) = (side, side);
    if fw > fh {
        h = (side * fh + fw / 2) / fw;
    } else {
        w = (side * fw + fh / 2) / fh;
    }
    (w.max(1), h.max(1))
}

/// The large picture's size: fitted into the box when larger, its own size
/// when it fits, as the iPod's decoder leaves a smaller one
pub fn large_size(w: u32, h: u32, side: u32) -> (u32, u32) {
    if w <= side && h <= side {
        (w, h)
    } else {
        fit(w, h, side, side)
    }
}

/// resize.c's rounding of 8 bits to the screen's 5 and 6, without dither
pub fn rgb565(r: u8, g: u8, b: u8) -> u16 {
    let (r, g, b) = (r as u32, g as u32, b as u32);
    let r5 = (31 * r + (r >> 3) + 127) >> 8;
    let g6 = (63 * g + (g >> 2) + 127) >> 8;
    let b5 = (31 * b + (b >> 3) + 127) >> 8;
    (r5 << 11 | g6 << 5 | b5) as u16
}

/// What a picture's three channels hold
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Space {
    /// red, green and blue, transparency put on white
    Rgb,
    /// a JPEG's own luma and chroma, turned into colours only once the part
    /// is made
    YCbCr,
}

/// A picture as 8-bit channels
#[derive(Clone)]
pub struct Picture {
    pub w: u32,
    pub h: u32,
    pub space: Space,
    pub px: Vec<[u8; 3]>,
}

/// a picture the size of a wall is no cover: limits on what's taken
const MAX_SIDE: u32 = 16384;
const MAX_BYTES: u64 = 512 * 1024 * 1024;

/// The picture's bytes decoded, whatever the iPod's decoder could: JPEG
/// (baseline or progressive), PNG and BMP. EXIF orientation and colour
/// profiles are left out, as the iPod leaves them.
pub fn decode(bytes: &[u8]) -> Option<Picture> {
    if bytes.starts_with(&[0xff, 0xd8]) {
        if let Some(picture) = jpeg_ycbcr(bytes) {
            return picture;
        }
    }
    let mut reader = ImageReader::new(Cursor::new(bytes)).with_guessed_format().ok()?;
    let mut limits = image::Limits::default();
    limits.max_image_width = Some(MAX_SIDE);
    limits.max_image_height = Some(MAX_SIDE);
    limits.max_alloc = Some(MAX_BYTES);
    reader.limits(limits);
    let img: DynamicImage = reader.decode().ok()?;
    let rgba: RgbaImage = img.to_rgba8();
    let (w, h) = rgba.dimensions();
    if w == 0 || h == 0 {
        return None;
    }
    let px = rgba
        .pixels()
        .map(|p| {
            let [r, g, b, a] = p.0;
            if a == 255 {
                [r, g, b]
            } else {
                let over = |c: u8| ((c as u32 * a as u32 + 255 * (255 - a as u32) + 127) / 255) as u8;
                [over(r), over(g), over(b)]
            }
        })
        .collect();
    Some(Picture { w, h, space: Space::Rgb, px })
}

/// A YCbCr JPEG decoded to its luma and chroma, or None for another kind,
/// which is decoded to colours. Turned into colours pixel by pixel, a
/// saturated colour's noise or ringing past the colours' range is cut off
/// before the shrinking averages it: the mean moves towards grey, by 6 of
/// 255 on a noisy colour bar. The iPod's decoder shrinks in the IDCT, before
/// its conversion, and keeps the colour: so averaged here before it too.
fn jpeg_ycbcr(bytes: &[u8]) -> Option<Option<Picture>> {
    use zune_core::bytestream::ZCursor;
    use zune_core::colorspace::ColorSpace;
    use zune_core::options::DecoderOptions;
    let options = DecoderOptions::default()
        .set_strict_mode(false)
        .set_max_width(MAX_SIDE as usize)
        .set_max_height(MAX_SIDE as usize);
    let mut probe = zune_jpeg::JpegDecoder::new_with_options(ZCursor::new(bytes), options);
    if probe.decode_headers().is_err() {
        return Some(None);
    }
    if probe.input_colorspace() != Some(ColorSpace::YCbCr) {
        return None;
    }
    let Some((w, h)) = probe.dimensions() else {
        return Some(None);
    };
    // the image crate's way: a decoder of its own for the output asked
    let mut decoder = zune_jpeg::JpegDecoder::new_with_options(
        ZCursor::new(bytes),
        options.jpeg_set_out_colorspace(ColorSpace::YCbCr),
    );
    let (w, h) = (w as u32, h as u32);
    if w == 0 || h == 0 || w as u64 * h as u64 * 3 > MAX_BYTES {
        return Some(None);
    }
    let Ok(raw) = decoder.decode() else {
        return Some(None);
    };
    if raw.len() != (w * h * 3) as usize {
        return Some(None);
    }
    let px = raw.as_chunks::<3>().0.to_vec();
    Some(Some(Picture { w, h, space: Space::YCbCr, px }))
}

/// jpeg_common.h's yuv_to_rgb(), as the iPod turns its decoded pixels into
/// colours
pub fn yuv_to_rgb(y: u8, u: u8, v: u8) -> [u8; 3] {
    let y = y as i32 * 128 + 64;
    let (u, v) = (u as i32 - 128, v as i32 - 128);
    // C's division truncates toward zero, as Rust's does
    let c = |x: i32| (x / 128).clamp(0, 255) as u8;
    [c(y + 179 * v), c(y - 43 * u - 91 * v), c(y + 227 * u)]
}

/// src shrunk to w by h, each pixel the mean of the part of src it covers;
/// or, larger than src either way, bilinear: in its own channels
pub fn scale(src: &Picture, w: u32, h: u32) -> Picture {
    if w == src.w && h == src.h {
        return src.clone();
    }
    if w <= src.w && h <= src.h {
        area(src, w, h)
    } else {
        bilinear(src, w, h)
    }
}

fn area(src: &Picture, w: u32, h: u32) -> Picture {
    // each source pixel spans [x, x+1) source units; each target pixel
    // covers sw/w of them
    let sx = src.w as f64 / w as f64;
    let sy = src.h as f64 / h as f64;
    let mut px = Vec::with_capacity((w * h) as usize);
    for ty in 0..h {
        let y0 = ty as f64 * sy;
        let y1 = y0 + sy;
        for tx in 0..w {
            let x0 = tx as f64 * sx;
            let x1 = x0 + sx;
            let mut acc = [0f64; 3];
            let mut wsum = 0f64;
            let mut yy = y0.floor() as u32;
            while (yy as f64) < y1 && yy < src.h {
                let wy = (y1.min(yy as f64 + 1.0) - y0.max(yy as f64)).max(0.0);
                let mut xx = x0.floor() as u32;
                while (xx as f64) < x1 && xx < src.w {
                    let wx = (x1.min(xx as f64 + 1.0) - x0.max(xx as f64)).max(0.0);
                    let wgt = wx * wy;
                    let p = src.px[(yy * src.w + xx) as usize];
                    for k in 0..3 {
                        acc[k] += p[k] as f64 * wgt;
                    }
                    wsum += wgt;
                    xx += 1;
                }
                yy += 1;
            }
            let c = |k: usize| (acc[k] / wsum).round().clamp(0.0, 255.0) as u8;
            px.push([c(0), c(1), c(2)]);
        }
    }
    Picture { w, h, space: src.space, px }
}

fn bilinear(src: &Picture, w: u32, h: u32) -> Picture {
    let mut px = Vec::with_capacity((w * h) as usize);
    for ty in 0..h {
        let fy = ((ty as f64 + 0.5) * src.h as f64 / h as f64 - 0.5).max(0.0);
        let y0 = (fy.floor() as u32).min(src.h - 1);
        let y1 = (y0 + 1).min(src.h - 1);
        let dy = fy - y0 as f64;
        for tx in 0..w {
            let fx = ((tx as f64 + 0.5) * src.w as f64 / w as f64 - 0.5).max(0.0);
            let x0 = (fx.floor() as u32).min(src.w - 1);
            let x1 = (x0 + 1).min(src.w - 1);
            let dx = fx - x0 as f64;
            let at = |x: u32, y: u32| src.px[(y * src.w + x) as usize];
            let mut out = [0u8; 3];
            for (k, o) in out.iter_mut().enumerate() {
                let top = at(x0, y0)[k] as f64 * (1.0 - dx) + at(x1, y0)[k] as f64 * dx;
                let bot = at(x0, y1)[k] as f64 * (1.0 - dx) + at(x1, y1)[k] as f64 * dx;
                *o = (top * (1.0 - dy) + bot * dy).round().clamp(0.0, 255.0) as u8;
            }
            px.push(out);
        }
    }
    Picture { w, h, space: src.space, px }
}

/// The parts of one picture, each by rows unless said
pub struct Parts {
    pub large: (u32, u32, Vec<u16>),
    pub frame: (u32, u32, Vec<u16>),
    /// column after column, as Cover Flow draws it; None for a frame no
    /// larger than it, which the iPod makes its own way (slide_of_frame())
    pub slide: Option<(u32, u32, Vec<u16>)>,
    pub row: (u32, Vec<u16>),
    /// the frame's, which the iPod takes with the slide only
    pub colour: u32,
}

fn to565(p: &Picture) -> Vec<u16> {
    p.px
        .iter()
        .map(|&c| {
            let [r, g, b] = match p.space {
                Space::Rgb => c,
                Space::YCbCr => yuv_to_rgb(c[0], c[1], c[2]),
            };
            rgb565(r, g, b)
        })
        .collect()
}

/// Every part the firmware makes of a picture for this screen, at the sizes
/// it makes them (its frame from the large picture's size, its slide from
/// the frame's). The large picture, the frame and the row's cover are each
/// scaled from the picture itself, where the iPod scales each from the one
/// before, one resampling more. The slide and the colour are the frame's, as
/// the iPod makes them of the frame it takes (itunesdb.c write_frame()), to
/// the bit: the same whether it takes them or makes them itself.
pub fn parts(src: &Picture, screen: Screen) -> Parts {
    let (lw, lh) = large_size(src.w, src.h, screen.side);
    let large = scale(src, lw, lh);
    let (fw, fh) = fit(lw, lh, FRAME_SIDE, FRAME_SIDE);
    let frame = to565(&scale(src, fw, fh));
    let (sw, sh) = slide_fit(fw, fh, screen.slide);
    let slide = slide_of_frame(&frame, fw, fh, sw, sh).map(|columns| (sw, sh, columns));
    // list_covers.c's shrink_slide(): the slide's shape in the row's square,
    // in its middle on white
    let side = screen.row;
    let big = sw.max(sh);
    let ow = ((side * sw + big / 2) / big).max(1);
    let oh = ((side * sh + big / 2) / big).max(1);
    let small = to565(&scale(src, ow, oh));
    let mut row = vec![0xffffu16; (side * side) as usize];
    let (left, top) = ((side - ow) / 2, (side - oh) / 2);
    for y in 0..oh {
        for x in 0..ow {
            row[((top + y) * side + left + x) as usize] = small[(y * ow + x) as usize];
        }
    }
    let colour = palette_colour(&frame, fw as usize, fh as usize);
    Parts { large: (lw, lh, to565(&large)), frame: (fw, fh, frame), slide, row: (side, row), colour }
}

/// itunesdb.c slide_of_frame(): a slide w by h of an RGB565 frame fw by fh,
/// column after column, each pixel the mean of the part of the frame it
/// covers (covers_table.c covers_area_scale_turned()). None for a frame not
/// larger than the slide (as large, or smaller one way), which the iPod
/// copies or scales bilinear: a frame fitted into the 200 px box is always
/// larger than a slide of 128 or 88.
pub fn slide_of_frame(frame: &[u16], fw: u32, fh: u32, w: u32, h: u32) -> Option<Vec<u16>> {
    (fw >= w && fh >= h && (fw > w || fh > h) && w > 0 && h > 0 && frame.len() == (fw * fh) as usize)
        .then(|| area_turned(frame, fw, fh, w, h))
}

/// covers_table.c add_row(): a row of src, sw pixels, into dw sums per
/// channel, in its 5 and 6 bits. Each of src's pixels spans dw units and
/// each of the sums sw, so that one lies in a sum or across the edge of two.
fn add_row(row: &[u16], sw: u32, dw: u32, h: &mut [u32]) {
    h.fill(0);
    let mut x = 0usize;
    let mut edge = sw;
    for (i, &p) in row.iter().enumerate() {
        let p = p as u32;
        let c = [p >> 11, (p >> 5) & 0x3f, p & 0x1f];
        let start = i as u32 * dw;
        let end = start + dw;
        if end <= edge {
            for k in 0..3 {
                h[3 * x + k] += c[k] * dw;
            }
            if end == edge && (x as u32) + 1 < dw {
                x += 1;
                edge += sw;
            }
        } else {
            let (inside, outside) = (edge - start, end - edge);
            for k in 0..3 {
                h[3 * x + k] += c[k] * inside;
                h[3 * x + 3 + k] += c[k] * outside;
            }
            x += 1;
            edge += sw;
        }
    }
}

/// covers_table.c put_row(), turned: row y of the shrunk picture from its
/// sums, each pixel in its column's place, rounded by 32 bits of fraction
/// and kept to each channel's top
fn put_row(acc: &[u32], dw: u32, recip: u64, out: &mut [u16], y: u32, dh: u32) {
    const TOP: [u32; 3] = [0x1f, 0x3f, 0x1f];
    for x in 0..dw {
        let c: [u32; 3] = std::array::from_fn(|k| {
            (((acc[(3 * x) as usize + k] as u64 * recip + 0x8000_0000) >> 32) as u32).min(TOP[k])
        });
        out[(x * dh + y) as usize] = (c[0] << 11 | c[1] << 5 | c[2]) as u16;
    }
}

/// covers_table.c area_scale() with `turned`: src, sw by sh by rows, shrunk
/// to dw by dh (at most as large each way), column after column. The sums
/// fit 32 bits as there: at most 63 by sw by sh, a 200 px frame's 2.5 M.
fn area_turned(src: &[u16], sw: u32, sh: u32, dw: u32, dh: u32) -> Vec<u16> {
    let mut out = vec![0u16; (dw * dh) as usize];
    let n = 3 * dw as usize;
    let (mut h, mut v) = (vec![0u32; n], vec![0u32; n]);
    // 1 / (sw * sh) in 32 bits of fraction
    let area = sw as u64 * sh as u64;
    let recip = ((1u64 << 32) + area / 2) / area;
    let mut y = 0u32;
    let mut edge = sh;
    for j in 0..sh {
        add_row(&src[(j * sw) as usize..((j + 1) * sw) as usize], sw, dw, &mut h);
        let start = j * dh;
        let end = start + dh;
        if end <= edge {
            for k in 0..n {
                v[k] += h[k] * dh;
            }
            if end == edge {
                put_row(&v, dw, recip, &mut out, y, dh);
                v.fill(0);
                y += 1;
                edge += sh;
            }
        } else {
            let (inside, outside) = (edge - start, end - edge);
            for k in 0..n {
                v[k] += h[k] * inside;
            }
            put_row(&v, dw, recip, &mut out, y, dh);
            y += 1;
            edge += sh;
            for k in 0..n {
                v[k] = h[k] * outside;
            }
        }
    }
    out
}

fn unpack(p: u16) -> (i32, i32, i32) {
    let p = p as i32;
    (((p >> 8) & 0xf8) | ((p >> 13) & 7), ((p >> 3) & 0xfc) | ((p >> 9) & 3), ((p << 3) & 0xf8) | ((p >> 2) & 7))
}

/// cover_palette_colour(), called as write_frame() calls it: the frame's
/// pixels by rows, every 4th of a row
pub fn palette_colour(pixels: &[u16], width: usize, height: usize) -> u32 {
    const BINS: usize = 36;
    let mut bins = [[0u32; 4]; BINS];
    let (mut count, mut grey) = (0u32, 0u32);
    for y in 0..height {
        let row = &pixels[y * width..];
        let mut x = 0;
        while x < width {
            let (r, g, b) = unpack(row[x]);
            let hi = r.max(g).max(b);
            let lo = r.min(g).min(b);
            let (sum, chroma) = (hi + lo, hi - lo);
            count += 1;
            grey += ((r + g + b) / 3) as u32;
            x += 4;
            // none below a sum of 64, where a level of the 16 bits is a large
            // part of the pixel and a black's noise would read as a hue
            if chroma == 0 || !(64..=479).contains(&sum) {
                continue;
            }
            let sat = chroma * 256 / if sum > 255 { 510 - sum } else { sum };
            if sat < 46 {
                continue;
            }
            let from_middle = if sum / 2 > 115 { sum / 2 - 115 } else { 115 - sum / 2 };
            let weight = (((90 + ((166 * sat) >> 8)) * (256 - ((90 * from_middle) >> 8))) >> 8) as u32;
            // C's division truncates toward zero
            let degrees = if hi == r {
                60 * (g - b) / chroma + if g < b { 360 } else { 0 }
            } else if hi == g {
                60 * (b - r) / chroma + 120
            } else {
                60 * (r - g) / chroma + 240
            };
            let bin = &mut bins[((degrees / 10) as usize) % BINS];
            bin[0] += weight;
            bin[1] += r as u32 * weight;
            bin[2] += g as u32 * weight;
            bin[3] += b as u32 * weight;
        }
    }
    let (mut best, mut score) = (0usize, 0u32);
    for i in 0..BINS {
        let v = bins[i][0] * 100 + 45 * (bins[(i + BINS - 1) % BINS][0] + bins[(i + 1) % BINS][0]);
        if v > score {
            score = v;
            best = i;
        }
    }
    let (mut weight, mut r, mut g, mut b) = (0u32, 0u32, 0u32, 0u32);
    for d in [BINS - 1, 0, 1] {
        let bin = &bins[(best + d) % BINS];
        weight += bin[0];
        r += bin[1];
        g += bin[2];
        b += bin[3];
    }
    const GREY: u32 = 0x0100_0000;
    if weight == 0 || weight * 5 < count * 32 {
        let level = grey.checked_div(count).unwrap_or(0);
        return GREY | level << 16 | level << 8 | level;
    }
    r /= weight;
    g /= weight;
    b /= weight;
    (if r == g && g == b { GREY } else { 0 }) | r << 16 | g << 8 | b
}
