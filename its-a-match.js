const normal = /hi/;
const begin = /^hi/;
const end = /hi$/;
const beginEnd = /^hi$/;
console.log(normal.test("hi"), normal.test("Hi"), normal.test("hi!"));