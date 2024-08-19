import { argv } from 'process';
import fs from 'fs';

const filename = argv[2];
const fileContent = fs.readFileSync(filename, 'utf8');
const words = fileContent.split(' ');
const veryDiscoReversoWords = words.map((word) => {
  const chunkSize = Math.floor(word.length / 2);
  const firstChunk = word.slice(0, chunkSize);
  const secondChunk = word.slice(chunkSize);
  return secondChunk + firstChunk;
});

const veryDiscoReversoOutput = veryDiscoReversoWords.join(' ');
console.log(veryDiscoReversoOutput);