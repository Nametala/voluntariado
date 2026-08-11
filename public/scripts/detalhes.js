const API = 'http://localhost:3001';

const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
let cidadeAtual = null;

function pegarIdDaUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

function criarModais() {
    const modais = document.createElement('div');
    modais.innerHTML = `
    <div class="modal" id="modalDoar" tabindex="-1">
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

    <div class="modal" id="modalLogin" tabindex="-1">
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

    <div class="modal" id="modalConfirmacao" tabindex="-1">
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
    </div>

    <div class="modal" id="modalCrudProjeto" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content border-0 shadow">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title fw-bold">Gerenciar Projetos</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body bg-light">
            <h6 class="fw-bold text-dark mb-3" id="tituloFormProjeto">Novo Projeto</h6>
            <input type="hidden" id="inputProjetoId">
            <div class="mb-3">
              <label class="form-label fw-bold text-dark">Título</label>
              <input id="inputProjetoTitulo" type="text" class="form-control" placeholder="Título do projeto">
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold text-dark">Descrição</label>
              <textarea id="inputProjetoDescricao" class="form-control" rows="2" placeholder="Descrição do projeto"></textarea>
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold text-dark">URL da Imagem</label>
              <input id="inputProjetoImagem" type="text" class="form-control" placeholder="https://...">
            </div>
            <div class="mb-4">
              <button type="button" id="btnSalvarProjeto" class="btn btn-primary px-4">Salvar Projeto</button>
            </div>
            <hr>
            <h6 class="fw-bold text-dark mb-3">Projetos Cadastrados</h6>
            <div id="listaProjetosCrud" class="d-flex flex-column gap-2"></div>
          </div>
          <div class="modal-footer bg-light border-top-0">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fechar</button>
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

    document.getElementById('btnSalvarProjeto').addEventListener('click', salvarProjeto);
}

function criarHeader(nomeCidade) {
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
            <h1 class="fs-4 mb-0 fw-bold text-dark">${nomeCidade}</h1>
          </a>
        </div>
        <div class="col-12 col-md-8 d-flex justify-content-center justify-content-md-end gap-2">
          <button class="btn btn-outline-primary px-4 fw-bold" data-bs-toggle="modal" data-bs-target="#modalLogin">Entrar</button>
          <button class="btn btn-primary px-4 fw-bold shadow-sm" data-bs-toggle="modal" data-bs-target="#modalDoar">Faça uma Doação</button>
        </div>
      </div>
    </div>`;
    document.body.appendChild(header);
}

function criarInfoCidade(cidade) {
    const section = document.createElement('section');
    section.className = 'container my-5';
    section.innerHTML = `
    <div class="row justify-content-center">
      <div class="col-12 col-lg-10">
        <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
          <div class="row g-0">
            <div class="col-md-6">
              <img src="${cidade.imagem}" class="img-fluid rounded-start h-100 object-fit-cover" alt="${cidade.alt}" style="min-height: 300px;">
            </div>
            <div class="col-md-6 d-flex align-items-center bg-light">
              <div class="card-body p-4 p-lg-5">
                <span class="badge bg-primary mb-3 px-3 py-2 rounded-pill fs-6">Visão Geral</span>
                <h2 class="card-title fw-bold text-dark display-6 mb-3">${cidade.nome}</h2>
                <p class="card-text fs-5 text-secondary mb-4 lh-base">${cidade.descricao}</p>
                <a href="index.html" class="btn btn-outline-dark px-4"><i class="bi bi-arrow-left"></i> Voltar aos Municípios</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
    document.body.appendChild(section);
}

function criarProjetos(projetos) {
    const section = document.createElement('section');
    section.className = 'container my-5';
    section.id = 'secaoProjetos';

    const cabecalho = document.createElement('div');
    cabecalho.className = 'd-flex align-items-center mb-4';
    cabecalho.innerHTML = `
    <h2 class="fw-bold text-dark mb-0 me-3">Projetos Ativos</h2>
    <hr class="flex-grow-1 text-muted">`;
    section.appendChild(cabecalho);

    if (usuarioLogado && usuarioLogado.admin) {
        const botaoAdmin = document.createElement('div');
        botaoAdmin.className = 'mb-4';
        botaoAdmin.innerHTML = `
      <button class="btn btn-primary fw-bold" data-bs-toggle="modal" data-bs-target="#modalCrudProjeto">
        <i class="bi bi-plus-circle"></i> Cadastrar Projeto
      </button>`;
        section.appendChild(botaoAdmin);
    }

    const row = document.createElement('div');
    row.className = 'row g-4';
    row.id = 'listaProjetosCidade';
    section.appendChild(row);
    document.body.appendChild(section);

    renderCardsProjetos(projetos);
}

function renderCardsProjetos(projetos) {
    const row = document.getElementById('listaProjetosCidade');
    row.innerHTML = '';
    projetos.forEach(projeto => {
        const col = document.createElement('div');
        col.className = 'col-12 col-md-6';
        col.innerHTML = `
      <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
        <div class="ratio ratio-16x9">
          <img class="object-fit-cover" src="${projeto.imagem}" alt="${projeto.titulo}">
        </div>
        <div class="card-body bg-white p-4 d-flex flex-column text-center">
          <h4 class="card-title fw-bold text-primary mb-3">${projeto.titulo}</h4>
          <p class="card-text text-secondary fs-5 flex-grow-1">${projeto.descricao}</p>
          <button class="btn btn-primary w-100 mt-3 fw-bold" data-bs-toggle="modal" data-bs-target="#modalLogin">Quero me Voluntariar</button>
        </div>
      </div>`;
        row.appendChild(col);
    });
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
            <li><a href="index.html" class="text-white-50 text-decoration-none">Início</a></li>
            <li><a href="#" class="text-white-50 text-decoration-none" data-bs-toggle="modal" data-bs-target="#modalDoar">Doações</a></li>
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

function criarErro() {
    const div = document.createElement('div');
    div.className = 'container my-5 py-5 text-center';
    div.innerHTML = `
    <div class="py-5">
      <h1 class="display-4 fw-bold text-secondary mb-4">404</h1>
      <p class="fs-4 text-dark mb-4">Página ou cidade não encontrada.</p>
      <a href="index.html" class="btn btn-primary btn-lg px-5 shadow">Voltar ao Início</a>
    </div>`;
    document.body.appendChild(div);
}

function renderListaProjetosCrud() {
    const container = document.getElementById('listaProjetosCrud');
    container.innerHTML = '';
    cidadeAtual.projetos.forEach(projeto => {
        const item = document.createElement('div');
        item.className = 'd-flex align-items-center justify-content-between bg-white p-3 rounded-3 shadow-sm';
        item.innerHTML = `
      <span class="fw-bold text-dark">${projeto.titulo}</span>
      <div class="d-flex gap-2">
        <button class="btn btn-outline-primary btn-sm btn-editar-projeto" data-id="${projeto.id}">Editar</button>
        <button class="btn btn-outline-danger btn-sm btn-excluir-projeto" data-id="${projeto.id}">Excluir</button>
      </div>`;
        container.appendChild(item);
    });

    document.querySelectorAll('.btn-editar-projeto').forEach(btn => {
        btn.addEventListener('click', () => editarProjeto(btn.getAttribute('data-id')));
    });
    document.querySelectorAll('.btn-excluir-projeto').forEach(btn => {
        btn.addEventListener('click', () => excluirProjeto(btn.getAttribute('data-id')));
    });
}

function limparFormProjeto() {
    document.getElementById('tituloFormProjeto').textContent = 'Novo Projeto';
    document.getElementById('inputProjetoId').value = '';
    document.getElementById('inputProjetoTitulo').value = '';
    document.getElementById('inputProjetoDescricao').value = '';
    document.getElementById('inputProjetoImagem').value = '';
}

function editarProjeto(id) {
    const projeto = cidadeAtual.projetos.find(p => p.id === id);
    document.getElementById('tituloFormProjeto').textContent = 'Editar Projeto';
    document.getElementById('inputProjetoId').value = projeto.id;
    document.getElementById('inputProjetoTitulo').value = projeto.titulo;
    document.getElementById('inputProjetoDescricao').value = projeto.descricao;
    document.getElementById('inputProjetoImagem').value = projeto.imagem;
}

async function salvarListaProjetos() {
    await fetch(`${API}/cidades/${cidadeAtual.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projetos: cidadeAtual.projetos })
    });
    renderListaProjetosCrud();
    renderCardsProjetos(cidadeAtual.projetos);
}

function salvarProjeto() {
    const id = document.getElementById('inputProjetoId').value;
    const titulo = document.getElementById('inputProjetoTitulo').value.trim();
    const descricao = document.getElementById('inputProjetoDescricao').value.trim();
    const imagem = document.getElementById('inputProjetoImagem').value.trim();

    if (!titulo || !descricao || !imagem) {
        alert('Por favor, preencha todos os campos do projeto.');
        return;
    }

    if (id) {
        const projeto = cidadeAtual.projetos.find(p => p.id === id);
        projeto.titulo = titulo;
        projeto.descricao = descricao;
        projeto.imagem = imagem;
    } else {
        cidadeAtual.projetos.push({ id: Date.now().toString(), titulo, descricao, imagem });
    }

    limparFormProjeto();
    salvarListaProjetos();
}

function excluirProjeto(id) {
    cidadeAtual.projetos = cidadeAtual.projetos.filter(p => p.id !== id);
    salvarListaProjetos();
}

async function carregarPagina() {
    criarModais();

    const id = pegarIdDaUrl();
    if (!id) return criarErro();

    const res = await fetch(`${API}/cidades/${id}`);
    if (!res.ok) return criarErro();

    cidadeAtual = await res.json();
    document.title = `${cidadeAtual.nome} - Voluntariado`;

    criarHeader(cidadeAtual.nome);
    criarInfoCidade(cidadeAtual);
    criarProjetos(cidadeAtual.projetos);
    criarFooter();

    if (usuarioLogado && usuarioLogado.admin) {
        renderListaProjetosCrud();
    }
}

carregarPagina();
