import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { estacoes, nutrientes, calcularNutrientes } from '../data/plantas';


const ICONES_PLANTA: Record<string, string> = {
  Cenoura: '🥕', Milho: '🌽', Batata: '🥔', Tomate: '🍅',
  Berinjela: '🍆', 'Fruta do Dragão': '🐉', Pimenta: '🌶️',
  'Abóbora': '🎃', Cebola: '🧅', 'Romã': '🍎', Aspargo: '🌿',
  Durian: '🌵', Alho: '🧄', Melancia: '🍉',
};
const ESTACOES = ['Outono', 'Inverno', 'Primavera', 'Verão'] as const;
type Estacao = typeof ESTACOES[number];

type Combinacao = {
  plantas: string[];
  estacao: Estacao;
  resultado: { Composto: number; Fertilizante: number; Esterco: number };
};

const ICONES_ESTACAO: Record<Estacao, string> = {
  Outono: '🍂',
  Inverno: '❄️',
  Primavera: '🌸',
  Verão: '☀️',
};

function getEquilibrioInfo(resultado: { Composto: number; Fertilizante: number; Esterco: number }) {
  const valores = [resultado.Composto, resultado.Fertilizante, resultado.Esterco];
  const todoZero = valores.every(v => v === 0);
  const algumMuitoNegativo = valores.some(v => v <= -6);
  const algumNegativo = valores.some(v => v < 0);
  const algumPositivo = valores.some(v => v > 0);

  if (todoZero) return { cor: '#a8d5a2', texto: '✅ Solo perfeitamente equilibrado!', emoji: '🌟' };
  if (!algumNegativo) return { cor: '#f0c040', texto: '⚠️ Solo positivo — nutrientes acumulando', emoji: '📈' };
  if (algumMuitoNegativo) return { cor: '#e07070', texto: '❌ Solo muito desequilibrado!', emoji: '💀' };
  if (algumNegativo && algumPositivo) return { cor: '#f0a040', texto: '🔶 Solo levemente desequilibrado', emoji: '⚖️' };
  return { cor: '#e07070', texto: '❌ Solo negativo — nutrientes em falta', emoji: '📉' };
}

function getDicas(plantas: string[]): string[] {
  const resultado = calcularNutrientes(plantas);
  const dicas: string[] = [];

  if (resultado.Composto < -2)
    dicas.push('🟢 Adicione Cenoura ou Abóbora para repor Composto.');
  if (resultado.Composto > 4)
    dicas.push('🟢 Composto alto! Adicione Milho, Aspargo ou Alho para consumi-lo.');
  if (resultado.Fertilizante < -2)
    dicas.push('🔵 Adicione Aspargo ou Melancia para repor Fertilizante.');
  if (resultado.Fertilizante > 4)
    dicas.push('🔵 Fertilizante alto! Adicione Cebola ou Romã para consumi-lo.');
  if (resultado.Esterco < -2)
    dicas.push('🟤 Adicione Tomate ou Milho para repor Esterco.');
  if (resultado.Esterco > 4)
    dicas.push('🟤 Esterco alto! Adicione Batata ou Berinjela para consumi-lo.');
  if (dicas.length === 0 && plantas.length > 0)
    dicas.push('👍 Boa combinação! O solo está bem balanceado.');

  return dicas;
}

export default function CalculadoraScreen() {
  const [estacaoSelecionada, setEstacaoSelecionada] = useState<Estacao | null>(null);
  const [plantasSelecionadas, setPlantasSelecionadas] = useState<string[]>([]);
  const [historico, setHistorico] = useState<Combinacao[]>([]);
  const [abaAtiva, setAbaAtiva] = useState<'calculadora' | 'historico'>('calculadora');

  const togglePlanta = (planta: string) => {
    if (plantasSelecionadas.includes(planta)) {
      setPlantasSelecionadas(plantasSelecionadas.filter(p => p !== planta));
    } else {
      if (plantasSelecionadas.length >= 3) return;
      setPlantasSelecionadas([...plantasSelecionadas, planta]);
    }
  };

  const salvarCombinacao = () => {
    if (!estacaoSelecionada || plantasSelecionadas.length === 0) return;
    const nova: Combinacao = {
      plantas: plantasSelecionadas,
      estacao: estacaoSelecionada,
      resultado: calcularNutrientes(plantasSelecionadas),
    };
    setHistorico([nova, ...historico]);
    setPlantasSelecionadas([]);
  };

  const resultado = plantasSelecionadas.length > 0
    ? calcularNutrientes(plantasSelecionadas)
    : null;

  const equilibrio = resultado ? getEquilibrioInfo(resultado) : null;
  const dicas = plantasSelecionadas.length > 0 ? getDicas(plantasSelecionadas) : [];

  const getNutrienteColor = (valor: number) => {
    if (valor > 0) return '#a8d5a2';
    if (valor < 0) return '#e07070';
    return '#aaa';
  };

  return (
    <View style={styles.container}>
      {/* Abas */}
      <View style={styles.abas}>
        <TouchableOpacity
          style={[styles.aba, abaAtiva === 'calculadora' && styles.abaAtiva]}
          onPress={() => setAbaAtiva('calculadora')}
        >
          <Text style={styles.abaTexto}>🌾 Calculadora</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.aba, abaAtiva === 'historico' && styles.abaAtiva]}
          onPress={() => setAbaAtiva('historico')}
        >
          <Text style={styles.abaTexto}>📋 Histórico {historico.length > 0 ? `(${historico.length})` : ''}</Text>
        </TouchableOpacity>
      </View>

      {abaAtiva === 'calculadora' ? (
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <Text style={styles.label}>Escolha a estação:</Text>
          <View style={styles.row}>
            {ESTACOES.map(e => (
              <TouchableOpacity
                key={e}
                style={[styles.btnEstacao, estacaoSelecionada === e && styles.btnEstacaoAtivo]}
                onPress={() => { setEstacaoSelecionada(e); setPlantasSelecionadas([]); }}
              >
                <Text style={styles.btnEstacaoTexto}>{ICONES_ESTACAO[e]} {e}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {estacaoSelecionada && (
            <>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Escolha até 3 plantas ({plantasSelecionadas.length}/3):</Text>
                {plantasSelecionadas.length > 0 && (
                  <TouchableOpacity onPress={() => setPlantasSelecionadas([])}>
                    <Text style={styles.limpar}>🗑️ Limpar</Text>
                  </TouchableOpacity>
                )}
              </View>

              {estacoes[estacaoSelecionada].map(planta => {
                const selecionada = plantasSelecionadas.includes(planta);
                const desabilitada = !selecionada && plantasSelecionadas.length >= 3;
                const n = nutrientes[planta];
                return (
                  <TouchableOpacity
                    key={planta}
                    style={[styles.cardPlanta, selecionada && styles.cardPlantaAtivo, desabilitada && styles.cardDesabilitado]}
                    onPress={() => togglePlanta(planta)}
                    disabled={desabilitada}
                  >
                    <Text style={styles.nomePlanta}>{ICONES_PLANTA[planta]} {planta}</Text>
                    <View style={styles.row}>
                      <Text style={[styles.nutriente, { color: getNutrienteColor(n.Composto) }]}>
                        🟢 Composto {n.Composto > 0 ? '+' : ''}{n.Composto}
                      </Text>
                      <Text style={[styles.nutriente, { color: getNutrienteColor(n.Fertilizante) }]}>
                        🔵 Fert. {n.Fertilizante > 0 ? '+' : ''}{n.Fertilizante}
                      </Text>
                      <Text style={[styles.nutriente, { color: getNutrienteColor(n.Esterco) }]}>
                        🟤 Esterco {n.Esterco > 0 ? '+' : ''}{n.Esterco}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </>
          )}

          {resultado && equilibrio && (
            <View style={styles.resultado}>
              <View style={[styles.equilibrioBox, { borderColor: equilibrio.cor }]}>
                <Text style={styles.equilibrioEmoji}>{equilibrio.emoji}</Text>
                <Text style={[styles.equilibrioTexto, { color: equilibrio.cor }]}>{equilibrio.texto}</Text>
              </View>

              <Text style={styles.resultadoTitulo}>🌿 Total de Nutrientes</Text>
              <Text style={[styles.resultadoValor, { color: getNutrienteColor(resultado.Composto) }]}>
                🟢 Composto: {resultado.Composto > 0 ? '+' : ''}{resultado.Composto}
              </Text>
              <Text style={[styles.resultadoValor, { color: getNutrienteColor(resultado.Fertilizante) }]}>
                🔵 Fertilizante: {resultado.Fertilizante > 0 ? '+' : ''}{resultado.Fertilizante}
              </Text>
              <Text style={[styles.resultadoValor, { color: getNutrienteColor(resultado.Esterco) }]}>
                🟤 Esterco: {resultado.Esterco > 0 ? '+' : ''}{resultado.Esterco}
              </Text>

              {dicas.length > 0 && (
                <View style={styles.dicasBox}>
                  <Text style={styles.dicasTitulo}>💡 Dicas</Text>
                  {dicas.map((dica, i) => (
                    <Text key={i} style={styles.dicaTexto}>{dica}</Text>
                  ))}
                </View>
              )}

              <TouchableOpacity style={styles.btnSalvar} onPress={salvarCombinacao}>
                <Text style={styles.btnSalvarTexto}>💾 Salvar combinação</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          {historico.length === 0 ? (
            <Text style={styles.semHistorico}>Nenhuma combinação salva ainda.</Text>
          ) : (
            historico.map((combo, i) => {
              const eq = getEquilibrioInfo(combo.resultado);
              return (
                <View key={i} style={styles.cardHistorico}>
                  <Text style={styles.historicoEstacao}>{ICONES_ESTACAO[combo.estacao]} {combo.estacao}</Text>
                  <Text style={styles.historicoPlantas}>{combo.plantas.join(' · ')}</Text>
                  <Text style={[styles.historicoEquilibrio, { color: eq.cor }]}>{eq.emoji} {eq.texto}</Text>
                  <View style={styles.row}>
                    <Text style={[styles.nutriente, { color: getNutrienteColor(combo.resultado.Composto) }]}>
                      🟢 {combo.resultado.Composto > 0 ? '+' : ''}{combo.resultado.Composto}
                    </Text>
                    <Text style={[styles.nutriente, { color: getNutrienteColor(combo.resultado.Fertilizante) }]}>
                      🔵 {combo.resultado.Fertilizante > 0 ? '+' : ''}{combo.resultado.Fertilizante}
                    </Text>
                    <Text style={[styles.nutriente, { color: getNutrienteColor(combo.resultado.Esterco) }]}>
                      🟤 {combo.resultado.Esterco > 0 ? '+' : ''}{combo.resultado.Esterco}
                    </Text>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  abas: { flexDirection: 'row', marginBottom: 16, gap: 8 },
  aba: { flex: 1, paddingVertical: 10, borderRadius: 8, backgroundColor: '#1e1e1e', alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  abaAtiva: { backgroundColor: '#2d4a2d', borderColor: '#a8d5a2' },
  abaTexto: { color: '#ccc', fontWeight: 'bold' },
  label: { color: '#ccc', fontSize: 14, marginBottom: 10, marginTop: 16 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  limpar: { color: '#e07070', fontSize: 13 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btnEstacao: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: '#2a2a2a', borderWidth: 1, borderColor: '#444' },
  btnEstacaoAtivo: { backgroundColor: '#2d4a2d', borderColor: '#a8d5a2' },
  btnEstacaoTexto: { color: '#ccc', fontSize: 13 },
  cardPlanta: { backgroundColor: '#1e1e1e', borderRadius: 10, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: '#333' },
  cardPlantaAtivo: { backgroundColor: '#1e3a1e', borderColor: '#a8d5a2' },
  cardDesabilitado: { opacity: 0.4 },
  nomePlanta: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  nutriente: { fontSize: 13, marginRight: 12 },
  resultado: { marginTop: 24, backgroundColor: '#1e2e1e', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#a8d5a2' },
  equilibrioBox: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, borderRadius: 8, borderWidth: 1, marginBottom: 16, backgroundColor: '#121212' },
  equilibrioEmoji: { fontSize: 20 },
  equilibrioTexto: { fontSize: 14, fontWeight: 'bold', flex: 1 },
  resultadoTitulo: { color: '#a8d5a2', fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  resultadoValor: { fontSize: 16, marginBottom: 6 },
  dicasBox: { marginTop: 16, backgroundColor: '#1a2a1a', borderRadius: 8, padding: 12 },
  dicasTitulo: { color: '#a8d5a2', fontWeight: 'bold', marginBottom: 8 },
  dicaTexto: { color: '#bbb', fontSize: 13, marginBottom: 4 },
  btnSalvar: { marginTop: 16, backgroundColor: '#2d4a2d', borderRadius: 10, padding: 14, alignItems: 'center' },
  btnSalvarTexto: { color: '#a8d5a2', fontSize: 16, fontWeight: 'bold' },
  semHistorico: { color: '#666', textAlign: 'center', marginTop: 40, fontSize: 15 },
  cardHistorico: { backgroundColor: '#1e1e1e', borderRadius: 10, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#333' },
  historicoEstacao: { color: '#a8d5a2', fontWeight: 'bold', marginBottom: 4 },
  historicoPlantas: { color: '#fff', fontSize: 15, marginBottom: 6 },
  historicoEquilibrio: { fontSize: 12, marginBottom: 8 },
});