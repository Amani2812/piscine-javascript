const clone1 = JSON.parse(JSON.stringify(person));
const clone2 = JSON.parse(JSON.stringify(person));
const samePerson = person;
person.age += 1;
person.country = 'FR';
console.log("Original person:", person);
console.log("Clone1:", clone1);
console.log("Clone2:", clone2);
console.log("SamePerson:", samePerson);
