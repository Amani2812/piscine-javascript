import fs from 'fs';
import path from 'path';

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

  const promises = files.map((file) => {
    const filePath = path.join(dirPath, file);
    return fs.promises.readFile(filePath, 'utf8');
  });

  Promise.all(promises).then((contents) => {
    const guests = contents.map((content) => {
      const [fullname] = content.trim().split('\n');
      const [lastname, firstname] = fullname.split(' ');
      return `${lastname} ${firstname}`;
    }).sort();

    guests.forEach((guest, index) => {
      console.log(`${index + 1}. ${guest}`);
    });
  }).catch((err) => {
    console.error(err);
  });
});