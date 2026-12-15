/* Testes sem dependências: Node.js e DOM simulado.
   Executar: node tests/test_contacto.cjs */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const codigo = fs.readFileSync(
    path.join(__dirname, "../src/javascript/script.js"), "utf8"
);

function prepararPagina(comContacto = true) {
    let foco = null;

    class Elemento {
        constructor(id) {
            this.id = id;
            this.value = "";
            this.textContent = "";
            this.attrs = {};
            this.eventos = {};
            this.validity = { typeMismatch: false };
            this.disabled = id === "campos-contacto";
        }

        addEventListener(nome, funcao) {
            this.eventos[nome] = funcao;
        }

        setAttribute(nome, valor) { this.attrs[nome] = valor; }

        getAttribute(nome) { return this.attrs[nome] ?? null; }

        removeAttribute(nome) { delete this.attrs[nome]; }

        focus() { foco = this.id; }

        disparar(nome) {
            let impedido = false;

            this.eventos[nome]({
                preventDefault() { impedido = true; }
            });

            return impedido;
        }
    }

    const ids = [
        "form-contacto", "campos-contacto", "nome", "email",
        "assunto", "mensagem", "erro-nome", "erro-email",
        "erro-assunto", "erro-mensagem", "estado-formulario"
    ];

    const elementos = Object.fromEntries(
        (comContacto ? ids : []).map(id => [id, new Elemento(id)])
    );

    const ouvintes = [];
    const document = {
        getElementById(id) { return elementos[id] || null; },
        querySelector() { return null; },
        addEventListener(nome, funcao) {
            if (nome === "DOMContentLoaded") ouvintes.push(funcao);
        }
    };

    const contexto = vm.createContext({ document, window: {}, Intl });

    // Executar o script real do projeto, não uma cópia da validação.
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

const pagina = prepararPagina();
const e = pagina.elementos;
const estado = e["estado-formulario"];
const campos = ["nome", "email", "assunto", "mensagem"];

function preencher(dados = {}) {
    const valores = {
        nome: "Pessoa de Teste",
        email: "aluno@example.com",
        assunto: "animais",
        mensagem: "Gostaria de saber mais sobre os cuidados dos animais.",
        ...dados
    };

    for (const id of campos) {
        e[id].value = valores[id];
    }

    e.email.validity.typeMismatch = false;
}

function snapshot() {
    return campos.map(id => e[id].value);
}

function submeter() {
    assert.equal(e["form-contacto"].disparar("submit"), true);
}

function verificarErro(id) {
    assert.equal(e[id].getAttribute("aria-invalid"), "true");
    assert.ok(e["erro-" + id].textContent.length > 0);
    assert.equal(estado.getAttribute("data-estado"), "erro");
    assert.equal(pagina.foco(), id);
}

teste("Formulário ativado depois da inicialização", () => {
    assert.equal(e["campos-contacto"].disabled, false);
    assert.equal(estado.textContent, "");
});

teste("Formulário vazio: quatro mensagens e foco no nome", () => {
    submeter();

    for (const id of campos) {
        assert.equal(e[id].getAttribute("aria-invalid"), "true");
        assert.ok(e["erro-" + id].textContent);
    }

    assert.equal(pagina.foco(), "nome");
    assert.equal(estado.textContent, "Corrija os campos assinalados (4).");
});

const invalidos = [
    ["nome", "   ", "Nome só com espaços"],
    ["nome", "A".repeat(101), "Nome acima de 100 caracteres"],
    ["email", "", "E-mail vazio"],
    ["email", "teste", "E-mail sem @"],
    ["email", "teste@", "E-mail sem domínio"],
    ["email", "teste@exemplo", "E-mail sem ponto no domínio"],
    ["email", "a b@example.com", "E-mail com espaço"],
    ["email", "a@@example.com", "E-mail com dois @"],
    ["email", "a".repeat(150) + "@example.com", "E-mail acima de 150 caracteres"],
    ["assunto", "", "Assunto não selecionado"],
    ["assunto", "inexistente", "Assunto não permitido"],
    ["mensagem", "", "Mensagem vazia"],
    ["mensagem", " \n ", "Mensagem só com espaços"],
    ["mensagem", "M".repeat(1001), "Mensagem acima de 1000 caracteres"]
];

for (const [id, valor, descricao] of invalidos) {
    teste(descricao + ": rejeitado sem perder dados", () => {
        preencher({ [id]: valor });
        const antes = snapshot();
        submeter();
        verificarErro(id);
        assert.deepEqual(snapshot(), antes);

        for (const outro of campos.filter(c => c !== id)) {
            assert.equal(e[outro].getAttribute("aria-invalid"), null);
            assert.equal(e["erro-" + outro].textContent, "");
        }
    });
}

teste("E-mail rejeitado quando a API de validade HTML indica erro", () => {
    preencher();
    e.email.validity.typeMismatch = true;
    submeter();
    verificarErro("email");
});

teste("Foco no primeiro campo inválido entre vários", () => {
    preencher({ email: "errado", assunto: "", mensagem: "" });
    submeter();
    verificarErro("email");
    assert.equal(estado.textContent, "Corrija os campos assinalados (3).");
});

teste("Correção de campos remove apenas os erros resolvidos", () => {
    preencher({ nome: "", email: "errado" });
    submeter();

    e.nome.value = "Pessoa de Teste";
    e.nome.disparar("input");

    assert.equal(e["erro-nome"].textContent, "");
    assert.equal(e.nome.getAttribute("aria-invalid"), null);
    assert.ok(e["erro-email"].textContent.length > 0);
    assert.equal(estado.textContent, "Corrija os campos assinalados (1).");

    e.email.value = "aluno@example.com";
    e.email.disparar("input");

    assert.equal(e["erro-email"].textContent, "");
    assert.equal(e.email.getAttribute("aria-invalid"), null);
    assert.equal(estado.textContent, "");
});

teste("Corrigir seleção de assunto limpa a mensagem individual", () => {
    preencher({ assunto: "" });
    submeter();
    verificarErro("assunto");
    e.assunto.value = "equipamentos";
    e.assunto.disparar("change");
    assert.equal(e["erro-assunto"].textContent, "");
    assert.equal(e.assunto.getAttribute("aria-invalid"), null);
});

teste("Formulário válido: sucesso sem recarregar ou limpar os campos", () => {
    preencher();
    const antes = snapshot();
    submeter();

    assert.equal(estado.getAttribute("data-estado"), "sucesso");
    assert.match(estado.textContent, /Nenhuma mensagem foi enviada nem armazenada/);
    assert.deepEqual(snapshot(), antes);
    for (const id of campos) {
        assert.equal(e[id].getAttribute("aria-invalid"), null);
        assert.equal(e["erro-" + id].textContent, "");
    }
});

teste("Editar depois do sucesso remove a confirmação antiga", () => {
    e.mensagem.value = "Outra mensagem";
    e.mensagem.disparar("input");
    assert.equal(estado.textContent, "");
    assert.equal(estado.getAttribute("data-estado"), null);
});

teste("Limites máximos aceites, nome com acentos e todas as opções", () => {
    preencher({ nome: "Á".repeat(100),
        email: "a".repeat(64) + "@" + "b".repeat(47) + "." + "c".repeat(33) + ".com",
        mensagem: "M".repeat(1000) });
    assert.equal(e.email.value.length, 150);
    for (const assunto of ["animais", "produtos", "equipamentos", "outro"]) {
        e.assunto.value = assunto;
        submeter();
        assert.equal(estado.getAttribute("data-estado"), "sucesso");
    }
});

teste("Nome sem espaços internos não é rejeitado arbitrariamente", () => {
    preencher({ nome: "Érica" });
    submeter();
    assert.equal(estado.getAttribute("data-estado"), "sucesso");
});

teste("Funções de validação disponíveis na consola", () => {
    assert.equal(pagina.executar('AquaPetContacto.validarNome("Ana")'), "");
    assert.notEqual(pagina.executar('AquaPetContacto.validarEmail("errado")'), "");
    assert.equal(pagina.executar('AquaPetContacto.validarAssunto("outro")'), "");
    assert.notEqual(pagina.executar('AquaPetContacto.validarMensagem("   ")'), "");
});

teste("Página sem formulário não provoca erro", () => {
    prepararPagina(false);
});

console.log("\n" + aprovados + " testes de contacto aprovados.");
