import { useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import Encabezado from './src/components/Encabezado';
import Historias from './src/components/Historias';
import Publicaciones from './src/components/Publicaciones';
import VistaPerfil from './src/components/VistaPerfil';
import { obtenerImagenes, obtenerMasHistorias } from './src/services/API';

export default function App() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [historias, setHistorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [hayError, setHayError] = useState(false);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setCargando(true);
        setHayError(false);

        const imagenesPublicaciones = await obtenerImagenes();
        const imagenesHistorias = await obtenerMasHistorias();

        const publicacionesFormateadas = imagenesPublicaciones.map((imagen, indice) => ({
          id: imagen.id,
          usuario: {
            nombreUsuario: `catlover_${indice + 1}`,
            imagenPerfil: imagen.url,
          },
          ubicacion: 'The Cat API',
          imagen: imagen.url,
          meGusta: 150 + indice * 23,
          descripcion: 'Publicacion generada con imagenes dinamicas de gatos.',
        }));

        const historiasFormateadas = imagenesHistorias.map((imagen, indice) => ({
          id: imagen.id,
          nombreUsuario: `michi_${indice + 1}`,
          imagenPerfil: imagen.url,
        }));

        setPublicaciones(publicacionesFormateadas);
        setHistorias(historiasFormateadas);
      } catch (error) {
        setHayError(true);
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
  }, []);

  const perfil = {
    nombreUsuario: 'michi_queen',
    nombre: 'Michi Queen',
    biografia: 'Perfil emulado para el clon movil de Instagram.',
    imagenPerfil: publicaciones[0]?.imagen || 'https://cdn2.thecatapi.com/images/bpc.jpg',
    cantidadPublicaciones: publicaciones.length,
    seguidores: '12K',
    seguidos: 320,
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      <StatusBar barStyle="dark-content" />
      <Encabezado />

      {cargando ? (
        <View style={styles.centro}>
          <Text>Cargando publicaciones...</Text>
        </View>
      ) : hayError ? (
        <View style={styles.centro}>
          <Text>No se pudieron cargar las publicaciones.</Text>
        </View>
      ) : (
        <Publicaciones
          publicaciones={publicaciones}
          encabezadoLista={
            <>
              <Historias historias={historias} />
              <VistaPerfil perfil={perfil} />
            </>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
