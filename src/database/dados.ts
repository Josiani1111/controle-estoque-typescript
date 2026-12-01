import type { Produto } from "../models/produto.js";
import type { Movimentacao } from "../models/movimentacao.js";

export const produtos: Produto[] = [
    {
        codigo: "BOL001",
        descricao: "Bolsa",
        quantidade: 12,
        preco: 80,
        ativo: true
    },
    {
        codigo: "CAL002",
        descricao: "Calçados",
        quantidade: 30,
        preco: 120,
        ativo: true
    },
    {
        codigo: "MOC003",
        descricao: "Mochila",
        quantidade: 25,
        preco: 150,
        ativo: true
    },
    {
        codigo: "CAR004",
        descricao: "Carteira",
        quantidade: 20,
        preco: 70,
        ativo: true
    }
];

export const movimentacoes: Movimentacao[] = [];
