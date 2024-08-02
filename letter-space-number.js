function letterSpaceNumber(str) {
    const regex = /([a-zA-Z]) ([0-9])(?!\w)/g;
    const matches = [];
    let match;
    while ((match = regex.exec(str)) !== null) {
      matches.push(match[0]);
    }
    return matches;
  }
console.log(letterSpaceNumber("Hello 1 World 2"));