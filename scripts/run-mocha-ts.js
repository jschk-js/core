"use strict"

const {spawnSync} = require("node:child_process")

const [major] = process.versions.node.split(".").map(Number)
const args = []

if (major >= 22) args.push("--no-experimental-strip-types")

args.push("./node_modules/mocha/bin/mocha.js", ...process.argv.slice(2))

const result = spawnSync(process.execPath, args, {
  stdio: "inherit",
  env: process.env,
})

process.exit(result.status ?? 1)
