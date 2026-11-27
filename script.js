// 1) DADOS: cada objeto descreve um serviço
const servicos = [
  {
    nome: "Instalação elétrica",
    descricao: "Tomadas, chuveiros, lustres e revisão do quadro de luz.",
    preco: 150,
    imagem: "imagens/eletricista.svg"
  },
  {
    nome: "Reparo hidráulico",
    descricao: "Vazamentos, torneiras, descargas e entupimentos.",
    preco: 120,
    imagem: "imagens/encanador.svg"
  },
  {
    nome: "Pintura de ambientes",
    descricao: "Paredes e tetos com acabamento limpo e material incluso.",
    preco: 400,
    imagem: "imagens/pintura.svg"
  },
  {
    nome: "Limpeza residencial",
    descricao: "Faxina completa para casas e apartamentos.",
    preco: 180,
    imagem: "imagens/limpeza.svg"
  },
  {
    nome: "Manutenção de ar-condicionado",
    descricao: "Limpeza, carga de gás e instalação de aparelhos split.",
    preco: 220,
    imagem: "imagens/arcondicionado.svg"
  },
  {
    nome: "Jardinagem",
    descricao: "Poda, corte de grama e cuidado com plantas.",
    preco: 130,
    imagem: "imagens/jardinagem.svg"
  }
];

// 2) COMPONENTE: recebe um serviço e devolve um card completo
function criarCard(servico) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = servico.imagem;
  imagem.alt = servico.nome;

  const corpo = document.createElement("div");
  corpo.className = "card-corpo";

  const nome = document.createElement("h3");
  nome.textContent = servico.nome;

  const descricao = document.createElement("p");
  descricao.className = "descricao";
  descricao.textContent = servico.descricao;

  const preco = document.createElement("p");
  preco.className = "preco";
  const valor = servico.preco.toLocaleString(
    "pt-BR",
    { style: "currency", currency: "BRL" }
  );
  preco.innerHTML = "A partir de <strong>" + valor + "</strong>";

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Pedir orçamento";

  botao.addEventListener("click", function () {
    alert("Orçamento solicitado: " + servico.nome);
  });

  corpo.append(nome, descricao, preco, botao);
  card.append(imagem, corpo);
  return card;
}

// 3) EXIBIÇÃO: um card por serviço, usando a mesma função
function mostrarServicos() {
  const lista = document.getElementById("lista-servicos");

  servicos.forEach(function (servico) {
    const card = criarCard(servico);
    lista.appendChild(card);
  });
}

mostrarServicos();
