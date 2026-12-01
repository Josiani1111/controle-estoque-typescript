import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";


import { produtos, movimentacoes } from "../database/dados.js";

import {
    entradaEstoque,
    saidaEstoque
} from "../services/estoque.js";

import {
    calcularValorEstoque,
    calcularQuantidadeEstoque,
    listarEstoqueBaixo,
    gerarRelatorioFinanceiro,
    exibirMovimentacoes
} from "../utils/relatorios.js";

import {
    cadastrarProduto,
    atualizarProduto,
    inativarProduto,
    reativarProduto
} from "../services/produtos.js";
// ==========================================
// PREPARACAO DOS TESTES
// ==========================================

const produtosIniciais = structuredClone(produtos);

beforeEach(() => {

    produtos.length = 0;

    produtos.push(...structuredClone(produtosIniciais));

    movimentacoes.length = 0;
});

// ==========================================
// TESTE 1 - QUANTIDADE INICIAL
// ==========================================

test("Verificar quantidade inicial do estoque", () => {

    const resultado = calcularQuantidadeEstoque();

    assert.equal(resultado, 87);
});

// ==========================================
// TESTE 2 - VALOR FINANCEIRO
// ==========================================

test("Verificar valor financeiro inicial", () => {

    const resultado = calcularValorEstoque();

    assert.equal(resultado, 9710);
});

// ==========================================
// TESTE 3 - ENTRADA DE MERCADORIAS
// ==========================================

test("Verificar entrada de mercadorias", () => {

    entradaEstoque("BOL001", 15);

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.quantidade, 27);

    assert.equal(movimentacoes.length, 1);
});

// ==========================================
// TESTE 4 - SAIDA DE MERCADORIAS
// ==========================================

test("Verificar saida de mercadorias", () => {

    saidaEstoque("BOL001", 5);

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.quantidade, 7);

    assert.equal(movimentacoes.length, 1);
});

// TESTE 5 - ESTOQUE INSUFICIENTE
// ==========================================

test("Bloquear saida com estoque insuficiente", () => {

    saidaEstoque("BOL001", 50);

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.quantidade, 12);

    assert.equal(movimentacoes.length, 0);
});

// ==========================================
// TESTE 6 - HISTORICO DE MOVIMENTACOES
// ==========================================

test("Verificar historico de movimentacoes", () => {

    entradaEstoque("BOL001", 15);

    saidaEstoque("BOL001", 10);

    assert.equal(movimentacoes.length, 2);

    assert.deepEqual(
        movimentacoes.map((m) => m.tipo),
        ["ENTRADA", "SAIDA"]
    );

    assert.deepEqual(
        movimentacoes.map((m) => m.quantidade),
        [15, 10]
    );

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.quantidade, 17);
});
// ==========================================
// TESTE 7 - ATUALIZACAO DE PRODUTOS
// ==========================================

test("Verificar atualizacao de produto", () => {

    atualizarProduto("BOL001", "Bolsa Feminina", 95);

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.descricao, "Bolsa Feminina");

    assert.equal(produto?.preco, 95);

    assert.equal(produto?.quantidade, 12);

    assert.equal(produto?.ativo, true);

    assert.equal(movimentacoes.length, 0);
});

// ==========================================
// TESTE 8 - INATIVACAO DE PRODUTOS
// ==========================================

test("Verificar inativacao de produto", () => {

    saidaEstoque("BOL001", 12);

    inativarProduto("BOL001");

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.quantidade, 0);

    assert.equal(produto?.ativo, false);

    assert.equal(movimentacoes.length, 1);

    assert.equal(produtos.length, 4);
});

// ==========================================
// TESTE 9 - REATIVACAO DE PRODUTOS
// ==========================================

test("Verificar reativacao de produto", () => {

    saidaEstoque("BOL001", 12);

    inativarProduto("BOL001");

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.ativo, false);

    reativarProduto("BOL001");

    assert.equal(produto?.ativo, true);

    assert.equal(produto?.quantidade, 0);

    assert.equal(produto?.preco, 80);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 1);
});
// ==========================================
// TESTE 10 - RELATORIO DE ESTOQUE BAIXO
// ==========================================

test("Verificar relatorio de estoque baixo", () => {

    const resultado = listarEstoqueBaixo();

    assert.equal(resultado.length, 2);

    assert.deepEqual(
        resultado.map((p) => p.descricao),
        ["Bolsa", "Carteira"]
    );

    assert.deepEqual(
        resultado.map((p) => p.quantidade),
        [12, 20]
    );

    assert.ok(
        resultado.every(
            (p) => p.ativo && p.quantidade < 25
        )
    );
});

// ==========================================
// TESTE 11 - RELATORIO FINANCEIRO
// ==========================================

test("Verificar relatorio financeiro", () => {

    const resultado = gerarRelatorioFinanceiro();

    assert.equal(resultado.length, 4);

    assert.deepEqual(
        resultado.map((p) => p.valorTotal),
        [960, 3600, 3750, 1400]
    );

    const totalGeral = resultado.reduce(
        (total, produto) => total + produto.valorTotal,
        0
    );

    assert.equal(totalGeral, 9710);

    assert.equal(
        totalGeral,
        calcularValorEstoque()
    );
});

// ==========================================
// TESTE 12 - BLOQUEAR PRECO INVALIDO
// ==========================================

test("Bloquear atualizacao com preco invalido", () => {

    atualizarProduto("BOL001", "Bolsa Luxo", -50);

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.descricao, "Bolsa");

    assert.equal(produto?.preco, 80);

    assert.equal(produto?.quantidade, 12);

    assert.equal(produto?.ativo, true);

    assert.equal(movimentacoes.length, 0);
});

// ==========================================
// TESTE 13 - BLOQUEAR DESCRICAO VAZIA
// ==========================================

test("Bloquear atualizacao com descricao vazia", () => {

    atualizarProduto("BOL001", "   ", 150);

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.descricao, "Bolsa");

    assert.equal(produto?.preco, 80);

    assert.equal(produto?.quantidade, 12);

    assert.equal(produto?.ativo, true);

    assert.equal(movimentacoes.length, 0);
});
// ==========================================
// TESTE 14 - BLOQUEAR INATIVACAO COM SALDO
// ==========================================

test("Bloquear inativacao de produto com saldo", () => {

    inativarProduto("BOL001");

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.ativo, true);

    assert.equal(produto?.quantidade, 12);

    assert.equal(produto?.descricao, "Bolsa");

    assert.equal(produto?.preco, 80);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);
});

// ==========================================
// TESTE 15 - BLOQUEAR QUANTIDADE INVALIDA
// ==========================================

test("Bloquear movimentacao com quantidade invalida", () => {

    entradaEstoque("BOL001", -10);

    entradaEstoque("BOL001", 0);

    saidaEstoque("BOL001", -5);

    saidaEstoque("BOL001", 0);

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.quantidade, 12);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});

// ==========================================
// TESTE 16 - BLOQUEAR PRODUTO INATIVO
// ==========================================

test("Bloquear movimentacao de produto inativo", () => {

    saidaEstoque("BOL001", 12);

    inativarProduto("BOL001");

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.ativo, false);

    entradaEstoque("BOL001", 10);

    assert.equal(produto?.quantidade, 0);

    assert.equal(movimentacoes.length, 1);

    saidaEstoque("BOL001", 5);

    assert.equal(produto?.quantidade, 0);

    assert.equal(produto?.ativo, false);

    assert.equal(movimentacoes.length, 1);
});
// ==========================================
// TESTE 17 - RELATORIO DE MOVIMENTACOES
// ==========================================

test("Verificar relatorio de movimentacoes", () => {

    entradaEstoque("BOL001", 20);

    saidaEstoque("BOL001", 8);

    entradaEstoque("BOL001", 5);

    const resultado = exibirMovimentacoes();

    assert.equal(resultado.length, 3);

    assert.deepEqual(
        resultado.map((m) => m.codigo),
        ["BOL001", "BOL001", "BOL001"]
    );

    assert.deepEqual(
        resultado.map((m) => m.tipo),
        ["ENTRADA", "SAIDA", "ENTRADA"]
    );

    assert.deepEqual(
        resultado.map((m) => m.quantidade),
        [20, 8, 5]
    );

    assert.deepEqual(
        resultado.map((m) => m.saldo),
        [32, 24, 29]
    );

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.quantidade, 29);
});

// ==========================================
// TESTE 18 - ENTRADA DE PRODUTO INEXISTENTE
// ==========================================

test("Bloquear entrada de produto inexistente", () => {

    entradaEstoque("INVALIDO999", 10);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});

// ==========================================
// TESTE 19 - SAIDA DE PRODUTO INEXISTENTE
// ==========================================

test("Bloquear saida de produto inexistente", () => {

    saidaEstoque("INVALIDO999", 5);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});
// ==========================================
// TESTE 20 - ATUALIZAR PRODUTO INEXISTENTE
// ==========================================

test("Bloquear atualizacao de produto inexistente", () => {

    const estadoAnterior = structuredClone(produtos);

    atualizarProduto("INVALIDO999", "Novo Produto", 150);

    assert.deepEqual(produtos, estadoAnterior);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});

// ==========================================
// TESTE 21 - INATIVAR PRODUTO INEXISTENTE
// ==========================================

test("Bloquear inativacao de produto inexistente", () => {

    const estadoAnterior = structuredClone(produtos);

    inativarProduto("INVALIDO999");

    assert.deepEqual(produtos, estadoAnterior);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);

    assert.ok(
        produtos.every((p) => p.ativo)
    );
});

// ==========================================
// TESTE 22 - PRODUTO JA INATIVO
// ==========================================

test("Bloquear inativacao de produto ja inativo", () => {

    saidaEstoque("BOL001", 12);

    inativarProduto("BOL001");

    const estadoAnterior = structuredClone(produtos);

    inativarProduto("BOL001");

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.ativo, false);

    assert.equal(produto?.quantidade, 0);

    assert.deepEqual(produtos, estadoAnterior);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 1);
});
// ==========================================
// TESTE 23 - REATIVAR PRODUTO INEXISTENTE
// ==========================================

test("Bloquear reativacao de produto inexistente", () => {

    const estadoAnterior = structuredClone(produtos);

    reativarProduto("INVALIDO999");

    assert.deepEqual(produtos, estadoAnterior);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});
// ==========================================
// TESTE 24 - PRODUTO JA ATIVO
// ==========================================

test("Bloquear reativacao de produto ja ativo", () => {

    const estadoAnterior = structuredClone(produtos);

    reativarProduto("BOL001");

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.ativo, true);

    assert.equal(produto?.quantidade, 12);

    assert.equal(produto?.preco, 80);

    assert.deepEqual(produtos, estadoAnterior);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);
});

// ==========================================
// TESTE 25 - PADRONIZACAO DAS DATAS
// ==========================================

test("Verificar formato das datas das movimentacoes", () => {

    entradaEstoque("BOL001", 10);

    saidaEstoque("BOL001", 5);

    assert.equal(movimentacoes.length, 2);

    movimentacoes.forEach((m) => {

        const data = new Date(m.data);

        assert.ok(
            Number.isFinite(data.getTime())
        );

        assert.equal(
            data.toISOString(),
            m.data
        );
    });
});
// ==========================================
// TESTE 26 - BLOQUEAR QUANTIDADE FRACIONADA
// ==========================================

test("Bloquear movimentacao com quantidade fracionada", () => {

    entradaEstoque("BOL001", 2.5);

    saidaEstoque("BOL001", 1.5);

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.quantidade, 12);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});
// ==========================================
// TESTE 27 - BLOQUEAR NUMEROS INVALIDOS
// ==========================================

test("Bloquear movimentacao com numeros invalidos", () => {

    entradaEstoque("BOL001", NaN);

    entradaEstoque("BOL001", Infinity);

    entradaEstoque("BOL001", -Infinity);

    saidaEstoque("BOL001", NaN);

    saidaEstoque("BOL001", Infinity);

    saidaEstoque("BOL001", -Infinity);

    const produto = produtos.find(
        (p) => p.codigo === "BOL001"
    );

    assert.equal(produto?.quantidade, 12);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});
// ==========================================
// TESTE 28 - CADASTRO DE NOVO PRODUTO
// ==========================================

test("Verificar cadastro de novo produto", () => {

    cadastrarProduto("CIN005", "Cinto", 50);

    const produto = produtos.find(
        (p) => p.codigo === "CIN005"
    );

    assert.ok(produto);

    assert.equal(produto?.descricao, "Cinto");

    assert.equal(produto?.preco, 50);

    assert.equal(produto?.quantidade, 0);

    assert.equal(produto?.ativo, true);

    assert.equal(produtos.length, 5);

    assert.equal(movimentacoes.length, 0);
});
// ==========================================
// TESTE 29 - BLOQUEAR CODIGO DUPLICADO
// ==========================================

test("Bloquear cadastro com codigo duplicado", () => {

    const estadoAnterior = structuredClone(produtos);

    cadastrarProduto("BOL001", "Bolsa Luxo", 150);

    assert.deepEqual(produtos, estadoAnterior);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});
// ==========================================
// TESTE 30 - BLOQUEAR CODIGO VAZIO
// ==========================================

test("Bloquear cadastro com codigo vazio", () => {

    const estadoAnterior = structuredClone(produtos);

    cadastrarProduto("", "Cinto", 50);

    cadastrarProduto("   ", "Cinto", 50);

    assert.deepEqual(produtos, estadoAnterior);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});
// ==========================================
// TESTE 31 - BLOQUEAR DESCRICAO VAZIA
// ==========================================

test("Bloquear cadastro com descricao vazia", () => {

    const estadoAnterior = structuredClone(produtos);

    cadastrarProduto("CIN005", "", 50);

    cadastrarProduto("CIN006", "   ", 80);

    assert.deepEqual(produtos, estadoAnterior);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});
// ==========================================
// TESTE 32 - BLOQUEAR PRECO NEGATIVO
// ==========================================

test("Bloquear cadastro com preco negativo", () => {

    const estadoAnterior = structuredClone(produtos);

    cadastrarProduto("CIN005", "Cinto", -50);

    cadastrarProduto("CIN006", "Cinto Luxo", -0.01);

    assert.deepEqual(produtos, estadoAnterior);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});
// ==========================================
// TESTE 33 - BLOQUEAR PRECO IGUAL A ZERO
// ==========================================

test("Bloquear cadastro com preco igual a zero", () => {

    const estadoAnterior = structuredClone(produtos);

    cadastrarProduto("CIN005", "Cinto", 0);

    assert.deepEqual(produtos, estadoAnterior);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});
// ==========================================
// TESTE 34 - BLOQUEAR PRECO NUMERICO INVALIDO
// ==========================================

test("Bloquear cadastro com preco numerico invalido", () => {

    const estadoAnterior = structuredClone(produtos);

    cadastrarProduto("CIN005", "Cinto", NaN);

    cadastrarProduto("CIN006", "Cinto Luxo", Infinity);

    cadastrarProduto("CIN007", "Cinto Social", -Infinity);

    assert.deepEqual(produtos, estadoAnterior);

    assert.equal(produtos.length, 4);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});
// ==========================================
// TESTE 35 - ESTOQUE INICIAL E STATUS
// ==========================================

test("Validar estoque inicial e status dos produtos", () => {

    cadastrarProduto("CIN005", "Cinto", 50);

    cadastrarProduto("BON006", "Bone", 35);

    const novosProdutos = produtos.filter(
        (p) => p.codigo === "CIN005" ||
               p.codigo === "BON006"
    );

    assert.equal(novosProdutos.length, 2);

    assert.ok(
        novosProdutos.every(
            (p) => p.quantidade === 0
        )
    );

    assert.ok(
        novosProdutos.every(
            (p) => p.ativo === true
        )
    );

    assert.equal(produtos.length, 6);

    assert.equal(movimentacoes.length, 0);

    assert.equal(calcularQuantidadeEstoque(), 87);

    assert.equal(calcularValorEstoque(), 9710);
});