//! The Mac's menu bar in the window's language: Tauri's default menu, item
//! for item, plus Show All as Mac apps have it, with the words of the
//! window's catalog (`system.menu_*`, texts.rs's MENU). The window sends
//! them with each change of language, and the menu is built again; until
//! then it is in English. The items are the system's own (About, Hide,
//! Quit, Cut, Copy, Paste…), so their shortcuts and actions stay macOS's;
//! Help has the app's one, Send iPod Logs…, which the window opens
//! (main.rs on_menu_event, the "send-logs" event).

use crate::texts::{text, MENU};
use tauri::menu::{AboutMetadata, Menu, MenuItem, PredefinedMenuItem, Submenu, HELP_SUBMENU_ID, WINDOW_SUBMENU_ID};
use tauri::{AppHandle, Runtime};

/// Help › Send iPod Logs…'s id
pub const SEND_LOGS: &str = "send_logs";

fn t(key: &str) -> String {
    let english = MENU.iter().find(|(k, _)| *k == key).map(|(_, e)| *e).unwrap_or(key);
    text(key, english)
}

/// Builds the menu in the current texts and sets it as the app's
pub fn apply<R: Runtime>(app: &AppHandle<R>) -> tauri::Result<()> {
    let info = app.package_info();
    let config = app.config();
    let about = AboutMetadata {
        name: Some(info.name.clone()),
        version: Some(info.version.to_string()),
        copyright: config.bundle.copyright.clone(),
        authors: config.bundle.publisher.clone().map(|p| vec![p]),
        ..Default::default()
    };
    let sep = || PredefinedMenuItem::separator(app);
    let app_menu = Submenu::with_items(
        app,
        info.name.clone(),
        true,
        &[
            &PredefinedMenuItem::about(app, Some(&t("menu_about")), Some(about))?,
            &sep()?,
            &PredefinedMenuItem::services(app, Some(&t("menu_services")))?,
            &sep()?,
            &PredefinedMenuItem::hide(app, Some(&t("menu_hide")))?,
            &PredefinedMenuItem::hide_others(app, Some(&t("menu_hide_others")))?,
            &PredefinedMenuItem::show_all(app, Some(&t("menu_show_all")))?,
            &sep()?,
            &PredefinedMenuItem::quit(app, Some(&t("menu_quit")))?,
        ],
    )?;
    let file = Submenu::with_items(app, t("menu_file"), true, &[&PredefinedMenuItem::close_window(app, Some(&t("menu_close_window")))?])?;
    let edit = Submenu::with_items(
        app,
        t("menu_edit"),
        true,
        &[
            &PredefinedMenuItem::undo(app, Some(&t("menu_undo")))?,
            &PredefinedMenuItem::redo(app, Some(&t("menu_redo")))?,
            &sep()?,
            &PredefinedMenuItem::cut(app, Some(&t("menu_cut")))?,
            &PredefinedMenuItem::copy(app, Some(&t("menu_copy")))?,
            &PredefinedMenuItem::paste(app, Some(&t("menu_paste")))?,
            &PredefinedMenuItem::select_all(app, Some(&t("menu_select_all")))?,
        ],
    )?;
    let view = Submenu::with_items(app, t("menu_view"), true, &[&PredefinedMenuItem::fullscreen(app, Some(&t("menu_fullscreen")))?])?;
    // the ids make them macOS's Window menu (its list of windows) and Help
    // menu (its search field)
    let window = Submenu::with_id_and_items(
        app,
        WINDOW_SUBMENU_ID,
        t("menu_window"),
        true,
        &[
            &PredefinedMenuItem::minimize(app, Some(&t("menu_minimize")))?,
            &PredefinedMenuItem::maximize(app, Some(&t("menu_zoom")))?,
            &sep()?,
            &PredefinedMenuItem::close_window(app, Some(&t("menu_close_window")))?,
        ],
    )?;
    let send_logs = MenuItem::with_id(app, SEND_LOGS, t("menu_send_logs"), true, None::<&str>)?;
    let help = Submenu::with_id_and_items(app, HELP_SUBMENU_ID, t("menu_help"), true, &[&send_logs])?;
    app.set_menu(Menu::with_items(app, &[&app_menu, &file, &edit, &view, &window, &help])?)?;
    Ok(())
}
