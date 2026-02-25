import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Platform } from 'react-native';
import { estacoes, nutrientes, calcularNutrientes } from '../data/plantas';

const ICONES_PLANTA: Record<string, string> = {
  Cenoura: '🥕', Milho: '🌽', Batata: '🥔', Tomate: '🍅',
  Berinjela: '🍆', 'Fruta do Dragão': '🐉', Pimenta: '🌶️',
  'Abóbora': '🎃', Cebola: '🧅', 'Romã': '🍎', Aspargo: '🌿',
  Durian: '🌵', Alho: '🧄', Melancia: '🍉',
};
const ESTACOES = ['Outono', 'Inverno', 'Primavera', 'Verão'] as const;
type Estacao = typeof ESTACOES[number];

type Combinacao = { plantas: string[]; estacao: Estacao; resultado: { Composto: number; Fertilizante: number; Esterco: number }; };

const ICONES_ESTACAO: Record<Estacao, string> = { Outono: '🍂', Inverno: '❄️', Primavera: '🌸', Verão: '☀️' };

function getEquilibrioInfo(resultado: { Composto: number; Fertilizante: number; Esterco: number }) {
  const valores = [resultado.Composto, resultado.Fertilizante, resultado.Esterco];
  const todoZero = valores.every(v => v === 0);
  const algumMuitoNegativo = valores.some(v => v <= -6);
  const algumNegativo = valores.some(v => v < 0);
  const algumPositivo = valores.some(v => v > 0);

  if (todoZero) return { cor: '#82C97B', bg: '#132A13', texto: 'Solo perfeitamente equilibrado!', emoji: '🌟' };
  if (!algumNegativo) return { cor: '#F4C430', bg: '#2A2413', texto: 'Solo positivo — acumulando', emoji: '📈' };
  if (algumMuitoNegativo) return { cor: '#E07070', bg: '#2A1313', texto: 'Solo muito desequilibrado!', emoji: '💀' };
  if (algumNegativo && algumPositivo) return { cor: '#F0A040', bg: '#2A1F13', texto: 'Levemente desequilibrado', emoji: '⚖️' };
  return { cor: '#E07070', bg: '#2A1313', texto: 'Solo negativo — em falta', emoji: '📉' };
}

function getDicas(plantas: string[]): string[] {
  const r = calcularNutrientes(plantas);
  const dicas: string[] = [];
  if (r.Composto < -2) dicas.push('🟢 Adicione Cenoura/Abóbora para repor.');
  if (r.Composto > 4) dicas.push('🟢 Alto! Use Milho/Aspargo/Alho.');
  if (r.Fertilizante < -2) dicas.push('🔵 Adicione Aspargo/Melancia para repor.');
  if (r.Fertilizante > 4) dicas.push('🔵 Alto! Use Cebola/Romã.');
  if (r.Esterco < -2) dicas.push('🟤 Adicione Tomate/Milho para repor.');
  if (r.Esterco > 4) dicas.push('🟤 Alto! Use Batata/Berinjela.');
  if (dicas.length === 0 && plantas.length > 0) dicas.push('👍 Boa combinação mantida!');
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
    setHistorico([{ plantas: plantasSelecionadas, estacao: estacaoSelecionada, resultado: calcularNutrientes(plantasSelecionadas) }, ...historico]);
    setPlantasSelecionadas([]);
  };

  const resultado = plantasSelecionadas.length > 0 ? calcularNutrientes(plantasSelecionadas) : null;
  const equilibrio = resultado ? getEquilibrioInfo(resultado) : null;
  const dicas = plantasSelecionadas.length > 0 ? getDicas(plantasSelecionadas) : [];

  const getNutColor = (val: number) => val > 0 ? '#82C97B' : val < 0 ? '#E07070' : '#7a8c7a';

  return (
    <View style={styles.container}>
      {/* Segmented Control (Abas) */}
      <View style={styles.segmentContainer}>
        <TouchableOpacity style={[styles.segmentBtn, abaAtiva === 'calculadora' && styles.segmentAtivo]} onPress={() => setAbaAtiva('calculadora')}>
          <Text style={[styles.segmentTexto, abaAtiva === 'calculadora' && styles.segmentTextoAtivo]}>Calculadora</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.segmentBtn, abaAtiva === 'historico' && styles.segmentAtivo]} onPress={() => setAbaAtiva('historico')}>
          <Text style={[styles.segmentTexto, abaAtiva === 'historico' && styles.segmentTextoAtivo]}>Histórico {historico.length > 0 ? `(${historico.length})` : ''}</Text>
        </TouchableOpacity>
      </View>

      {abaAtiva === 'calculadora' ? (
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>1. Estação</Text>
          <View style={styles.estacoesRow}>
            {ESTACOES.map(e => (
              <TouchableOpacity key={e} style={[styles.btnEstacao, estacaoSelecionada === e && styles.btnEstacaoAtivo]} onPress={() => { setEstacaoSelecionada(e); setPlantasSelecionadas([]); }}>
                <Text style={styles.btnEstacaoIcon}>{ICONES_ESTACAO[e]}</Text>
                <Text style={[styles.btnEstacaoTexto, estacaoSelecionada === e && styles.btnEstacaoTextoAtivo]}>{e}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {estacaoSelecionada && (
            <>
              <View style={styles.headerTitleRow}>
                <Text style={styles.sectionTitle}>2. Plantas ({plantasSelecionadas.length}/3)</Text>
                {plantasSelecionadas.length > 0 && (
                  <TouchableOpacity onPress={() => setPlantasSelecionadas([])} style={styles.btnLimpar}>
                    <Text style={styles.txtLimpar}>Limpar</Text>
                  </TouchableOpacity>
                )}
              </View>

              <View style={styles.gridPlantas}>
                {estacoes[estacaoSelecionada].map(planta => {
                  const selecionada = plantasSelecionadas.includes(planta);
                  const desabilitada = !selecionada && plantasSelecionadas.length >= 3;
                  const n = nutrientes[planta];
                  return (
                    <TouchableOpacity key={planta} style={[styles.cardPlanta, selecionada && styles.cardPlantaAtivo, desabilitada && styles.cardDesabilitado]} onPress={() => togglePlanta(planta)} disabled={desabilitada}>
                      <View style={styles.plantaHeader}>
                        <Text style={styles.plantaIcon}>{ICONES_PLANTA[planta]}</Text>
                        <Text style={styles.plantaNome} numberOfLines={1}>{planta}</Text>
                      </View>
                      <View style={styles.nutrientesMini}>
                        <Text style={{ color: getNutColor(n.Composto), fontSize: 12, fontWeight: 'bold' }}>C: {n.Composto}</Text>
                        <Text style={{ color: getNutColor(n.Fertilizante), fontSize: 12, fontWeight: 'bold' }}>F: {n.Fertilizante}</Text>
                        <Text style={{ color: getNutColor(n.Esterco), fontSize: 12, fontWeight: 'bold' }}>E: {n.Esterco}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </>
          )}

          {resultado && equilibrio && (
            <View style={styles.resultadoContainer}>
              <View style={[styles.equilibrioCard, { backgroundColor: equilibrio.bg, borderColor: equilibrio.cor }]}>
                <Text style={styles.equilibrioEmoji}>{equilibrio.emoji}</Text>
                <Text style={[styles.equilibrioTexto, { color: equilibrio.cor }]}>{equilibrio.texto}</Text>
              </View>

              <View style={styles.nutrientesFinal}>
                <View style={styles.nutDado}>
                  <Text style={styles.nutLabel}>Composto</Text>
                  <Text style={[styles.nutValor, { color: getNutColor(resultado.Composto) }]}>{resultado.Composto > 0 ? '+' : ''}{resultado.Composto}</Text>
                </View>
                <View style={styles.nutDado}>
                  <Text style={styles.nutLabel}>Fertilizante</Text>
                  <Text style={[styles.nutValor, { color: getNutColor(resultado.Fertilizante) }]}>{resultado.Fertilizante > 0 ? '+' : ''}{resultado.Fertilizante}</Text>
                </View>
                <View style={styles.nutDado}>
                  <Text style={styles.nutLabel}>Esterco</Text>
                  <Text style={[styles.nutValor, { color: getNutColor(resultado.Esterco) }]}>{resultado.Esterco > 0 ? '+' : ''}{resultado.Esterco}</Text>
                </View>
              </View>

              {dicas.length > 0 && (
                <View style={styles.dicasBox}>
                  {dicas.map((dica, i) => <Text key={i} style={styles.dicaTexto}>• {dica}</Text>)}
                </View>
              )}

              <TouchableOpacity style={styles.btnSalvar} onPress={salvarCombinacao}>
                <Text style={styles.btnSalvarTexto}>💾 Guardar Combinação</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          {historico.length === 0 ? (
            <Text style={styles.semHistorico}>Nenhuma receita salva na estante.</Text>
          ) : (
            historico.map((combo, i) => {
              const eq = getEquilibrioInfo(combo.resultado);
              return (
                <View key={i} style={styles.cardHistorico}>
                  <View style={styles.historicoHeader}>
                    <Text style={styles.historicoEstacao}>{ICONES_ESTACAO[combo.estacao]} {combo.estacao}</Text>
                    <Text style={[styles.historicoBadge, { color: eq.cor, backgroundColor: eq.bg, borderColor: eq.cor }]}>{eq.emoji} {eq.texto}</Text>
                  </View>
                  <Text style={styles.historicoPlantas}>{combo.plantas.join('  +  ')}</Text>
                </View>
              );
            })
          )}
        </ScrollView>
      )}
    </View>
  );
}

// NOVA PALETA DE CORES "DON'T STARVE VIBE"
const colors = {
  bgDark: '#1a1814',       // Fundo carvão/marrom muito escuro
  cardBg: '#26221c',       // Fundo dos cards ligeiramente mais claro
  borderSepia: '#5c4d3c',  // Bordas cor de terra/madeira velha
  accentGold: '#c7a065',   // O dourado envelhecido para destaques
  textCream: '#e8dfcc',    // Texto cor de papiro/creme
  textMuted: '#8c8578',    // Texto secundário acinzentado
  success: '#82C97B',      // Mantendo verde só para valores positivos (funcional)
  danger: '#d96c6c',       // Vermelho mais lavado para negativos
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bgDark, paddingHorizontal: 20, paddingTop: 10 },
  // Segmented Control (Abas)
  segmentContainer: { flexDirection: 'row', backgroundColor: colors.cardBg, borderRadius: 12, padding: 4, marginBottom: 24, borderWidth: 1, borderColor: colors.borderSepia },
  segmentBtn: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  segmentAtivo: { backgroundColor: '#3a3226' }, // Um tom um pouco mais claro que o cardBg
  segmentTexto: { color: colors.textMuted, fontWeight: 'bold', fontSize: 14, letterSpacing: 0.5 },
  segmentTextoAtivo: { color: colors.accentGold },

  // Títulos
  sectionTitle: { color: colors.accentGold, fontSize: 16, fontWeight: 'bold', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1.5, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' }, // Tentei uma fonte mais rústica padrão do sistema

  // Estações
  estacoesRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  btnEstacao: { flex: 1, alignItems: 'center', backgroundColor: colors.cardBg, paddingVertical: 12, marginHorizontal: 4, borderRadius: 16, borderWidth: 2, borderColor: colors.borderSepia },
  btnEstacaoAtivo: { backgroundColor: '#3a3226', borderColor: colors.accentGold, shadowColor: colors.accentGold, shadowOpacity: 0.3, shadowRadius: 5, elevation: 3 },
  btnEstacaoIcon: { fontSize: 24, marginBottom: 4 },
  btnEstacaoTexto: { color: colors.textMuted, fontSize: 12, fontWeight: 'bold' },
  btnEstacaoTextoAtivo: { color: colors.accentGold },

  // Header Plantas
  headerTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  btnLimpar: { backgroundColor: 'rgba(217, 108, 108, 0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: colors.danger },
  txtLimpar: { color: colors.danger, fontSize: 12, fontWeight: 'bold' },

  // Grid Plantas
  gridPlantas: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  cardPlanta: { width: '48%', backgroundColor: colors.cardBg, borderRadius: 16, padding: 12, marginBottom: 12, borderWidth: 2, borderColor: colors.borderSepia },
  cardPlantaAtivo: { backgroundColor: '#3a3226', borderColor: colors.accentGold, shadowColor: colors.accentGold, shadowOpacity: 0.4, shadowRadius: 6, elevation: 5 },
  cardDesabilitado: { opacity: 0.4, backgroundColor: '#141210' },
  plantaHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  plantaIcon: { fontSize: 20, marginRight: 8 },
  plantaNome: { color: colors.textCream, fontSize: 14, fontWeight: 'bold', flex: 1 },
  nutrientesMini: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: colors.bgDark, padding: 6, borderRadius: 8, borderWidth: 1, borderColor: '#2e2a24' },

  // Resultado
  resultadoContainer: { marginTop: 10, backgroundColor: colors.cardBg, borderRadius: 20, padding: 20, borderWidth: 2, borderColor: colors.accentGold, marginBottom: 20, shadowColor: '#000', shadowOffset: {width: 0, height: 4}, shadowOpacity: 0.5, shadowRadius: 4 },
  equilibrioCard: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 2, marginBottom: 16, backgroundColor: 'rgba(0,0,0,0.2)' },
  equilibrioEmoji: { fontSize: 24, marginRight: 12 },
  equilibrioTexto: { fontSize: 15, fontWeight: 'bold', flex: 1, textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: {width: 1, height: 1}, textShadowRadius: 1 },
  nutrientesFinal: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  nutDado: { alignItems: 'center', backgroundColor: colors.bgDark, flex: 1, marginHorizontal: 4, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: colors.borderSepia },
  nutLabel: { color: colors.textMuted, fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 4 },
  nutValor: { fontSize: 22, fontWeight: '900' },
  dicasBox: { backgroundColor: 'rgba(199, 160, 101, 0.05)', borderRadius: 12, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: 'rgba(199, 160, 101, 0.2)' },
  dicaTexto: { color: colors.textCream, fontSize: 13, marginBottom: 6, lineHeight: 18 },
  btnSalvar: { backgroundColor: colors.accentGold, borderRadius: 14, padding: 16, alignItems: 'center', shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.3 },
  btnSalvarTexto: { color: '#26221c', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 },

  // Histórico
  semHistorico: { color: colors.textMuted, textAlign: 'center', marginTop: 40, fontSize: 16, fontStyle: 'italic' },
  cardHistorico: { backgroundColor: colors.cardBg, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.borderSepia },
  historicoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  historicoEstacao: { color: colors.accentGold, fontWeight: 'bold', fontSize: 14 },
  historicoBadge: { fontSize: 10, fontWeight: 'bold', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, borderWidth: 1, overflow: 'hidden' },
  historicoPlantas: { color: colors.textCream, fontSize: 16, fontWeight: '600' },
});