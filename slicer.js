function slice(arr, start, end) {
    if (start < 0) {
      start = arr.length + start;
    }
    if (end === undefined) {
      end = arr.length;
    } else if (end < 0) {
      end = arr.length + end;
    }
    let result = [];
    for (let i = start; i < end; i++) {
      result.push(arr[i]);
    }
    if (typeof arr === 'string') {
      return result.join('');
    } else {
      return result;
    }
  }