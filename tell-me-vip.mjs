import fs from 'fs';
import path from 'path';

// Function to extract guest information and check if they are a VIP
async function extractAndCheckVIP(filePath) {
    try {
        const data = await fs.promises.readFile(filePath, 'utf8');
        const guest = JSON.parse(data);

        if (guest.response === 'YES') {
            const [firstName, lastName] = guest.name.split(' ');
            return { lastName, firstName };
        }
        return null;
    } catch (error) {
        console.error(`Error reading or parsing file ${filePath}:`, error);
        return null;
    }
}

async function listVIPs(dirPath) {
    try {
        if (!fs.existsSync(dirPath)) {
            throw new Error(`Directory does not exist: ${dirPath}`);
        }

        const files = await fs.promises.readdir(dirPath);
        if (files.length === 0) {
            console.log('No files found in directory.');
            await fs.promises.writeFile(path.join(dirPath, 'vip.txt'), '');
            return;
        }

        const guestsPromises = files.map(async file => {
            const filePath = path.join(dirPath, file);
            return extractAndCheckVIP(filePath);
        });

        const guests = (await Promise.all(guestsPromises)).filter(Boolean);

        // Sort guests by last name first, then by first name
        guests.sort((a, b) => {
            const lastNameComparison = a.lastName.localeCompare(b.lastName);
            if (lastNameComparison !== 0) return lastNameComparison;
            return a.firstName.localeCompare(b.firstName);
        });

        // Format the list
        const vipList = guests.map((guest, index) => `${index + 1}. ${guest.lastName} ${guest.firstName}`).join('\n');

        // Save the VIP list to vip.txt
        const outputPath = path.join(dirPath, 'vip.txt');
        await fs.promises.writeFile(outputPath, vipList);

        console.log('VIP list saved to vip.txt');
    } catch (err) {
        console.error('Error processing directory:', err);
    }
}

const dirPath = process.argv[2];
if (!dirPath) {
    console.error('Please provide a directory path as an argument.');
    process.exit(1);
}

listVIPs(dirPath);
