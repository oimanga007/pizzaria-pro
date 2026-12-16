// ==========================================
// DADOS DAS PIZZAS
// ==========================================

const pizzas = [
  {
    id: "pepperoni",
    nome: "Pepperoni Supreme",
    foto: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800",
    preco: 46.90,
    quantidade: 0
  },
  {
    id: "calabresa",
    nome: "Calabresa Especial",
    foto: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800",
    preco: 39.90,
    quantidade: 0
  },
  {
    id: "chocolate",
    nome: "Chocolate Supreme",
    foto: "https://images.unsplash.com/photo-1546941222-e66ab3973daf?w=800",
    preco: 46.90,
    quantidade: 0
  },
  {
    id: "banana",
    nome: "Banana com Canela",
    foto: "https://images.unsplash.com/photo-1565546351602-100c37e08e0e?w=800",
    preco: 38.90,
    quantidade: 0
  },
  {
    id: "legumes",
    nome: "Vegana de Legumes",
    foto: "https://images.unsplash.com/photo-1551978129-b73f45d132eb?w=800",
    preco: 44.90,
    quantidade: 0
  },
  {
    id: "rucula",
    nome: "Vegana de Rúcula",
    foto: "https://images.unsplash.com/photo-1606674727310-6d55b6960d8f?w=800",
    preco: 45.90,
    quantidade: 0
  }
];

// ==========================================
// ELEMENTOS DO HTML
// ==========================================

const abrirCarrinho = document.querySelector("#abrir-carrinho");
const fecharCarrinho = document.querySelector("#fechar-carrinho");
const fundoCarrinho = document.querySelector("#fundo-carrinho");

const listaCarrinho = document.querySelector("#lista-carrinho");

const quantidadeGeral = document.querySelector("#quantidade-geral");
const quantidadeCarrinho = document.querySelector("#quantidade-carrinho");

const totalCarrinho = document.querySelector("#total-carrinho");
const totalFinalizacao = document.querySelector("#total-finalizacao");

const botaoFinalizar = document.querySelector("#botao-finalizar");

const fundoFinalizacao = document.querySelector("#fundo-finalizacao");
const fecharFinalizacao = document.querySelector("#fechar-finalizacao");

const formulario = document.querySelector("#formulario-pedido");

const fundoConfirmacao = document.querySelector("#fundo-confirmacao");
const fecharConfirmacao = document.querySelector("#fechar-confirmacao");

// ==========================================
// FORMATAÇÃO DE PREÇO
// ==========================================

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// ==========================================
// CALCULAR TOTAL E QUANTIDADE
// ==========================================

function calcularQuantidade() {
  return pizzas.reduce((total, pizza) => {
    return total + pizza.quantidade;
  }, 0);
}

function calcularTotal() {
  return pizzas.reduce((total, pizza) => {
    return total + pizza.preco * pizza.quantidade;
  }, 0);
}

// ==========================================
// ATUALIZAR CARRINHO
// ==========================================

function atualizarCarrinho() {
  const quantidade = calcularQuantidade();
  const total = calcularTotal();

  quantidadeGeral.textContent = quantidade;
  quantidadeCarrinho.textContent = quantidade;

  totalCarrinho.textContent = formatarPreco(total);
  totalFinalizacao.textContent = formatarPreco(total);

  listaCarrinho.innerHTML = "";

  const pizzasSelecionadas = pizzas.filter(pizza => {
    return pizza.quantidade > 0;
  });

  pizzasSelecionadas.forEach(pizza => {
    const produto = document.createElement("div");

    produto.className = "produto-carrinho";

    produto.innerHTML = `
      <div class="info-produto">

        <h3>${pizza.nome}</h3>

        <p>${formatarPreco(pizza.preco * pizza.quantidade)}</p>

        <div class="controle-quantidade">

          <button
            class="diminuir"
            data-id="${pizza.id}"
            type="button"
          >-</button>

          <span>${pizza.quantidade}</span>

          <button
            class="aumentar"
            data-id="${pizza.id}"
            type="button"
          >+</button>

        </div>

      </div>

      <div class="foto-produto">
        <img src="${pizza.foto}" alt="${pizza.nome}">
      </div>

      <button
        class="remover-produto"
        data-id="${pizza.id}"
        title="Remover produto"
        type="button"
      >
        <i class="fa-solid fa-trash"></i>
      </button>
    `;

    listaCarrinho.appendChild(produto);
  });
}

// ==========================================
// ADICIONAR PIZZA
// ==========================================

document.querySelectorAll(".adicionar").forEach(botao => {
  botao.addEventListener("click", () => {
    const id = botao.dataset.id;

    const pizza = pizzas.find(p => p.id === id);

    if (!pizza) return;

    pizza.quantidade++;

    atualizarCarrinho();
  });
});

// ==========================================
// AUMENTAR, DIMINUIR E REMOVER
// ==========================================

listaCarrinho.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");

  if (!botao) return;

  const id = botao.dataset.id;

  const pizza = pizzas.find(p => p.id === id);

  if (!pizza) return;

  if (botao.classList.contains("aumentar")) {
    pizza.quantidade++;
  }

  if (botao.classList.contains("diminuir")) {
    if (pizza.quantidade > 0) {
      pizza.quantidade--;
    }
  }

  if (botao.classList.contains("remover-produto")) {
    pizza.quantidade = 0;
  }

  atualizarCarrinho();
});

// ==========================================
// ABRIR CARRINHO
// ==========================================

abrirCarrinho.addEventListener("click", () => {
  fundoCarrinho.hidden = false;

  document.documentElement.style.overflow = "hidden";
});

// ==========================================
// FECHAR CARRINHO
// ==========================================

function sairCarrinho() {
  fundoCarrinho.hidden = true;

  document.documentElement.style.overflow = "auto";
}

fecharCarrinho.addEventListener("click", sairCarrinho);

fundoCarrinho.addEventListener("click", (evento) => {
  if (evento.target === fundoCarrinho) {
    sairCarrinho();
  }
});

// ==========================================
// PESQUISAR PIZZAS
// ==========================================

const campoPesquisa = document.querySelector("#pesquisa");

let categoriaAtual = "todas";

function filtrarPizzas() {
  const pesquisa = campoPesquisa.value.toLowerCase().trim();

  document.querySelectorAll(".pizza_card").forEach(card => {
    const nome = card.querySelector(".nome").textContent.toLowerCase();

    const categoria = card.dataset.categoria;

    const correspondeNome = nome.includes(pesquisa);

    const correspondeCategoria =
      categoriaAtual === "todas" || categoria === categoriaAtual;

    card.style.display =
      correspondeNome && correspondeCategoria ? "block" : "none";
  });
}

campoPesquisa.addEventListener("input", filtrarPizzas);

// ==========================================
// FILTRAR CATEGORIAS
// ==========================================

document.querySelectorAll(".classes button").forEach(botao => {
  botao.addEventListener("click", () => {
    categoriaAtual = botao.dataset.categoria;

    document.querySelectorAll(".classes button").forEach(item => {
      item.classList.remove("ativo");
    });

    botao.classList.add("ativo");

    filtrarPizzas();
  });
});

// ==========================================
// ABRIR FINALIZAÇÃO
// ==========================================

botaoFinalizar.addEventListener("click", () => {
  if (calcularQuantidade() === 0) {
    alert("Adicione pelo menos uma pizza ao carrinho.");
    return;
  }

  sairCarrinho();

  fundoFinalizacao.hidden = false;

  document.documentElement.style.overflow = "hidden";
});

// ==========================================
// FECHAR FINALIZAÇÃO
// ==========================================

fecharFinalizacao.addEventListener("click", () => {
  fundoFinalizacao.hidden = true;

  document.documentElement.style.overflow = "auto";
});

// ==========================================
// MÁSCARA DO TELEFONE
// ==========================================

const telefone = document.querySelector("#telefone");

telefone.addEventListener("input", () => {
  let valor = telefone.value.replace(/\D/g, "").slice(0, 11);

  if (valor.length > 0) {
    valor = valor.replace(/^(\d{2})(\d)/, "($1) $2");
  }

  if (valor.replace(/\D/g, "").length > 7) {
    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");
  }

  telefone.value = valor;
});

// ==========================================
// CONFIRMAR PEDIDO DEMONSTRATIVO
// ==========================================

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const numero = telefone.value.replace(/\D/g, "");

  if (numero.length !== 11) {
    alert("Digite um telefone completo com DDD.");
    telefone.focus();
    return;
  }

  // Zera todas as quantidades.
  pizzas.forEach(pizza => {
    pizza.quantidade = 0;
  });

  atualizarCarrinho();

  // Fecha a finalização.
  fundoFinalizacao.hidden = true;

  // Abre a confirmação.
  fundoConfirmacao.hidden = false;

  formulario.reset();
});

// ==========================================
// FECHAR CONFIRMAÇÃO
// ==========================================

fecharConfirmacao.addEventListener("click", () => {
  fundoConfirmacao.hidden = true;

  document.documentElement.style.overflow = "auto";
});
