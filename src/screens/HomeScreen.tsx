import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

type Props = {
  navigation: any;
};

export default function HomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0b130b" />
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.titleBadge}>
            <Text style={styles.titulo}>🌿 DST Farm</Text>
          </View>
          <Text style={styles.subtitulo}>Don't Starve Together Guide</Text>
        </View>

        <View style={styles.menu}>
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Plantacao')}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.btnIcone}>🌱</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.btnTitulo}>Plantação</Text>
              <Text style={styles.btnDesc}>Calculadora e simulador de safras gigantes</Text>
            </View>
            <Text style={styles.seta}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.card, styles.cardDesabilitado]} activeOpacity={1}>
            <View style={[styles.iconContainer, { backgroundColor: '#2a1f1a' }]}>
              <Text style={styles.btnIcone}>🍲</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.btnTitulo}>Crock Pot</Text>
              <Text style={styles.btnDesc}>Receitas e calculadora de comida</Text>
            </View>
            <View style={styles.badgeBreve}>
              <Text style={styles.txtBreve}>Em breve</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.card, styles.cardDesabilitado]} activeOpacity={1}>
            <View style={[styles.iconContainer, { backgroundColor: '#1a1f2a' }]}>
              <Text style={styles.btnIcone}>📖</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.btnTitulo}>Wiki</Text>
              <Text style={styles.btnDesc}>Enciclopédia completa do jogo</Text>
            </View>
            <View style={styles.badgeBreve}>
              <Text style={styles.txtBreve}>Em breve</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.footerContainer}>
          <Text style={styles.footer}>🌙 Sobreviva e prospere</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0b130b' },
  container: { flex: 1, justifyContent: 'space-between', padding: 24 },
  header: { alignItems: 'center', marginTop: 40, marginBottom: 20 },
  titleBadge: {
    backgroundColor: 'rgba(168, 213, 162, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(168, 213, 162, 0.2)',
    marginBottom: 8,
  },
  titulo: { color: '#a8d5a2', fontSize: 32, fontWeight: '900', letterSpacing: 1 },
  subtitulo: { color: '#7a8c7a', fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', fontWeight: '600' },
  menu: { gap: 16 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#132113',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1f361f',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  cardDesabilitado: { opacity: 0.6, elevation: 0 },
  iconContainer: {
    width: 60, height: 60,
    borderRadius: 16,
    backgroundColor: '#1b301b',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  btnIcone: { fontSize: 30 },
  cardContent: { flex: 1 },
  btnTitulo: { color: '#e0eee0', fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  btnDesc: { color: '#7a8c7a', fontSize: 13, lineHeight: 18, paddingRight: 10 },
  seta: { color: '#a8d5a2', fontSize: 28, fontWeight: '300' },
  badgeBreve: {
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  txtBreve: { color: '#888', fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
  footerContainer: { alignItems: 'center', paddingBottom: 10 },
  footer: { color: '#4a5c4a', fontSize: 12, fontWeight: '600', letterSpacing: 1 },
});