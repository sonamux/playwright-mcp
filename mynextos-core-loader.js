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

const path = require('node:path');

function requirePlaywrightCoreModule(subpath) {
  const coreDir = process.env.MYNEXTOS_PLAYWRIGHT_CORE_DIR;
  if (coreDir)
    return require(path.join(coreDir, subpath));
  return require(`playwright-core/${subpath}`);
}

module.exports = { requirePlaywrightCoreModule };
