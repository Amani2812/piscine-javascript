const findExpression = num => {
    for (let i = 0; i < 100000; i++) {
        let cpy = 1, seq = "1";
        while (cpy < num) {
            if (Math.random() < 0.5) {
                cpy += 4;
                seq += " add4";
            } else {
                cpy *= 2;
                seq += " mul2";
            }
        }
        if (cpy === num && seq.includes("add4") && seq.includes("mul2") && !/[5-9]/.test(seq)) return seq;
    }
    return undefined;
};