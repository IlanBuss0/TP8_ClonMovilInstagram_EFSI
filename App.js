import { SafeAreaView, ScrollView, StatusBar, StyleSheet } from 'react-native';
import Encabezado from './components/Encabezado';
import Historias from './components/Historias';
import Publicaciones from './components/Publicaciones';
import VistaPerfil from './components/VistaPerfil';
import { historias, perfil, publicaciones } from './data/datosPrueba';

export default function App() {
  return (
    <SafeAreaView style={styles.contenedor}>
      <StatusBar barStyle="dark-content" />
      <Encabezado />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Historias historias={historias} />
        <VistaPerfil perfil={perfil} />
        <Publicaciones publicaciones={publicaciones} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
});
