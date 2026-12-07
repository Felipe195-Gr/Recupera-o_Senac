const url = 'http://localhost:3000/disciplinas';

const mensagem = document.getElementById('mensagem');

function criarCartao(disciplina) {
    const li = document.createElement('li');
    li.className = 'cartao' + (disciplina.ead ? ' ead' : '');

    const titulo = document.createElement('h4');
    titulo.textContent = disciplina.nome;

    const info = document.createElement('p');
    info.textContent = `${disciplina.cargaHoraria}h · ${disciplina.eixo}`;

    li.append(titulo, info);

    if (disciplina.ead) {
        const selo = document.createElement('span');
        selo.className = 'selo-ead';
        selo.textContent = 'EAD';
        li.append(selo);
    }

    return li;
}

async function carregarDisciplinas() {
    try {
        const resposta = await fetch(url);
        if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`);

        const disciplinas = await resposta.json();

        disciplinas.forEach((disciplina) => {
            const lista = document.querySelector(`#fase-${disciplina.fase} .lista-disciplinas`);
            if (lista) lista.appendChild(criarCartao(disciplina));
        });

        mensagem.hidden = true;
    } catch (erro) {
        console.error(erro);
        mensagem.textContent = 'Não foi possível carregar as disciplinas. Verifique se a API está rodando.';
    }
}

carregarDisciplinas();