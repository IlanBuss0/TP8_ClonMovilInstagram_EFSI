import { StyleSheet, Text, View } from 'react-native';
import ImagenPerfil from './ImagenPerfil';

export default function InfoUsuario({ usuario, subtitulo }) {
  return (
    <View style={styles.contenedor}>
      <ImagenPerfil imagen={usuario.imagenPerfil} tamanio={38} />

      <View style={styles.textos}>
        <Text style={styles.nombreUsuario}>{usuario.nombreUsuario}</Text>
        {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  textos: {
    flex: 1,
  },
  nombreUsuario: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111111',
  },
  subtitulo: {
    marginTop: 2,
    fontSize: 12,
    color: '#555555',
  },
});
