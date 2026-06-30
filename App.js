import { useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import Encabezado from './src/components/Encabezado';
import Historias from './src/components/Historias';
import Publicaciones from './src/components/Publicaciones';
import VistaPerfil from './src/components/VistaPerfil';
import DetallePublicacion from './src/components/DetallePublicacion';
import NavegadorInferior from './src/components/NavegadorInferior';
import { obtenerImagenes, obtenerMasHistorias } from './src/services/API';

export default function App() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [historias, setHistorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [hayError, setHayError] = useState(false);
  const [pantallaActual, setPantallaActual] = useState('inicio');
  const [pantallaAnterior, setPantallaAnterior] = useState('inicio');
  const [publicacionSeleccionada, setPublicacionSeleccionada] = useState(null);
  const [publicacionesLikeadas, setPublicacionesLikeadas] = useState({});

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

  const irAInicio = () => {
    setPublicacionSeleccionada(null);
    setPantallaActual('inicio');
  };

  const irAPerfil = () => {
    setPublicacionSeleccionada(null);
    setPantallaActual('perfil');
  };

  const abrirDetalle = (publicacion) => {
    setPantallaAnterior(pantallaActual === 'perfil' ? 'perfil' : 'inicio');
    setPublicacionSeleccionada(publicacion);
    setPantallaActual('detalle');
  };

  const volverDesdeDetalle = () => {
    setPublicacionSeleccionada(null);
    setPantallaActual(pantallaAnterior);
  };

  const alternarMeGusta = (idPublicacion) => {
    setPublicacionesLikeadas((anteriores) => ({
      ...anteriores,
      [idPublicacion]: !anteriores[idPublicacion],
    }));
  };

  const renderizarContenido = () => {
    if (cargando) {
      return <View style={styles.centro}><Text>Cargando publicaciones...</Text></View>;
    }

    if (hayError) {
      return <View style={styles.centro}><Text>No se pudieron cargar las publicaciones.</Text></View>;
    }

    if (pantallaActual === 'detalle' && publicacionSeleccionada) {
      return (
        <DetallePublicacion
          publicacion={publicacionSeleccionada}
          leGusta={Boolean(publicacionesLikeadas[publicacionSeleccionada.id])}
          alVolver={volverDesdeDetalle}
          alAlternarMeGusta={alternarMeGusta}
        />
      );
    }

    if (pantallaActual === 'perfil') {
      return <VistaPerfil perfil={perfil} publicaciones={publicaciones} alAbrirPublicacion={abrirDetalle} />;
    }

    return (
      <>
        <Encabezado />
        <Publicaciones
          publicaciones={publicaciones}
          publicacionesLikeadas={publicacionesLikeadas}
          alAbrir={abrirDetalle}
          alAlternarMeGusta={alternarMeGusta}
          encabezadoLista={<Historias historias={historias} />}
        />
      </>
    );
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      <StatusBar barStyle="dark-content" />
      {renderizarContenido()}
      {!cargando && !hayError && pantallaActual !== 'detalle' && (
        <NavegadorInferior
          pantallaActual={pantallaActual}
          alIrAInicio={irAInicio}
          alIrAPerfil={irAPerfil}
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
