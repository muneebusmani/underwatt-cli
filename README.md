# Underwatt CLI

[![License: GPL-3.0-only](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)
[![Node.js Version](https://img.shields.io/badge/Node.js-18%2B-brightgreen)](https://nodejs.org/)
[![npm version](https://img.shields.io/npm/v/underwatt-cli)](https://www.npmjs.com/package/underwatt-cli)
[![Downloads](https://img.shields.io/npm/dt/underwatt-cli)](https://www.npmjs.com/package/underwatt-cli)

A **Node.js CLI tool** to **view and set Intel RAPL CPU power limits (PL0/PL1)** on Linux.  
Perfect for **energy control, CPU throttling, and power capping**.

---

## Features

- Display current **PL0 (short-term)** and **PL1 (long-term)** power limits.
- Set new CPU power limits via the command line.
- View **battery energy rate** if running on a laptop.
- Works on **Intel CPUs** with **RAPL support**.
- Lightweight, single-file **Node.js CLI**.

---

## Installation

```bash
# Using npm
npm install -g underwatt-cli

# Or using pnpm
pnpm add -g underwatt-cli

# Run directly via npx
npx underwatt-cli status
