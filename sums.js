function sums(n) {
    if (n < 2) return [];
    const partitions = [], current = [];

    const findPartitions = (start, remaining) => {
        if (remaining === 0) {
            partitions.push([...current]);
            return;
        }
        for (let i = start; i <= remaining; i++) {
            current.push(i);
            findPartitions(i, remaining - i);
            current.pop();
        }
    };

    findPartitions(1, n);

    return partitions.slice(0, -1);
}
