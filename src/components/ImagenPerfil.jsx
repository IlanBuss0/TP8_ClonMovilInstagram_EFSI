import { Image, StyleSheet, Text, View } from 'react-native';

export default function ImagenPerfil({
  imagen,
  nombre,
  tamanio = 52,
  mostrarBorde = false,
  mostrarNombre = false,
}) {
  const tamanioImagen = mostrarBorde ? tamanio - 8 : tamanio;
  const estiloContenedorImagen = {
    width: tamanio,
    height: tamanio,
    borderRadius: tamanio / 2,
  };
  const estiloImagen = {
    width: tamanioImagen,
    height: tamanioImagen,
    borderRadius: tamanioImagen / 2,
  };

  return (
    <View style={styles.contenedor}>
      <View style={[styles.contenedorImagen, mostrarBorde && styles.bordeHistoria, estiloContenedorImagen]}>
        <Image source={{ uri: imagen }} style={[styles.imagen, estiloImagen]} />
      </View>

      {mostrarNombre ? (
        <Text style={styles.nombre} numberOfLines={1}>
          {nombre}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    alignItems: 'center',
    gap: 6,
  },
  contenedorImagen: {
    backgroundColor: '#eeeeee',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bordeHistoria: {
    borderWidth: 3,
    borderColor: '#e1306c',
    padding: 2,
  },
  imagen: {
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  nombre: {
    width: 78,
    textAlign: 'center',
    fontSize: 12,
    color: '#222222',
  },
});
