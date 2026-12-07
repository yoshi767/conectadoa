import "./style.css";
import { lerNomeUsuario, lerToken, sair, verificarSaude } from "./api.js";
import { telaDoacoes, telaNovaDoacao } from "./pages/doacoes.js";
import { telaDoadores } from "./pages/doadores.js";
import { telaLogin } from "./pages/login.js";

const app = document.querySelector("#app");
const nav = document.querySelector("nav");
const areaUsuario = document.querySelector("#area-usuario");

// Cada endereço depois do # mostra uma tela
const rotas = {
  "#/doadores": telaDoadores,
  "#/doacoes/nova": telaNovaDoacao,
  "#/doacoes": telaDoacoes,
};

async function navegar() {
  // Sem token, qualquer endereço mostra o login
  if (!lerToken()) {
    nav.hidden = true;
    areaUsuario.hidden = true;
    telaLogin(app, aoEntrar);
    return;
  }

  nav.hidden = false;
  areaUsuario.hidden = false;
  document.querySelector("#nome-usuario").textContent = lerNomeUsuario();

  const rota = rotas[location.hash] ? location.hash : "#/doadores";
  for (const link of nav.querySelectorAll("a")) {
    if (link.getAttribute("href") === rota) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  await rotas[rota](app);
}

async function aoEntrar() {
  if (location.hash !== "#/doadores") location.hash = "#/doadores";
  else await navegar();
}

document.querySelector("#sair").addEventListener("click", async () => {
  sair();
  await navegar();
});

window.addEventListener("hashchange", navegar);
await navegar();

// Indicador no rodapé, herdado da Aula 1
const statusApi = document.querySelector("#status-api");
verificarSaude()
  .then((saude) => (statusApi.textContent = `${saude.status}, banco: ${saude.banco}`))
  .catch(() => (statusApi.textContent = "fora do ar"));
