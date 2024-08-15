function filterValues(obj, callback) {
    const result = {};
    for (const key in obj) {
      if (callback(obj[key])) {
        result[key] = obj[key];
      }
    }
    return result;
  }
  
  function mapValues(obj, callback) {
    const result = {};
    for (const key in obj) {
      result[key] = callback(obj[key]);
    }
    return result;
  }
  
  function reduceValues(obj, callback, initialValue = 0) {
    let accumulator = initialValue;
    for (const key in obj) {
      accumulator = callback(accumulator, obj[key]);
    }
    return accumulator;
  }