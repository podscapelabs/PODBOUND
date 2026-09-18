import assert from "node:assert/strict";
import { authRedirectOrigin } from "../lib/auth-redirect-origin.ts";

assert.equal(authRedirectOrigin("https://podbound.net", "https://podbound.net"), "https://www.podbound.net");
assert.equal(authRedirectOrigin("https://www.podbound.net", "https://podbound.net"), "https://www.podbound.net");
assert.equal(authRedirectOrigin("https://preview.example.test", "https://www.podbound.net"), "https://www.podbound.net");
assert.equal(authRedirectOrigin("http://localhost:3000", "http://localhost:3000"), "http://localhost:3000");
assert.equal(authRedirectOrigin("http://localhost:3000", "not a url"), "http://localhost:3000");

console.log("Authentication redirect origin checks passed.");
