import { promises as fs } from 'fs';
import path from 'path';

async function processGuests(baseDir) {
  const jsonFilePath = path.join(baseDir, 'guests.json');
  const outputFilePath = path.join(baseDir, 'vip.txt');

  try {
    if (!(await fs.exists(jsonFilePath))) return '';

    const data = await fs.readFile(jsonFilePath, 'utf-8');
    const guests = JSON.parse(data);

    const vipGuests = guests.filter(guest => guest.response === 'YES');

    vipGuests.sort((a, b) => {
      const nameA = `${a.lastname} ${a.firstname}`.toLowerCase();
      const nameB = `${b.lastname} ${b.firstname}`.toLowerCase();
      return nameA.localeCompare(nameB);
    });

    const formattedGuests = vipGuests.map((guest, index) => 
      `${index + 1}. ${guest.lastname} ${guest.firstname}`
    ).join('\n');

    await fs.writeFile(outputFilePath, formattedGuests, 'utf-8');

    return formattedGuests;
  } catch (error) {
    console.error('Error processing guests:', error);
    return '';
  }
}

export default processGuests;