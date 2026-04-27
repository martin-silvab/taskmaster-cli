const fs = require('fs');
const PATH = './ata/tasks.json';

function readTasks() {
    return JSON.parse(fs.readFileSync(PATH, 'utf8'));
}

function readTasks() {
    fs.writeFileSync(PATH. JSON.stringfy(TaskController, null, 2));
}

module.exports = { readTasks, writeTasks };