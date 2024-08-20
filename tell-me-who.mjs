import fs from 'fs';
import path from 'path';

function extractName(fileName) {
    const [lastName, firstNameWithExt] = fileName.split('_');
    const firstName = firstNameWithExt.split('.')[0];
    return { lastName, firstName };
}

async function listGuests(dirPath) {
    try {
        const files = await fs.promises.readdir(dirPath);
        const guests = files.map(file => extractName(file));

        // Sort guests first by last name, then by first name
        guests.sort((a, b) => {
            if (a.lastName.toLowerCase() < b.lastName.toLowerCase()) return -1;
            if (a.lastName.toLowerCase() > b.lastName.toLowerCase()) return 1;
            if (a.firstName.toLowerCase() < b.firstName.toLowerCase()) return -1;
            if (a.firstName.toLowerCase() > b.firstName.toLowerCase()) return 1;
            return 0;
        });

        guests.forEach((guest, index) => {
            console.log(`${index + 1}. ${guest.lastName} ${guest.firstName}`);
        });
    } catch (err) {
        console.error('Error reading directory:', err);
    }
}

const dirPath = process.argv[2];
if (!dirPath) {
    console.error('Please provide a directory path as an argument.');
    process.exit(1);
}

listGuests(dirPath);
