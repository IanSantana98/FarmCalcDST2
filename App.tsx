import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import PlantacaoScreen from './src/screens/PlantacaoScreen';
import CalculadoraScreen from './src/screens/CalculadoraScreen';
import SimuladorScreen from './src/screens/SimuladorScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0e1a0e' },
          headerTintColor: '#a8d5a2',
          headerBackTitle: 'Voltar',
          contentStyle: { backgroundColor: '#0e1a0e' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Plantacao"
          component={PlantacaoScreen}
          options={{ title: '🌱 Plantação' }}
        />
        <Stack.Screen
          name="Calculadora"
          component={CalculadoraScreen}
          options={{ title: '🌾 Calculadora' }}
        />
        <Stack.Screen
          name="Simulador"
          component={SimuladorScreen}
          options={{ title: '🗺️ Simulador' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}