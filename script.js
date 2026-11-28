// ==========================================
// CLÍNICA VIDA PLENA - script.js (Parte 3)
// O formulário monta uma mensagem e abre o WhatsApp.
// Nenhum dado fica guardado: ele só passa pelo navegador.
// ==========================================

// 1. CONFIGURAÇÃO: o que muda quando a clínica for real
// Formato: 55 + DDD + número, só dígitos (sem espaço, parênteses ou traço)
const WHATSAPP_CLINICA = "5500000000000";
const NOME_CLINICA = "Clínica Vida Plena";

// 2. PEGANDO OS ELEMENTOS DA PÁGINA
const form = document.getElementById("form-agendamento");
const campoNome = document.getElementById("nome");
const campoTipo = document.getElementById("tipo");
const campoData = document.getElementById("data");
const campoHorario = document.getElementById("horario");

// 3. BLOQUEAR DATAS PASSADAS
// O input type="date" aceita o atributo "min" no formato AAAA-MM-DD.
function dataDeHoje() {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0"); // meses começam em 0
  const dia = String(hoje.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

campoData.min = dataDeHoje();

// 4. CONVERTER A DATA PARA O PADRÃO BRASILEIRO
// O input entrega "2026-12-05"; o paciente lê "05/12/2026".
function formatarData(dataISO) {
  const [ano, mes, dia] = dataISO.split("-");
  return `${dia}/${mes}/${ano}`;
}

// 5. MONTAR A MENSAGEM
function montarMensagem(nome, tipo, data, horario) {
  return (
    `Olá, ${NOME_CLINICA}! Gostaria de agendar uma consulta.\n\n` +
    `Nome: ${nome}\n` +
    `Tipo de consulta: ${tipo}\n` +
    `Data desejada: ${formatarData(data)}\n` +
    `Período: ${horario}`
  );
}

// 6. QUANDO O FORMULÁRIO FOR ENVIADO
form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  const nome = campoNome.value.trim(); // trim() tira espaços das pontas

  // O "required" aceita um nome feito só de espaços, então checamos aqui também
  if (nome === "") {
    campoNome.setCustomValidity("Digite seu nome.");
    campoNome.reportValidity();
    return;
  }

  const mensagem = montarMensagem(
    nome,
    campoTipo.value,
    campoData.value,
    campoHorario.value
  );

  // encodeURIComponent transforma espaços, acentos e quebras de linha
  // em um formato que pode ir dentro de um link
  const link = `https://wa.me/${WHATSAPP_CLINICA}?text=${encodeURIComponent(mensagem)}`;

  window.open(link, "_blank", "noopener");
});

// 7. LIMPAR A MENSAGEM DE ERRO QUANDO O PACIENTE VOLTA A DIGITAR
campoNome.addEventListener("input", function () {
  campoNome.setCustomValidity("");
});

// ==========================================
// 8. MENU HAMBÚRGUER (celular)
// O botão alterna a classe "aberto" no menu e avisa o leitor de tela
// com aria-expanded. O CSS cuida de mostrar ou esconder.
// ==========================================
const menuBotao = document.querySelector(".menu-botao");
const menu = document.getElementById("menu");

function fecharMenu() {
  menu.classList.remove("aberto");
  menuBotao.setAttribute("aria-expanded", "false");
  menuBotao.setAttribute("aria-label", "Abrir menu");
}

menuBotao.addEventListener("click", function () {
  const abrindo = !menu.classList.contains("aberto");
  menu.classList.toggle("aberto", abrindo);
  menuBotao.setAttribute("aria-expanded", String(abrindo));
  menuBotao.setAttribute("aria-label", abrindo ? "Fechar menu" : "Abrir menu");
});

// Fecha ao clicar em um link do menu (senão ele cobre a seção)
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", fecharMenu);
});

// Fecha com a tecla Esc
document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") fecharMenu();
});
