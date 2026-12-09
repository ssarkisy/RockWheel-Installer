//! The extra games one by one (rockbox-games.zip): which there are, which of
//! an archive's files are whose, and the person's choice the iPod keeps.
//!
//! - **The choice on the iPod.** `.rockbox/no-extra-games`, empty, means
//!   none of them, as every installer since 1.3 reads it.
//!   `.rockbox/extra-games` names the chosen games, one per line, and is
//!   there only while some of them, not all, are chosen; one that names
//!   none of the games known is no choice. Neither file, with any of the
//!   games on the iPod, means all of them: an iPod set up by an earlier
//!   installer needs nothing new. A plugin the firmware's archive has is
//!   never one of them, whatever [`EXTRA`] says.
//! - **A game's files** are its `.rock` and the archive's files named after
//!   it, as buildzip.pl groups them: the name up to its first dot is the
//!   game's, or starts with it and `_` (sokoban.levels goes with Sokoban).
//! - **Only known files are taken off:** those the release's archive or the
//!   tables here list for a game, in `.rockbox/rocks/games/`, and never one
//!   the firmware's archive has. High scores and saves (2048.score,
//!   sokoban.save) are in no archive, so they stay.

use crate::archive::{Archive, Entry};
use crate::volume::{Meta, Volume};
use serde::Serialize;
use std::collections::BTreeSet;
use std::io::{self, Read};
use std::path::Path;

/// The games' folder, where their plugins, data, high scores and saves are
pub const DIR: &str = ".rockbox/rocks/games";
/// None of the extra games: the scripts' empty file, read since 1.3
pub const DECLINED: &str = ".rockbox/no-extra-games";
/// Some of the extra games, by name, one per line
pub const CHOSEN: &str = ".rockbox/extra-games";
/// More names than any release has: the rest of a longer file is ignored
const MAX_CHOSEN: usize = 256;

/// A game of rockbox-games.zip: its plugin's name, and the files in
/// [`DIR`] that a release has had for it
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Known {
    pub name: &'static str,
    pub files: &'static [&'static str],
}

/// The extra games, as rockbox-games.zip has had them since 1.3
/// (apps/plugins/ROCKWHEEL_GAMES): the window lists these, and the app reads
/// them on the iPod before any release's files are there. A run decides
/// from the archive itself, so a game new in a release is handled before
/// the app knows its name.
pub const EXTRA: &[Known] = &[
    Known { name: "2048", files: &["2048.rock"] },
    Known { name: "bubbles", files: &["bubbles.rock"] },
    Known { name: "clix", files: &["clix.rock"] },
    Known { name: "reversi", files: &["reversi.rock"] },
    Known { name: "rockblox", files: &["rockblox.rock"] },
    Known { name: "sokoban", files: &["sokoban.rock", "sokoban.levels"] },
    Known { name: "spacerocks", files: &["spacerocks.rock"] },
    Known { name: "sudoku", files: &["sudoku.rock"] },
];

/// Games that rockbox-games.zip had once and has no more, with their files:
/// a run takes them off the iPod and out of the choice. A game that went
/// over to rockbox.zip isn't one: its files are the firmware's.
pub const FORMER: &[Known] = &[];

/// The games rockbox.zip has (apps/plugins/ROCKWHEEL), always on the iPod:
/// the window names them under the list
pub const BUILT_IN: &[&str] = &["brickmania", "solitaire", "jewels", "minesweeper", "blackjack"];

/// A plugin's name as Rockbox has them, the only kind a choice may name:
/// lowercase letters, digits, `_` and `-`
pub fn is_name(s: &str) -> bool {
    !s.is_empty()
        && s.len() <= 64
        && s.bytes().all(|b| b.is_ascii_lowercase() || b.is_ascii_digit() || b == b'_' || b == b'-')
}

/// The game a file in [`DIR`] goes with, by buildzip.pl's rule: its name up
/// to the first dot is the game's, or starts with the game's and `_`. The
/// longest such name wins.
pub fn owner<'a>(leaf: &str, games: impl IntoIterator<Item = &'a str>) -> Option<&'a str> {
    let stem = leaf.split('.').next().unwrap_or("");
    games
        .into_iter()
        .filter(|g| stem == *g || stem.strip_prefix(*g).is_some_and(|rest| rest.starts_with('_')))
        .max_by_key(|g| g.len())
}

/// `.rockbox/rocks/games/<leaf>` → `<leaf>`, for a file right in [`DIR`]
fn leaf_in_dir(path: &str) -> Option<&str> {
    path.strip_prefix(DIR)?.strip_prefix('/').filter(|l| !l.is_empty() && !l.contains('/'))
}

/// A games archive, game by game
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct InArchive {
    /// Its games, by their `.rock` in [`DIR`], in the zip's order
    pub games: Vec<String>,
    /// Each file and the game it goes with; none for a file of no game's,
    /// which goes with any of them
    files: Vec<(Entry, Option<String>)>,
}

/// The games an archive has, by their `.rock` in [`DIR`], in the zip's
/// order: a games archive's, or the firmware's own (rockbox.zip's)
pub fn rocks_in(a: &Archive) -> Vec<String> {
    let mut games: Vec<String> = Vec::new();
    for e in a.files() {
        if let Some(name) = leaf_in_dir(&e.name).and_then(|l| l.strip_suffix(".rock")) {
            if is_name(name) && !games.iter().any(|g| g == name) {
                games.push(name.to_string());
            }
        }
    }
    games
}

impl InArchive {
    pub fn of(a: &Archive) -> InArchive {
        let games = rocks_in(a);
        let files = a
            .files()
            .iter()
            .map(|e| {
                let who = leaf_in_dir(&e.name).and_then(|l| owner(l, games.iter().map(String::as_str)));
                (e.clone(), who.map(str::to_string))
            })
            .collect();
        InArchive { games, files }
    }

    /// The files to write for these games, in the zip's order: theirs, and
    /// those of no game's when any game is written
    pub fn entries_for(&self, games: &[String]) -> Vec<Entry> {
        if games.is_empty() {
            return Vec::new();
        }
        self.files
            .iter()
            .filter(|(_, who)| who.as_ref().is_none_or(|g| games.contains(g)))
            .map(|(e, _)| e.clone())
            .collect()
    }

    /// The paths this archive has for a game; for no game's, `None`
    pub fn paths_of(&self, game: Option<&str>) -> Vec<String> {
        self.files.iter().filter(|(_, who)| who.as_deref() == game).map(|(e, _)| e.name.clone()).collect()
    }
}

/// The names of every game the app knows of, current and former
pub fn known_names() -> impl Iterator<Item = &'static str> {
    EXTRA.iter().chain(FORMER).map(|k| k.name)
}

/// The paths of a game's files that the tables list
pub fn known_paths(game: &str) -> Vec<String> {
    EXTRA
        .iter()
        .chain(FORMER)
        .filter(|k| k.name == game)
        .flat_map(|k| k.files.iter().map(|f| format!("{DIR}/{f}")))
        .collect()
}

/// The chosen games in `.rockbox/extra-games`: a name a line, in any case
/// (a file made by hand), `#` lines and anything that isn't a plugin's name
/// skipped, each name once. A leading byte order mark, which Notepad and
/// TextEdit may write, is no part of the first name.
pub fn parse_chosen(text: &str) -> Vec<String> {
    let text = text.strip_prefix('\u{feff}').unwrap_or(text);
    let mut out: Vec<String> = Vec::new();
    for line in text.lines().map(|l| l.trim().to_ascii_lowercase()) {
        if line.starts_with('#') || !is_name(&line) || out.contains(&line) {
            continue;
        }
        if out.len() == MAX_CHOSEN {
            break;
        }
        out.push(line);
    }
    out
}

/// `.rockbox/extra-games` for these games
pub fn render_chosen(games: &[String]) -> String {
    let mut s = String::from(
        "# The extra games to keep on this iPod, chosen in the RockWheel app or a script.\n\
         # The others are taken off at each install or update.\n",
    );
    for g in games {
        s += g;
        s.push('\n');
    }
    s
}

/// What the iPod says about the extra games
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum GamesFound {
    /// Any of them is there and no choice names some: all of them, and an
    /// update keeps them all, a game new in the release included
    Added,
    /// `.rockbox/extra-games` names these: an update keeps only these, by
    /// the names the release has
    Selected { games: Vec<String> },
    /// None there, and `.rockbox/no-extra-games` notes that they were declined
    Declined,
    /// Neither: nobody chose yet (a first install, or a release before 1.3)
    NotChosen,
}

impl GamesFound {
    /// The choice that keeps what the iPod has; nothing when nobody chose
    pub fn kept(&self) -> Option<crate::install::GamesChoice> {
        use crate::install::GamesChoice;
        match self {
            GamesFound::Added => Some(GamesChoice::Add),
            GamesFound::Selected { games } => Some(GamesChoice::Only(games.iter().cloned().collect())),
            GamesFound::Declined => Some(GamesChoice::Remove),
            GamesFound::NotChosen => None,
        }
    }

    /// A run's choice: the person's, from the Options column, or else what the
    /// iPod has, so that an update keeps it; with neither, `Keep`, which adds
    /// nothing and notes nothing
    pub fn choice(&self, asked: Option<crate::install::GamesChoice>) -> crate::install::GamesChoice {
        asked.or_else(|| self.kept()).unwrap_or(crate::install::GamesChoice::Keep)
    }
}

/// The games on a volume folder, read as the user, for the window and the
/// CLI's `volume`: with no release at hand, only [`BUILT_IN`] is known to be
/// the firmware's. A volume that can't be read says nothing about them (its
/// state says it can't be read).
pub fn read_games(root: &Path) -> GamesFound {
    found(&crate::volume::DirVolume::new(root), &[], &[]).unwrap_or(GamesFound::NotChosen)
}

/// The games on a volume, with `also` (a release's) besides the ones the
/// app knows. A `.rockbox` that will go aside (plain Rockbox) has none of
/// RockWheel's, as `install::plan` counts them.
///
/// Any game on the iPod means they were added, as the scripts' `have` does,
/// over a `no-extra-games` that an add cut short left; a choice of some
/// names which of them. With none there, `no-extra-games` is the newer
/// word: an earlier installer that took them all off leaves the choice of
/// some as it was.
///
/// `firmware` is the games whose `.rock` the firmware's archive has
/// ([`rocks_in`]): a game that moved into rockbox.zip, while this app's
/// [`EXTRA`] still lists it, is the firmware's and says nothing, or every
/// update would read a declined or unchosen iPod as one with all of them.
/// A choice that names no game the app or the release knows (a typo) is
/// no choice.
pub fn found(vol: &dyn Volume, also: &[String], firmware: &[String]) -> io::Result<GamesFound> {
    let file = |p: &str| -> io::Result<bool> { Ok(matches!(vol.stat(p)?, Some(m) if !m.is_dir)) };
    if crate::state::rockwheel_sign(vol)?.is_none() && !file(crate::install::MARK)? {
        return Ok(GamesFound::NotChosen);
    }
    let mut names: Vec<&str> = known_names().collect();
    names.extend(also.iter().map(String::as_str));
    let chosen = read_chosen(vol)?.filter(|c| c.iter().any(|g| names.contains(&g.as_str())));
    let mut any = false;
    for g in names {
        if BUILT_IN.contains(&g) || firmware.iter().any(|f| f == g) {
            continue;
        }
        if file(&format!("{DIR}/{g}.rock"))? {
            any = true;
            break;
        }
    }
    Ok(match (any, chosen) {
        (true, Some(games)) => GamesFound::Selected { games },
        (true, None) => GamesFound::Added,
        (false, _) if file(DECLINED)? => GamesFound::Declined,
        (false, Some(games)) => GamesFound::Selected { games },
        (false, None) => GamesFound::NotChosen,
    })
}

/// `.rockbox/extra-games`, when it is a file
pub fn read_chosen(vol: &dyn Volume) -> io::Result<Option<Vec<String>>> {
    match vol.stat(CHOSEN)? {
        Some(Meta { is_dir: false, .. }) => {}
        _ => return Ok(None),
    }
    let mut v = Vec::new();
    vol.open_read(CHOSEN)?.take(64 * 1024).read_to_end(&mut v)?;
    Ok(Some(parse_chosen(&String::from_utf8_lossy(&v))))
}

/// The extra games a run puts on the iPod, out of the release's: `asked`
/// whole when it holds them all (a choice of all the window's games is all
/// of the release's), or what of it the release has. Returns the games in
/// the archive's order and the note the iPod keeps of them.
pub fn wanted(release: &[String], asked: &BTreeSet<String>) -> (Vec<String>, Note) {
    let games: Vec<String> = release.iter().filter(|g| asked.contains(*g)).cloned().collect();
    let note = if games.is_empty() {
        Note::Declined
    } else if games.len() == release.len() {
        Note::All
    } else {
        Note::Only(games.clone())
    };
    (games, note)
}

/// What the iPod keeps of the choice after a run
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", content = "games", rename_all = "snake_case")]
pub enum Note {
    /// Neither file: all of them, a game new in a later release included
    All,
    /// `.rockbox/extra-games` with these
    Only(Vec<String>),
    /// `.rockbox/no-extra-games`
    Declined,
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::archive::testzip;
    use crate::volume::DirVolume;
    use std::fs;

    #[test]
    fn names_and_owners() {
        for ok in ["2048", "sokoban", "space_rocks", "a-b"] {
            assert!(is_name(ok), "{ok}");
        }
        for bad in ["", "Sudoku", "su doku", "../x", "x.rock", "#x", "x\r"] {
            assert!(!is_name(bad), "{bad:?}");
        }
        let games = ["sokoban", "sudoku", "2048", "rockblox"];
        assert_eq!(owner("sokoban.levels", games), Some("sokoban"));
        assert_eq!(owner("sokoban.rock", games), Some("sokoban"));
        assert_eq!(owner("rockblox_bg.bmp", games), Some("rockblox"));
        assert_eq!(owner("2048.score", games), Some("2048"));
        assert_eq!(owner("sokobanx.rock", games), None);
        assert_eq!(owner("readme.txt", games), None);
        // the longest name wins
        assert_eq!(owner("a_b.rock", ["a", "a_b"]), Some("a_b"));
    }

    #[test]
    fn the_tables_are_plugin_names() {
        let mut seen = BTreeSet::new();
        for k in EXTRA.iter().chain(FORMER) {
            assert!(is_name(k.name) && seen.insert(k.name), "{}", k.name);
            assert!(k.files.contains(&format!("{}.rock", k.name).as_str()), "{}", k.name);
            for f in k.files {
                assert_eq!(owner(f, [k.name]), Some(k.name), "{f}");
            }
        }
        for b in BUILT_IN {
            assert!(is_name(b) && seen.insert(b), "{b}");
        }
    }

    #[test]
    fn the_chosen_file_round_trips() {
        let g = vec!["sudoku".to_string(), "2048".to_string()];
        assert_eq!(parse_chosen(&render_chosen(&g)), g);
        // a Windows editor's line ends, a name twice, junk and an empty file
        assert_eq!(parse_chosen("sudoku\r\n\r\n# x\n2048\nsudoku\nNot A Name\n../x\n"), g);
        assert!(parse_chosen("").is_empty());
        // made by hand: capitals, and Notepad's or TextEdit's byte order mark
        assert_eq!(parse_chosen("Sudoku\n2048\nSUDOKU\n"), g);
        assert_eq!(parse_chosen("\u{feff}sudoku\r\n2048\r\n"), g);
        assert_eq!(parse_chosen("\u{feff}# mine\nSudoku\n2048"), g);
        // only the first line's
        assert_eq!(parse_chosen("sudoku\n\u{feff}2048\n"), ["sudoku"]);
        let long: String = (0..400).map(|i| format!("g{i}\n")).collect();
        assert_eq!(parse_chosen(&long).len(), MAX_CHOSEN);
    }

    #[test]
    fn an_archive_game_by_game() {
        let dir = crate::testvol::scratch("games-archive");
        let p = dir.join("g.zip");
        fs::write(&p, testzip::games(1)).unwrap();
        let a = Archive::open(&p).unwrap();
        let ia = InArchive::of(&a);
        assert_eq!(ia.games, ["2048", "sokoban"]);
        let names = |v: Vec<Entry>| v.into_iter().map(|e| e.name).collect::<Vec<_>>();
        assert_eq!(names(ia.entries_for(&["sokoban".into()])), [".rockbox/rocks/games/sokoban.rock", ".rockbox/rocks/games/sokoban.levels"]);
        assert_eq!(names(ia.entries_for(&["2048".into()])), [".rockbox/rocks/games/2048.rock"]);
        assert!(ia.entries_for(&[]).is_empty());
        assert_eq!(ia.paths_of(Some("sokoban")).len(), 2);
        assert!(ia.paths_of(None).is_empty());
        fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn what_is_wanted() {
        let rel: Vec<String> = ["2048", "bubbles", "sudoku"].iter().map(|s| s.to_string()).collect();
        let set = |v: &[&str]| v.iter().map(|s| s.to_string()).collect::<BTreeSet<_>>();
        assert_eq!(wanted(&rel, &set(&["sudoku", "2048", "bubbles"])), (rel.clone(), Note::All));
        // a name the release hasn't (a game it dropped) is left out
        assert_eq!(wanted(&rel, &set(&["sudoku", "gone"])), (vec!["sudoku".to_string()], Note::Only(vec!["sudoku".to_string()])));
        assert_eq!(wanted(&rel, &set(&["gone"])), (vec![], Note::Declined));
        assert_eq!(wanted(&rel, &set(&[])), (vec![], Note::Declined));
        // in the archive's order, whatever the choice's
        assert_eq!(wanted(&rel, &set(&["sudoku", "2048"])).0, ["2048", "sudoku"]);
    }

    #[test]
    fn games_found() {
        let root = crate::testvol::scratch("games-found");
        let vol = DirVolume::new(&root);
        // stock: nobody chose
        assert_eq!(read_games(&root), GamesFound::NotChosen);
        fs::create_dir_all(root.join(".rockbox/wps/iClassic-Square")).unwrap();
        fs::write(root.join(crate::state::ROCKWHEEL_MARKER), b"BM").unwrap();
        assert_eq!(read_games(&root), GamesFound::NotChosen);
        fs::write(root.join(DECLINED), b"").unwrap();
        assert_eq!(read_games(&root), GamesFound::Declined);
        // games there win over the note, as the scripts' `have` does
        fs::create_dir_all(root.join(DIR)).unwrap();
        fs::write(root.join(DIR).join("sudoku.rock"), b"x").unwrap();
        assert_eq!(read_games(&root), GamesFound::Added);
        fs::remove_file(root.join(DECLINED)).unwrap();
        assert_eq!(read_games(&root), GamesFound::Added);
        // a choice of some names which
        fs::write(root.join(CHOSEN), render_chosen(&["sudoku".into(), "clix".into()])).unwrap();
        assert_eq!(read_games(&root), GamesFound::Selected { games: vec!["sudoku".into(), "clix".into()] });
        // ...also with none of them there (taken off by hand: the next run
        // puts them back)
        fs::remove_file(root.join(DIR).join("sudoku.rock")).unwrap();
        assert_eq!(read_games(&root), GamesFound::Selected { games: vec!["sudoku".into(), "clix".into()] });
        // an earlier installer took them all off since: its no is newer
        fs::write(root.join(DECLINED), b"").unwrap();
        assert_eq!(read_games(&root), GamesFound::Declined);
        // ...and one that added them all since leaves the choice, which wins
        fs::write(root.join(DIR).join("bubbles.rock"), b"x").unwrap();
        assert_eq!(read_games(&root), GamesFound::Selected { games: vec!["sudoku".into(), "clix".into()] });
        fs::remove_file(root.join(DECLINED)).unwrap();
        // an empty or broken choice is no choice
        fs::write(root.join(CHOSEN), b"# nothing\n\n").unwrap();
        assert_eq!(read_games(&root), GamesFound::Added);
        // ...and one that names no game anyone knows (a typo) too
        fs::write(root.join(CHOSEN), b"sudok\nklix\n").unwrap();
        assert_eq!(read_games(&root), GamesFound::Added);
        fs::write(root.join(DECLINED), b"").unwrap();
        fs::remove_file(root.join(DIR).join("bubbles.rock")).unwrap();
        assert_eq!(read_games(&root), GamesFound::Declined);
        fs::remove_file(root.join(DECLINED)).unwrap();
        assert_eq!(read_games(&root), GamesFound::NotChosen);
        // a known one among them makes it a choice; a release's new game is known
        fs::write(root.join(CHOSEN), b"sudok\nClix\n").unwrap();
        assert_eq!(read_games(&root), GamesFound::Selected { games: vec!["sudok".into(), "clix".into()] });
        fs::write(root.join(CHOSEN), b"newgame\n").unwrap();
        assert_eq!(read_games(&root), GamesFound::NotChosen);
        assert_eq!(found(&vol, &["newgame".into()], &[]).unwrap(), GamesFound::Selected { games: vec!["newgame".into()] });
        fs::write(root.join(DIR).join("bubbles.rock"), b"x").unwrap();
        fs::remove_file(root.join(CHOSEN)).unwrap();
        fs::remove_file(root.join(DIR).join("bubbles.rock")).unwrap();
        // a game new in a release, which the app doesn't know: the release
        // says it is one
        fs::write(root.join(DIR).join("newgame.rock"), b"x").unwrap();
        assert_eq!(found(&vol, &[], &[]).unwrap(), GamesFound::NotChosen);
        assert_eq!(found(&vol, &["newgame".into()], &[]).unwrap(), GamesFound::Added);
        fs::remove_file(root.join(DIR).join("newgame.rock")).unwrap();
        // a stock game of RockWheel's own isn't an extra one
        fs::write(root.join(DIR).join("solitaire.rock"), b"x").unwrap();
        assert_eq!(read_games(&root), GamesFound::NotChosen);
        // ...nor one the firmware's archive has, which the app still lists
        fs::write(root.join(DIR).join("sokoban.rock"), b"x").unwrap();
        assert_eq!(read_games(&root), GamesFound::Added);
        assert_eq!(found(&vol, &[], &["sokoban".into()]).unwrap(), GamesFound::NotChosen);
        fs::write(root.join(DECLINED), b"").unwrap();
        assert_eq!(found(&vol, &[], &["sokoban".into()]).unwrap(), GamesFound::Declined);
        fs::remove_file(root.join(DECLINED)).unwrap();
        fs::remove_file(root.join(DIR).join("sokoban.rock")).unwrap();
        // plain Rockbox's games go aside with its folder
        fs::write(root.join(DIR).join("sudoku.rock"), b"x").unwrap();
        fs::write(root.join(CHOSEN), b"sudoku\n").unwrap();
        fs::remove_file(root.join(crate::state::ROCKWHEEL_MARKER)).unwrap();
        assert_eq!(read_games(&root), GamesFound::NotChosen);
        fs::remove_dir_all(&root).unwrap();
    }

    #[test]
    fn games_choice() {
        use crate::install::GamesChoice::{self, Add, Keep, Only, Remove};
        let some = GamesFound::Selected { games: vec!["sudoku".into(), "2048".into()] };
        let only: GamesChoice = Only(["2048".to_string(), "sudoku".to_string()].into_iter().collect());
        // the iPod's own, when the person didn't choose
        assert_eq!(GamesFound::Added.choice(None), Add);
        assert_eq!(some.choice(None), only);
        assert_eq!(GamesFound::Declined.choice(None), Remove);
        assert_eq!(GamesFound::NotChosen.choice(None), Keep);
        // the person's, from the switch and the list, over the iPod's
        assert_eq!(GamesFound::Added.choice(Some(Remove)), Remove);
        assert_eq!(some.choice(Some(Add)), Add);
        assert_eq!(GamesFound::Declined.choice(Some(only.clone())), only);
        assert_eq!(GamesFound::NotChosen.choice(Some(Remove)), Remove);
    }
}
