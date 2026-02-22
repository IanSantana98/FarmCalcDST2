import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';

type Props = {
  navigation: any;
};

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>🌿 DST Farm</Text>
        <Text style={styles.subtitulo}>Don't Starve Together</Text>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Plantacao')}>
          <Text style={styles.btnIcone}>🌱</Text>
          <View>
            <Text style={styles.btnTitulo}>Plantação</Text>
            <Text style={styles.btnDesc}>Calculadora e simulador de combinações</Text>
          </View>
          <Text style={styles.seta}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.btnDesabilitado]}>
          <Text style={styles.btnIcone}>🍲</Text>
          <View>
            <Text style={styles.btnTitulo}>Crock Pot</Text>
            <Text style={styles.btnDesc}>Receitas e calculadora de comida</Text>
          </View>
          <Text style={styles.emBreve}>Em breve</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.btnDesabilitado]}>
          <Text style={styles.btnIcone}>📖</Text>
          <View>
            <Text style={styles.btnTitulo}>Wiki</Text>
            <Text style={styles.btnDesc}>Guia completo do jogo</Text>
          </View>
          <Text style={styles.emBreve}>Em breve</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>🌙 Sobreviva e prospere</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0e1a0e', justifyContent: 'space-between', padding: 24 },
  header: { alignItems: 'center', marginTop: 40 },
  titulo: { color: '#a8d5a2', fontSize: 36, fontWeight: 'bold', letterSpacing: 2 },
  subtitulo: { color: '#556655', fontSize: 14, marginTop: 4, letterSpacing: 1 },
  menu: { gap: 16 },
  btn: {
    flexDirection: 'row', alignItems: 'center', gap: 16,
    backgroundColor: '#1a2e1a', borderRadius: 16, padding: 20,
    borderWidth: 1, borderColor: '#2d4a2d',
  },
  btnDesabilitado: { opacity: 0.5 },
  btnIcone: { fontSize: 36 },
  btnTitulo: { color: '#a8d5a2', fontSize: 18, fontWeight: 'bold' },
  btnDesc: { color: '#667766', fontSize: 12, marginTop: 2 },
  seta: { color: '#a8d5a2', fontSize: 28, marginLeft: 'auto' },
  emBreve: { color: '#556655', fontSize: 11, marginLeft: 'auto', fontStyle: 'italic' },
  footer: { color: '#334433', textAlign: 'center', fontSize: 13, marginBottom: 8 },
});