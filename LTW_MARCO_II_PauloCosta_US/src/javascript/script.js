
/* AquaPet — navegação e melhorias progressivas */

document.addEventListener('DOMContentLoaded', () => {
    const botao = document.getElementById('mobile_btn');
    const menu = document.getElementById('mobile_menu');
    const cabecalho = document.querySelector('header');

    if (botao && menu) {
        const icone = botao.querySelector('i');
        const mediaDesktop = window.matchMedia('(min-width: 1171px)');

        function definirMenu(aberto) {
            menu.hidden = !aberto;

            botao.setAttribute('aria-expanded', String(aberto));
            botao.setAttribute(
                'aria-label',
                aberto ? 'Fechar menu' : 'Abrir menu'
            );

            if (icone) {
                icone.classList.toggle('fa-bars', !aberto);
                icone.classList.toggle('fa-xmark', aberto);
            } else {
                botao.textContent = aberto ? '✕' : '☰';
            }
        }

        definirMenu(false);

        botao.addEventListener('click', () => {
            definirMenu(menu.hidden);
        });

        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => definirMenu(false));
        });

        document.addEventListener('keydown', evento => {
            if (evento.key === 'Escape' && !menu.hidden) {
                definirMenu(false);
                botao.focus();
            }
        });

        mediaDesktop.addEventListener('change', evento => {
            if (evento.matches) definirMenu(false);
        });
    }

    // Sombra no cabeçalho durante a deslocação
    if (cabecalho) {
        function atualizarSombra() {
            cabecalho.classList.toggle(
                'com-sombra',
                window.scrollY > 0
            );
        }

        window.addEventListener(
            'scroll',
            atualizarSombra,
            { passive: true }
        );

        atualizarSombra();
    }

    // Animações opcionais
    if (
        typeof ScrollReveal === 'function' &&
        window.innerWidth > 768 &&
        !window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    ) {
        const animacoes = [
            ['#cta', 'left'],
            ['#produto', 'bottom'],
            ['#contacto', 'right']
        ];

        const revelar = ScrollReveal();

        animacoes.forEach(([seletor, origem]) => {
            if (document.querySelector(seletor)) {
                revelar.reveal(seletor, {
                    origin: origem,
                    duration: 1200,
                    distance: '20px',
                    reset: false
                });
            }
        });
    }
});

// Marco 2 — simulador de orçamento.
const AquaPetOrcamento = (() => {
    "use strict";

    // 1. Catálogo: códigos únicos e preços numéricos em CVE.
    const catalogo = [
        { codigo: "T", nome: "Tartaruga", preco: 150 },
        { codigo: "O", nome: "Oranda", preco: 1000 },
        { codigo: "S", nome: "Palhaço Shubunkim", preco: 650 },
        { codigo: "D", nome: "Danio-Zebra", preco: 350 }
    ];

    const LIMITE_DESCONTO = 1000;
    const TAXA_DESCONTO = 0.10;
    const QUANTIDADE_MINIMA = 1;
    const QUANTIDADE_MAXIMA = 20;

    // 2. Funções de negócio.
    function procurarProduto(codigo) {
        return catalogo.find(produto => produto.codigo === codigo);
    }

    function quantidadeValida(valor) {
        return Number.isInteger(valor) &&
            valor >= QUANTIDADE_MINIMA &&
            valor <= QUANTIDADE_MAXIMA;
    }

    function calcularTotais(compras) {
        let totalBruto = 0;

        // Cada compra corresponde a uma linha, mesmo que o produto se repita.
        for (const compra of compras) {
            totalBruto += compra.subtotal;
        }

        const desconto = totalBruto >= LIMITE_DESCONTO
            ? Math.round(totalBruto * TAXA_DESCONTO * 100) / 100
            : 0;

        const valorPagar = Math.round((totalBruto - desconto) * 100) / 100;

        return { totalBruto, desconto, valorPagar };
    }

    function formatarCVE(valor) {
        return new Intl.NumberFormat("pt-PT", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(valor) + " CVE";
    }

    // 3. Inicialização — apenas na página de produtos.
    function iniciarSimulador() {
        const formulario = document.getElementById("form-orcamento");

        // Nas outras páginas, o menu e as funcionalidades anteriores continuam.
        if (!formulario) return;

        const campoProduto = document.getElementById("orcamento-produto");
        const campoQuantidade = document.getElementById("orcamento-quantidade");
        const erroProduto = document.getElementById("erro-produto");
        const erroQuantidade = document.getElementById("erro-quantidade");
        const listaCompras = document.getElementById("lista-compras");
        const totalBruto = document.getElementById("total-bruto");
        const desconto = document.getElementById("desconto");
        const valorPagar = document.getElementById("valor-pagar");
        const botaoAdicionar = document.getElementById("adicionar-compra");
        const botaoLimpar = document.getElementById("limpar-orcamento");
        const estado = document.getElementById("estado-orcamento");

        // O orçamento fica em memória enquanto a página estiver aberta.
        const compras = [];

        // 4. Gerar as opções do formulário a partir do catálogo JavaScript.
        for (const produto of catalogo) {
            const opcao = document.createElement("option");
            opcao.value = produto.codigo;
            opcao.textContent = produto.nome + " — " + formatarCVE(produto.preco);
            campoProduto.appendChild(opcao);
        }

        // 5. Mensagens de validação associadas aos campos.
        function mostrarErro(campo, destino, mensagem) {
            destino.textContent = mensagem;

            if (mensagem) {
                campo.setAttribute("aria-invalid", "true");
            } else {
                campo.removeAttribute("aria-invalid");
            }
        }

        // 6. Construção das linhas da tabela através do DOM.
        function criarLinha(compra, indice) {
            const linha = document.createElement("tr");
            const numero = document.createElement("th");
            numero.scope = "row";
            numero.textContent = String(indice + 1);
            linha.appendChild(numero);

            const valores = [
                compra.nome,
                String(compra.quantidade),
                formatarCVE(compra.preco),
                formatarCVE(compra.subtotal)
            ];

            for (const valor of valores) {
                const celula = document.createElement("td");
                celula.textContent = valor;
                linha.appendChild(celula);
            }

            return linha;
        }

        function atualizarOrcamento() {
            listaCompras.replaceChildren();

            if (compras.length === 0) {
                const linha = document.createElement("tr");
                const celula = document.createElement("td");
                celula.colSpan = 5;
                celula.textContent = "Ainda não existem produtos selecionados.";
                linha.appendChild(celula);
                listaCompras.appendChild(linha);
            } else {
                compras.forEach((compra, indice) => {
                    listaCompras.appendChild(criarLinha(compra, indice));
                });
            }

            const totais = calcularTotais(compras);
            totalBruto.textContent = formatarCVE(totais.totalBruto);
            desconto.textContent = formatarCVE(totais.desconto);
            valorPagar.textContent = formatarCVE(totais.valorPagar);
            botaoLimpar.disabled = compras.length === 0;

            return totais;
        }

        // 7. Evento submit: impedir recarregamento e validar antes de alterar.
        formulario.addEventListener("submit", evento => {
            evento.preventDefault();

            const produto = procurarProduto(campoProduto.value);
            const quantidade = campoQuantidade.valueAsNumber;

            const mensagemProduto = produto
                ? ""
                : "Selecione um produto válido.";

            const mensagemQuantidade = quantidadeValida(quantidade)
                ? ""
                : "Introduza uma quantidade inteira entre 1 e 20.";

            mostrarErro(campoProduto, erroProduto, mensagemProduto);
            mostrarErro(campoQuantidade, erroQuantidade, mensagemQuantidade);

            if (mensagemProduto || mensagemQuantidade) {
                estado.textContent = "Corrija os campos indicados. O orçamento não foi alterado.";
                (mensagemProduto ? campoProduto : campoQuantidade).focus();
                return;
            }

            // 8. Criar um objeto novo e acrescentá-lo ao array.
            const compra = {
                codigo: produto.codigo,
                nome: produto.nome,
                preco: produto.preco,
                quantidade: quantidade,
                subtotal: produto.preco * quantidade
            };

            compras.push(compra);

            const totais = atualizarOrcamento();
            estado.textContent = compra.nome + " adicionado ao orçamento. " +
                "Valor a pagar: " + formatarCVE(totais.valorPagar) + ".";

            formulario.reset();
            campoProduto.focus();
        });

        // 9. Limpar mensagens quando a entrada for corrigida.
        campoProduto.addEventListener("change", () => {
            if (procurarProduto(campoProduto.value)) {
                mostrarErro(campoProduto, erroProduto, "");
            }

            if (!erroProduto.textContent && !erroQuantidade.textContent) {
                estado.textContent = "";
            }
        });

        campoQuantidade.addEventListener("input", () => {
            if (quantidadeValida(campoQuantidade.valueAsNumber)) {
                mostrarErro(campoQuantidade, erroQuantidade, "");
            }

            if (!erroProduto.textContent && !erroQuantidade.textContent) {
                estado.textContent = "";
            }
        });

        // 10. Limpar o orçamento apenas por ação explícita do utilizador.
        botaoLimpar.addEventListener("click", () => {
            compras.length = 0;
            formulario.reset();
            mostrarErro(campoProduto, erroProduto, "");
            mostrarErro(campoQuantidade, erroQuantidade, "");
            atualizarOrcamento();
            estado.textContent = "Orçamento limpo.";
            campoProduto.focus();
        });

        atualizarOrcamento();
        botaoAdicionar.disabled = false;
    }

    document.addEventListener("DOMContentLoaded", iniciarSimulador);

    // Funcoes de calculo disponiveis na consola para testes academicos.
    return Object.freeze({ calcularTotais, quantidadeValida });
})();

// Marco 2 — validação do formulário de contacto.
const AquaPetContacto = (() => {
    "use strict";

    // 1. Regras dos campos: limites originais e opções permitidas.
    const LIMITE_NOME = 100;
    const LIMITE_EMAIL = 150;
    const LIMITE_MENSAGEM = 1000;
    const ASSUNTOS = ["animais", "produtos", "equipamentos", "outro"];

    // Cada função devolve uma mensagem de erro ou uma string vazia.
    function validarNome(valor) {
        if (valor.trim() === "") {
            return "Introduza o seu nome.";
        }
        if (valor.length > LIMITE_NOME) {
            return "O nome deve ter, no máximo, 100 caracteres.";
        }
        return "";
    }

    function validarEmail(valor, formatoInvalido = false) {
        const email = valor.trim();

        if (email === "") {
            return "Introduza um endereço de e-mail.";
        }
        if (valor.length > LIMITE_EMAIL) {
            return "O e-mail deve ter, no máximo, 150 caracteres.";
        }

        // Verificação básica: utilizador, @ e domínio com ponto.
        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (formatoInvalido || !formatoEmail.test(email)) {
            return "Introduza um e-mail válido, por exemplo nome@exemplo.com.";
        }

        return "";
    }

    function validarAssunto(valor) {
        if (!ASSUNTOS.includes(valor)) {
            return "Selecione um assunto da lista.";
        }
        return "";
    }

    function validarMensagem(valor) {
        if (valor.trim() === "") {
            return "Introduza uma mensagem.";
        }
        if (valor.length > LIMITE_MENSAGEM) {
            return "A mensagem deve ter, no máximo, 1000 caracteres.";
        }
        return "";
    }

    // 2. Executar apenas na página que possui o formulário de contacto.
    function iniciarContacto() {
        const formulario = document.getElementById("form-contacto");

        if (!formulario) return;

        const fieldset = document.getElementById("campos-contacto");
        const estado = document.getElementById("estado-formulario");

        const campos = [
            {
                campo: document.getElementById("nome"),
                erro: document.getElementById("erro-nome"),
                validar: campo => validarNome(campo.value),
                evento: "input"
            },
            {
                campo: document.getElementById("email"),
                erro: document.getElementById("erro-email"),
                validar: campo => validarEmail(
                    campo.value,
                    campo.validity.typeMismatch
                ),
                evento: "input"
            },
            {
                campo: document.getElementById("assunto"),
                erro: document.getElementById("erro-assunto"),
                validar: campo => validarAssunto(campo.value),
                evento: "change"
            },
            {
                campo: document.getElementById("mensagem"),
                erro: document.getElementById("erro-mensagem"),
                validar: campo => validarMensagem(campo.value),
                evento: "input"
            }
        ];

        // 3. Mostrar e remover mensagens associadas aos campos.
        function validarCampo(config) {
            const mensagem = config.validar(config.campo);

            config.erro.textContent = mensagem;

            if (mensagem) {
                config.campo.setAttribute("aria-invalid", "true");
            } else {
                config.campo.removeAttribute("aria-invalid");
            }

            return mensagem === "";
        }

        function mostrarEstado(tipo, mensagem) {
            estado.setAttribute("data-estado", tipo);
            estado.textContent = mensagem;
        }

        function limparEstado() {
            estado.removeAttribute("data-estado");
            estado.textContent = "";
        }

        // 4. Submissão demonstrativa: nunca enviar dados para um servidor.
        formulario.addEventListener("submit", evento => {
            evento.preventDefault();

            let primeiroInvalido = null;
            let numeroErros = 0;

            // Validar todos os campos sem interromper no primeiro erro.
            for (const config of campos) {
                if (!validarCampo(config)) {
                    numeroErros++;

                    if (primeiroInvalido === null) {
                        primeiroInvalido = config.campo;
                    }
                }
            }

            if (primeiroInvalido !== null) {
                mostrarEstado(
                    "erro",
                    "Corrija os campos assinalados (" + numeroErros + ")."
                );

                primeiroInvalido.focus();
                return;
            }

            mostrarEstado(
                "sucesso",
                "Demonstração concluída. Todos os campos são válidos. " +
                "Nenhuma mensagem foi enviada nem armazenada."
            );

            // Não utilizar formulario.reset(): preservar os valores digitados.
        });

        // 5. Atualizar apenas os erros já apresentados, enquanto se corrige.
        for (const config of campos) {
            config.campo.addEventListener(config.evento, () => {
                if (config.erro.textContent !== "") {
                    validarCampo(config);
                }

                if (estado.getAttribute("data-estado") === "sucesso" ||
                    campos.every(item => item.erro.textContent === "")) {
                    limparEstado();
                } else if (estado.getAttribute("data-estado") === "erro") {
                    const numeroErros = campos.filter(
                        item => item.erro.textContent !== ""
                    ).length;
                    mostrarEstado(
                        "erro",
                        "Corrija os campos assinalados (" + numeroErros + ")."
                    );
                }
            });
        }

        // 6. Ativar a utilização só depois de registar os eventos.
        fieldset.disabled = false;
    }

    document.addEventListener("DOMContentLoaded", iniciarContacto);

    // Funções disponíveis para testes académicos na consola.
    return Object.freeze({
        validarNome,
        validarEmail,
        validarAssunto,
        validarMensagem
    });
})();
