import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

export default function BotonIcono({ nombre, etiqueta, alPresionar, color = '#111111', tamanio = 25 }) {
  return (
    <Pressable
      onPress={alPresionar}
      style={({ pressed }) => [styles.boton, pressed && styles.presionado]}
      accessibilityRole="button"
      accessibilityLabel={etiqueta}
    >
      <Ionicons name={nombre} size={tamanio} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  presionado: {
    opacity: 0.45,
  },
});
