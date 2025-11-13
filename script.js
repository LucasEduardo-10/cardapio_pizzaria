// ===============================
// Dados do Cardápio
// ===============================
const listaDePizzas = [
  {
    "id": 1,
    "nome": "Margherita Clássica",
    "ingredientes": "Molho de tomate, mussarela fresca, manjericão e azeite.",
    "preco": "R$ 45,00",
    "imagem": "images\\Margherita Clássica.jpg"
  },
  {
    "id": 2,
    "nome": "Calabresa Picante",
    "ingredientes": "Molho de tomate, mussarela, calabresa, pimenta e cebola roxa.",
    "preco": "R$ 48,00",
    "imagem": "images\\Calabresa Picante.jpg"
  },
  {
    "id": 3,
    "nome": "Quatro Queijos",
    "ingredientes": "Molho de tomate, mussarela, provolone, parmesão e gorgonzola.",
    "preco": "R$ 52,00",
    "imagem": "images\\Quatro Queijos.jpg"
  },
  {
    "id": 4,
    "nome": "Frango com Catupiry",
    "ingredientes": "Molho de tomate, mussarela, frango desfiado e catupiry original.",
    "preco": "R$ 50,00",
    "imagem": "images\\frango com catupiry.jpg"
  },
  {
    "id": 5,
    "nome": "Portuguesa Completa",
    "ingredientes": "Molho, mussarela, presunto, ovo, cebola, pimentão e azeitonas.",
    "preco": "R$ 53,00",
    "imagem": "images\\Portuguesa Completa.jpg"
  },
  {
    "id": 6,
    "nome": "Vegana (Nova!)",
    "ingredientes": "Molho de tomate, queijo vegano, brócolis, milho, ervilha e pimentão.",
    "preco": "R$ 55,00",
    "imagem": "images\\Vegana (Nova!).jpg"
  }
];

// ===============================
// Montar o cardápio dinamicamente
// ===============================
const container = document.getElementById('pizza-menu');

// Para cada pizza, cria um card Bootstrap
listaDePizzas.forEach(pizza => {
  const col = document.createElement('div');
  col.className = 'col-lg-4 col-md-6 col-sm-12';

  col.innerHTML = `
    <div class="card h-100 shadow-sm">
      <img src="${pizza.imagem}" class="card-img-top" alt="${pizza.nome}">
      <div class="card-body">
        <h5 class="card-title">${pizza.nome}</h5>
        <p class="card-text text-muted">${pizza.ingredientes}</p>
      </div>
      <div class="card-footer text-center bg-light">
        <span class="fw-bold text-danger">${pizza.preco}</span>
      </div>
    </div>
  `;

  container.appendChild(col);
});
