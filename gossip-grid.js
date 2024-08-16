import { gossips } from './gossip-grid.data.js'

export function grid() {
  // Create the ranges div
  const rangesDiv = document.createElement('div')
  rangesDiv.className = 'ranges'

  // Create the width range input
  const widthRange = document.createElement('input')
  widthRange.className = 'range'
  widthRange.id = 'width'
  widthRange.type = 'range'
  widthRange.min = '200'
  widthRange.max = '800'
  widthRange.value = '400' // default value
  widthRange.addEventListener('input', function () {
    const gossips = document.querySelectorAll('.gossip')
    gossips.forEach(e => {
      e.style.width = widthRange.value + 'px'
    })
  })
  rangesDiv.appendChild(widthRange)

  // Create the font size range input
  const fontSizeRange = document.createElement('input')
  fontSizeRange.className = 'range'
  fontSizeRange.id = 'fontSize'
  fontSizeRange.type = 'range'
  fontSizeRange.min = '20'
  fontSizeRange.max = '40'
  fontSizeRange.value = '30' // default value
  fontSizeRange.addEventListener('input', function () {
    const gossips = document.querySelectorAll('.gossip')
    gossips.forEach(e => {
      e.style.fontSize = fontSizeRange.value + 'px'
    })
  })
  rangesDiv.appendChild(fontSizeRange)

  // Create the background range input
  const backgroundRange = document.createElement('input')
  backgroundRange.className = 'range'
  backgroundRange.id = 'background'
  backgroundRange.type = 'range'
  backgroundRange.min = '20'
  backgroundRange.max = '75'
  backgroundRange.value = '50' // default value
  backgroundRange.addEventListener('input', function () {
    const gossips = document.querySelectorAll('.gossip')
    gossips.forEach(e => {
      e.style.background = `hsl(280, 50%, ${backgroundRange.value}%)`
    })
  })
  rangesDiv.appendChild(backgroundRange)

  document.body.appendChild(rangesDiv)

  // Create the form for new gossips
  const newGossipForm = document.createElement('div')
  newGossipForm.className = 'gossip'
  const textarea = document.createElement('textarea')
  textarea.placeholder = 'Got a gossip to share?'
  newGossipForm.appendChild(textarea)
  const button = document.createElement('button')
  button.textContent = 'Share gossip!'
  newGossipForm.appendChild(button)
  button.addEventListener('click', function (event) {
    const val = textarea.value
    const newGossip = document.createElement('div')
    newGossip.className = 'gossip'
    newGossip.textContent = val
    document.body.appendChild(newGossip)
    textarea.value = ''
    event.preventDefault()
  })
  document.body.appendChild(newGossipForm)

  // Add the existing gossips
  gossips.forEach((gossip, index) => {
    if (index > 0) {
      const gossipDiv = document.createElement('div')
      gossipDiv.className = 'gossip'
      gossipDiv.textContent = gossip
      document.body.appendChild(gossipDiv)
    }
  })
}