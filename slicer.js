function slice(arr, start, nth) {
    return arr.slice(start, start + nth);
    // return arr.slice(start).filter((element, index) => index % nth === 0);
  }
//   let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
//   console.log(slice(arr, 0, 3));