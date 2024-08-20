import * as fs from 'fs';
import * as path from 'path';

const dirPath = process.argv[2];

if (!dirPath) {
  console.error('Please provide a directory path as an argument');
  process.exit(1);
}

fs.readdir(dirPath, (err, files) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }

  const guests = files
    .filter(file => file.endsWith('.txt'))
    .map(file => {
      const filePath = path.join(dirPath, file);
      const content = fs.readFileSync(filePath, 'utf8');
      const [lastname, firstname] = content.trim().split(' ');
      return `${lastname} ${firstname}`;
    })
    .sort((a, b) => a.localeCompare(b));

  const result = guests.map((guest, index) => `${index + 1}. ${guest}`).join('\n');
  console.log(result);
});