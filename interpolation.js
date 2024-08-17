function interpolation({step, start, end, callback, duration}) {
    let i = 0;
    const interval = duration / step;
    const timer = setInterval(() => {
      callback([(end - start) / step * i + start, interval * (i + 1)]);
      i++ === step && clearInterval(timer);
    }, interval);
  }