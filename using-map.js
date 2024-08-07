function citiesOnly(objects) {
    return objects.map(obj => obj.city);
}

function upperCasingStates(states) {
    return states.map(state => 
        state.split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ')
    );
}

function fahrenheitToCelsius(temperatures) {
    return temperatures.map(temp => 
        Math.floor((parseInt(temp) - 32) * 5 / 9).toString() + "°C"
    );
}

// Removes spaces from the temperature strings in an array of objects
function trimTemp(objects) {
    return objects.map(obj => {
        obj.temperature = obj.temperature.replace(/\s+/g, "");
        return obj;
    });
}

function tempForecasts(objects) {
    return objects.map(obj => {
        const formattedState = upperCasingStates([obj.state])[0];
        const formattedCity = upperCasingStates([obj.city])[0];
        const formattedTemperature = fahrenheitToCelsius([obj.temperature])[0];
        
        return `${formattedTemperature} in ${formattedCity}, ${formattedState}`;
    });
}
