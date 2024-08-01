function slicer(arr) {
    let newArr = arr.slice(0, arr.length).filter((element, index) => index % 3 === 0);
    return newArr;
  }
  
  let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  console.log(slicer(arr));