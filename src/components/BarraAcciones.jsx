import { StyleSheet, View } from 'react-native';
import BotonIcono from './BotonIcono';

export default function BarraAcciones({ leGusta = false, alAlternarMeGusta, alComentar, alCompartir, alGuardar }) {
  return (
    <View style={styles.contenedor}>
      <View style={styles.accionesPrincipales}>
        <BotonIcono
          nombre={leGusta ? 'heart' : 'heart-outline'}
          etiqueta={leGusta ? 'Quitar Me gusta' : 'Me gusta'}
          color={leGusta ? '#ed4956' : '#111111'}
          alPresionar={alAlternarMeGusta}
        />
        <BotonIcono nombre="chatbubble-outline" etiqueta="Comentar" alPresionar={alComentar} />
        <BotonIcono nombre="paper-plane-outline" etiqueta="Compartir" alPresionar={alCompartir} />
      </View>

      <BotonIcono nombre="bookmark-outline" etiqueta="Guardar" alPresionar={alGuardar} />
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
