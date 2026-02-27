const concursos = [
  {
    title: "Mr. GYM 2021",
    category: "Fisicoculturismo",
    date: "Junio 2021",
    prize: "$5,000 MXN + Membresía Gratis",
    image: "assets/mr_gym.jpg",
    winner: true
  },
  {
    title: "Reto 90 Días",
    category: "Transformación Física",
    date: "Marzo 2022",
    prize: "Suplementos + Entrenamiento Personal",
    image: "assets/reto90.jpg",
    winner: false
  },
  {
    title: "Power Challenge",
    category: "Levantamiento de Fuerza",
    date: "Agosto 2023",
    prize: "$3,000 MXN",
    image: "assets/power.jpg",
    winner: true
  },
  {
    title: "CrossFit Battle",
    category: "Resistencia y Funcional",
    date: "Enero 2024",
    prize: "Kit Deportivo + Trofeo",
    image: "assets/corssfit.jpg",
    winner: false
  }
];

document.addEventListener("DOMContentLoaded", function () {

  const container = document.getElementById("concursos-container");

  concursos.forEach(concurso => {

    const col = document.createElement("div");
    col.classList.add("col-md-6", "mb-4");

    col.innerHTML = `
      <div class="card shadow-lg border-0 h-100 position-relative">

       

        <img src="${concurso.image}" class="card-img-top" alt="${concurso.title}">

        <div class="card-body">
          <h4 class="fw-bold">${concurso.title}</h4>
          <p class="text-muted mb-1"><strong>Categoría:</strong> ${concurso.category}</p>
          <p class="text-muted mb-1"><strong>Fecha:</strong> ${concurso.date}</p>
          <p class="text-muted"><strong>Premio:</strong> ${concurso.prize}</p>
          <button class="btn btn-dark w-100 mt-2">Inscribirme</button>
        </div>
      </div>
    `;

    container.appendChild(col);
  });

});