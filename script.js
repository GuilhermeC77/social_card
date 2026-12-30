"use strict";

const ENDERECO = document.querySelector('meta[property="og:url"]').content;

/** Alterna o tema e guarda a escolha. O tema inicial é aplicado no <head>. */
function iniciarTema() {
  const botao = document.querySelector(".tema");
  const raiz = document.documentElement;
  const refletirNoBotao = () =>
    botao.setAttribute("aria-pressed", String(raiz.classList.contains("escuro")));

  botao.addEventListener("click", () => {
    const escuro = raiz.classList.toggle("escuro");
    refletirNoBotao();
    try {
      localStorage.setItem("tema", escuro ? "escuro" : "claro");
    } catch {
      // Sem armazenamento, a escolha vale só para esta visita.
    }
  });

  refletirNoBotao();
}

/** Abre o painel com QR Code, cópia do link e envio para aplicativos. */
function iniciarCompartilhamento() {
  const painel = document.querySelector(".painel");
  const aviso = painel.querySelector(".painel__aviso");
  const enviar = painel.querySelector(".enviar");

  document.querySelector(".compartilhar").addEventListener("click", () => {
    aviso.textContent = "";
    painel.showModal();
  });

  painel.querySelector(".fechar").addEventListener("click", () => painel.close());
  painel.addEventListener("click", (evento) => {
    if (evento.target === painel) painel.close();
  });

  painel.querySelector(".copiar").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(ENDERECO);
      aviso.textContent = "Link copiado.";
    } catch {
      aviso.textContent = `Não foi possível copiar. O endereço é ${ENDERECO}`;
    }
  });

  enviar.hidden = !navigator.share;
  enviar.addEventListener("click", () => {
    // A promessa é rejeitada quando a pessoa cancela o envio.
    navigator.share({ title: document.title, url: ENDERECO }).catch(() => {});
  });
}

iniciarTema();
iniciarCompartilhamento();
