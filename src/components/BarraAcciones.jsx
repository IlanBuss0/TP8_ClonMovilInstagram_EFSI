import { StyleSheet, View } from 'react-native';
import BotonIcono from './BotonIcono';

export default function BarraAcciones() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.accionesPrincipales}>
        <BotonIcono icono="<3" etiqueta="Me gusta" />
        <BotonIcono icono="[]" etiqueta="Comentar" />
        <BotonIcono icono="->" etiqueta="Compartir" />
      </View>

      <BotonIcono icono="#" etiqueta="Guardar" />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    paddingHorizontal: 10,
    paddingTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  accionesPrincipales: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
});
