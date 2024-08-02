function get(src, path) {
    return path.split('.').reduce((obj, key) => obj && obj[key], src);
}