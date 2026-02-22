import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = {
  navigation: any;
};

export default function PlantacaoScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🌱 Plantação</Text>
      <Text style={styles.subtitulo}>O que você quer fazer?</Text>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Calculadora')}>
          <Text style={styles.btnIcone}>🌾</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.btnTitulo}>Calculadora</Text>
            <Text style={styles.btnDesc}>Calcule os nutrientes de qualquer combinação de plantas e veja o equilíbrio do solo</Text>
          </View>
          <Text style={styles.seta}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Simulador')}>
          <Text style={styles.btnIcone}>🗺️</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.btnTitulo}>Simulador</Text>
            <Text style={styles.btnDesc}>Veja as combinações perfeitas por estação e simule sua plantação 6x6 com plantas gigantes</Text>
          </View>
          <Text style={styles.seta}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Dicas rápidas */}
      <View style={styles.dicasBox}>
        <Text style={styles.dicasTitulo}>💡 Lembrete para plantas gigantes</Text>
        <Text style={styles.dica}>🔲 Máx. 9 plantas por quadrante 3x3 (sem superpopulação)</Text>
        <Text style={styles.dica}>👨‍👩‍👧 Mínimo 4 da mesma planta próximas (família)</Text>
        <Text style={styles.dica}>💧 Irrigar sempre que a planta crescer um estágio</Text>
        <Text style={styles.dica}>🎵 Vitrola com disco no raio de 6x6 (alegria)</Text>
        <Text style={styles.dica}>🌿 Limpar ervas daninhas antes de plantar</Text>
        <Text style={styles.dica}>🧪 Fertilizar com as combinações 0,0,0 do simulador</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0e1a0e', padding: 24 },
  titulo: { color: '#a8d5a2', fontSize: 28, fontWeight: 'bold', marginTop: 10 },
  subtitulo: { color: '#556655', fontSize: 14, marginTop: 4, marginBottom: 24 },
  menu: { gap: 16, marginBottom: 28 },
  btn: {
    flexDirection: 'row', alignItems: 'center', gap: 16,
    backgroundColor: '#1a2e1a', borderRadius: 16, padding: 20,
    borderWidth: 1, borderColor: '#2d4a2d',
  },
  btnIcone: { fontSize: 32 },
  btnTitulo: { color: '#a8d5a2', fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  btnDesc: { color: '#667766', fontSize: 12, lineHeight: 18 },
  seta: { color: '#a8d5a2', fontSize: 28 },
  dicasBox: { backgroundColor: '#111e11', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#1e3a1e' },
  dicasTitulo: { color: '#a8d5a2', fontWeight: 'bold', marginBottom: 10, fontSize: 14 },
  dica: { color: '#667766', fontSize: 13, marginBottom: 6, lineHeight: 18 },
});