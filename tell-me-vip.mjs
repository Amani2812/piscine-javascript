import { promises as fs } from 'fs';
import path from 'path';

// Determine the paths for the JSON file and output file
const getPaths = (baseDir) => ({
    jsonFilePath: path.join(baseDir, 'guests.json'),
    outputFilePath: path.join(baseDir, 'vip.txt'),
});

// Function to read JSON file, filter, sort, and write to output file
async function processGuests(baseDir) {
    const { jsonFilePath, outputFilePath } = getPaths(baseDir);

    try {
        // Ensure the directory exists
        await fs.mkdir(baseDir, { recursive: true });

        // Create the vip.txt file if it doesn't exist
        if (!(await fs.exists(outputFilePath))) {
            await fs.writeFile(outputFilePath, '', 'utf-8');
        }

        // Check if the guests.json file exists
        if (!(await fs.exists(jsonFilePath))) {
            console.error(`Error: guests.json file not found in ${baseDir}`);
            return;
        }

        // Read the JSON file
        const data = await fs.readFile(jsonFilePath, 'utf-8');
        const guests = JSON.parse(data);

        // Filter guests who answered 'YES'
        const vipGuests = guests.filter(guest => guest.response === 'YES');

        // Sort guests alphabetically by Lastname, Firstname
        vipGuests.sort((a, b) => {
            const nameA = `${a.lastname} ${a.firstname}`.toLowerCase();
            const nameB = `${b.lastname} ${b.firstname}`.toLowerCase();
            return nameA.localeCompare(nameB);
        });

        // Format the output
        const formattedGuests = vipGuests.map((guest, index) => 
            `${index + 1}. ${guest.lastname} ${guest.firstname}`
        ).join('\n');

        // Write to output file
        await fs.writeFile(outputFilePath, formattedGuests, 'utf-8');

        console.log('VIP guest list has been successfully written to vip.txt');
    } catch (error) {
        console.error('Error processing guests:', error);
    }
}

// Run the function with a base directory
const baseDir = process.cwd(); // Default to current working directory
processGuests(baseDir);
