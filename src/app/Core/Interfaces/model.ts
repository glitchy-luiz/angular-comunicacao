import { ICompra } from "./compra"

export interface Model {
    id: number
    tipo: Tipo,
    montante: number,
    investimento: number,
    dividendo: number,
    dividendosMensal: number,
    detalhes: string | null
    titulo: string
    compras: ICompra[]
}

export interface Tipo {
    id: number
    nome: string
}