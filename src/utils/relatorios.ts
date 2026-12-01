import { produtos, movimentacoes } from "../database/dados.js";

// 1. Valor financeiro do estoque

export function calcularValorEstoque(): number {

    return produtos.reduce(
        (total, produto) => {
            return total + produto.quantidade * produto.preco;
        }, 0
    );
}

// 2. Quantidade total em estoque

export function calcularQuantidadeEstoque(): number {

    return produtos.reduce(
        (total, produto) => {
            return total + produto.quantidade;
        }, 0
    );
}

// 3. Produtos com estoque baixo

export function listarEstoqueBaixo() {

    const estoqueBaixo = produtos.filter(
        (produto) => produto.ativo && produto.quantidade < 25
    );

    console.table(estoqueBaixo);

    return estoqueBaixo;
}

// 4. Relatorio financeiro

export function gerarRelatorioFinanceiro() {

    const relatorio = produtos.map((produto) => {
        return {
            codigo: produto.codigo,
            descricao: produto.descricao,
            quantidade: produto.quantidade,
            preco: produto.preco,
            valorTotal: produto.quantidade * produto.preco
        };
    });

    console.table(relatorio);

    return relatorio;
}

// 5. Historico de movimentacoes

export function exibirMovimentacoes() {

    console.table(movimentacoes);

    return movimentacoes;
}