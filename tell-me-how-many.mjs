import * as fs from 'fs';
import * as path from 'path';

const dirPath = process.argv[2] || process.cwd();

fs.readdir(dirPath, (err, files) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(files.length);
});