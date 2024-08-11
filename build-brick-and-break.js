export function build(x) {
    let i = 1;
    const interval = setInterval(() => {
      const block = document.createElement('div');
      block.id = `brick-${i}`;
      block.innerHTML = i;
      if (i % 3 === 0) block.dataset.foundation = true;
      document.body.append(block);
      if (i === x) clearInterval(interval);
      i++;
    }, 100);
  }
  
  export function repair(...repairs) {
    repairs.forEach((id) => {
      const elem = document.getElementById(id);
      const n = id.replace('brick-', '');
      elem.setAttribute('data-repaired', n % 3 === 2 ? 'in progress' : 'true');
      elem.innerHTML = n;
    });
  }
  
  export function destroy() {
    const elements = document.querySelectorAll('div[id^="brick"]');
    elements[elements.length - 1].remove();
  }