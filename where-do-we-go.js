function explore(data) {
    const page = document.createElement("div");
    page.className = "explore-page";
  
    data.sort((a, b) => b.latitude - a.latitude); // sort places from north to south
  
    data.forEach((place) => {
      const section = document.createElement("section");
      section.style.backgroundImage = `url(./where-do-we-go_images/${place.name}.jpg)`;
      section.className = "place";
  
      const locationIndicator = document.createElement("a");
      locationIndicator.className = "location";
      locationIndicator.href = `https://www.google.com/maps/@?api=1&map_action=map&center=${place.latitude},${place.longitude}`;
      locationIndicator.target = "_blank";
      locationIndicator.textContent = `${place.name}\n${place.latitude}, ${place.longitude}`;
      locationIndicator.style.color = place.color;
  
      const compass = document.createElement("div");
      compass.className = "direction";
  
      section.appendChild(locationIndicator);
      section.appendChild(compass);
      page.appendChild(section);
    });
  
    document.body.appendChild(page);
  
    let currentPlaceIndex = 0;
    let scrollDirection = null;
  
    window.addEventListener("scroll", () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      const sections = page.querySelectorAll("section");
      const currentSection = sections[currentPlaceIndex];
  
      if (scrollPosition > currentSection.offsetTop && scrollPosition < currentSection.offsetTop + currentSection.offsetHeight) {
        // update location indicator and compass
        const locationIndicator = currentSection.querySelector(".location");
        locationIndicator.textContent = `${data[currentPlaceIndex].name}\n${data[currentPlaceIndex].latitude}, ${data[currentPlaceIndex].longitude}`;
        locationIndicator.style.color = data[currentPlaceIndex].color;
  
        const compass = currentSection.querySelector(".direction");
        if (scrollDirection === "up") {
          compass.textContent = "N";
        } else if (scrollDirection === "down") {
          compass.textContent = "S";
        }
      } else if (scrollPosition > currentSection.offsetTop + currentSection.offsetHeight) {
        currentPlaceIndex++;
        scrollDirection = "down";
      } else if (scrollPosition < currentSection.offsetTop) {
        currentPlaceIndex--;
        scrollDirection = "up";
      }
    });
  }  
  explore(data);