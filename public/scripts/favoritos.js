const API = 'http://localhost:3001';
const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
if (!usuarioLogado) {
    window.location.href = 'login.html';
}

function criarHeader() {
    const header = document.createElement('header');
    header.className = 'bg-white shadow-sm sticky-top';
    header.innerHTML = `
    <div class="container py-3">
      <div class="row align-items-center">
        <div class="col-12 col-md-4 d-flex align-items-center justify-content-center justify-content-md-start mb-3 mb-md-0">
          <a href="index.html" class="text-decoration-none d-flex align-items-center">
            <div class="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 50px; height: 50px;">
              <span class="fs-3 fw-bold">V</span>
            </div>
            <h1 class="fs-3 mb-0 fw-bold text-primary">Voluntariado</h1>
          </a>
        </div>
        <div class="col-12 col-md-8 d-flex justify-content-center justify-content-md-end gap-2">
          <a href="index.html" class="btn btn-outline-secondary px-4 fw-bold">
            <i class="bi bi-arrow-left me-1"></i> Voltar
          </a>
        </div>
      </div>
    </div>`;
    document.body.appendChild(header);
}

function criarConteudoPrincipal() {
    const section = document.createElement('section');
    section.className = 'container my-5';
    section.innerHTML = `
    <div class="d-flex align-items-center mb-4">
      <h2 class="fw-bold text-dark mb-0 me-3">
        <i class="bi bi-heart-fill text-danger me-2"></i>Minhas Cidades Favoritas
      </h2>
      <hr class="flex-grow-1 text-muted">
    </div>
    <div id="listaFavoritos" class="row g-4"></div>`;
    document.body.appendChild(section);
}

function criarFooter() {
    const footer = document.createElement('footer');
    footer.className = 'bg-dark text-light py-5 mt-5';
    footer.innerHTML = `
    <div class="container">
      <div class="row align-items-center text-center text-md-start">
        <div class="col-12 col-md-4 mb-4 mb-md-0 d-flex justify-content-center justify-content-md-start align-items-center">
          <div class="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 50px; height: 50px;">
            <span class="fs-3 fw-bold">V</span>
          </div>
          <span class="fs-4 fw-bold">Voluntariado</span>
        </div>
        <div class="col-12 col-md-4 mb-4 mb-md-0 text-center">
          <h5 class="fw-bold mb-3 text-white">Links Úteis</h5>
          <ul class="list-unstyled mb-0 text-white-50">
            <li><a href="index.html" class="text-white-50 text-decoration-none">Início</a></li>
            <li><a href="favoritosData.html" class="text-white-50 text-decoration-none">Meus Favoritos</a></li>
          </ul>
        </div>
        <div class="col-12 col-md-4 text-center text-md-end">
          <h5 class="fw-bold mb-3 text-white">Contato</h5>
          <p class="mb-1 text-white-50">secretaria@voluntariado.net.br</p>
          <p class="mb-0 text-white-50">+55 (31) 91234-5678</p>
        </div>
      </div>
      <hr class="my-4 border-secondary">
      <div class="text-center text-white-50 small">&copy; 2026 Voluntariado. Todos os direitos reservados.</div>
    </div>`;
    document.body.appendChild(footer);
}

function renderVazio() {
    document.getElementById('listaFavoritos').innerHTML = `
    <div class="col-12 text-center py-5">
      <i class="bi bi-heart text-muted" style="font-size: 3rem;"></i>
      <h4 class="text-muted mt-3">Você ainda não favoritou nenhuma cidade.</h4>
      <a href="index.html" class="btn btn-primary mt-3 px-4 fw-bold">Explorar Cidades</a>
    </div>`;
}

async function removerFavorito(favoritoId) {
    await fetch(`${API}/favoritosData/${favoritoId}`, { method: 'DELETE' });
    document.querySelector(`[data-favorito-id="${favoritoId}"]`).closest('.col-12').remove();
    if (document.getElementById('listaFavoritos').children.length === 0) renderVazio();
}

async function carregarFavoritos() {
    criarHeader();
    criarConteudoPrincipal();

    const resFavoritos = await fetch(`${API}/favoritosData?usuarioId=${usuarioLogado.id}`);
    const favoritosData = await resFavoritos.json();

    const lista = document.getElementById('listaFavoritos');

    if (favoritosData.length === 0) {
        renderVazio();
        criarFooter();
        return;
    }

    const cidades = await Promise.all(
        favoritosData.map(fav =>
            fetch(`${API}/cidades/${fav.cidadeId}`)
                .then(r => r.json())
                .then(cidade => ({ ...cidade, favoritoId: fav.id }))
        )
    );

    cidades.forEach(cidade => {
        const col = document.createElement('div');
        col.className = 'col-12 col-md-6 col-lg-4';
        col.innerHTML = `
        <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-card" style="position: relative;" data-favorito-id="${cidade.favoritoId}">
          <button class="btn-coracao favoritado" data-favorito-id="${cidade.favoritoId}" title="Remover dos favoritosData">
            <i class="bi bi-heart-fill"></i>
          </button>
          <img class="card-img-top" src="${cidade.imagem}" alt="${cidade.alt || cidade.nome}" style="height: 220px; object-fit: cover;">
          <div class="card-body d-flex flex-column bg-white">
            <h4 class="card-title fw-bold text-dark">${cidade.nome}</h4>
            <p class="card-text text-secondary mb-4 flex-grow-1">${cidade.descricao.substring(0, 80)}...</p>
            <a href="detalhes.html?id=${cidade.id}" class="btn btn-outline-primary w-100 mt-auto fw-bold">Saiba Mais</a>
          </div>
        </div>`;
        lista.appendChild(col);

        col.querySelector('.btn-coracao').addEventListener('click', () => {
            removerFavorito(cidade.favoritoId);
        });
    });

    criarFooter();
}

carregarFavoritos();
