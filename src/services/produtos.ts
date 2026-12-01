import { produtos } from "../database/dados.js";

export function atualizarProduto(
    codigo: string,
    novaDescricao: string,
    novoPreco: number
): void {

    const produto = produtos.find(
        (p) => p.codigo === codigo
    );

    if (!produto) {
        console.log("Produto não encontrado!");
        return;
    }

    if (novaDescricao.trim() === "") {
        console.log("Descrição inválida!");
        return;
    }

    if (!Number.isFinite(novoPreco) || novoPreco <= 0) {
        console.log("Preço inválido!");
        return;
    }

    produto.descricao = novaDescricao.trim();
    produto.preco = novoPreco;

    console.log("Produto atualizado com sucesso!");
    console.table([produto]);
}
export function inativarProduto(codigo: string): void {

    const produto = produtos.find(
        (p) => p.codigo === codigo
    );

    if (!produto) {
        console.log("Produto não encontrado!");
        return;
    }

    if (!produto.ativo) {
        console.log("Produto já está inativo!");
        return;
    }

    if (produto.quantidade > 0) {
        console.log("Produto possui saldo em estoque!");
        return;
    }

    produto.ativo = false;

    console.log("Produto inativado com sucesso!");
    console.table([produto]);
}
export function reativarProduto(codigo: string): void {

    const produto = produtos.find(
        (p) => p.codigo === codigo
    );

    if (!produto) {
        console.log("Produto não encontrado!");
        return;
    }

    if (produto.ativo) {
        console.log("Produto já está ativo!");
        return;
    }

    produto.ativo = true;

    console.log("Produto reativado com sucesso!");
    console.table([produto]);
}
export function cadastrarProduto(
    codigo: string,
    descricao: string,
    preco: number
): void {

    if (codigo.trim() === "") {
        console.log("Código inválido!");
        return;
    }

    if (descricao.trim() === "") {
        console.log("Descrição inválida!");
        return;
    }

    if (!Number.isFinite(preco) || preco <= 0) {
        console.log("Preço inválido!");
        return;
    }

    const codigoExiste = produtos.some(
        (p) => p.codigo === codigo.trim()
    );

    if (codigoExiste) {
        console.log("Código já cadastrado!");
        return;
    }

    const novoProduto = {
        codigo: codigo.trim(),
        descricao: descricao.trim(),
        quantidade: 0,
        preco: preco,
        ativo: true
    };

    produtos.push(novoProduto);

    console.log("Produto cadastrado com sucesso!");
    console.table([novoProduto]);
}