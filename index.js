// const readline = require('node:readline');
const { init } = require("@heyputer/puter.js/src/init.cjs");
// const { program } = require('commander');
require('dotenv').config()

const puter = init(process.env.AUTH_TOKEN);

// program
//   .option('--first')
//   .option('-s, --separator <char>')
//   .argument('[string]');

// program.parse();

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
//   prompt: null
// })

// rl.prompt();

// rl.on('line', () => {
// })
puter.auth.getUser(user => console.log(user));
