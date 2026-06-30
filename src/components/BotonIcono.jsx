import { Pressable, StyleSheet, Text } from 'react-native';

export default function BotonIcono({ icono, etiqueta }) {
  return (
    <Pressable style={styles.boton} accessibilityLabel={etiqueta}>
      <Text style={styles.icono}>{icono}</Text>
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
  icono: {
    fontSize: 24,
    color: '#111111',
  },
});
