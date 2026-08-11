const API = 'http://localhost:3001';
let todasCidades = [];
let favoritosUsuario = [];

const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
if (!usuarioLogado) {
    window.location.href = 'login.html';
}
function criarModais() {
    const modais = document.createElement('div');
    modais.innerHTML = `
    <div class="modal fade" id="modalDoar" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title fw-bold">Fazer uma doação</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body bg-light">
            <p class="mb-3 text-secondary">Sua doação ajuda a manter a plataforma e apoiar as organizações cadastradas.</p>
            <div class="d-flex gap-2 mb-3 flex-wrap">
              <button class="btn btn-outline-primary btn-valor" data-valor="10">R$ 10</button>
              <button class="btn btn-outline-primary btn-valor" data-valor="25">R$ 25</button>
              <button class="btn btn-outline-primary btn-valor" data-valor="50">R$ 50</button>
              <button class="btn btn-outline-primary btn-valor" data-valor="100">R$ 100</button>
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold text-dark">Outro valor (R$)</label>
              <input id="inputValor" type="number" class="form-control" placeholder="Digite o valor" min="1">
            </div>
            <p class="text-muted small mb-0"><i class="bi bi-shield-check"></i> Pagamento seguro. Obrigado por contribuir! ❤️</p>
          </div>
          <div class="modal-footer bg-light border-top-0">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
            <button type="button" id="btnConfirmarDoacao" class="btn btn-primary px-4">Doar</button>
          </div>
        </div>
      </div>
    </div>

    <div class="modal fade" id="modalLogin" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title fw-bold">Entrar na plataforma</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body bg-light">
            <p class="mb-3 text-secondary">Cadastre-se para acompanhar projetos, se voluntariar e receber novidades.</p>
            <div class="mb-3">
              <label class="form-label fw-bold text-dark">Nome completo</label>
              <input id="inputNome" type="text" class="form-control" placeholder="Seu nome">
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold text-dark">E-mail</label>
              <input id="inputEmail" type="email" class="form-control" placeholder="seu@email.com">
            </div>
          </div>
          <div class="modal-footer bg-light border-top-0">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
            <button type="button" id="btnConfirmarLogin" class="btn btn-primary px-4">Cadastrar</button>
          </div>
        </div>
      </div>
    </div>

    <div class="modal fade" id="modalConfirmacao" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
          <div class="modal-header bg-success text-white">
            <h5 class="modal-title fw-bold" id="tituloConfirmacao"></h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body bg-light text-center py-4">
            <p class="fs-5 mb-0 text-dark" id="textoConfirmacao"></p>
          </div>
          <div class="modal-footer bg-light border-top-0">
            <button type="button" class="btn btn-success px-4" data-bs-dismiss="modal">Fechar</button>
          </div>
        </div>
      </div>
    </div>`;

    document.body.appendChild(modais);

    document.querySelectorAll('.btn-valor').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('inputValor').value = btn.getAttribute('data-valor');
            document.querySelectorAll('.btn-valor').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    document.getElementById('btnConfirmarDoacao').addEventListener('click', () => {
        const valor = document.getElementById('inputValor').value;
        if (!valor || valor <= 0) return alert('Por favor, informe um valor para a doação.');
        bootstrap.Modal.getOrCreateInstance(document.getElementById('modalDoar')).hide();
        document.getElementById('tituloConfirmacao').textContent = 'Doação realizada!';
        document.getElementById('textoConfirmacao').textContent = `Obrigado pela sua doação de R$ ${parseFloat(valor).toFixed(2)}! ❤️`;
        bootstrap.Modal.getOrCreateInstance(document.getElementById('modalConfirmacao')).show();
        document.getElementById('inputValor').value = '';
        document.querySelectorAll('.btn-valor').forEach(b => b.classList.remove('active'));
    });

    document.getElementById('btnConfirmarLogin').addEventListener('click', () => {
        const nome = document.getElementById('inputNome').value.trim();
        const email = document.getElementById('inputEmail').value.trim();
        if (!nome || !email) return alert('Por favor, preencha nome e e-mail.');
        bootstrap.Modal.getOrCreateInstance(document.getElementById('modalLogin')).hide();
        document.getElementById('tituloConfirmacao').textContent = 'Bem-vindo!';
        document.getElementById('textoConfirmacao').textContent = `Olá, ${nome}! Cadastro realizado com sucesso. 🎉`;
        bootstrap.Modal.getOrCreateInstance(document.getElementById('modalConfirmacao')).show();
        document.getElementById('inputNome').value = '';
        document.getElementById('inputEmail').value = '';
    });
}

function criarHeader() {
    const header = document.createElement('header');
    header.className = 'bg-white shadow-sm sticky-top';
    header.innerHTML = `
    <div class="container py-3">
      <div class="row align-items-center">
        <div class="col-12 col-md-4 d-flex align-items-center justify-content-center justify-content-md-start mb-3 mb-md-0">
          <div class="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 50px; height: 50px;">
            <span class="fs-3 fw-bold">V</span>
          </div>
          <h1 class="fs-3 mb-0 fw-bold text-primary">Voluntariado</h1>
        </div>
        <div class="col-12 col-md-8 d-flex justify-content-center justify-content-md-end gap-2 align-items-center">
          <a href="favoritos.html" class="btn btn-outline-danger px-3 fw-bold">
            <i class="bi bi-heart-fill me-1"></i> Favoritos
          </a>
          <button class="btn btn-outline-primary px-4 fw-bold" data-bs-toggle="modal" data-bs-target="#modalLogin">Entrar</button>
          <button class="btn btn-primary px-4 fw-bold shadow-sm" data-bs-toggle="modal" data-bs-target="#modalDoar">Faça uma Doação</button>
        </div>
      </div>
    </div>`;
    document.body.appendChild(header);
}

function criarCarrossel() {
    const todosProjetos = [];
    todasCidades.forEach(cidade => {
        if (cidade.projetos) {
            cidade.projetos.forEach(projeto => {
                todosProjetos.push({ ...projeto, cidadeId: cidade.id, cidadeNome: cidade.nome });
            });
        }
    });

    if (todosProjetos.length === 0) return;

    let indicadoresHTML = '';
    let itensHTML = '';

    todosProjetos.forEach((proj, index) => {
        const activeClass = index === 0 ? 'active' : '';
        indicadoresHTML += `<button type="button" data-bs-target="#carouselProjetos" data-bs-slide-to="${index}" class="${activeClass}" aria-current="true"></button>`;
        itensHTML += `
      <div class="carousel-item ${activeClass}">
        <img src="${proj.imagem}" class="d-block w-100" alt="${proj.titulo}" style="height: 400px; object-fit: cover; filter: brightness(0.5);">
        <div class="carousel-caption d-flex flex-column align-items-center justify-content-center h-100 pb-0">
          <span class="badge bg-primary mb-2 fs-6 px-3 py-2 rounded-pill">${proj.cidadeNome}</span>
          <h2 class="display-6 fw-bold text-white mb-3">${proj.titulo}</h2>
          <a href="detalhes.html?id=${proj.cidadeId}" class="btn btn-light btn-lg mt-2 fw-bold shadow">Ver Projeto</a>
        </div>
      </div>`;
    });

    const section = document.createElement('section');
    section.className = 'container mt-4';
    section.innerHTML = `
    <div class="row justify-content-center">
      <div class="col-12 col-xl-10">
        <div id="carouselProjetos" class="carousel slide carousel-fade rounded-4 overflow-hidden shadow-lg" data-bs-ride="carousel">
          <div class="carousel-indicators">${indicadoresHTML}</div>
          <div class="carousel-inner">${itensHTML}</div>
          <button class="carousel-control-prev" type="button" data-bs-target="#carouselProjetos" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#carouselProjetos" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
          </button>
        </div>
      </div>
    </div>`;
    document.body.appendChild(section);
}

function criarBusca() {
    const section = document.createElement('section');
    section.className = 'container mt-4 mb-5';
    section.innerHTML = `
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-6">
        <div class="card shadow border-0 bg-white p-3 rounded-4">
          <div class="d-flex w-100 gap-2">
            <input id="campoBusca" class="form-control form-control-lg border-light bg-light" type="search" placeholder="Buscar cidade ou projeto..." />
            <button id="btnBusca" class="btn btn-primary btn-lg px-4">Buscar</button>
          </div>
        </div>
      </div>
    </div>`;
    document.body.appendChild(section);

    document.getElementById('campoBusca').addEventListener('input', executarBusca);
    document.getElementById('btnBusca').addEventListener('click', executarBusca);
}

function executarBusca() {
    const termo = document.getElementById('campoBusca').value.toLowerCase().trim();
    if (termo === '') {
        renderCidades(todasCidades);
        return;
    }
    const filtradas = todasCidades.filter(cidade => {
        const nomeMatch = cidade.nome.toLowerCase().includes(termo);
        const projetoMatch = cidade.projetos ? cidade.projetos.some(p => p.titulo.toLowerCase().includes(termo)) : false;
        return nomeMatch || projetoMatch;
    });
    renderCidades(filtradas);
}

function criarLayoutConteudo() {
    const wrapper = document.createElement('div');
    wrapper.className = 'container mb-5';
    wrapper.innerHTML = `
    <div class="row g-4">
      <main class="col-12 col-lg-8">
        <div class="d-flex align-items-center mb-4">
          <h2 class="fw-bold text-dark mb-0 me-3">Cidades Atendidas</h2>
          <hr class="flex-grow-1 text-muted">
        </div>
        <div id="listaCidades" class="row g-4"></div>
      </main>
      <aside class="col-lg-4">
        <div class="bg-light p-4 rounded-4 shadow-sm border border-light" style="max-height: 820px; overflow-y: auto;">
          <h3 class="fw-bold text-primary mb-4 position-sticky top-0 bg-light py-2" style="z-index: 5;">Destaques</h3>
          <div id="listaDestaques" class="d-flex flex-column gap-4"></div>
        </div>
      </aside>
    </div>`;
    document.body.appendChild(wrapper);
}

async function toggleFavorito(cidadeId, btn) {
    const jaFavoritado = favoritosUsuario.find(f => f.cidadeId == cidadeId);

    if (jaFavoritado) {
        await fetch(`${API}/favoritosData/${jaFavoritado.id}`, { method: 'DELETE' });
        favoritosUsuario = favoritosUsuario.filter(f => f.id !== jaFavoritado.id);
        btn.classList.remove('favoritado');
    } else {
        const res = await fetch(`${API}/favoritosData`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuarioId: usuarioLogado.id, cidadeId })
        });
        const novo = await res.json();
        favoritosUsuario.push(novo);
        btn.classList.add('favoritado');
    }

    btn.innerHTML = `<i class="bi bi-heart${btn.classList.contains('favoritado') ? '-fill' : ''}"></i>`;
}

function renderCidades(cidades) {
    const container = document.getElementById('listaCidades');
    container.innerHTML = '';

    if (cidades.length === 0) {
        container.innerHTML = `
      <div class="col-12 text-center py-5">
        <h4 class="text-muted">Nenhum resultado encontrado.</h4>
      </div>`;
        return;
    }

    cidades.forEach(cidade => {
        const jaFavoritado = favoritosUsuario.find(f => f.cidadeId == cidade.id);
        const col = document.createElement('div');
        col.className = 'col-12 col-md-6';
        col.innerHTML = `
      <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-card" style="position: relative;">
        <button class="btn-coracao ${jaFavoritado ? 'favoritado' : ''}" data-cidade-id="${cidade.id}" title="${jaFavoritado ? 'Remover dos favoritosData' : 'Adicionar aos favoritosData'}">
          <i class="bi bi-heart${jaFavoritado ? '-fill' : ''}"></i>
        </button>
        <img class="card-img-top" src="${cidade.imagem}" alt="${cidade.alt || cidade.nome}" style="height: 220px; object-fit: cover;">
        <div class="card-body d-flex flex-column bg-white">
          <h4 class="card-title fw-bold text-dark">${cidade.nome}</h4>
          <p class="card-text text-secondary mb-4 flex-grow-1">${cidade.descricao.substring(0, 80)}...</p>
          <a href="detalhes.html?id=${cidade.id}" class="btn btn-outline-primary w-100 mt-auto fw-bold">Saiba Mais</a>
        </div>
      </div>`;
        container.appendChild(col);

        col.querySelector('.btn-coracao').addEventListener('click', async (e) => {
            await toggleFavorito(cidade.id, e.currentTarget);
        });
    });
}

function renderDestaques(destaques) {
    const container = document.getElementById('listaDestaques');
    container.innerHTML = '';
    destaques.forEach(d => {
        const div = document.createElement('div');
        div.className = 'card border-0 shadow-sm overflow-hidden rounded-3 hover-card';
        div.innerHTML = `
      <img class="card-img-top" src="${d.imagem}" alt="${d.alt || 'Destaque'}" style="height: 140px; object-fit: cover;">
      <div class="card-body bg-white p-3">
        <p class="card-text text-dark fs-6 mb-0">${d.texto}</p>
      </div>`;
        container.appendChild(div);
    });
}

function criarMapa(cidades) {
    const section = document.createElement('section');
    section.className = 'container mb-5';
    section.innerHTML = `
    <div class="row">
      <div class="col-12">
        <div class="d-flex align-items-center mb-4">
          <h2 class="fw-bold text-dark mb-0 me-3">Onde Atuamos no Sudeste</h2>
          <hr class="flex-grow-1 text-muted">
        </div>
        <div class="card shadow-sm border-0 rounded-4 p-2 bg-white">
          <div id="map" style="width: 100%; height: 500px; border-radius: 12px;"></div>
        </div>
      </div>
    </div>`;
    document.body.appendChild(section);

    mapboxgl.accessToken = MAPBOX_TOKEN; // definido em public/scripts/config.js (veja config.example.js)
    const map = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/mapbox/light-v11',
        center: [-44.0000, -20.5000],
        zoom: 5.5
    });
    map.addControl(new mapboxgl.NavigationControl());

    cidades.forEach(cidade => {
        if (cidade.lng && cidade.lat && cidade.projetos && cidade.projetos.length > 0) {
            new mapboxgl.Marker({ color: '#0d6efd' })
                .setLngLat([cidade.lng, cidade.lat])
                .setPopup(new mapboxgl.Popup({ offset: 25 })
                .setHTML(`<h6 class="fw-bold mb-1">${cidade.nome}</h6><p class="mb-0 small text-muted">${cidade.projetos.length} projetos ativos</p>`))
                .addTo(map);
        }
    });
}

function criarSobre(sobre) {
    const section = document.createElement('section');
    section.className = 'bg-primary text-white py-5 mt-5';
    const textoSobre = sobre && sobre.length > 0 ? sobre[0].texto : 'Informações sobre a plataforma...';
    section.innerHTML = `
    <div class="container">
      <div class="row justify-content-center text-center">
        <div class="col-12 col-lg-8">
          <h2 class="fw-bold mb-4">Sobre a Plataforma</h2>
          <p class="fs-5 lh-lg mb-0 text-white-50">${textoSobre}</p>
        </div>
      </div>
    </div>`;
    document.body.appendChild(section);
}

function criarFooter() {
    const footer = document.createElement('footer');
    footer.className = 'bg-dark text-light py-5';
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
            <li><a href="#" class="text-white-50 text-decoration-none">Início</a></li>
            <li><a href="favoritosData.html" class="text-white-50 text-decoration-none">Meus Favoritos</a></li>
            <li><a href="#" class="text-white-50 text-decoration-none" data-bs-toggle="modal" data-bs-target="#modalDoar">Doações</a></li>
          </ul>
        </div>
        <div class="col-12 col-md-4 text-center text-md-end">
          <h5 class="fw-bold mb-3 text-white">Contato</h5>
          <p class="mb-1 text-white-50">arthurnametalla@gmail.com</p>
          <p class="mb-0 text-white-50">+55 (31) 98311-2211</p>
        </div>
      </div>

      <hr class="my-4 border-secondary">


      <div class="row justify-content-center text-center text-md-start">
        <div class="col-12 col-md-8 d-flex flex-column flex-md-row align-items-center align-items-md-start">

          <img src="image/foto_perfil.jpeg"
              alt="Foto de Arthur Reis Nametala"
              class="rounded-circle border border-light mb-3 mb-md-0 me-md-4"
              style="width: 100px; height: 100px; object-fit: cover; aspect-ratio: 1 / 1; display: block;">

          <div>
            <h5 class="fw-bold mb-1 text-white">Arthur Reis Nametala</h5>
            <p class="mb-1 text-white-50">Engenharia de Software — 1º período</p>
            <p class="mb-3 text-white-50">
              Estudante de Engenharia de Software na PUC Minas, autor deste projeto.
              Interessado em desenvolvimento web, jogos e soluções tecnológicas com impacto social.
            </p>
            <div class="d-flex justify-content-center justify-content-md-start gap-3">
              <a href="https://www.linkedin.com/in/arthur-nametala/" target="_blank" rel="noopener noreferrer" class="text-white-50" aria-label="LinkedIn de Arthur Nametala">
                <i class="bi bi-linkedin fs-4"></i>
              </a>
              <a href="https://github.com/Nametala" target="_blank" rel="noopener noreferrer" class="text-white-50" aria-label="GitHub de Arthur Nametala">
                <i class="bi bi-github fs-4"></i>
              </a>
            </div>
          </div>

        </div>
      </div>

      <hr class="my-4 border-secondary">

      <div class="text-center text-white-50 small">&copy; 2026 Voluntariado. Todos os direitos reservados.</div>
    </div>`;
    document.body.appendChild(footer);
}

async function carregarPagina() {
    criarModais();

    const resCidades = await fetch(`${API}/cidades`);
    todasCidades = await resCidades.json();

    const resDestaques = await fetch(`${API}/destaques`);
    const destaques = await resDestaques.json();

    const resSobre = await fetch(`${API}/sobre`);
    const sobre = await resSobre.json();

    const resFavoritos = await fetch(`${API}/favoritosData?usuarioId=${usuarioLogado.id}`);
    favoritosUsuario = await resFavoritos.json();

    criarHeader();
    criarCarrossel();
    criarBusca();
    criarLayoutConteudo();
    renderCidades(todasCidades);
    renderDestaques(destaques);
    criarMapa(todasCidades);
    criarSobre(sobre);
    criarFooter();
}

carregarPagina();