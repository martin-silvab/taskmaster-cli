const { readTasks } = require('./tasks');
const [,, cmd] = process.argv;

if (!cmd) {
    console.log('Task Master CLI - usa: node inde.js <comando>');
}