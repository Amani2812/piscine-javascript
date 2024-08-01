function slice(arr, start, end) {
    if (typeof arr === 'string') {
      return arr.substring(start, end);
    } else if (Array.isArray(arr)) {
      return arr.slice(start, end);
    }
  }