const fs = require('fs');

fs.readFile('fighter_data.csv', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }

    // Process the CSV data here
    const lines = data.split('\n');
    lines.forEach((line) => {
        line = line.split(',');
        const name = line[0];
        console.log(name);
    })
});