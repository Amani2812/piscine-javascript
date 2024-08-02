function getURL(dataSet) {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return dataSet.match(urlRegex);
}

function greedyQuery(dataSet) {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = dataSet.match(urlRegex);
    const result = [];
    for (const url of urls) {
        const queryParamRegex = /\?(.+)$/;
        const match = url.match(queryParamRegex);
        if (match) {
            const queryParams = match[1].split('&');
            if (queryParams.length >= 3) {
                result.push(url);
            }
        }
    }
    return result;
}

function notSoGreedy(dataSet) {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = dataSet.match(urlRegex);
    const result = [];
    for (const url of urls) {
        const queryParamRegex = /\?(.+)$/;
        const match = url.match(queryParamRegex);
        if (match) {
            const queryParams = match[1].split('&');
            if (queryParams.length >= 2 && queryParams.length <= 3) {
                result.push(url);
            }
        }
    }
    return result;
}
console.log(getURL("https://www.google.com https://www.facebook.com https://www.twitter.com https://www.google.com https://www.facebook.com https://www.twitter.com"));
console.log(greedyQuery("https://www.google.com https://www.facebook.com https://www.twitter.com https://www.google.com https://www.facebook.com https://www.twitter.com"));
console.log(notSoGreedy("https://www.google.com https://www.facebook.com https://www.twitter.com https://www.google.com https://www.facebook.com https://www.twitter.com"));
