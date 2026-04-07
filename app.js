let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');

function verificarChute() {
    let chute = document.querySelector('input').value;
    console.log(chute == numeroSecreto);

    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        exibirTextoNaTela(`p` , `O número secreto era ${numeroSecreto} e você acertou em ${tentativas} tentativas!`);
        document.getElementById('reiniciar').disabled = false;
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('h1', 'Errou!');
            exibirTextoNaTela('p', 'O número secreto é menor que ' + chute);
        } else {
            exibirTextoNaTela('h1', 'Errou!');
            exibirTextoNaTela('p', 'O número secreto é maior que ' + chute);
        }
    }
}

function reiniciar() {
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 1;
    document.querySelector('input').value = '';
    exibirTextoNaTela('h1', 'Adivinhe o número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
    document.getElementById('reiniciar').disabled = true;
}

function gerarNumeroAleatorio() {
    return parseInt(Math.random() * 10 + 1);
}

tentativas++;










