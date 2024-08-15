function reduceKeys(obj, callback, initialValue = '') {
    let accumulator = initialValue;
    let isFirst = true;
    for (const key in obj) {
      if (isFirst) {
        accumulator = key;
        isFirst = false;
      } else {
        accumulator = callback(accumulator, key);
      }
    }
    return accumulator;
  }
  
  function filterKeys(obj, callback) {
    const result = {};
    for (const key in obj) {
      if (callback(key)) {
        result[key] = obj[key];
      }
    }
    return result;
  }

  function mapKeys(obj, callback) {
    const result = {};
    for (const key in obj) {
      result[callback(key)] = obj[key];
    }
    return result;
  }