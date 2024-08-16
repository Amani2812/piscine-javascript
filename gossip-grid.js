function grid() {
    const gossipGrid = document.createElement('div');
    gossipGrid.className = 'gossip-grid';
  
    const form = document.createElement('form');
    form.className = 'gossip';
    const textarea = document.createElement('textarea');
    const submitButton = document.createElement('button');
    submitButton.textContent = 'Share gossip!';
    form.appendChild(textarea);
    form.appendChild(submitButton);
    gossipGrid.appendChild(form);
  
    const ranges = document.createElement('div');
    ranges.className = 'ranges';
    const widthRange = document.createElement('input');
    widthRange.type = 'range';
    widthRange.id = 'width';
    widthRange.min = 200;
    widthRange.max = 800;
    const fontSizeRange = document.createElement('input');
    fontSizeRange.type = 'range';
    fontSizeRange.id = 'fontSize';
    fontSizeRange.min = 20;
    fontSizeRange.max = 40;
    const backgroundRange = document.createElement('input');
    backgroundRange.type = 'range';
    backgroundRange.id = 'background';
    backgroundRange.min = 20;
    backgroundRange.max = 75;
    ranges.appendChild(widthRange);
    ranges.appendChild(fontSizeRange);
    ranges.appendChild(backgroundRange);
    gossipGrid.appendChild(ranges);
  
    const gossipCards = gossips.map((gossip) => {
      const card = document.createElement('div');
      card.className = 'gossip';
      card.textContent = gossip;
      return card;
    });
    gossipCards.forEach((card) => gossipGrid.appendChild(card));
  
    return gossipGrid;
  }