const fs = require('fs');
const path = require('path');

async function main() {
  try {
    const data = await
    fs.promises.readFile(path.join(__dirname, 'invitations.json'), 'utf8');
    const invitations = JSON.parse(data);

    const vipGuests = invitations.filter(guest => guest.rsvp === 'YES');
    vipGuests.sort((a, b) => a.lastName.localeCompare(b.lastName))
    const vipList= vipGuests.map((guest, index) => `${index + 1}. ${guest.lastName} ${guest.firstName}`).join('\n');
    await
    fs.promises.writeFile(path.join(__dirname, 'vip.txt'), vipList);

    console.log('Vip list created successfully');
    } catch (error) {
    console.error('Error processing invitations:', error);
  }
}
main();