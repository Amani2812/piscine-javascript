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
        // Ensure the directory exists
        if (!fs.existsSync(dirPath)) {
            throw new Error(`Directory does not exist: ${dirPath}`);
        }

        // Read all files in the directory
        const files = await fs.promises.readdir(dirPath);
        const guestsPromises = files.map(async file => {
            const filePath = path.join(dirPath, file);
            return extractAndCheckVIP(filePath);
        });

        // Filter out non-VIP guests and sort
        const guests = (await Promise.all(guestsPromises)).filter(Boolean);
        guests.sort((a, b) => {
            const lastNameComparison = a.lastName.localeCompare(b.lastName);
            if (lastNameComparison !== 0) return lastNameComparison;
            return a.firstName.localeCompare(b.firstName);
        });

        // Format the list
        const vipList = guests.map((guest, index) => `${index + 1}. ${guest.lastName} ${guest.firstName}`).join('\n');

        // Save the VIP list to vip.txt (ensure file is created even if empty)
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
