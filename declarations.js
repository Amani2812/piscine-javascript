const escapeStr = "` \\ / \" '";
const arr = Object.freeze([4, '2']);
const obj = Object.freeze({
  str: "ombre hair",
  num: 99,
  bool: true,
  undef: undefined
});
const nested = Object.freeze({
  arr: Object.freeze([4, undefined, '2']),
  obj: Object.freeze({
    str: "hello",
    num: 21,
    bool: true
  })
});
Object.freeze(nested);
console.log(escapeStr);
console.log(arr);
console.log(obj);
console.log(nested);