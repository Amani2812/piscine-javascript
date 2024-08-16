function debounce (func, [wait=0], [options={}]){
    let timeoutId;
    return function(...args){
        const context = this;
        const later = function(){
            timeoutId = null;
            func.apply(context, args);
            };
            const callNow = options.leading === false? false : true;
            clearTimeout(timeoutId);
            timeoutId = setTimeout(later, wait);
            if(callNow && !timeoutId) func.apply(context, args);
            };
}
function opDebounce