export const plantas = [
  'Cenoura', 'Milho', 'Batata', 'Tomate', 'Berinjela', 'Fruta do Dragão',
  'Pimenta', 'Abóbora', 'Cebola', 'Romã', 'Aspargo', 'Durian',
  'Alho', 'Melancia'
];

export const estacoes = {
  Outono:    ['Cenoura', 'Milho', 'Batata', 'Tomate', 'Berinjela', 'Pimenta', 'Abóbora', 'Cebola'],
  Inverno:   ['Cenoura', 'Batata', 'Abóbora', 'Aspargo', 'Alho'],
  Primavera: ['Cenoura', 'Milho', 'Batata', 'Tomate', 'Berinjela', 'Fruta do Dragão', 'Cebola', 'Romã', 'Aspargo', 'Durian', 'Alho', 'Melancia'],
  Verão:     ['Milho', 'Tomate', 'Fruta do Dragão', 'Pimenta', 'Cebola', 'Romã', 'Alho', 'Melancia'],
};

export const nutrientes = {
  Cenoura:          { Composto: +2, Fertilizante: -4, Esterco: +2 },
  Milho:            { Composto: -4, Fertilizante: +2, Esterco: +2 },
  Batata:           { Composto: +2, Fertilizante: +2, Esterco: -4 },
  Tomate:           { Composto: -2, Fertilizante: -2, Esterco: +4 },
  Berinjela:        { Composto: +2, Fertilizante: +2, Esterco: -4 },
  'Fruta do Dragão':{ Composto: +4, Fertilizante: +4, Esterco: -8 },
  Pimenta:          { Composto: +4, Fertilizante: +4, Esterco: -8 },
  'Abóbora':        { Composto: +2, Fertilizante: -4, Esterco: +2 },
  Cebola:           { Composto: +4, Fertilizante: -8, Esterco: +4 },
  'Romã':           { Composto: +4, Fertilizante: -8, Esterco: +4 },
  Aspargo:          { Composto: -4, Fertilizante: +2, Esterco: +2 },
  Durian:           { Composto: -8, Fertilizante: +4, Esterco: +4 },
  Alho:             { Composto: -8, Fertilizante: +4, Esterco: +4 },
  Melancia:         { Composto: -2, Fertilizante: +4, Esterco: -2 },
};

// Função de cálculo (traduzida direto do seu Python!)
export function calcularNutrientes(plantasEscolhidas) {
  const total = { Composto: 0, Fertilizante: 0, Esterco: 0 };

  for (const planta of plantasEscolhidas) {
    if (nutrientes[planta]) {
      total.Composto     += nutrientes[planta].Composto;
      total.Fertilizante += nutrientes[planta].Fertilizante;
      total.Esterco      += nutrientes[planta].Esterco;
    }
  }

  return total;
}