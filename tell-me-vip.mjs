import { promises as fs } from 'fs';
import path from 'path';

async function processGuests(baseDir) {
  const jsonFilePath = path.join(baseDir, 'guests.json');
  const outputFilePath = path.join(baseDir, 'vip.txt');

  try {
    // Check if the guests.json file exists
    if (!(await fs.exists(jsonFilePath))) {
      return '';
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

    return formattedGuests;
  } catch (error) {
    console.error('Error processing guests:', error);
    return '';
  }
}

export default processGuests;
