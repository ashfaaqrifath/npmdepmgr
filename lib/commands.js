const { execSync } = require('child_process');
const chalk = require('chalk');
const inquirer = require('inquirer');
const fs = require('fs');
const path = require('path');

// Helper function to execute commands
function runCommand(cmd) {
  try {
    const output = execSync(cmd, { encoding: 'utf-8', stdio: 'inherit' });
    return { success: true, output };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Helper function to check package.json
function getPackageJsonPath() {
  return path.join(process.cwd(), 'package.json');
}

// Helper function to clear terminal
function clearTerminal() {
  try {
    execSync(process.platform === 'win32' ? 'cls' : 'clear', {
      stdio: 'inherit',
    });
  } catch {
    process.stdout.write('\x1b[2J\x1b[3J\x1b[H');
  }
}

// 1. Install a single package
async function installPackage() {
  const answer = await inquirer.prompt([
    {
      type: 'input',
      name: 'packageName',
      message: chalk.cyan('Enter package name:'),
      validate: (input) => input.length > 0 || 'Package name cannot be empty',
    },
    {
      type: 'confirm',
      name: 'saveDev',
      message: chalk.yellow('Save as dev dependency?'),
      default: false,
    },
  ]);

  const cmd = answer.saveDev
    ? `npm install --save-dev ${answer.packageName}`
    : `npm install ${answer.packageName}`;

  console.log(chalk.green(`\nInstalling ${answer.packageName}...\n`));
  const result = runCommand(cmd);

  if (result.success) {
    console.log(
      chalk.bgGreen.black(` Installed ${answer.packageName} successfully `)
    );
  } else {
    console.log(chalk.bgRed.black(` Failed to install ${answer.packageName} `));
  }
  console.log();
}

// 2. Batch install from package.json
async function batchInstall() {
  const packageJsonPath = getPackageJsonPath();

  if (!fs.existsSync(packageJsonPath)) {
    console.log(
      chalk.bgRed.black(
        ' package.json not found in current directory '
      )
    );
    console.log();
    return;
  }

  console.log(chalk.green('\nBatch installing all packages...\n'));
  const result = runCommand('npm install');

  if (result.success) {
    console.log(
      chalk.bgGreen.black(` All packages installed successfully `)
    );
  } else {
    console.log(chalk.bgRed.black(` Error during batch install `));
  }
  console.log();
}

// 3. Update a package
async function updatePackage() {
  const answer = await inquirer.prompt([
    {
      type: 'input',
      name: 'packageName',
      message: chalk.green('Enter package name to update:'),
      validate: (input) => input.length > 0 || 'Package name cannot be empty',
    },
  ]);

  console.log(chalk.green(`\nUpdating ${answer.packageName}...\n`));
  const result = runCommand(`npm update ${answer.packageName}`);

  if (result.success) {
    console.log(
      chalk.bgGreen.black(` Updated ${answer.packageName} successfully `)
    );
  } else {
    console.log(chalk.bgRed.black(` Failed to update ${answer.packageName} `));
  }
  console.log();
}

// 4. Update all packages
async function updateAllPackages() {
  const packageJsonPath = getPackageJsonPath();

  if (!fs.existsSync(packageJsonPath)) {
    console.log(chalk.bgRed.black(' package.json not found '));
    console.log();
    return;
  }

  const answer = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirmUpdate',
      message: chalk.yellow('Update all packages?'),
      default: false,
    },
  ]);

  if (!answer.confirmUpdate) {
    console.log(chalk.bgRed.black('\n Update cancelled\n'));
    return;
  }

  console.log(chalk.green('\nUpdating all packages...\n'));
  const result = runCommand('npm update');

  if (result.success) {
    console.log(chalk.bgGreen.black(` All packages updated successfully `));
  } else {
    console.log(chalk.bgRed.black(` Failed to update packages `));
  }
  console.log();
}

// 5. Uninstall a package
async function uninstallPackage() {
  const answer = await inquirer.prompt([
    {
      type: 'input',
      name: 'packageName',
      message: chalk.redBright('Enter package name to uninstall:'),
      validate: (input) => input.length > 0 || 'Package name cannot be empty',
    },
    {
      type: 'confirm',
      name: 'confirmUninstall',
      message: chalk.redBright('Do you want to uninstall this package?'),
      default: false,
    },
  ]);

  if (!answer.confirmUninstall) {
    console.log(chalk.bgRed.black('\n Uninstall cancelled\n'));
    return;
  }

  console.log(chalk.red(`\nUninstalling ${answer.packageName}...\n`));
  const result = runCommand(`npm uninstall ${answer.packageName}`);

  if (result.success) {
    console.log(
      chalk.bgRed.black(` Uninstalled ${answer.packageName} successfully `)
    );
  } else {
    console.log(
      chalk.bgRed.black(` Failed to uninstall ${answer.packageName} `)
    );
  }
  console.log();
}

// 6. Batch uninstall packages
async function batchUninstall() {
  const answer = await inquirer.prompt([
    {
      type: 'input',
      name: 'packages',
      message:
        chalk.redBright('Enter package names separated by space (or leave empty to cancel):'),
    },
  ]);

  if (!answer.packages.trim()) {
    console.log(chalk.bgRed.black('\n Uninstall cancelled\n'));
    return;
  }

  const confirm = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirmUninstall',
      message: chalk.redBright('Do you want to uninstall these packages?'),
      default: false,
    },
  ]);

  if (!confirm.confirmUninstall) {
    console.log(chalk.bgRed.black('\n Uninstall cancelled\n'));
    return;
  }

  const packages = answer.packages.split(' ').filter((p) => p.length > 0);
  console.log(chalk.red(`\nUninstalling ${packages.length} packages...\n`));

  for (const pkg of packages) {
    const result = runCommand(`npm uninstall ${pkg}`);
    if (result.success) {
      console.log(chalk.bgRed.black(` Uninstalled ${pkg} `));
    } else {
      console.log(chalk.bgRed.black(` Failed to uninstall ${pkg} `));
    }
  }
  console.log();
}

// 7. Check if a package is installed
async function checkPackage() {
  const answer = await inquirer.prompt([
    {
      type: 'input',
      name: 'packageName',
      message: chalk.cyan('Enter package name to check:'),
      validate: (input) => input.length > 0 || 'Package name cannot be empty',
    },
  ]);

  console.log(chalk.green(`\nChecking ${answer.packageName}...\n`));

  try {
    execSync(`npm list ${answer.packageName}`, { stdio: 'inherit' });
    console.log(
      chalk.bgGreen.black(` ${answer.packageName} is installed `)
    );
  } catch {
    console.log(chalk.bgRed.black(` ${answer.packageName} is not installed `));
  }
  console.log();
}

// 8. List all installed packages
async function listPackages() {
  console.log(chalk.green('\nDisplaying installed packages...\n'));
  runCommand('npm list --depth=0');
  console.log();
}

// 9. List outdated packages
async function listOutdatedPackages() {
  console.log(chalk.green('\nDisplaying outdated packages...\n'));
  const result = runCommand('npm outdated');

  if (!result.success) {
    console.log(chalk.yellow('\n No outdated packages found or npm outdated returned no data \n'));
  }

  console.log();
}

// 10. Search package on npm
async function searchPackage() {
  const answer = await inquirer.prompt([
    {
      type: 'input',
      name: 'packageName',
      message: chalk.cyan('Enter package name to search:'),
      validate: (input) => input.length > 0 || 'Package name cannot be empty',
    },
  ]);

  console.log(chalk.green(`\nSearching ${answer.packageName} on npm...\n`));
  runCommand(`npm search ${answer.packageName}`);
  console.log();
}

// 11. View package details
async function viewPackageDetails() {
  const answer = await inquirer.prompt([
    {
      type: 'input',
      name: 'packageName',
      message: chalk.cyan('Enter package name:'),
      validate: (input) => input.length > 0 || 'Package name cannot be empty',
    },
  ]);

  console.log(chalk.green(`\nViewing details for ${answer.packageName}...\n`));
  runCommand(`npm view ${answer.packageName}`);
  console.log();
}

// 12. Check security vulnerabilities
async function checkSecurityVulnerabilities() {
  const packageJsonPath = getPackageJsonPath();

  if (!fs.existsSync(packageJsonPath)) {
    console.log(chalk.bgRed.black(' package.json not found '));
    console.log();
    return;
  }

  console.log(chalk.green('\nChecking security vulnerabilities...\n'));
  runCommand('npm audit');
  console.log();
}

// 13. Fix security vulnerabilities
async function fixSecurityVulnerabilities() {
  const packageJsonPath = getPackageJsonPath();

  if (!fs.existsSync(packageJsonPath)) {
    console.log(chalk.bgRed.black(' package.json not found '));
    console.log();
    return;
  }

  const answer = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirmFix',
      message: chalk.yellow('This may change package versions. Continue?'),
      default: false,
    },
  ]);

  if (!answer.confirmFix) {
    console.log(chalk.bgRed.black('\n Audit fix cancelled\n'));
    return;
  }

  console.log(chalk.green('\nFixing security vulnerabilities...\n'));
  const result = runCommand('npm audit fix');

  if (result.success) {
    console.log(chalk.bgGreen.black(` Security vulnerabilities fixed `));
  } else {
    console.log(chalk.bgRed.black(` Failed to fix some vulnerabilities `));
  }
  console.log();
}

// 14. Show project summary
async function showProjectSummary() {
  const packageJsonPath = getPackageJsonPath();

  if (!fs.existsSync(packageJsonPath)) {
    console.log(chalk.bgRed.black(' package.json not found '));
    console.log();
    return;
  }

  try {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));

    const deps = Object.keys(packageJson.dependencies || {}).length;
    const devDeps = Object.keys(packageJson.devDependencies || {}).length;
    const scripts = Object.keys(packageJson.scripts || {}).length;

    console.log(chalk.green('\n Project Summary:\n'));
    console.log(chalk.yellow(`  Name: ${packageJson.name || 'N/A'}`));
    console.log(chalk.yellow(`  Version: ${packageJson.version || 'N/A'}`));
    console.log(chalk.yellow(`  Description: ${packageJson.description || 'N/A'}`));
    console.log(chalk.yellow(`  Dependencies: ${deps}`));
    console.log(chalk.yellow(`  Dev Dependencies: ${devDeps}`));
    console.log(chalk.yellow(`  Scripts: ${scripts}`));

    if (fs.existsSync(path.join(process.cwd(), 'package-lock.json'))) {
      console.log(chalk.yellow(`  Package Manager: npm`));
    } else if (fs.existsSync(path.join(process.cwd(), 'yarn.lock'))) {
      console.log(chalk.yellow(`  Package Manager: yarn`));
    } else if (fs.existsSync(path.join(process.cwd(), 'pnpm-lock.yaml'))) {
      console.log(chalk.yellow(`  Package Manager: pnpm`));
    } else {
      console.log(chalk.yellow(`  Package Manager: Unknown`));
    }

    console.log();
  } catch {
    console.log(chalk.bgRed.black(' Failed to read package.json '));
    console.log();
  }
}

// 15. Run npm script
async function runNpmScript() {
  const packageJsonPath = getPackageJsonPath();

  if (!fs.existsSync(packageJsonPath)) {
    console.log(chalk.bgRed.black(' package.json not found '));
    console.log();
    return;
  }

  try {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    const scripts = Object.keys(packageJson.scripts || {});

    if (scripts.length === 0) {
      console.log(chalk.bgRed.black(' No scripts found in package.json '));
      console.log();
      return;
    }

    const answer = await inquirer.prompt([
      {
        type: 'list',
        name: 'script',
        message: chalk.white('Select script to run:'),
        choices: scripts,
      },
    ]);

    console.log(chalk.green(`\nRunning npm script: ${answer.script}\n`));
    runCommand(`npm run ${answer.script}`);
    console.log();
  } catch {
    console.log(chalk.bgRed.black(' Failed to read scripts '));
    console.log();
  }
}

// 16. Clear NPM cache
async function clearNpmCache() {
  const answer = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirmClear',
      message: chalk.yellow('Clear NPM cache?'),
      default: false,
    },
  ]);

  if (!answer.confirmClear) {
    console.log(chalk.bgRed.black('\n Cache clear cancelled\n'));
    return;
  }

  console.log(chalk.green('\nClearing NPM cache...\n'));
  const result = runCommand('npm cache clean --force');

  if (result.success) {
    console.log(chalk.bgGreen.black(` NPM cache cleared `));
  } else {
    console.log(chalk.bgRed.black(` Failed to clear NPM cache `));
  }
  console.log();
}

// 17. Delete node_modules
async function deleteNodeModules() {
  const nodeModulesPath = path.join(process.cwd(), 'node_modules');

  if (!fs.existsSync(nodeModulesPath)) {
    console.log(chalk.bgRed.black(' node_modules folder not found '));
    console.log();
    return;
  }

  const answer = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirmDelete',
      message: chalk.redBright('Delete node_modules folder?'),
      default: false,
    },
  ]);

  if (!answer.confirmDelete) {
    console.log(chalk.bgRed.black('\n Delete cancelled\n'));
    return;
  }

  try {
    fs.rmSync(nodeModulesPath, { recursive: true, force: true });
    console.log(chalk.bgGreen.black('\n node_modules deleted successfully \n'));
  } catch {
    console.log(chalk.bgRed.black('\n Failed to delete node_modules \n'));
  }
}

// 18. Clean reinstall dependencies
async function cleanReinstallDependencies() {
  const packageJsonPath = getPackageJsonPath();

  if (!fs.existsSync(packageJsonPath)) {
    console.log(chalk.bgRed.black(' package.json not found '));
    console.log();
    return;
  }

  const answer = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirmReinstall',
      message: chalk.yellow('Delete node_modules and package-lock.json, then reinstall?'),
      default: false,
    },
  ]);

  if (!answer.confirmReinstall) {
    console.log(chalk.bgRed.black('\n Clean reinstall cancelled\n'));
    return;
  }

  try {
    const nodeModulesPath = path.join(process.cwd(), 'node_modules');
    const packageLockPath = path.join(process.cwd(), 'package-lock.json');

    if (fs.existsSync(nodeModulesPath)) {
      fs.rmSync(nodeModulesPath, { recursive: true, force: true });
    }

    if (fs.existsSync(packageLockPath)) {
      fs.rmSync(packageLockPath, { force: true });
    }

    console.log(chalk.green('\nReinstalling dependencies...\n'));
    const result = runCommand('npm install');

    if (result.success) {
      console.log(chalk.bgGreen.black(` Dependencies reinstalled successfully `));
    } else {
      console.log(chalk.bgRed.black(` Failed to reinstall dependencies `));
    }

    console.log();
  } catch {
    console.log(chalk.bgRed.black('\n Clean reinstall failed\n'));
  }
}

// 19. Upgrade NPM
async function upgradeNpm() {
  console.log(chalk.green('\nUpgrading NPM to latest version...\n'));
  const result = runCommand('npm install -g npm@latest');

  if (result.success) {
    console.log(chalk.bgGreen.black(` NPM upgraded successfully `));
  } else {
    console.log(chalk.bgRed.black(` Failed to upgrade NPM `));
  }
  console.log();
}

// 20. Check NPM version
async function checkNpmVersion() {
  console.log(chalk.green('\nNPM Version:\n'));
  runCommand('npm --version');
  console.log();
}

// 21. Check Node version
async function checkNodeVersion() {
  console.log(chalk.green('\nNode Version:\n'));
  runCommand('node --version');
  console.log();
}

module.exports = {
  installPackage,
  batchInstall,
  updatePackage,
  updateAllPackages,
  uninstallPackage,
  batchUninstall,
  checkPackage,
  listPackages,
  listOutdatedPackages,
  searchPackage,
  viewPackageDetails,
  checkSecurityVulnerabilities,
  fixSecurityVulnerabilities,
  showProjectSummary,
  runNpmScript,
  clearNpmCache,
  deleteNodeModules,
  cleanReinstallDependencies,
  upgradeNpm,
  checkNpmVersion,
  checkNodeVersion,
  clearTerminal,
};
