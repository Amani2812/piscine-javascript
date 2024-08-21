import places from "./where-do-we-go.data.js";

function explore() {
  places.sort((a, b) => b.latitude - a.latitude); 
  const container = document.getElementById("container");

  places.forEach((place, index) => {
    const section = document.createElement("section");
    section.style.backgroundImage = `url("./where-do-we-go_images/${place.name}.jpg")`;
    section.style.backgroundSize = "cover";
    section.style.backgroundRepeat = "no-repeat";
    section.style.backgroundPosition = "center";
    section.style.position = "relative";
    section.style.height = "100vh";

    const locationIndicator = document.createElement("a");
    locationIndicator.className = "location";
    locationIndicator.href = `https://www.google.com/maps/search/?api=1&query=${place.latitude},${place.longitude}`;
    locationIndicator.target = "_blank";
    locationIndicator.style.position = "absolute";
    locationIndicator.style.top = "50%";
    locationIndicator.style.left = "50%";
    locationIndicator.style.transform = "translate(-50%, -50%)";
    locationIndicator.style.textAlign = "center";
    locationIndicator.style.color = place.color;
    locationIndicator.textContent = `${place.name}\n${place.latitude}, ${place.longitude}`;

    const compassIndicator = document.createElement("div");
    compassIndicator.className = "direction";
    compassIndicator.style.position = "absolute";
    compassIndicator.style.bottom = "10%";
    compassIndicator.style.left = "50%";
    compassIndicator.style.transform = "translateX(-50%)";
    compassIndicator.style.fontSize = "3em";
    compassIndicator.style.fontWeight = "bold";
    compassIndicator.textContent = "N";

    section.appendChild(locationIndicator);
    section.appendChild(compassIndicator);
    container.appendChild(section);
  });

  let prevScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const sections = document.querySelectorAll("section");

    sections.forEach((section, index) => {
      const sectionHeight = section.offsetHeight;

      if (scrollY + window.innerHeight / 2 >= section.offsetTop && scrollY + window.innerHeight / 2 <= section.offsetTop + sectionHeight) {
        const locationIndicator = section.querySelector(".location");
        const compassIndicator = section.querySelector(".direction");

        const place = places[index];
        locationIndicator.textContent = `${place.name}\n${place.latitude}, ${place.longitude}`;
        locationIndicator.style.color = place.color;
        locationIndicator.href = `https://www.google.com/maps/search/?api=1&query=${place.latitude},${place.longitude}`;

        compassIndicator.textContent = scrollY > prevScrollY ? "S" : "N";
      }
    });

    prevScrollY = scrollY;
  });
}
explore();