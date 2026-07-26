// ===============================
// PRODUTOS DA VM IMPORTS
// ===============================

const produtos = [

    {
        id: 1,
        nome: "iPhone 15 Pro",
        armazenamento: "256GB",
        bateria: "100%",
        preco: 5899,
        estoque: 1,
        imagem: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-naturaltitanium-select?wid=470&hei=556&fmt=png-alpha"
    },

    {
        id: 2,
        nome: "iPhone 14 Pro",
        armazenamento: "128GB",
        bateria: "98%",
        preco: 4299,
        estoque: 1,
        imagem: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-14-pro-deeppurple-select?wid=470&hei=556&fmt=png-alpha"
    },

    {
        id: 3,
        nome: "iPhone 13",
        armazenamento: "128GB",
        bateria: "100%",
        preco: 3499,
        estoque: 0,
        imagem: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-01.jpg"
    },

    {
        id: 4,
        nome: "iPhone 12",
        armazenamento: "128GB",
        bateria: "95%",
        preco: 2799,
        estoque: 1,
      imagem: "img/iphone-12.png"
    },

    {
        id: 5,
        nome: "iPhone 11",
        armazenamento: "64GB",
        bateria: "90%",
        preco: 1899,
        estoque: 0,
        imagem: "img/iphone-11.png"
    }

];



// ===============================
// GERAR CARDS
// ===============================

const grid = document.getElementById("listaProdutos");


function carregarProdutos(){

    if(!grid) return;


    grid.innerHTML = "";


    produtos.forEach(produto => {


        const card = `

        <div class="card">


            <div class="imagem-produto">

                <img 
                src="${produto.imagem}" 
                alt="${produto.nome}"
                >

            </div>


            <h3>${produto.nome}</h3>


            <p>
            ${produto.armazenamento}
            </p>


            <p>
            🔋 Saúde da bateria:
            <strong>${produto.bateria}</strong>
            </p>


            <h2>
            R$ ${produto.preco.toLocaleString("pt-BR")}
            </h2>


            ${
                produto.estoque > 0

                ?

                `

                <span class="estoque">
                🟢 Disponível
                </span>


                <button onclick="comprar(${produto.id})">
                Comprar pelo WhatsApp
                </button>

                `

                :

                `

                <span class="esgotado">
                🔴 Produto esgotado
                </span>

                `

            }


        </div>

        `;


        grid.innerHTML += card;


    });


}


carregarProdutos();





// ===============================
// WHATSAPP
// ===============================


function comprar(id){


    const produto = produtos.find(
        item => item.id === id
    );


    const numero = "5548999786988";


    const mensagem = 
    `Olá! Tenho interesse no ${produto.nome} ${produto.armazenamento} da VM Imports. Gostaria de mais informações.`;


    const link =
    `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;


    window.open(link, "_blank");


}





// ===============================
// PESQUISA
// ===============================


const pesquisa = document.getElementById("pesquisa");


if(pesquisa){


    pesquisa.addEventListener("input", () => {


        const texto = pesquisa.value.toLowerCase();


        const cards = document.querySelectorAll(".card");


        cards.forEach(card => {


            const nome = card
            .querySelector("h3")
            .innerText
            .toLowerCase();


            if(nome.includes(texto)){

                card.style.display = "block";

            }else{

                card.style.display = "none";

            }


        });


    });


}





// ===============================
// FAQ
// ===============================


const perguntas = document.querySelectorAll(".faq-question");


perguntas.forEach(pergunta => {


    pergunta.addEventListener("click", () => {


        const item = pergunta.parentElement;


        item.classList.toggle("active");


    });


});



console.log("VM Imports carregada!");
console.log(produtos);
destaque: true