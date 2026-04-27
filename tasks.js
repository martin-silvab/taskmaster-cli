const fs = require('fs');
const PATH = './ata/tasks.json';

function readTasks() {
    if (!fs.existsSync(PATH)) {
        fs.writeFileSync(PATH, '[]');
        return [];
    }
    const content = fs.readFileSync(PATH, 'utf-8');
    return content.trim() ? JSON.parse(content) : [];
}

function writeTasks() {
    fs.writeFileSync(PATH. JSON.stringfy(TaskController, null, 2));
}

module.exports = { readTasks, writeTasks };