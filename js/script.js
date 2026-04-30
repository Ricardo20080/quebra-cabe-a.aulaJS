const blocos = document.querySelectorAll(".area-projeto");
const contador = document.getElementById("contador");

// =========================
// DADOS DAS PEÇAS
// =========================
const dados = [
  { emoji: "🧩", texto: "Peça 1 ativa", cor: "#22c55e", rota: "aulas/aula1.html" },
  { emoji: "⚙️", texto: "Peça 2 ativa", cor: "#3b82f6", rota: "aulas/aula2.html" },
  { emoji: "🚀", texto: "Peça 3 ativa", cor: "#a855f7", rota: "aulas/aula3.html" },
  { emoji: "🔥", texto: "Peça 4 ativa", cor: "#ef4444", rota: "aulas/aula4.html" },
  { emoji: "💡", texto: "Peça 5 ativa", cor: "#f59e0b", rota: "aulas/aula5.html" },
  { emoji: "🏆", texto: "Peça 6 ativa", cor: "#14b8a6", rota: "aulas/aula6.html" }
];

// =========================
// CONTADOR
// =========================
function atualizarContador() {
  contador.innerText = document.querySelectorAll(".peca.ativa").length;
}

// =========================
// PEÇAS
// =========================
blocos.forEach((bloco, index) => {

  const botao = bloco.querySelector(".btnAtivar");
  const peca = bloco.querySelector(".peca");

  const icone = bloco.querySelector(".icone");
  const texto = bloco.querySelector(".peca-conteudo p");
  const status = bloco.querySelector(".statusTexto");

  let ativa = false;

  // =========================
  // BOTÃO
  // =========================
  botao.addEventListener("click", () => {

    ativa = !ativa;

    // =========================
    // ATIVAR
    // =========================
    if (ativa) {

      // REGRA: apenas 1 ativa
      document.querySelectorAll(".peca").forEach(p => {

        p.classList.remove("ativa");
        p.classList.add("bloqueada");

        const ic = p.querySelector(".icone");
        const tx = p.querySelector(".peca-conteudo p");
        const st = p.closest(".area-projeto")?.querySelector(".statusTexto");

        if (ic) ic.innerText = "🔒";
        if (tx) tx.innerText = "Aguardando interação...";
        if (st) st.innerText = "Bloqueada";
      });

      // ativa atual
      peca.classList.add("ativa");
      peca.classList.remove("bloqueada");

      icone.innerText = dados[index].emoji;
      texto.innerText = dados[index].texto;
      status.innerText = "Desbloqueada";

      // cor personalizada
      peca.style.background = dados[index].cor;

      botao.innerText = "Desativar";

    }

    // =========================
    // DESATIVAR
    // =========================
    else {

      peca.classList.remove("ativa");
      peca.classList.add("bloqueada");

      icone.innerText = "🔒";
      texto.innerText = "Aguardando interação...";
      status.innerText = "Bloqueada";

      peca.style.background = "";

      botao.innerText = "Ativar Peça";
    }

    atualizarContador();

    // =========================
    // FINAL
    // =========================
    if (document.querySelectorAll(".peca.ativa").length === 6) {
      setTimeout(() => {
        alert("🎉 Parabéns, você completou a fase 1!");
      }, 200);
    }

  });

  // =========================
  // CLIQUE NA PEÇA
  // =========================
  peca.addEventListener("click", () => {

    if (!peca.classList.contains("ativa")) return;

    window.location.href = dados[index].rota;
  });

});