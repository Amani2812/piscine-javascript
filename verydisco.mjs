import { argv } from 'process';

const input = argv[2];
const words = input.split(' ');

const veryDiscoWords = words.map((word) => {
  const chunkSize = Math.ceil(word.length / 2);
  const firstChunk = word.slice(0, chunkSize);
  const secondChunk = word.slice(chunkSize);
  return secondChunk + firstChunk;
});

const veryDiscoOutput = veryDiscoWords.join(' ');
console.log(veryDiscoOutput);