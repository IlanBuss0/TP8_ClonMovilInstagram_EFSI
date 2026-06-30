import { Image, StyleSheet, Text, View } from 'react-native';
import BarraAcciones from './BarraAcciones';
import InfoUsuario from './InfoUsuario';

export default function TarjetaPublicacion({ publicacion }) {
  return (
    <View style={styles.tarjeta}>
      <View style={styles.encabezado}>
        <InfoUsuario usuario={publicacion.usuario} subtitulo={publicacion.ubicacion} />
        <Text style={styles.masOpciones}>...</Text>
      </View>

      <Image source={{ uri: publicacion.imagen }} style={styles.imagenPublicacion} />

      <BarraAcciones />

      <View style={styles.contenido}>
        <Text style={styles.meGusta}>{publicacion.meGusta} Me gusta</Text>
        <Text style={styles.descripcion}>
          <Text style={styles.usuarioDescripcion}>{publicacion.usuario.nombreUsuario}</Text> {publicacion.descripcion}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
  },
  encabezado: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  masOpciones: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
  },
  imagenPublicacion: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#eeeeee',
  },
  contenido: {
    paddingHorizontal: 14,
    paddingTop: 4,
    paddingBottom: 14,
    gap: 4,
  },
  meGusta: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111111',
  },
  descripcion: {
    fontSize: 14,
    lineHeight: 19,
    color: '#111111',
  },
  usuarioDescripcion: {
    fontWeight: '700',
  },
});
