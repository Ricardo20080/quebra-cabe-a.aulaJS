const botao = document.getElementById("btnAtivar");
const peca = document.getElementById("peca");

const statusTexto = document.getElementById("statusTexto");
const icone = document.getElementById("iconePeca");
const titulo = document.getElementById("tituloPeca");
const texto = document.getElementById("textoPeca");

// controle de estado
let ativa = false;

// BOTÃO ATIVAR / DESATIVAR
botao.addEventListener("click", () => {
  ativa = !ativa; // alterna estado

  if (ativa) {
    // ATIVAR
    statusTexto.innerText = "Desbloqueada";

    peca.classList.remove("bloqueada");
    peca.classList.add("ativa");

    icone.innerText = "🔓";
    titulo.innerText = "Peça Ativa";
    texto.innerText = "Clique para ir para a próxima página!";

    botao.innerText = "Desativar Peça";

  } else {
    // DESATIVAR
    statusTexto.innerText = "Bloqueada";

    peca.classList.remove("ativa");
    peca.classList.add("bloqueada");

    icone.innerText = "🔒";
    titulo.innerText = "Peça Bloqueada";
    texto.innerText = "Aguardando interação...";

    botao.innerText = "Ativar Peça";
  }
});

// CLIQUE NA PEÇA
peca.addEventListener("click", () => {
  if (!ativa) return;

  window.location.href = "aula1.html";
});