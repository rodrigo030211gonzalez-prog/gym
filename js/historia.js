const history = [
  {
    year: 2018,
    title: "Fundación del Gimnasio",
    description: "El gimnasio abre sus puertas con el objetivo de promover un estilo de vida saludable en la comunidad.",
    image: "assets/fundacion.jpg"

  },
  {
    year: 2019,
    title: "Expansión de Instalaciones",
    description: "Se amplía el espacio e incorporan nuevas máquinas de musculación y cardio.",
    image: "assets/expansion.jpg"
  },
  {
    year: 2020,
    title: "Clases Grupales",
    description: "Se agregan clases como spinning, cross training y entrenamiento funcional.",
    image: "assets/clases.jpg"
  },
  {
    year: 2021,
    title: "Entrenamiento Personalizado",
    description: "Se implementa el servicio de entrenadores personales y planes de nutrición.",
    image: "assets/entrenamiento.jpg"
  },
  {
    year: 2022,
    title: "Remodelación",
    description: "Se renuevan las áreas de pesas y se mejora la zona de cardio con equipos de última generación.",
    image: "assets/remodelacion.jpg"
  },
  {
    year: 2023,
    title: "Comunidad Fitness",
    description: "El gimnasio alcanza más de 1000 miembros activos y organiza eventos deportivos.",
    image: "assets/comunidad.jpg"
  },
  {
    year: 2024,
    title: "Nueva Sucursal",
    description: "Se inaugura una segunda sucursal para atender a más personas interesadas en mejorar su salud.",
    image: "assets/sucursal.jpg"
  }
];

document.addEventListener("DOMContentLoaded", function () {

  const container = document.getElementById("historia-container");

  history.forEach(item => {

    const timelineItem = document.createElement("div");
    timelineItem.classList.add("timeline-item", "mb-4");

    timelineItem.innerHTML = `
      <div class="timeline-year"></div>

      <div class="card shadow">
        <img src="${item.image}" class="card-img-top" alt="${item.title}">
        <div class="card-body">
          <h5 class="card-title">${item.year} - ${item.title}</h5>
          <p class="card-text">${item.description}</p>
        </div>
      </div>
    `;

    container.appendChild(timelineItem);

  });

});