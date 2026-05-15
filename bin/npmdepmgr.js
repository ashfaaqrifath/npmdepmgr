#!/usr/bin/env node

const chalk = require('chalk');
const inquirer = require('inquirer');
const {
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
} = require('../lib/commands');

// Clear screen
clearTerminal();

// Display title
function printTitle() {
  const title = chalk.white(`
 █▄  █ █▀▀█ █▀▄▀█ █▀▀▄ █▀▀▀ █▀▀█ █▀▄▀█ █▀▀▀ █▀▀█
 █▀█ █ █▄▄█ █ █ █ █  █ █▀▀▀ █▄▄█ █ █ █ █ ▀█ █▄▄▀
 █  ▀█ █    █   █ █▄▄▀ █▄▄▄ █    █   █ █▄▄█ █  █ v1.0.0
`);

  console.log(title);
  console.log(chalk.yellow.bold('            NPM DEPENDENCY MANAGER\n'));
}

printTitle();

const menuStyles = {
  prefix: chalk.green('?'),
};

async function showMenu() {
  const answer = await inquirer.prompt([
    {
      type: 'list',
      name: 'option',
      message: chalk.white('Select option:'),
      pageSize: 23,
      prefix: menuStyles.prefix,
      choices: [
        '(1) Install package',
        '(2) Batch install from package.json',

        '(3) Update package',
        '(4) Update all packages',
        '(5) Uninstall package',
        '(6) Batch uninstall packages',

        '(7) Search installed package',
        '(8) List installed packages',
        '(9) List outdated packages',
        '(10) Search package on npm',
        '(11) View package details',

        '(12) Check security vulnerabilities',
        '(13) Fix security vulnerabilities',

        '(14) Show project summary',
        '(15) Run npm script',
        '(16) Clear NPM cache',
        '(17) Delete node_modules',
        '(18) Clean reinstall dependencies',

        '(19) Upgrade NPM version',
        '(20) Check NPM version',
        '(21) Check Node version',
        '(22) Clear terminal',
        '(23) Exit',
      ],
    },
  ]);

  const option = answer.option.match(/\d+/)[0];

  switch (option) {
    case '1':
      await installPackage();
      break;
    case '2':
      await batchInstall();
      break;
    case '3':
      await updatePackage();
      break;
    case '4':
      await updateAllPackages();
      break;
    case '5':
      await uninstallPackage();
      break;
    case '6':
      await batchUninstall();
      break;
    case '7':
      await checkPackage();
      break;
    case '8':
      await listPackages();
      break;
    case '9':
      await listOutdatedPackages();
      break;
    case '10':
      await searchPackage();
      break;
    case '11':
      await viewPackageDetails();
      break;
    case '12':
      await checkSecurityVulnerabilities();
      break;
    case '13':
      await fixSecurityVulnerabilities();
      break;
    case '14':
      await showProjectSummary();
      break;
    case '15':
      await runNpmScript();
      break;
    case '16':
      await clearNpmCache();
      break;
    case '17':
      await deleteNodeModules();
      break;
    case '18':
      await cleanReinstallDependencies();
      break;
    case '19':
      await upgradeNpm();
      break;
    case '20':
      await checkNpmVersion();
      break;
    case '21':
      await checkNodeVersion();
      break;
    case '22':
      clearTerminal();
      printTitle();
      break;
    case '23':
      console.log(chalk.red('\nStopped\n'));
      process.exit(0);
    default:
      console.log(chalk.bgRed.black('Invalid option'));
  }

  // Show menu again
  await showMenu();
}

// Start the program
showMenu().catch((err) => {
  console.error(chalk.bgRed.black('Error: '), err.message);
  process.exit(1);
});
