import assert from "node:assert/strict";
import { generateTemporaryPassword } from "../lib/temporary-password.ts";

for (let index = 0; index < 100; index += 1) {
  const password = generateTemporaryPassword();
  assert.equal(password.length, 18);
  assert.match(password, /[a-z]/);
  assert.match(password, /[A-Z]/);
  assert.match(password, /[0-9]/);
  assert.match(password, /[!@#$%&*+\-_?]/);
}

assert.throws(() => generateTemporaryPassword(9));
console.log("Temporary password checks passed.");
