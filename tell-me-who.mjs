const fs = require('fs');
const path = require('path');

const directoryPath = process.argv[2];

if (!directoryPath) {
    console.error('Please provide a directory path as an argument');
    process.exit(1);
}

fs.readdir(directoryPath, (err, files) => {
    if (err) {
        console.error(`Error reading directory: ${err}`);
        process.exit(1);
    }

    const guests = [];

    files.forEach((file) => {
        const filePath = path.join(directoryPath, file);
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const guest = JSON.parse(fileContent);
        guests.push(guest);
    });

    guests.sort((a, b) => {
        if (a.lastname < b.lastname) return -1;
        if (a.lastname > b.lastname) return 1;
        if (a.firstname < b.firstname) return -1;
        if (a.firstname > b.firstname) return 1;
        return 0;
    });

    guests.forEach((guest, index) => {
        console.log(`${index + 1}. ${guest.lastname} ${guest.firstname}`);
    });
});