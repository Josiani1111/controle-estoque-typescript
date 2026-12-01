import { produtos, movimentacoes } from "../database/dados.js";

export function entradaEstoque(
    codigo: string,
    quantidade: number
): void {

    const produto = produtos.find(
        (p) => p.codigo === codigo
    );

    if (!produto) {
        console.log("Produto não encontrado!");
        return;
    }

    if (!produto.ativo) {
        console.log("Produto está inativo!");
        return;
    }

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        console.log("Quantidade inválida!");
        return;
    }

    produto.quantidade += quantidade;

    movimentacoes.push({
    codigo: produto.codigo,
    tipo: "ENTRADA",
    quantidade: quantidade,
    saldo: produto.quantidade,
    data: new Date().toISOString()
});

    console.log("Entrada realizada com sucesso!");
    console.log(`Produto: ${produto.descricao}`);
    console.log(`Novo estoque: ${produto.quantidade}`);
}

export function saidaEstoque(
    codigo: string,
    quantidade: number
): void {

    const produto = produtos.find(
        (p) => p.codigo === codigo
    );

    if (!produto) {
        console.log("Produto não encontrado!");
        return;
    }

    if (!produto.ativo) {
        console.log("Produto está inativo!");
        return;
    }

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        console.log("Quantidade inválida!");
        return;
    }

    if (quantidade > produto.quantidade) {
        console.log("Estoque insuficiente!");
        return;
    }

    produto.quantidade -= quantidade;

    movimentacoes.push({
        codigo: produto.codigo,
        tipo: "SAIDA",
        quantidade: quantidade,
        saldo: produto.quantidade,
        data: new Date().toISOString()
    });

    console.log("Saída realizada com sucesso!");
    console.log(`Produto: ${produto.descricao}`);
    console.log(`Novo estoque: ${produto.quantidade}`);
}