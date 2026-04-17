"use strict";

// Simple ping-pong skill helper module.
// Exports:
// - match(text): returns true when the message should be handled (case-insensitive word "ping").
// - handle(text): returns the reply string ("pong").
// Also provides a small CLI for local testing:
//   node index.js "ping"

function match(text) {
  if (!text || typeof text !== 'string') return false;
  // Match the word "ping" case-insensitive as a whole word.
  return /\bping\b/i.test(text);
}

function handle(text) {
  if (!match(text)) return null;
  return 'pong';
}

module.exports = { match, handle };

// CLI runner
if (require.main === module) {
  const input = process.argv.slice(2).join(' ');
  if (!input) {
    console.log('Usage: node index.js "message text"');
    process.exit(1);
  }
  const out = handle(input);
  if (out) console.log(out);
  else process.exit(2);
}
