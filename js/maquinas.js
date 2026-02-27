const machines = [
  {
    name: "Zona Cardio",
    description: "Área equipada con caminadoras, bicicletas y elípticas para mejorar tu resistencia y quemar grasa.",
    image: "assets/cardio.jpg"
  },
  {
    name: "Zona de Pesas",
    description: "Equipamiento completo con mancuernas, barras y discos para desarrollar fuerza y masa muscular.",
    image: "assets/pesas.jpg"
  },
  {
    name: "Zona Funcional",
    description: "Espacio diseñado para entrenamiento funcional, cross training y ejercicios de alta intensidad.",
    image: "assets/cross.jpg"
  },
  {
    name: "Zona de Máquinas Guiadas",
    description: "Máquinas especializadas para trabajar cada grupo muscular de forma segura y efectiva.",
    image: "assets/maquina-guiada.jpg"
  }
];

document.addEventListener("DOMContentLoaded", function () {

  const container = document.getElementById("maquinas-container");

  machines.forEach((machine, index) => {

    const row = document.createElement("div");
    row.classList.add("row", "align-items-center", "mb-5");

    // Alternar posiciones
    const content = `
      <div class="col-md-6 ${index % 2 !== 0 ? 'order-md-2' : ''}">
        <img src="${machine.image}" class="img-fluid rounded shadow" alt="${machine.name}">
      </div>
      <div class="col-md-6 ${index % 2 !== 0 ? 'order-md-1' : ''}">
        <h2 class="fw-bold text-club-blue">${machine.name}</h2>
        <p class="lead">${machine.description}</p>
        <button class="btn btn-primary mt-3">Entrenar Ahora</button>
      </div>
    `;

    row.innerHTML = content;
    container.appendChild(row);
  });

});