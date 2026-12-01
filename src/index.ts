import { produtos } from "./database/dados.js";

import {
    entradaEstoque,
    saidaEstoque
} from "./services/estoque.js";

import {
    atualizarProduto,
    inativarProduto,
    reativarProduto
} from "./services/produtos.js";

import {
    calcularValorEstoque,
    calcularQuantidadeEstoque,
    listarEstoqueBaixo,
    gerarRelatorioFinanceiro,
    exibirMovimentacoes
} from "./utils/relatorios.js";

// ==========================================
// 1. APRESENTACAO DO SISTEMA
// ==========================================

console.log("================================");
console.log("SISTEMA DE CONTROLE DE ESTOQUE");
console.log("================================");

// ==========================================
// 2. ESTOQUE INICIAL
// ==========================================

console.log("Produtos cadastrados:");

console.table(produtos);

console.log(
    `Valor do estoque: R$ ${calcularValorEstoque().toFixed(2)}`
);

console.log(
    `Quantidade total: ${calcularQuantidadeEstoque()}`
);

// ==========================================
// 3. MOVIMENTACOES
// ==========================================

console.log("Entrada de mercadorias:");

entradaEstoque("BOL001", 15);

console.log("Saída de mercadorias:");

saidaEstoque("BOL001", 10);

// ==========================================
// 4. ATUALIZACAO DE PRODUTO
// ==========================================

atualizarProduto("BOL001", "Bolsa Feminina", 95);

// ==========================================
// 5. INATIVACAO E REATIVACAO
// ==========================================

saidaEstoque("BOL001", 17);

inativarProduto("BOL001");

reativarProduto("BOL001");

entradaEstoque("BOL001", 50);

// ==========================================
// 6. RELATORIOS FINAIS
// ==========================================

console.log("Produtos com estoque baixo:");

listarEstoqueBaixo();

console.log("Relatório financeiro:");

gerarRelatorioFinanceiro();

console.log("Histórico de movimentações:");

exibirMovimentacoes();

console.log(
    `Valor final: R$ ${calcularValorEstoque().toFixed(2)}`
);

console.log(
    `Quantidade final: ${calcularQuantidadeEstoque()}`
);

console.log("Sistema executado com sucesso!");