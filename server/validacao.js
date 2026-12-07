const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarDoador(dados = {}) {
  const { nome, email, telefone } = dados;
  if (typeof nome !== "string" || nome.trim() === "") return "Nome é obrigatório";
  if (nome.length > 150) return "Nome deve ter no máximo 150 caracteres";
  if (email && !FORMATO_EMAIL.test(email)) return "E-mail inválido";
  if (email && email.length > 100) return "E-mail deve ter no máximo 100 caracteres";
  if (telefone && String(telefone).length > 20) return "Telefone deve ter no máximo 20 caracteres";
  return null;
}

export function validarLogin(dados = {}) {
  if (!dados.email || !dados.senha) return "Informe e-mail e senha";
  return null;
}

const FORMATO_DATA = /^\d{4}-\d{2}-\d{2}$/;

function dataValida(texto) {
  if (typeof texto !== "string" || !FORMATO_DATA.test(texto)) return false;
  const data = new Date(`${texto}T00:00:00Z`);
  return !Number.isNaN(data.getTime()) && data.toISOString().slice(0, 10) === texto;
}

export function validarDoacao(dados = {}) {
  const { id_doador, data_doacao, observacao, itens } = dados;
  if (!Number.isInteger(id_doador) || id_doador <= 0) {
    return "id_doador é obrigatório e deve ser um número inteiro";
  }
  if (!dataValida(data_doacao)) return "data_doacao deve estar no formato AAAA-MM-DD";
  if (observacao && String(observacao).length > 255) {
    return "Observação deve ter no máximo 255 caracteres";
  }
  if (!Array.isArray(itens) || itens.length === 0) {
    return "A doação precisa de pelo menos um item";
  }
  const vistos = new Set();
  for (const item of itens) {
    if (!Number.isInteger(item?.id_item) || item.id_item <= 0) {
      return "id_item deve ser um número inteiro";
    }
    if (!Number.isInteger(item.quantidade) || item.quantidade <= 0) {
      return "A quantidade de cada item deve ser um número inteiro maior que zero";
    }
    if (vistos.has(item.id_item)) return "O mesmo item não pode aparecer duas vezes";
    vistos.add(item.id_item);
  }
  return null;
}
