const API = 'http://localhost:3001';

function mostrarErro(mensagem) {
    const aviso = document.getElementById('avisoErro');
    aviso.textContent = mensagem;
    aviso.classList.remove('d-none');
}

async function cadastrarUsuario() {
    const nome = document.getElementById('inputNome').value.trim();
    const usuario = document.getElementById('inputUsuario').value.trim();
    const senha = document.getElementById('inputSenha').value.trim();

    if (!nome || !usuario || !senha) {
        mostrarErro('Por favor, preencha todos os campos.');
        return;
    }

    const resExistente = await fetch(`${API}/usuarios?usuario=${usuario}`);
    const usuariosExistentes = await resExistente.json();

    if (usuariosExistentes.length > 0) {
        mostrarErro('Esse usuário já existe. Escolha outro.');
        return;
    }

    await fetch(`${API}/usuarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            nome: nome,
            usuario: usuario,
            senha: senha,
            admin: false
        })
    });

    window.location.href = 'login.html';
}

document.getElementById('btnCadastrar').addEventListener('click', cadastrarUsuario);