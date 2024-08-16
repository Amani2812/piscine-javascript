import { gossips } from './data.js'

export function grid() {
    // Create the ranges div
    let rangesDiv = document.createElement('div')
    rangesDiv.className = 'ranges'

    // Create the width range input
    let widthRange = document.createElement('input')
    widthRange.className = 'range'
    widthRange.id = 'width'
    widthRange.type = 'range'
    widthRange.min = '200'
    widthRange.max = '800'
    widthRange.value = '400' // default value
    widthRange.addEventListener('input', function () {
        let gossips = document.querySelectorAll('.gossip')
        gossips.forEach(e => {
            e.style.width = widthRange.value + 'px'
        })
    })
    rangesDiv.appendChild(widthRange)

    // Create the font size range input
    let fontSizeRange = document.createElement('input')
    fontSizeRange.className = 'range'
    fontSizeRange.id = 'fontSize'
    fontSizeRange.type = 'range'
    fontSizeRange.min = '20'
    fontSizeRange.max = '40'
    fontSizeRange.value = '30' // default value
    fontSizeRange.addEventListener('input', function () {
        let gossips = document.querySelectorAll('.gossip')
        gossips.forEach(e => {
            e.style.fontSize = fontSizeRange.value + 'px'
        })
    })
    rangesDiv.appendChild(fontSizeRange)

    // Create the background range input
    let backgroundRange = document.createElement('input')
    backgroundRange.className = 'range'
    backgroundRange.id = 'background'
    backgroundRange.type = 'range'
    backgroundRange.min = '20'
    backgroundRange.max = '75'
    backgroundRange.value = '50' // default value
    backgroundRange.addEventListener('input', function () {
        let gossips = document.querySelectorAll('.gossip')
        gossips.forEach(e => {
            e.style.background = "hsl(280, 50%," + backgroundRange.value + "%)"
        })
    })
    rangesDiv.appendChild(backgroundRange)

    document.body.appendChild(rangesDiv)

    // Create the first gossip card as a form
    let firstGossip = document.createElement('div')
    firstGossip.className = "gossip"
    let textarea = document.createElement("textarea")
    textarea.setAttribute("placeholder", "Got a gossip to share?")
    firstGossip.appendChild(textarea)
    let button = document.createElement("button")
    button.innerHTML = "Share gossip!"
    firstGossip.appendChild(button)
    button.addEventListener("click", function (event) {
        let val = textarea.value
        let newGossip = document.createElement('div')
        newGossip.className = "gossip"
        newGossip.textContent = val
        document.body.insertBefore(newGossip, document.querySelectorAll('.gossip')[1])
        textarea.value = ""
        event.preventDefault()
    })
    document.body.appendChild(firstGossip)

    // Add the rest of the gossips
    gossips.forEach((gossip, index) => {
        if (index > 0) {
            let gossipDiv = document.createElement('div')
            gossipDiv.className = "gossip"
            gossipDiv.textContent = gossip
            document.body.appendChild(gossipDiv)
        }
    })
}