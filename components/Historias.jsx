import { ScrollView, StyleSheet, View } from 'react-native';
import ImagenPerfil from './ImagenPerfil';

export default function Historias({ historias = [] }) {
  return (
    <View style={styles.contenedor}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contenido}
      >
        {historias.map((historia) => (
          <ImagenPerfil
            key={historia.id}
            imagen={historia.imagenPerfil}
            nombre={historia.nombreUsuario}
            tamanio={68}
            mostrarBorde
            mostrarNombre
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
    backgroundColor: '#ffffff',
  },
  contenido: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 12,
  },
});
