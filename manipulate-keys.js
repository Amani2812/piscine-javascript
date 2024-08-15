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
  
  function reduceKeys(obj, callback, initialValue = '') {
    let accumulator = initialValue;
    for (const key in obj) {
      accumulator = callback(accumulator, key);
    }
    return accumulator;
  }