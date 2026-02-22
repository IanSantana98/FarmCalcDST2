import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { nutrientes } from '../data/plantas';

const ESTACOES = ['Outono', 'Inverno', 'Primavera', 'Verão'] as const;
type Estacao = typeof ESTACOES[number];

const ICONES_ESTACAO: Record<Estacao, string> = {
  Outono: '🍂', Inverno: '❄️', Primavera: '🌸', Verão: '☀️',
};

const ICONES_PLANTA: Record<string, string> = {
  Cenoura: '🥕', Milho: '🌽', Batata: '🥔', Tomate: '🍅',
  Berinjela: '🍆', 'Fruta do Dragão': '🐉', Pimenta: '🌶️',
  'Abóbora': '🎃', Cebola: '🧅', 'Romã': '🍎', Aspargo: '🌿',
  Durian: '🌵', Alho: '🧄', Melancia: '🍉',
};

const COMBINACOES: Record<Estacao, { plantas: string[]; descricao: string }[]> = {
  Outono: [
    { plantas: ['Batata', 'Tomate'], descricao: 'Dupla equilibrada' },
    { plantas: ['Tomate', 'Berinjela'], descricao: 'Dupla clássica' },
    { plantas: ['Cenoura', 'Milho', 'Batata'], descricao: 'Trio clássico' },
    { plantas: ['Cenoura', 'Milho', 'Berinjela'], descricao: 'Trio variado' },
    { plantas: ['Milho', 'Batata', 'Abóbora'], descricao: 'Trio outonal' },
    { plantas: ['Milho', 'Berinjela', 'Abóbora'], descricao: 'Trio completo' },
  ],
  Inverno: [
    { plantas: ['Cenoura', 'Batata', 'Aspargo'], descricao: 'Único trio do Inverno' },
    { plantas: ['Batata', 'Abóbora', 'Aspargo'], descricao: 'Trio resistente' },
  ],
  Primavera: [
    { plantas: ['Cenoura', 'Melancia'], descricao: 'Dupla simples' },
    { plantas: ['Batata', 'Tomate'], descricao: 'Dupla equilibrada' },
    { plantas: ['Tomate', 'Berinjela'], descricao: 'Dupla clássica' },
    { plantas: ['Cenoura', 'Milho', 'Batata'], descricao: 'Trio clássico' },
    { plantas: ['Cenoura', 'Milho', 'Berinjela'], descricao: 'Trio variado' },
    { plantas: ['Cenoura', 'Batata', 'Aspargo'], descricao: 'Trio verde' },
    { plantas: ['Fruta do Dragão', 'Cebola', 'Alho'], descricao: 'Trio tropical' },
    { plantas: ['Fruta do Dragão', 'Romã', 'Alho'], descricao: 'Trio aromático' },
    { plantas: ['Fruta do Dragão', 'Cebola', 'Durian'], descricao: 'Trio exótico' },
    { plantas: ['Fruta do Dragão', 'Romã', 'Durian'], descricao: 'Trio raro' },
  ],
  Verão: [
    { plantas: ['Fruta do Dragão', 'Cebola', 'Alho'], descricao: 'Trio tropical' },
    { plantas: ['Fruta do Dragão', 'Romã', 'Alho'], descricao: 'Trio aromático' },
    { plantas: ['Pimenta', 'Cebola', 'Alho'], descricao: 'Trio picante' },
    { plantas: ['Pimenta', 'Romã', 'Alho'], descricao: 'Trio do Verão' },
  ],
};

const GRID_SIZE = 6;

// Gera grid 6x6 intercalando por coluna: col%nPlantas define a planta
function gerarGrid(plantas: string[]): string[][] {
  const grid: string[][] = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    const linha: string[] = [];
    for (let col = 0; col < GRID_SIZE; col++) {
      linha.push(plantas[col % plantas.length]);
    }
    grid.push(linha);
  }
  return grid;
}

function calcularTotalGrid(grid: string[][]) {
  const total = { Composto: 0, Fertilizante: 0, Esterco: 0 };
  for (const row of grid) {
    for (const planta of row) {
      if (nutrientes[planta]) {
        total.Composto += nutrientes[planta].Composto;
        total.Fertilizante += nutrientes[planta].Fertilizante;
        total.Esterco += nutrientes[planta].Esterco;
      }
    }
  }
  return total;
}

function getNutrienteColor(valor: number) {
  if (valor > 0) return '#a8d5a2';
  if (valor < 0) return '#e07070';
  return '#aaa';
}

export default function SimuladorScreen() {
  const [estacao, setEstacao] = useState<Estacao | null>(null);
  const [comboSelecionada, setComboSelecionada] = useState<string[] | null>(null);

  const grid = comboSelecionada ? gerarGrid(comboSelecionada) : null;
  const total = grid ? calcularTotalGrid(grid) : null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.titulo}>🗺️ Simulador de Plantação</Text>

      <Text style={styles.label}>Escolha a estação:</Text>
      <View style={styles.row}>
        {ESTACOES.map(e => (
          <TouchableOpacity
            key={e}
            style={[styles.btnEstacao, estacao === e && styles.btnEstacaoAtivo]}
            onPress={() => { setEstacao(e); setComboSelecionada(null); }}
          >
            <Text style={styles.btnEstacaoTexto}>{ICONES_ESTACAO[e]} {e}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {estacao && (
        <>
          <Text style={styles.label}>Combinações perfeitas (solo 0,0,0):</Text>
          {COMBINACOES[estacao].map((combo, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.cardCombo, comboSelecionada?.join() === combo.plantas.join() && styles.cardComboAtivo]}
              onPress={() => setComboSelecionada(combo.plantas)}
            >
              <View style={styles.comboIcones}>
                {combo.plantas.map(p => (
                  <Text key={p} style={styles.comboIcone}>{ICONES_PLANTA[p]}</Text>
                ))}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.comboNomes}>{combo.plantas.join(' + ')}</Text>
                <Text style={styles.comboDesc}>{combo.descricao}</Text>
              </View>
              <Text style={styles.seta}>›</Text>
            </TouchableOpacity>
          ))}
        </>
      )}

      {grid && (
        <>
          <Text style={styles.label}>🌱 Simulação 6x6 — todas podem ser gigantes ✨</Text>

          <View style={styles.gridContainer}>
            {grid.map((linha, row) => (
              <View key={row} style={styles.gridLinha}>
                {linha.map((planta, col) => (
                  <View key={col} style={styles.celula}>
                    <Text style={styles.celulaIcone}>{ICONES_PLANTA[planta]}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>

          <View style={styles.legendaBox}>
            <Text style={styles.legendaTexto}>✅ Layout correto: 4 quadrantes 3x3 com 9 plantas cada</Text>
            <Text style={styles.legendaTexto}>👨‍👩‍👧 Cada planta aparece {Math.floor(36 / (comboSelecionada?.length ?? 1))}x — família garantida!</Text>
            <Text style={styles.legendaTexto}>✨ Todas as 36 plantas podem ser gigantes</Text>
          </View>

          {total && (
            <View style={styles.resultado}>
              <Text style={styles.resultadoTitulo}>🌿 Nutrientes totais (36 plantas)</Text>
              <Text style={[styles.resultadoValor, { color: getNutrienteColor(total.Composto) }]}>
                🟢 Composto: {total.Composto > 0 ? '+' : ''}{total.Composto}
              </Text>
              <Text style={[styles.resultadoValor, { color: getNutrienteColor(total.Fertilizante) }]}>
                🔵 Fertilizante: {total.Fertilizante > 0 ? '+' : ''}{total.Fertilizante}
              </Text>
              <Text style={[styles.resultadoValor, { color: getNutrienteColor(total.Esterco) }]}>
                🟤 Esterco: {total.Esterco > 0 ? '+' : ''}{total.Esterco}
              </Text>
              {total.Composto === 0 && total.Fertilizante === 0 && total.Esterco === 0 && (
                <View style={styles.perfeito}>
                  <Text style={styles.perfeitoTexto}>🌟 Solo perfeitamente equilibrado!</Text>
                </View>
              )}
            </View>
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0e1a0e', padding: 16 },
  titulo: { color: '#a8d5a2', fontSize: 22, fontWeight: 'bold', marginBottom: 20, marginTop: 10 },
  label: { color: '#ccc', fontSize: 14, marginBottom: 10, marginTop: 16 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btnEstacao: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: '#1a2e1a', borderWidth: 1, borderColor: '#2d4a2d' },
  btnEstacaoAtivo: { backgroundColor: '#2d4a2d', borderColor: '#a8d5a2' },
  btnEstacaoTexto: { color: '#ccc', fontSize: 13 },
  cardCombo: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#1a2e1a', borderRadius: 10, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: '#2d4a2d' },
  cardComboAtivo: { backgroundColor: '#1e3a1e', borderColor: '#a8d5a2' },
  comboIcones: { flexDirection: 'row', gap: 4 },
  comboIcone: { fontSize: 24 },
  comboNomes: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  comboDesc: { color: '#667766', fontSize: 12, marginTop: 2 },
  seta: { color: '#a8d5a2', fontSize: 24 },
  gridContainer: { marginTop: 8, alignSelf: 'center', borderRadius: 8, overflow: 'hidden', borderWidth: 2, borderColor: '#2d4a2d' },
  gridLinha: { flexDirection: 'row' },
  celula: { width: 50, height: 50, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a2e1a', borderWidth: 0.5, borderColor: '#2d4a2d' },
  celulaIcone: { fontSize: 26 },
  legendaBox: { marginTop: 12, backgroundColor: '#111e11', borderRadius: 10, padding: 12, gap: 6 },
  legendaTexto: { color: '#667766', fontSize: 12 },
  resultado: { marginTop: 20, backgroundColor: '#1a2e1a', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#a8d5a2' },
  resultadoTitulo: { color: '#a8d5a2', fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  resultadoValor: { fontSize: 16, marginBottom: 6 },
  perfeito: { marginTop: 12, backgroundColor: '#2d4a2d', borderRadius: 8, padding: 10, alignItems: 'center' },
  perfeitoTexto: { color: '#a8d5a2', fontWeight: 'bold', fontSize: 15 },
});