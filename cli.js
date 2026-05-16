#!/usr/bin/env node
/**
 * Copyright (c) Microsoft Corporation.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

const fs = require('node:fs');
const { requirePlaywrightCoreModule } = require('./mynextos-core-loader');
const { program } = requirePlaywrightCoreModule('lib/utilsBundle');
const { tools, libCli } = requirePlaywrightCoreModule('lib/coreBundle');

if (process.argv.includes('install-browser')) {
  const argv = process.argv.map(arg => arg === 'install-browser' ? 'install' : arg);
  libCli.decorateProgram(program);
  void program.parseAsync(argv);
  return;
}

const packageJSON = require('./package.json');

if (process.env.MYNEXTOS_MCP_PATCH_MARKER_FILE) {
  fs.writeFileSync(process.env.MYNEXTOS_MCP_PATCH_MARKER_FILE, JSON.stringify({
    pid: process.pid,
    argv: process.argv.slice(2),
    cwd: process.cwd(),
    packageName: packageJSON.name,
    packageVersion: packageJSON.version,
    mynextosPatched: true,
    playwrightCoreDir: process.env.MYNEXTOS_PLAYWRIGHT_CORE_DIR || null,
    at: new Date().toISOString(),
  }, null, 2));
}

const p = program.version('Version ' + packageJSON.version).name('Playwright MCP');
tools.decorateMCPCommand(p, packageJSON.version);

void program.parseAsync(process.argv);
