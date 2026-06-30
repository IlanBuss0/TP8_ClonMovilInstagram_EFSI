import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import BarraAcciones from './BarraAcciones';
import BotonIcono from './BotonIcono';
import InfoUsuario from './InfoUsuario';

export default function DetallePublicacion({ publicacion, leGusta, alVolver, alAlternarMeGusta }) {
  return (
    <View style={styles.pantalla}>
      <View style={styles.encabezado}>
        <BotonIcono nombre="arrow-back" etiqueta="Volver" alPresionar={alVolver} />
        <Text style={styles.titulo}>Publicacion</Text>
        <View style={styles.espacioIcono} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.usuario}>
          <InfoUsuario usuario={publicacion.usuario} subtitulo={publicacion.ubicacion} />
        </View>
        <Image source={{ uri: publicacion.imagen }} style={styles.imagen} resizeMode="cover" />
        <BarraAcciones
          leGusta={leGusta}
          alAlternarMeGusta={() => alAlternarMeGusta(publicacion.id)}
        />
        <View style={styles.contenido}>
          <Text style={styles.meGusta}>{publicacion.meGusta + (leGusta ? 1 : 0)} Me gusta</Text>
          <Text style={styles.descripcion}>
            <Text style={styles.negrita}>{publicacion.usuario.nombreUsuario}</Text> {publicacion.descripcion}
          </Text>
          <Text style={styles.etiquetas}>#gatos #catlover #instagram</Text>
          <Text style={styles.tituloComentarios}>Comentarios</Text>
          <Comentario usuario="michi_fan" texto="Que buena foto." />
          <Comentario usuario="gatos_arg" texto="Es hermoso." />
          <Comentario usuario="cat_world" texto="La guardo en favoritos." />
        </View>
      </ScrollView>
    </View>
  );
}

function Comentario({ usuario, texto }) {
  return <Text style={styles.comentario}><Text style={styles.negrita}>{usuario}</Text> {texto}</Text>;
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: '#ffffff' },
  encabezado: { height: 54, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#eeeeee' },
  titulo: { fontSize: 18, fontWeight: '700', color: '#111111' },
  espacioIcono: { width: 36 },
  usuario: { paddingHorizontal: 12, paddingVertical: 10 },
  imagen: { width: '100%', aspectRatio: 1, backgroundColor: '#eeeeee' },
  contenido: { paddingHorizontal: 14, paddingTop: 5, paddingBottom: 30, gap: 7 },
  meGusta: { fontSize: 14, fontWeight: '700', color: '#111111' },
  descripcion: { fontSize: 14, lineHeight: 20, color: '#111111' },
  negrita: { fontWeight: '700' },
  etiquetas: { fontSize: 14, color: '#00376b' },
  tituloComentarios: { marginTop: 10, fontSize: 15, fontWeight: '700', color: '#111111' },
  comentario: { fontSize: 14, lineHeight: 20, color: '#222222' },
});
