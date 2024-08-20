import fs from 'fs';
import path from 'path';

function extractName(fileName) {
    const [lastName, firstNameWithExt] = fileName.split('_');
    const firstName = firstNameWithExt.split('.')[0];
    return {
        lastName,
        firstName
    };
}

async function listGuests(dirPath) {
    try {
        const files = await fs.promises.readdir(dirPath);
        const guests = files.map(file => {
            const { lastName, firstName } = extractName(file);
            return { lastName, firstName };
        });

        guests.sort((a, b) => {
            const lastNameComparison = a.lastName.localeCompare(b.lastName, undefined, { sensitivity: 'base' });
            if (lastNameComparison !== 0) return lastNameComparison;
            return a.firstName.localeCompare(b.firstName, undefined, { sensitivity: 'base' });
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