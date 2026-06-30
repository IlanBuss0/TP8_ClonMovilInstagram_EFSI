import { StyleSheet, Text, View } from 'react-native';
import BotonIcono from './BotonIcono';

export default function Encabezado() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.logo}>Instagram</Text>

      <View style={styles.acciones}>
        <BotonIcono nombre="add-circle-outline" etiqueta="Crear publicacion" />
        <BotonIcono nombre="heart-outline" etiqueta="Notificaciones" />
        <BotonIcono nombre="paper-plane-outline" etiqueta="Mensajes" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    height: 58,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111111',
  },
  acciones: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
