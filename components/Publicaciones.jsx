import { StyleSheet, View } from 'react-native';
import TarjetaPublicacion from './TarjetaPublicacion';

export default function Publicaciones({ publicaciones = [] }) {
  return (
    <View style={styles.contenedor}>
      {publicaciones.map((publicacion) => (
        <TarjetaPublicacion key={publicacion.id} publicacion={publicacion} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#ffffff',
  },
});
