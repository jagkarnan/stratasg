import { classify } from "../lib/referral.ts"
import assert from "node:assert/strict"

const url = "https://www.strata.sg/"
assert.equal(classify(url + "?utm_source=chatgpt.com", ""), "ChatGPT")
assert.equal(classify(url, "https://claude.ai/chat/123"), "Claude")
assert.equal(classify(url, "https://www.google.com.sg/"), "Google")
assert.equal(classify(url, "https://chatgpt.com.example.org"), "Other")
assert.equal(classify(url, ""), "Unknown")
assert.equal(classify(url + "?utm_source=constructor", ""), "Other campaign")
assert.equal(classify(url + "?fbclid=test", "https://www.google.com"), "Facebook")
