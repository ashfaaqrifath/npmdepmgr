# npmdepmgr

A simple interactive command-line tool for managing npm dependencies from one menu.

`npmdepmgr` helps you install, update, uninstall, inspect, audit, and clean npm project dependencies without typing every npm command manually.

## Features

- Install a package as a dependency or dev dependency
- Install all dependencies from `package.json`
- Update one package or all packages
- Uninstall one package or multiple packages
- Search installed packages
- List installed and outdated packages
- Search npm packages and view package details
- Check and fix security vulnerabilities with `npm audit`
- Show a quick project summary
- Run npm scripts from `package.json`
- Clear npm cache
- Delete `node_modules`
- Clean reinstall dependencies
- Check npm and Node.js versions

## Requirements

Install these before running the program:

- Node.js
- npm

Check if they are installed:

```powershell
node --version
npm.cmd --version
```

On Windows PowerShell, use `npm.cmd` if plain `npm` is blocked by the execution policy.

## Installation

Open a terminal in the project folder:

```powershell
cd C:\Users\ashfa\Downloads\npmdepmgr
```

Install the required packages:

```powershell
npm.cmd install
```

## Run

Run the program:

```powershell
node bin\npmdepmgr.js
```

You will see an interactive menu. Use the arrow keys to choose an option and press Enter.

## Menu Options

```text
(1) Install package
(2) Batch install from package.json
(3) Update package
(4) Update all packages
(5) Uninstall package
(6) Batch uninstall packages
(7) Search installed package
(8) List installed packages
(9) List outdated packages
(10) Search package on npm
(11) View package details
(12) Check security vulnerabilities
(13) Fix security vulnerabilities
(14) Show project summary
(15) Run npm script
(16) Clear NPM cache
(17) Delete node_modules
(18) Clean reinstall dependencies
(19) Upgrade NPM version
(20) Check NPM version
(21) Check Node version
(22) Clear terminal
(23) Exit
```

## Optional Global Usage

You can link the command locally so it can be run as `npmdepmgr`:

```powershell
npm.cmd link
npmdepmgr
```

## Project Structure

```text
npmdepmgr/
  bin/
    npmdepmgr.js      Main CLI menu
  lib/
    commands.js       npm command functions
  package.json        Project metadata and dependencies
  README.md           Project documentation
```

## Notes

- Run this tool from the npm project folder you want to manage.
- Some options require a `package.json` file in the current folder.
- Destructive actions like uninstalling packages, deleting `node_modules`, and clean reinstalling ask for confirmation first.
