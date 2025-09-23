// //O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let amigos = [];

function atualizarLista() {

    const listaHTML = document.getElementById('listaAmigos');
    
    listaHTML.innerHTML = '';

    for (let i = 0; i < amigos.length; i++) {
        const item = document.createElement('li');
        item.textContent = amigos[i];
       
        listaHTML.appendChild(item);
    }
}

function adicionarAmigo() {
    const caractereNome = document.getElementById('amigo');
    let  nomeDigitado = caractereNome.value.trim();

    if (nomeDigitado === '') {
        alert('Por favor, digite corretamente o nome do amigo.');
        caractereNome.focus();
        return;
    }

    const nomeCaseInsensitive = nomeDigitado.toLowerCase();
    const nomeJaExiste = amigos.some(amigo => amigo.toLowerCase() === nomeCaseInsensitive);
    
    if (nomeJaExiste) {
        alert('Um amigo com esse nome já está na lista (diferenças entre maiúsculas e minúsculas são ignoradas).\nPor favor, adicione um nome único.');
        caractereNome.value = ''; 
        caractereNome.focus(); 
        return; 
    }

    amigos.push(nomeDigitado);
    atualizarLista();
    caractereNome.value = '';
    caractereNome.focus();
}

function sortearAmigo(){
    if (amigos.length < 2) {
        alert('Adicione pelo menos 2 amigos para realizar o sorteio!');
        return;
    }

    let posiçãoSorteio = Math.floor(Math.random() * amigos.length);
    let nomeSorteado = amigos[posiçãoSorteio];

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
    resultado.innerHTML = `<li>${nomeSorteado}</li>`;
}