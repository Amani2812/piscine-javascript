document.addEventListener('DOMContentLoaded', () => {
    const chamber = document.createElement('div');
    chamber.innerHTML = `
        <a class="architect classical active" id="BonannoPisano">Bonanno Pisano</a>
        <a class="architect classical active" id="Diotisalvi">Diotisalvi</a>
        <a class="architect classical inactive" id="GiorgioVasari">Giorgio Vasari</a>
        <a class="architect renaissance inactive" id="LeonBattistaAlberti">Leon Battista Alberti</a>
        <a class="architect modern inactive" id="FrankLloydWright">Frank Lloyd Wright</a>
        <a class="painter classical inactive" id="Giotto">Giotto</a>
        <a class="painter renaissance active" id="LeonardoDaVinci">Leonardo da Vinci</a>
        <a class="sculptor renaissance active" id="Michelangelo">Michelangelo</a>
    `;
    document.body.appendChild(chamber);
});
