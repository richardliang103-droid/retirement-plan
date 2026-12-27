import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
assert.match(html, /id="staticrypt-password"/);
assert.match(html, /"staticryptEncryptedMsgUniqueVariableName"\s*:\s*"[a-f0-9]{128,}"/i);
assert.match(html, /"staticryptSaltUniqueVariableName"\s*:\s*"[a-f0-9]+"/i);
