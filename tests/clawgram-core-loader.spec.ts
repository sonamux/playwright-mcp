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

import fs from 'fs/promises';
import path from 'path';
import { test, expect } from './fixtures';

const loaderPath = path.resolve(__dirname, '..', 'clawgram-core-loader.js');

test('loads playwright-core modules from CLAWGRAM_PLAYWRIGHT_CORE_DIR', async ({}, testInfo) => {
  const fakeCoreDir = testInfo.outputPath('fake-core');
  await fs.mkdir(path.join(fakeCoreDir, 'lib'), { recursive: true });
  await fs.writeFile(path.join(fakeCoreDir, 'lib', 'coreBundle.js'), 'module.exports = { marker: "patched-core" };');

  const oldValue = process.env.CLAWGRAM_PLAYWRIGHT_CORE_DIR;
  process.env.CLAWGRAM_PLAYWRIGHT_CORE_DIR = fakeCoreDir;
  delete require.cache[require.resolve(loaderPath)];
  try {
    const { requirePlaywrightCoreModule } = require(loaderPath);
    expect(requirePlaywrightCoreModule('lib/coreBundle')).toEqual({ marker: 'patched-core' });
  } finally {
    if (oldValue === undefined)
      delete process.env.CLAWGRAM_PLAYWRIGHT_CORE_DIR;
    else
      process.env.CLAWGRAM_PLAYWRIGHT_CORE_DIR = oldValue;
  }
});
