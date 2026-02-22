#!/usr/bin/env node
const args = process.argv.slice(2);
if (!args[0] || args.includes('--help')) {
  console.log('rev <text>  - Reverse text');
  process.exit(0);
}
console.log(args.join(' ').split('').reverse().join(''));
