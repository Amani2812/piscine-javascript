const findExpression = num => {
    for (let i = 0; i < 100000; i++) {
        let cpy = 1, seq = "1";
        while (cpy < num) seq += Math.random() < 0.5 ? (cpy += 4, " add4") : (cpy *= 2, " mul2");
        if (cpy === num) return seq;
    }
    return undefined;
};