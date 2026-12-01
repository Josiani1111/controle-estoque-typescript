export interface Movimentacao {
    codigo: string;
    tipo: "ENTRADA" | "SAIDA";
    quantidade: number;
    saldo: number;
    data: string;
}
