export interface Model {
    tipo: Tipo,
    montante: number,
    investimento: number,
    dividendo: number,
    dividendosMensal: number,
    detalhes: string | null
    titulo: string
}

export interface Tipo {
    id: number
    nome: string
}