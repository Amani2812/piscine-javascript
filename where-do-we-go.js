export const explore = () => {
    const sortedPlaces = sort()
    const body = document.body

    sortedPlaces.map(place => {
        const placeSection = document.createElement('section')
        const city = place.name.split(',')[0].toLowerCase().replaceAll(' ', '-')
        placeSection.style.background = `url('./where-do-we-go_images/${city}.jpg')`
        body.append(placeSection)
    })

    const locationIndicator = document.createElement('a')
    locationIndicator.classList.add('location')
    locationIndicator.textContent = `${sortedPlaces[0].name}\n${sortedPlaces[0].coordinates}`
    // let urlCoordinates = sortedPlaces[0].coordinates.replaceAll(`"`, "%22")
    // urlCoordinates = urlCoordinates.replaceAll(` `, `%20`)
    locationIndicator.href = `https://www.google.com/maps/place/${sortedPlaces[0].coordinates}`
    locationIndicator.style.color = sortedPlaces[0].color
    body.append(locationIndicator)

    const compass = document.createElement('div')
    compass.classList.add('direction')
    body.append(compass)
    let oldScroll = 0
    let newScroll = 0

    document.addEventListener("scroll", function() {
        newScroll = window.scrollY;
        newScroll > oldScroll? compass.textContent = "S": compass.textContent = "N"
        let index = Math.round(window.scrollY / window.innerHeight)
        // urlCoordinates = sortedPlaces[index].coordinates.replaceAll(`"`, "%22")
        // urlCoordinates = sortedPlaces[index].coordinates.replaceAll(` `, `+`)
        locationIndicator.href = `https://www.google.com/maps/place/${sortedPlaces[index].coordinates}`
        locationIndicator.target = "_blank"
        locationIndicator.style.color = sortedPlaces[index].color
        locationIndicator.textContent = `${sortedPlaces[index].name}\n${sortedPlaces[index].coordinates}`
        oldScroll = window.scrollY;
    })
}

const sort = () => {
    const northPlaces = places.filter(place => place.coordinates.includes("N"))
    const southPlaces = places.filter(place => place.coordinates.includes("S"))
    northPlaces.sort((a, b) => {
        if (a.coordinates > b.coordinates) return -1
        if (b.coordinates > a.coordinates) return 1   
    })
    southPlaces.sort((b, a) => {
        if (a.coordinates > b.coordinates) return -1
        if (b.coordinates > a.coordinates) return 1   
    })
    return northPlaces.concat(southPlaces)
}