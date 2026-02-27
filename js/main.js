document.addEventListener('DOMContentLoaded', async () => {
    await loadComponents();

    document.querySelectorAll('.nav-link').forEach(
      link => link.href.endsWith(location.pathname.split('/').pop() || 'index.html')
      && link.classList.add('active'));

      

    if (document.getElementById('history-container')) renderHistory();
    if (document.getElementById('historia-container')) renderHistoria();
    if (document.getElementById('concurso-container')) renderConcurso();
   
});

async function loadComponents() {
    const loadHTML = async (elementId, filePath) => {
        const element = document.getElementById(elementId);
        const response = await fetch(filePath);
        element.innerHTML = await response.text();
    };

    await loadHTML('header-placeholder', 'components/header.html');
    await loadHTML('footer-placeholder', 'components/footer.html');
}

function renderHistory() {
    const container = document.getElementById('history-container');
    container.innerHTML = window.historyContent.map(function (item) {
        let image ='';
        image = '<img src="{item.image}" class="img-fluid rounded mb-3 shadow-sm w-100" style="max-height:400px; object-fit: cover;">';
        return `
        <div class="timeline-item">
        ${image}
        <div class="timeline-year">${item.year}</div>
        <h4 class="h4">${item.title}</h4>
        <p class="text-muted">${item.description}</p>
        </div>
        `;
    }).join('');
}
