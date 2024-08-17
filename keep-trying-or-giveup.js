const retry = (count, cb) => {
    let i = 0;
    return async (...args) => {
      try {
        return await cb(...args).catch(err => { throw err; });
      } catch (err) {
        if (i++ >= count) throw err;
        return await retry(count, cb)(...args);
      }
    };
  };

  const timeout = (delay, cb) => {
    return async (...args) => {
      const timer = new Promise(resolve => setTimeout(() => resolve(new Error('timeout')), delay));
      return Promise.race([cb(...args), timer]).then(value => {
        if (Object.entries(value).length) return value;
        throw value;
      });
    };
  };