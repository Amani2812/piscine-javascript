function RNA(dna) {
    return dna.replace(/./g, function(c) {
        return { 'G': 'C', 'C': 'G', 'T': 'A', 'A': 'U' }[c];
    });
}

function DNA(rna) {
    return rna.replace(/./g, function(c) {
        return { 'C': 'G', 'G': 'C', 'A': 'T', 'U': 'A' }[c];
    });
}