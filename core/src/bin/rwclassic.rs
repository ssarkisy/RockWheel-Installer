//! rwclassic: the iPod classic's engine for install.sh and install.ps1
//! (SPEC §9.3, C7). See rw_core::classic::cli.

fn main() -> std::process::ExitCode {
    let args: Option<Vec<String>> = std::env::args_os().skip(1).map(|a| a.into_string().ok()).collect();
    let Some(args) = args else {
        println!("error=arguments that aren't text");
        return std::process::ExitCode::from(rw_core::classic::cli::exit::USAGE);
    };
    std::process::ExitCode::from(rw_core::classic::cli::run(&args, &mut rw_core::classic::cli::System))
}
