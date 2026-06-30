import { FlatList, StyleSheet } from 'react-native';
import TarjetaPublicacion from './TarjetaPublicacion';

export default function Publicaciones({ publicaciones = [], encabezadoLista }) {
  return (
    <FlatList
      data={publicaciones}
      keyExtractor={(publicacion) => publicacion.id}
      renderItem={({ item }) => <TarjetaPublicacion publicacion={item} />}
      ListHeaderComponent={encabezadoLista}
      showsVerticalScrollIndicator={false}
      style={styles.lista}
    />
  );
}

const styles = StyleSheet.create({
  lista: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
});
