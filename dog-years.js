function dogYears(planet, ageInSeconds) {
    if (typeof planet !== 'string') {
        throw new Error('Planet must be a string');
    }

    if (ageInSeconds <= 0) {
        throw new Error('Age in seconds must be a positive number');
    }

    const planetConversionFactors = {
        'earth': 1.0,
        'mercury': 0.2408467,
        'venus': 0.61519726,
        'mars': 1.8808158,
        'jupiter': 11.862615,
        'saturn': 29.447498,
        'uranus': 84.016846,
        'neptune': 164.79132
    };

    if (!planetConversionFactors[planet.toLowerCase()]) {
        throw new Error('Invalid planet');
    }

    return ageInSeconds / 31536000 * planetConversionFactors[planet.toLowerCase()] * 7;
}