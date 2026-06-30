import { Ionicons } from '@expo/vector-icons';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import ImagenPerfil from './ImagenPerfil';

export default function VistaPerfil({ perfil, publicaciones = [], alAbrirPublicacion }) {
  const encabezado = (
    <View>
      <View style={styles.encabezadoTitulo}>
        <Text style={styles.titulo}>{perfil.nombreUsuario}</Text>
      </View>

      <View style={styles.resumen}>
        <ImagenPerfil imagen={perfil.imagenPerfil} tamanio={82} mostrarBorde />
        <View style={styles.metricas}>
          <Metrica numero={perfil.cantidadPublicaciones} etiqueta="Publicaciones" />
          <Metrica numero={perfil.seguidores} etiqueta="Seguidores" />
          <Metrica numero={perfil.seguidos} etiqueta="Seguidos" />
        </View>
      </View>

      <View style={styles.informacion}>
        <Text style={styles.nombre}>{perfil.nombre}</Text>
        <Text style={styles.biografia}>{perfil.biografia}</Text>
      </View>

      <Pressable style={styles.editarPerfil} accessibilityRole="button">
        <Text style={styles.textoEditar}>Editar perfil</Text>
      </Pressable>

      <View style={styles.iconoCuadricula}>
        <Ionicons name="grid-outline" size={24} color="#111111" />
      </View>
    </View>
  );

  return (
    <FlatList
      data={publicaciones}
      keyExtractor={(publicacion) => publicacion.id}
      numColumns={3}
      ListHeaderComponent={encabezado}
      renderItem={({ item }) => (
        <Pressable style={styles.celda} onPress={() => alAbrirPublicacion?.(item)}>
          <Image source={{ uri: item.imagen }} style={styles.imagen} />
        </Pressable>
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.lista}
    />
  );
}

function Metrica({ numero, etiqueta }) {
  return (
    <View style={styles.metrica}>
      <Text style={styles.numeroMetrica}>{numero}</Text>
      <Text style={styles.etiquetaMetrica}>{etiqueta}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  lista: { backgroundColor: '#ffffff', paddingBottom: 70 },
  encabezadoTitulo: { height: 52, justifyContent: 'center', paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#eeeeee' },
  titulo: { fontSize: 20, fontWeight: '700', color: '#111111' },
  resumen: { padding: 16, flexDirection: 'row', alignItems: 'center', gap: 28 },
  metricas: { flex: 1, flexDirection: 'row', justifyContent: 'space-between' },
  metrica: { alignItems: 'center', minWidth: 70 },
  numeroMetrica: { fontSize: 17, fontWeight: '700', color: '#111111' },
  etiquetaMetrica: { fontSize: 12, color: '#333333' },
  informacion: { paddingHorizontal: 16, gap: 3 },
  nombre: { fontSize: 14, fontWeight: '700', color: '#111111' },
  biografia: { fontSize: 14, lineHeight: 19, color: '#222222' },
  editarPerfil: { margin: 16, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 6, backgroundColor: '#efefef' },
  textoEditar: { fontSize: 14, fontWeight: '600', color: '#111111' },
  iconoCuadricula: { height: 42, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: '#dddddd' },
  celda: { flex: 1 / 3, aspectRatio: 1, padding: 1 },
  imagen: { width: '100%', height: '100%', backgroundColor: '#eeeeee' },
});
