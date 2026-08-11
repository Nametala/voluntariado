const API = 'http://localhost:3001';

function mostrarErro(mensagem) {
    const aviso = document.getElementById('avisoErro');
    aviso.textContent = mensagem;
    aviso.classList.remove('d-none');
}

async function fazerLogin() {
    const usuario = document.getElementById('inputUsuario').value.trim();
    const senha = document.getElementById('inputSenha').value.trim();

    if (!usuario || !senha) {
        mostrarErro('Por favor, preencha usuário e senha.');
        return;
    }

    const res = await fetch(`${API}/usuarios?usuario=${usuario}&senha=${senha}`);
    const usuarios = await res.json();

    if (usuarios.length === 0) {
        mostrarErro('Usuário ou senha inválidos.');
        return;
    }

    localStorage.setItem('usuarioLogado', JSON.stringify(usuarios[0]));
    window.location.href = 'http://localhost:3001/index.html';
}

document.getElementById('btnEntrar').addEventListener('click', fazerLogin);