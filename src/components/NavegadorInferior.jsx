import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

export default function NavegadorInferior({ state, navigation }) {
  return (
    <View style={styles.contenedor}>
      <BotonNavegacion
        nombre={state.index === 0 ? 'home' : 'home-outline'}
        etiqueta="Inicio"
        alPresionar={() => navigation.navigate('Inicio')}
      />
      <BotonNavegacion
        nombre={state.index === 1 ? 'person-circle' : 'person-circle-outline'}
        etiqueta="Perfil"
        alPresionar={() => navigation.navigate('Perfil')}
      />
    </View>
  );
}

function BotonNavegacion({ nombre, etiqueta, alPresionar }) {
  return (
    <Pressable style={({ pressed }) => [styles.boton, pressed && styles.presionado]} onPress={alPresionar} accessibilityRole="button" accessibilityLabel={etiqueta}>
      <Ionicons name={nombre} size={27} color="#111111" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  contenedor: { height: 56, flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#dddddd', backgroundColor: '#ffffff' },
  boton: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  presionado: { opacity: 0.45 },
});
