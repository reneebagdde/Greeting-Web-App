import { test } from "node:test";
import assert from "node:assert/strict";
import { createGreeting } from "../src/app.js";

test("Generates greeting for a name", () => {
  assert.equal(
    createGreeting("John"),
    "Hello, John! Welcome to our app."
  );
});

test("Removes extra spaces from name", () => {
  assert.equal(
    createGreeting("  John  "),
    "Hello, John! Welcome to our app."
  );
});

test("Handles empty name", () => {
  assert.equal(
    createGreeting(""),
    "Please enter your name."
  );
});