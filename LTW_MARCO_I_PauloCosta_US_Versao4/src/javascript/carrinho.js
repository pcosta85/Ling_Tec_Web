/* =====================================================
   PROJETO: ESPLANADA MORABEZA
   INSTITUICAO: UNIVERSIDADE DE SANTIAGO
   CURSO: ENGENHARIA INFORMATICA
   DISCIPLINA: LINGUAGEM E TECNOLOGIAS WEB

   FICHA DE EXERCICIOS 5
   PARTE I   - FUNDAMENTOS E CONTROLO DE FLUXO
   PARTE II  - FUNCOES, ARRAYS E OBJETOS
   PARTE III - DOM E EVENTOS
   ===================================================== */

"use strict";


/* =====================================================
   PARTE I - FUNDAMENTOS E CONTROLO DE FLUXO
   ===================================================== */

{

    console.log("========================================");
    console.log("ESPLANADA MORABEZA");
    console.log("FICHA 5 - PARTE I");
    console.log("========================================");


    /* 1. CONSTANTES E VARIAVEIS */

    console.group("1. Constantes e variaveis");

    const precoC = 250;
    const precoP = 150;
    const precoD = 600;

    const nomeProduto = "Sumo natural";

    let quantidade = 2;

    let subtotal = precoC * quantidade;

    console.log(`Produto: ${nomeProduto}`);
    console.log(`Preco unitario: ${precoC} CVE`);
    console.log(`Quantidade: ${quantidade}`);
    console.log(`Subtotal: ${subtotal} CVE`);

    quantidade = 3;

    subtotal = precoC * quantidade;

    console.log(
        `${nomeProduto} | Quantidade: ${quantidade} | Subtotal: ${subtotal} CVE`
    );

    console.groupEnd();


    /* 2. TIPOS DE DADOS */

    console.group("2. Tipos de dados");

    console.log("Tipo do nome:", typeof nomeProduto);

    console.log("Tipo do preco:", typeof precoC);

    console.log("Tipo da quantidade:", typeof quantidade);

    console.log("Tipo do subtotal:", typeof subtotal);

    const descontoAplicado = false;

    console.log(
        "Tipo do desconto aplicado:",
        typeof descontoAplicado
    );

    console.groupEnd();


    /* 3. ESTRUTURA CONDICIONAL IF / ELSE */

    console.group("3. Calculo do desconto");

    const limiteDesconto = 1000;
    const taxaDesconto = 0.10;

    let totalBruto = 1100;
    let desconto = 0;

    if (totalBruto >= limiteDesconto) {

        desconto = totalBruto * taxaDesconto;

        console.log("Desconto de 10% aplicado.");

    } else {

        desconto = 0;

        console.log("Pedido sem desconto.");

    }

    let totalPagar = totalBruto - desconto;

    console.log(`Total bruto: ${totalBruto.toFixed(2)} CVE`);

    console.log(`Desconto: ${desconto.toFixed(2)} CVE`);

    console.log(`Total a pagar: ${totalPagar.toFixed(2)} CVE`);

    console.groupEnd();


    /* 4. TESTES DO LIMITE DO DESCONTO */

    console.group("4. Testes: 999, 1000 e 1001 CVE");

    const valoresTeste = [999, 1000, 1001];

    for (let i = 0; i < valoresTeste.length; i++) {

        let brutoTeste = valoresTeste[i];

        let descontoTeste = 0;

        if (brutoTeste >= limiteDesconto) {

            descontoTeste = brutoTeste * taxaDesconto;

        } else {

            descontoTeste = 0;

        }

        let pagarTeste = brutoTeste - descontoTeste;

        console.log("-----------------------------");

        console.log(`Bruto: ${brutoTeste.toFixed(2)} CVE`);

        console.log(
            `Desconto: ${descontoTeste.toFixed(2)} CVE`
        );

        console.log(
            `A pagar: ${pagarTeste.toFixed(2)} CVE`
        );

    }

    console.groupEnd();


    /* 5. COMPARACAO ESTRITA E CONVERSAO */

    console.group("5. Comparacao estrita");

    // === compara o valor e o tipo.
    // Uma string e um numero sao tipos diferentes.

    console.log('"3" === 3:', "3" === 3);

    // Number() converte a string num numero.

    console.log(
        'Number("3") === 3:',
        Number("3") === 3
    );

    console.log('Tipo de "3":', typeof "3");

    console.log(
        'Tipo de Number("3"):',
        typeof Number("3")
    );

    console.groupEnd();


    /* 6. SWITCH */

    console.group("6. Identificacao dos produtos");

    const codigosTeste = ["C", "P", "D", "X"];

    for (let i = 0; i < codigosTeste.length; i++) {

        let codigo = codigosTeste[i];

        let nome;
        let preco;

        switch (codigo) {

            case "C":

                nome = "Sumo natural";
                preco = precoC;

                break;

            case "P":

                nome = "Cappuccino";
                preco = precoP;

                break;

            case "D":

                nome = "Prato do dia";
                preco = precoD;

                break;

            default:

                nome = "Produto desconhecido";
                preco = null;

        }

        if (preco !== null) {

            console.log(
                `Codigo: ${codigo} | Produto: ${nome} | Preco: ${preco} CVE`
            );

        } else {

            console.log(
                `Codigo: ${codigo} | ${nome}`
            );

        }

    }

    console.groupEnd();


    /* 7. CICLO FOR */

    console.group("7. Ciclo for - quantidades de 1 a 5");

    for (let i = 1; i <= 5; i++) {

        let subtotalFor = precoC * i;

        console.log(
            `${i} unidade(s) de Sumo natural = ${subtotalFor} CVE`
        );

    }

    console.groupEnd();


    /* 8. CICLO WHILE */

    console.group("8. Ciclo while - quantidades de 1 a 5");

    let contador = 1;

    while (contador <= 5) {

        let subtotalWhile = precoC * contador;

        console.log(
            `${contador} unidade(s) de Sumo natural = ${subtotalWhile} CVE`
        );

        contador++;

    }

    console.groupEnd();


    /* 9. CONTINUE */

    console.group("9. Continue - ignorar quantidade 3");

    for (let i = 1; i <= 5; i++) {

        if (i === 3) {

            console.log("Quantidade 3 ignorada.");

            continue;

        }

        let subtotalContinue = precoC * i;

        console.log(
            `${i} unidade(s) = ${subtotalContinue} CVE`
        );

    }

    console.groupEnd();


    /* 10. BREAK */

    console.group("10. Break - parar ao atingir 1000 CVE");

    for (let i = 1; i <= 5; i++) {

        let subtotalBreak = precoC * i;

        console.log(
            `${i} unidade(s) = ${subtotalBreak} CVE`
        );

        if (subtotalBreak >= limiteDesconto) {

            console.log("Limite de 1000 CVE atingido.");

            break;

        }

    }

    console.groupEnd();

    console.log("========================================");

    console.log("PARTE I - EXECUCAO CONCLUIDA");

    console.log("========================================");

}


/* =====================================================
   PARTE II - FUNCOES, ARRAYS E OBJETOS
   ===================================================== */


/* 11. FUNCAO SUBTOTAL */

function subtotal(preco, quantidade) {

    // resultado e uma variavel local.
    // Existe apenas dentro desta funcao.

    const resultado = preco * quantidade;

    return resultado;

}


/* FUNCAO CALCULAR DESCONTO */

function calcularDesconto(totalBruto) {

    if (totalBruto >= 1000) {

        // Arredondar a duas casas decimais.

        return Math.round(
            totalBruto * 0.10 * 100
        ) / 100;

    }

    return 0;

}


/* 12. CATALOGO */

const catalogo = [

    {
        codigo: "CE",
        nome: "Café expresso",
        preco: 80
    },

    {
        codigo: "CL",
        nome: "Café com leite",
        preco: 120
    },

    {
        codigo: "P",
        nome: "Cappuccino",
        preco: 150
    },

    {
        codigo: "CH",
        nome: "Chá",
        preco: 100
    },

    {
        codigo: "AM",
        nome: "Água mineral",
        preco: 80
    },

    {
        codigo: "RF",
        nome: "Refrigerante",
        preco: 150
    },

    {
        codigo: "C",
        nome: "Sumo natural",
        preco: 250
    },

    {
        codigo: "SM",
        nome: "Sandes mista",
        preco: 180
    },

    {
        codigo: "TM",
        nome: "Tosta mista",
        preco: 200
    },

    {
        codigo: "HB",
        nome: "Hambúrguer",
        preco: 350
    },

    {
        codigo: "BF",
        nome: "Batata frita",
        preco: 200
    },

    {
        codigo: "CR",
        nome: "Cachupa refogada",
        preco: 350
    },

    {
        codigo: "D",
        nome: "Prato do dia",
        preco: 600
    },

    {
        codigo: "FG",
        nome: "Frango grelhado",
        preco: 700
    },

    {
        codigo: "PG",
        nome: "Peixe grelhado",
        preco: 850
    },

    {
        codigo: "GL",
        nome: "Gelado",
        preco: 200
    },

    {
        codigo: "BL",
        nome: "Bolo — fatia",
        preco: 150
    },

    {
        codigo: "PD",
        nome: "Pudim",
        preco: 200
    }

];


/* 13. CARRINHO DO UTILIZADOR */

// O carrinho deve iniciar vazio.

const carrinho = [];


/* 14. ADICIONAR COMPRA */

function adicionarCompra(
    codigo,
    quantidade,
    destino = carrinho
) {

    // Validar a quantidade.

    if (
        !Number.isSafeInteger(quantidade) ||
        quantidade <= 0 ||
        quantidade > 1000000
    ) {

        throw new Error(
            "A quantidade deve ser um inteiro de 1 a 1000000."
        );

    }

    // Localizar o produto no catalogo.

    for (let i = 0; i < catalogo.length; i++) {

        const produto = catalogo[i];

        if (produto.codigo === codigo) {

            // Criar uma nova linha por compra.

            const compra = {

                nome: produto.nome,

                preco: produto.preco,

                quantidade: quantidade

            };

            // Acrescentar ao carrinho indicado.

            destino.push(compra);

            return compra;

        }

    }

    throw new Error(
        "Codigo de produto desconhecido."
    );

}


/* 15. CALCULAR OS TOTAIS */

function calcularTotais(linhas = carrinho) {

    let totalBruto = 0;

    // Somar todos os subtotais.

    for (let i = 0; i < linhas.length; i++) {

        const compra = linhas[i];

        totalBruto += subtotal(
            compra.preco,
            compra.quantidade
        );

    }

    // Aplicar o desconto uma unica vez.

    const desconto = calcularDesconto(totalBruto);

    const totalPagar = totalBruto - desconto;

    return {

        totalBruto,

        desconto,

        totalPagar

    };

}


/* =====================================================
   16. TESTES DEMONSTRATIVOS

   Os testes utilizam um array temporario.
   Nao alteram o carrinho real do visitante.
   ===================================================== */

{

    console.log("FICHA 5 - PARTE II");


    /* 16.1. FUNCOES */

    console.group("11. Funcoes, parametros e return");

    console.log(
        "subtotal(250, 2):",
        subtotal(250, 2)
    );

    console.log(
        "subtotal(150, 3):",
        subtotal(150, 3)
    );

    console.log(
        "calcularDesconto(999):",
        calcularDesconto(999)
    );

    console.log(
        "calcularDesconto(1100):",
        calcularDesconto(1100)
    );

    console.assert(subtotal(250, 2) === 500);

    console.assert(subtotal(150, 3) === 450);

    console.assert(calcularDesconto(999) === 0);

    console.assert(calcularDesconto(1000) === 100);

    console.assert(calcularDesconto(1001) === 100.10);

    console.assert(calcularDesconto(1100) === 110);

    console.groupEnd();


    /* 16.2. CATALOGO E INDICES */

    console.group("12. Catalogo e indices");

    console.table(catalogo);

    console.log(
        "Primeiro:",
        catalogo[0].nome
    );

    console.log(
        "Ultimo:",
        catalogo[catalogo.length - 1].nome
    );

    console.groupEnd();


    /* 16.3. PUSH, POP E LENGTH */

    console.group("13. Copia, push, pop e length");

    const copiaCatalogo = [...catalogo];

    console.log(
        "Comprimento inicial:",
        copiaCatalogo.length
    );

    copiaCatalogo.push({

        codigo: "T",

        nome: "Produto de teste",

        preco: 100

    });

    console.log(
        "Depois de push:",
        copiaCatalogo.length
    );

    const removido = copiaCatalogo.pop();

    console.log(
        "Removido:",
        removido.nome
    );

    console.log(
        "Depois de pop:",
        copiaCatalogo.length
    );

    console.log(
        "Catalogo original:",
        catalogo.length
    );

    console.assert(
        copiaCatalogo.length === 3 &&
        catalogo.length === 3
    );

    console.groupEnd();


    /* 16.4. TESTE OBRIGATORIO */

    console.group("14. Compras e totais");

    // Criar um carrinho exclusivo para os testes.

    const carrinhoTeste = [];

    console.log(
        "Carrinho inicial:",
        carrinhoTeste.length
    );

    adicionarCompra("C", 2, carrinhoTeste);

    adicionarCompra("D", 1, carrinhoTeste);

    console.table(carrinhoTeste);

    const totais = calcularTotais(carrinhoTeste);

    console.log(
        `Total bruto: ${totais.totalBruto.toFixed(2)} CVE`
    );

    console.log(
        `Desconto: ${totais.desconto.toFixed(2)} CVE`
    );

    console.log(
        `Total a pagar: ${totais.totalPagar.toFixed(2)} CVE`
    );

    console.assert(totais.totalBruto === 1100);

    console.assert(totais.desconto === 110);

    console.assert(totais.totalPagar === 990);

    console.groupEnd();


    /* 16.5. OBJETOS E THIS */

    console.group("15. Objetos, notacoes e this");

    const linha = carrinhoTeste[0];

    linha.quantidade = 3;

    console.log(
        "Notacao de ponto:",
        linha.quantidade
    );

    console.log(
        "Parenteses retos:",
        linha["quantidade"]
    );

    linha.calcularSubtotal = function () {

        return this.preco * this.quantidade;

    };

    const peloMetodo = linha.calcularSubtotal();

    const pelaFuncao = subtotal(
        linha.preco,
        linha.quantidade
    );

    console.log("Metodo:", peloMetodo);

    console.log("Funcao:", pelaFuncao);

    console.assert(
        peloMetodo === pelaFuncao &&
        peloMetodo === 750
    );

    // Repor a quantidade original do teste.

    linha.quantidade = 2;

    console.assert(
        calcularTotais(carrinhoTeste).totalPagar === 990
    );

    // Verificar que o carrinho real esta vazio.

    console.assert(carrinho.length === 0);

    console.groupEnd();

    console.log("PARTE II - EXECUCAO CONCLUIDA");

}


/* =====================================================
   PARTE III - DOM E EVENTOS
   ===================================================== */


/* =====================================================
   17. SELECIONAR OS ELEMENTOS HTML
   ===================================================== */

// O atributo defer garante que o HTML foi analisado.

const formOrcamento = document.getElementById(
    "form-orcamento"
);

const campoProduto = document.getElementById(
    "orcamento-produto"
);

const campoQuantidade = document.getElementById(
    "orcamento-quantidade"
);

const listaCarrinho = document.getElementById(
    "lista-carrinho"
);

const avisoVazio = document.getElementById(
    "carrinho-vazio"
);

const estadoOrcamento = document.getElementById(
    "estado-orcamento"
);

const saidaBruto = document.getElementById(
    "total-bruto"
);

const saidaDesconto = document.getElementById(
    "total-desconto"
);

const saidaPagar = document.getElementById(
    "total-pagar"
);


/* =====================================================
   18. FORMATAR VALORES MONETARIOS
   ===================================================== */

function formatarCVE(valor) {

    return valor.toLocaleString("pt-PT", {

        minimumFractionDigits: 2,

        maximumFractionDigits: 2

    }) + " CVE";

}


/* =====================================================
   19. FUNCAO MOSTRAR CARRINHO
   ===================================================== */

function mostrarCarrinho() {

    // Limpar as linhas anteriormente apresentadas.

    listaCarrinho.textContent = "";

    // Percorrer todos os objetos do carrinho real.

    for (let i = 0; i < carrinho.length; i++) {

        const compra = carrinho[i];

        // Criar um elemento li.

        const li = document.createElement("li");

        // Calcular o subtotal da compra.

        const valor = subtotal(
            compra.preco,
            compra.quantidade
        );

        // Definir o texto da linha.

        li.textContent =
            `${compra.nome} — ${compra.quantidade} x ${formatarCVE(compra.preco)} = ${formatarCVE(valor)}`;

        // Acrescentar a linha a lista HTML.

        listaCarrinho.append(li);

    }

    // Mostrar aviso apenas quando nao existem compras.

    avisoVazio.hidden = carrinho.length !== 0;

    // Calcular os totais do carrinho real.

    const totais = calcularTotais();

    // Atualizar os elementos output.

    saidaBruto.textContent =
        formatarCVE(totais.totalBruto);

    saidaDesconto.textContent =
        formatarCVE(totais.desconto);

    saidaPagar.textContent =
        formatarCVE(totais.totalPagar);

}


/* =====================================================
   20. EVENTO SUBMIT
   ===================================================== */

// Confirmar que os elementos existem nesta pagina.

if (
    formOrcamento &&
    campoProduto &&
    campoQuantidade &&
    listaCarrinho &&
    avisoVazio &&
    estadoOrcamento &&
    saidaBruto &&
    saidaDesconto &&
    saidaPagar
) {

    // Registar um unico ouvinte de submit.

    formOrcamento.addEventListener(
        "submit",
        function (event) {

            // Impedir o recarregamento da pagina.

            event.preventDefault();

            // Obter o codigo do produto.

            const codigo = campoProduto.value;

            // Converter a quantidade em numero.

            const quantidade = Number(
                campoQuantidade.value
            );

            try {

                // Adicionar a compra ao carrinho real.

                const compra = adicionarCompra(
                    codigo,
                    quantidade
                );

                // Atualizar o DOM.

                mostrarCarrinho();

                // Informar o utilizador.

                estadoOrcamento.textContent =
                    compra.nome + " adicionado ao carrinho.";

                // Repor a quantidade para a compra seguinte.

                campoQuantidade.value = "1";

            } catch (erro) {

                // Apresentar a mensagem de validacao.

                estadoOrcamento.textContent =
                    erro.message;

            }

        }
    );


    /* 21. INICIALIZACAO DO SIMULADOR */

    // Apresentar os valores iniciais: zero CVE.

    mostrarCarrinho();

}


/* =====================================================
   FIM DA FICHA DE EXERCICIOS 5
   ===================================================== */