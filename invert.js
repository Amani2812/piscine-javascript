function invert(obj) {
    if (typeof obj === 'object') {
      if (Array.isArray(obj)) {
        return obj.map(invert);
      } else {
        return Object.entries(obj).reduce((acc, [key, value]) => {
          acc[value] = key;
          return acc;
        }, {});
      }
    } else {
      return obj;
    }
  }