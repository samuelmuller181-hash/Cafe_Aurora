console.log('café Aurora - script carregado!');

const nomeCafe = 'Café Aurora';
const anoFundacao = 2020;
const anoAtual = new Date().getFullYear();
const anosDeCasa = anoAtual - anoFundacao;

const precoExpresso = 7;
const precoCappuccino = 12;
const precoPaoNaChapa = 8;
const precoBolo = 10;

const totalItens = 4;
const soma = precoExpresso + precoCappuccino + precoPaoNaChapa + precoBolo;
const precoMedio = soma / totalItens;
  
console.log(`Preço médio: R$ ${precoMedio}`);
console.log(`${nomeCafe} está no ar há ${anosDeCasa} anos.`);
  
function formatarPreco(valor) {
    valor = valor.replace(",", ".");
    valor = Number(valor);
    return `R$ ${valor.toFixed(2)}`;
}

const cafeAberto = (hora) => {
    return hora >= 8 && hora < 19;
};

console.log("O café está aberto às 10h?", cafeAberto(10)); 

const preços = [7,12,8,10];

console.log(preços[0]);
console.log(preços[3]);
console.log(preços.length);
preços.push(15);
console.log(preços)
for (const preço of preços) {
    console.log(`Preço: R$ ${preço}`);
}

const objetos = [
  { nome: "Espresso", preco: 7},
  { nome: "Capuccino", preco: 12},
  { nome: "Bolo do dia", preco: 10},
  { nome: "pão na chapa", preco: 8}
];

const nomes = objetos.map(item => item.nome);
console.log(nomes);

const precos = objetos.filter(item => item.preco < 10);
console.log(precos);

const item = objetos.find(item => item.nome === "Espresso");
console.log(item);

const total = objetos.reduce((acumulador, item) => {return acumulador + item.preco;}, 0);
console.log("Soma de tudo " + total);

const titulo = document.querySelector(".hero_titulo");
titulo.textContent = "A melhor cafeteria da cidade";

const todosOsLinks = document.querySelectorAll(".menu a");
console.log(`A página possui ${todosOsLinks.length} links.`);



