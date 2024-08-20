import { promises as fs } from 'fs';
import path from 'path';

// Path to the JSON file containing guest data
const jsonFilePath = path.join(process.cwd(), 'guests.json'); 

// Path to the output text file
const outputFilePath = path.join(process.cwd(), 'vip.txt');

// Function to read JSON file, filter, sort, and write to output file
async function processGuests() {
    try {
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

// Execute the function
processGuests();

