import { StyleSheet, Text, View } from 'react-native';
import BotonIcono from './BotonIcono';

export default function Encabezado() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.logo}>Instagram</Text>

      <View style={styles.acciones}>
        <BotonIcono icono="+" etiqueta="Crear publicacion" />
        <BotonIcono icono="<3" etiqueta="Notificaciones" />
        <BotonIcono icono="@" etiqueta="Mensajes" />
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
