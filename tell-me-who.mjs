import fs from 'fs';
import path from 'path';

const directoryPath = './'; // default directory path

if (process.argv.length > 2) {
  directoryPath = process.argv[2];
}

fs.readdir(directoryPath, (err, files) => {
  if (err) {
    console.error(err);
    return;
  }

  const guests = [];

  files.forEach((file) => {
    if (path.extname(file) === '.json') {
      const filePath = path.join(directoryPath, file);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const guest = JSON.parse(fileContent);
      guests.push({ firstname: guest.firstname, lastname: guest.lastname });
    }
  });

  guests.sort((a, b) => {
    if (a.lastname.toLowerCase() < b.lastname.toLowerCase()) return -1;
    if (a.lastname.toLowerCase() > b.lastname.toLowerCase()) return 1;
    if (a.firstname.toLowerCase() < b.firstname.toLowerCase()) return -1;
    if (a.firstname.toLowerCase() > b.firstname.toLowerCase()) return 1;
    return 0;
  });

  guests.forEach((guest, index) => {
    console.log(`${index + 1}. ${guest.lastname} ${guest.firstname}`);
  });
});