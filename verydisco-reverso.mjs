import { argv } from 'process';
import fs from 'fs';

const filename = argv[2];
const fileContent = fs.readFileSync(filename, 'utf8');
const words = fileContent.split(' ');
const discoReversoWords = words.map((word) => {
  const chunkSize = Math.ceil(word.length / 2);
  const firstChunk = word.slice(0, chunkSize);
  const secondChunk = word.slice(chunkSize);
  return secondChunk + firstChunk;
});

const discoReversoOutput = discoReversoWords.join(' ');
console.log(discoReversoOutput);