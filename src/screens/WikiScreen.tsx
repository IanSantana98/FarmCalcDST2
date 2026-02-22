import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Modal } from 'react-native';
import { wikiPlantas } from '../data/wiki';
import { nutrientes } from '../data/plantas';

export default function WikiScreen() {
  const [plantaSelecionada, setPlantaSelecionada] = useState<string | null>(null);

  const planta = plantaSelecionada ? wikiPlantas[plantaSelecionada] : null;
  const nutriente = plantaSelecionada ? nutrientes[plantaSelecionada] : null;

  const getNutrienteColor = (valor: number) => {
    if (valor > 0) return '#a8d5a2';
    if (valor < 0) return '#e07070';
    return '#aaa';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📖 Wiki das Plantas</Text>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {Object.entries(wikiPlantas).map(([nome, info]) => (
          <TouchableOpacity
            key={nome}
            style={styles.card}
            onPress={() => setPlantaSelecionada(nome)}
          >
            <Text style={styles.icone}>{info.icone}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.nomePlanta}>{nome}</Text>
              <Text style={styles.estacoes}>{info.estacoes.join(' · ')}</Text>
            </View>
            <Text style={styles.seta}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Modal de detalhes */}
      <Modal visible={!!plantaSelecionada} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <ScrollView>
              <Text style={styles.modalIcone}>{planta?.icone}</Text>
              <Text style={styles.modalTitulo}>{plantaSelecionada}</Text>
              <Text style={styles.modalDescricao}>{planta?.descricao}</Text>

              <Text style={styles.secao}>🗓️ Estações</Text>
              <View style={styles.row}>
                {planta?.estacoes.map(e => (
                  <View key={e} style={styles.tagEstacao}>
                    <Text style={styles.tagTexto}>{e}</Text>
                  </View>
                ))}
              </View>

              <Text style={styles.secao}>🌱 Nutrientes</Text>
              {nutriente && (
                <View style={styles.nutrientesBox}>
                  <Text style={[styles.nutrienteTexto, { color: getNutrienteColor(nutriente.Composto) }]}>
                    🟢 Composto: {nutriente.Composto > 0 ? '+' : ''}{nutriente.Composto}
                  </Text>
                  <Text style={[styles.nutrienteTexto, { color: getNutrienteColor(nutriente.Fertilizante) }]}>
                    🔵 Fertilizante: {nutriente.Fertilizante > 0 ? '+' : ''}{nutriente.Fertilizante}
                  </Text>
                  <Text style={[styles.nutrienteTexto, { color: getNutrienteColor(nutriente.Esterco) }]}>
                    🟤 Esterco: {nutriente.Esterco > 0 ? '+' : ''}{nutriente.Esterco}
                  </Text>
                </View>
              )}

              <Text style={styles.secao}>💡 Dicas</Text>
              {planta?.dicas.map((dica, i) => (
                <Text key={i} style={styles.dica}>• {dica}</Text>
              ))}
            </ScrollView>

            <TouchableOpacity style={styles.btnFechar} onPress={() => setPlantaSelecionada(null)}>
              <Text style={styles.btnFecharTexto}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  titulo: { color: '#a8d5a2', fontSize: 22, fontWeight: 'bold', marginBottom: 16, marginTop: 10 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e1e1e', borderRadius: 10, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: '#333' },
  icone: { fontSize: 28, marginRight: 12 },
  nomePlanta: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  estacoes: { color: '#888', fontSize: 12, marginTop: 2 },
  seta: { color: '#a8d5a2', fontSize: 24 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'flex-end' },
  modalBox: { backgroundColor: '#1a1a1a', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24, maxHeight: '85%' },
  modalIcone: { fontSize: 48, textAlign: 'center', marginBottom: 8 },
  modalTitulo: { color: '#a8d5a2', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  modalDescricao: { color: '#ccc', fontSize: 14, lineHeight: 22, marginBottom: 16 },
  secao: { color: '#a8d5a2', fontSize: 16, fontWeight: 'bold', marginTop: 16, marginBottom: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tagEstacao: { backgroundColor: '#2d4a2d', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  tagTexto: { color: '#a8d5a2', fontSize: 13 },
  nutrientesBox: { backgroundColor: '#1e2e1e', borderRadius: 10, padding: 12 },
  nutrienteTexto: { fontSize: 15, marginBottom: 4 },
  dica: { color: '#bbb', fontSize: 14, marginBottom: 6, lineHeight: 20 },
  btnFechar: { marginTop: 20, backgroundColor: '#2d4a2d', borderRadius: 10, padding: 14, alignItems: 'center' },
  btnFecharTexto: { color: '#a8d5a2', fontSize: 16, fontWeight: 'bold' },
});