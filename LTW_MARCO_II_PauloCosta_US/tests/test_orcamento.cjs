/* Testes sem dependências: Node.js + DOM simulado.
   Executar: node tests/test_orcamento.cjs */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const codigo = fs.readFileSync(
    path.join(__dirname, "../src/javascript/script.js"), "utf8"
);

function prepararPagina(comSimulador = true) {
    let foco = null;

    class Elemento {
        constructor(id = "", tag = "") {
            this.id = id;
            this.tagName = tag;
            this.value = "";
            this.textContent = "";
            this.children = [];
            this.attrs = {};
            this.eventos = {};
            this.disabled = false;
        }
        appendChild(elemento) { this.children.push(elemento); return elemento; }
        replaceChildren(...elementos) { this.children = elementos; }
        addEventListener(nome, funcao) { this.eventos[nome] = funcao; }
        setAttribute(nome, valor) { this.attrs[nome] = valor; }
        removeAttribute(nome) { delete this.attrs[nome]; }
        focus() { foco = this.id; }
        get valueAsNumber() {
            return this.value.trim() === "" ? NaN : Number(this.value);
        }
        disparar(nome) {
            let impedido = false;
            this.eventos[nome]({ preventDefault() { impedido = true; } });
            return impedido;
        }
    }

    const ids = [
        "form-orcamento", "orcamento-produto", "orcamento-quantidade",
        "erro-produto", "erro-quantidade", "lista-compras",
        "total-bruto", "desconto", "valor-pagar",
        "adicionar-compra", "limpar-orcamento", "estado-orcamento"
    ];
    const elementos = Object.fromEntries(
        (comSimulador ? ids : []).map(id => [id, new Elemento(id)])
    );
    const ouvintes = [];
    const document = {
        getElementById(id) { return elementos[id] || null; },
        querySelector() { return null; },
        createElement(tag) { return new Elemento("", tag); },
        addEventListener(nome, funcao) {
            if (nome === "DOMContentLoaded") ouvintes.push(funcao);
        }
    };

    if (comSimulador) {
        elementos["orcamento-quantidade"].value = "1";
        elementos["form-orcamento"].reset = () => {
            elementos["orcamento-produto"].value = "";
            elementos["orcamento-quantidade"].value = "1";
        };
    }

    const contexto = vm.createContext({ document, window: {}, Intl });
    vm.runInContext(codigo, contexto);
    ouvintes.forEach(funcao => funcao());

    return {
        elementos,
        foco: () => foco,
        executar: expressao => vm.runInContext(expressao, contexto)
    };
}

let aprovados = 0;
function teste(nome, funcao) {
    funcao();
    aprovados++;
    console.log("OK — " + nome);
}
const moeda = valor => new Intl.NumberFormat("pt-PT", {
    minimumFractionDigits: 2, maximumFractionDigits: 2
}).format(valor) + " CVE";

const pagina = prepararPagina();
const e = pagina.elementos;
function adicionar(codigo, quantidade) {
    e["orcamento-produto"].value = codigo;
    e["orcamento-quantidade"].value = String(quantidade);
    assert.equal(e["form-orcamento"].disparar("submit"), true);
}
function totais(bruto, des, final) {
    assert.equal(e["total-bruto"].textContent, moeda(bruto));
    assert.equal(e["desconto"].textContent, moeda(des));
    assert.equal(e["valor-pagar"].textContent, moeda(final));
}
function limpar() { e["limpar-orcamento"].disparar("click"); }
function linhas(n) {
    assert.equal(e["lista-compras"].children.length, n);
}

teste("Catálogo com quatro opções e orçamento inicialmente vazio", () => {
    assert.equal(e["orcamento-produto"].children.length, 4);
    assert.deepEqual(e["orcamento-produto"].children.map(x => x.value), ["T", "O", "S", "D"]);
    assert.deepEqual(e["orcamento-produto"].children.map(x => x.textContent),
        ["Tartaruga — " + moeda(150), "Oranda — " + moeda(1000),
         "Palhaço Shubunkim — " + moeda(650), "Danio-Zebra — " + moeda(350)]);
    assert.equal(e["limpar-orcamento"].disabled, true);
    assert.equal(e["adicionar-compra"].disabled, false);
    totais(0, 0, 0);
});

teste("Subtotal e total de duas tartarugas", () => {
    adicionar("T", 2);
    linhas(1);
    totais(300, 0, 300);
    assert.equal(e["lista-compras"].children[0].children[4].textContent, moeda(300));
});
teste("Compras repetidas aparecem em linhas distintas", () => {
    adicionar("T", 1);
    linhas(2);
    totais(450, 0, 450);
});
teste("950 CVE sem desconto", () => {
    limpar(); adicionar("T", 2); adicionar("S", 1);
    totais(950, 0, 950);
});
teste("1 000 CVE com desconto de 10%", () => {
    limpar(); adicionar("O", 1);
    totais(1000, 100, 900);
});
teste("1 050 CVE com desconto de 10%", () => {
    limpar(); adicionar("D", 3);
    totais(1050, 105, 945);
});
teste("Exemplo completo de 1 300 CVE", () => {
    limpar(); adicionar("T", 2); adicionar("S", 1); adicionar("D", 1);
    linhas(3); totais(1300, 130, 1170);
});
for (const [codigo, qtd] of [
    ["", 1], ["X", 1], ["T", ""], ["T", 0], ["T", -1],
    ["T", 1.5], ["T", 21], ["T", "abc"]
]) {
    teste("Rejeição de " + JSON.stringify([codigo, qtd]) + " sem alterar orçamento", () => {
        adicionar(codigo, qtd);
        linhas(3); totais(1300, 130, 1170);
        assert.equal(pagina.foco(), codigo === "T" ? "orcamento-quantidade" : "orcamento-produto");
    });
}
teste("Erros são removidos ao corrigir os campos", () => {
    adicionar("", 0);
    e["orcamento-produto"].value = "T";
    e["orcamento-produto"].disparar("change");
    e["orcamento-quantidade"].value = "1";
    e["orcamento-quantidade"].disparar("input");
    assert.equal(e["erro-produto"].textContent, "");
    assert.equal(e["erro-quantidade"].textContent, "");
    assert.equal(e["orcamento-produto"].attrs["aria-invalid"], undefined);
    assert.equal(e["orcamento-quantidade"].attrs["aria-invalid"], undefined);
    assert.equal(e["estado-orcamento"].textContent, "");
});
teste("Limites válidos 1 e 20", () => {
    limpar(); adicionar("T", 1); adicionar("T", 20);
    linhas(2); totais(3150, 315, 2835);
});
teste("Limpar repõe o orçamento a zero", () => {
    limpar(); totais(0, 0, 0); linhas(1);
    assert.equal(e["lista-compras"].children[0].children[0].colSpan, 5);
    assert.equal(e["limpar-orcamento"].disabled, true);
});

teste("Função de cálculo: 999, 1000 e 1001 CVE", () => {
    for (const [b, d, f] of [[999, 0, 999], [1000, 100, 900], [1001, 100.1, 900.9]]) {
        const resultado = pagina.executar("AquaPetOrcamento.calcularTotais([{subtotal:" + b + "}])");
        assert.equal(resultado.totalBruto, b);
        assert.equal(resultado.desconto, d);
        assert.equal(resultado.valorPagar, f);
    }
});
teste("Página sem simulador não provoca erro", () => {
    prepararPagina(false);
});

console.log("\n" + aprovados + " testes aprovados.");
