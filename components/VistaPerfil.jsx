import { StyleSheet, Text, View } from 'react-native';
import ImagenPerfil from './ImagenPerfil';

export default function VistaPerfil({ perfil }) {
  return (
    <View style={styles.contenedor}>
      <ImagenPerfil imagen={perfil.imagenPerfil} tamanio={76} mostrarBorde />

      <View style={styles.informacion}>
        <Text style={styles.nombreUsuario}>@{perfil.nombreUsuario}</Text>
        <Text style={styles.nombre}>{perfil.nombre}</Text>
        <Text style={styles.biografia}>{perfil.biografia}</Text>

        <View style={styles.metricas}>
          <Text style={styles.metrica}>
            <Text style={styles.numeroMetrica}>{perfil.cantidadPublicaciones}</Text> publicaciones
          </Text>
          <Text style={styles.metrica}>
            <Text style={styles.numeroMetrica}>{perfil.seguidores}</Text> seguidores
          </Text>
          <Text style={styles.metrica}>
            <Text style={styles.numeroMetrica}>{perfil.seguidos}</Text> seguidos
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    marginHorizontal: 12,
    marginVertical: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#eeeeee',
    borderRadius: 8,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    gap: 14,
  },
  informacion: {
    flex: 1,
    gap: 3,
  },
  nombreUsuario: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111',
  },
  nombre: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333333',
  },
  biografia: {
    fontSize: 13,
    lineHeight: 18,
    color: '#555555',
  },
  metricas: {
    marginTop: 6,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metrica: {
    fontSize: 12,
    color: '#555555',
  },
  numeroMetrica: {
    fontWeight: '700',
    color: '#111111',
  },
});
