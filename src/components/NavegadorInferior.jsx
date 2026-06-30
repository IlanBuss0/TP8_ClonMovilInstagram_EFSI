import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

export default function NavegadorInferior({ pantallaActual, alIrAInicio, alIrAPerfil }) {
  return (
    <View style={styles.contenedor}>
      <BotonNavegacion
        nombre={pantallaActual === 'inicio' ? 'home' : 'home-outline'}
        etiqueta="Inicio"
        alPresionar={alIrAInicio}
      />
      <BotonNavegacion
        nombre={pantallaActual === 'perfil' ? 'person-circle' : 'person-circle-outline'}
        etiqueta="Perfil"
        alPresionar={alIrAPerfil}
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
