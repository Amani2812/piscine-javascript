function getURL(dataSet) {
    const urlPattern = /https?:\/\/[^\s/$.?#].[^\s]*/g;
    const urls = dataSet.match(urlPattern);
    return urls || [];
}
function greedyQuery(dataSet) {
    const urls = getURL(dataSet);
    return urls.filter(url => {
        const queryString = url.split('?')[1];
        if (!queryString) {
            return false; 
        }
        const queryParams = queryString.split('&');
        return queryParams.length >= 3;
    });
}
function notSoGreedy(dataSet) {
    return (dataSet.match(/https?:\/\/[^\s]+/g) || []).filter(url => {
        const numParams = (new URL(url)).searchParams.entries();
        return Array.from(numParams).length >= 2 && Array.from(numParams).length <= 3;
    });
}
console.log(greedyQuery("https://example.com?param1=value1&param2=value2&param3=value3"));
console.log(notSoGreedy("https://example.com?param1=value1&param2=value2&param3=value3"));
console.log(notSoGreedy("https://example.com?param1=value1&param2=value2"));
