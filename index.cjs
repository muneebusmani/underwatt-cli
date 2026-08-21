#!/usr/bin/env node

const { Command } = require("commander");
const { execSync } = require("child_process");
const fs = require("fs");

const RAPL_PATH = "/sys/class/powercap/intel-rapl:0";
const PL0_PATH = `${RAPL_PATH}/constraint_0_power_limit_uw`;
const PL1_PATH = `${RAPL_PATH}/constraint_1_power_limit_uw`;

const program = new Command();

/**
 * Checks if Intel RAPL is supported on this system.
 * Exits the process if not supported.
 * @returns {void}
 */
function checkSupport() {
  if (!fs.existsSync(RAPL_PATH)) {
    console.error("❌ Intel RAPL not supported on this system.");
    process.exit(1);
  }
}

/**
 * Reads the current power limit from a given sysfs path.
 * @param {string} path - The sysfs file path to read.
 * @returns {number} The power limit in microwatts.
 */
function readPowerLimit(path) {
  return parseInt(fs.readFileSync(path, "utf8").trim());
}

/**
 * Writes a power limit value to a given sysfs path.
 * @param {string} path - The sysfs file path to write to.
 * @param {number} watts - The desired power limit in watts.
 */
function writePowerLimit(path, watts) {
  const microwatts = watts * 1_000_000;
  execSync(`echo ${microwatts} | sudo tee ${path}`, { stdio: "inherit" });
}

/**
 * Displays current RAPL PL0/PL1 values and battery information (if available).
 * @returns {void}
 */
function showInfo() {
  checkSupport();

  const pl0 = readPowerLimit(PL0_PATH) / 1_000_000;
  const pl1 = readPowerLimit(PL1_PATH) / 1_000_000;

  console.log(`\n⚙️  Intel RAPL Power Limits:`);
  console.log(`  🔹 PL0 (Short-term Power Limit): ${pl0} W`);
  console.log(`  🔹 PL1 (Long-term Power Limit): ${pl1} W`);

  try {
    const energyRate = execSync(
      `upower -i /org/freedesktop/UPower/devices/battery_BAT0 | grep energy-rate`,
      { encoding: "utf8" }
    ).trim();
    console.log(`\n🔋 Battery Info:`);
    console.log(`  ${energyRate}`);
  } catch {
    console.log("\n🔋 Battery info unavailable (maybe desktop or no UPower).");
  }
  console.log();
}

program
  .name("underwatt")
  .description("A simple CLI tool to view and set Intel RAPL power limits (PL0/PL1) on Linux.")
  .version("1.0.0");

program
  .command("status")
  .description("Show current PL0/PL1 power limits and battery energy rate")
  .action(showInfo);

program
  .command("set")
  .description("Set new power limits (watts)")
  .option("--pl0 <watts>", "Short-term (PL0) power limit in watts")
  .option("--pl1 <watts>", "Long-term (PL1) power limit in watts")
  .action((opts) => {
    checkSupport();

    if (!opts.pl0 && !opts.pl1) {
      console.error("❗ Please specify at least one of --pl0 or --pl1");
      process.exit(1);
    }

    if (opts.pl0) {
      console.log(`Setting PL0 (Short-term) → ${opts.pl0}W`);
      writePowerLimit(PL0_PATH, parseFloat(opts.pl0));
    }
    if (opts.pl1) {
      console.log(`Setting PL1 (Long-term) → ${opts.pl1}W`);
      writePowerLimit(PL1_PATH, parseFloat(opts.pl1));
    }
  });

program.parse();
