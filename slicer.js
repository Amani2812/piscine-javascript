function slicer(){
    let arr = [1, 2, 3, 4, 5,
        6, 7, 8, 9, 10,
        11, 12, 13, 14, 15];
        let newArr = [];
        for (let i = 0; i < arr.length; i++) {
            if (i % 3 === 0) {
                newArr.push(arr[i]);
                }
                }
                console.log(newArr)
}