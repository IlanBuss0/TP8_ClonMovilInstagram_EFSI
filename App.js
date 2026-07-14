import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import Encabezado from './src/components/Encabezado';
import Historias from './src/components/Historias';
import Publicaciones from './src/components/Publicaciones';
import VistaPerfil from './src/components/VistaPerfil';
import DetallePublicacion from './src/components/DetallePublicacion';
import NavegadorInferior from './src/components/NavegadorInferior';
import { obtenerImagenes, obtenerMasHistorias } from './src/services/API';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

export default function App() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [historias, setHistorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [hayError, setHayError] = useState(false);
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

  const alternarMeGusta = (idPublicacion) => {
    setPublicacionesLikeadas((anteriores) => ({
      ...anteriores,
      [idPublicacion]: !anteriores[idPublicacion],
    }));
  };

  const Inicio = ({ navigation }) => {
    if (cargando) {
      return <View style={styles.centro}><Text>Cargando publicaciones...</Text></View>;
    }

    if (hayError) {
      return <View style={styles.centro}><Text>No se pudieron cargar las publicaciones.</Text></View>;
    }

    return (
      <>
        <Encabezado />
        <Publicaciones
          publicaciones={publicaciones}
          publicacionesLikeadas={publicacionesLikeadas}
          alAbrir={(publicacion) => navigation.navigate('DetallePublicacion', { publicacion })}
          alAlternarMeGusta={alternarMeGusta}
          encabezadoLista={<Historias historias={historias} />}
        />
      </>
    );
  };

  const Perfil = ({ navigation }) => (
    <VistaPerfil
      perfil={perfil}
      publicaciones={publicaciones}
      alAbrirPublicacion={(publicacion) => navigation.navigate('DetallePublicacion', { publicacion })}
    />
  );

  const Detalle = ({ navigation, route }) => {
    const { publicacion } = route.params;

    return (
      <DetallePublicacion
        publicacion={publicacion}
        leGusta={Boolean(publicacionesLikeadas[publicacion.id])}
        alVolver={() => navigation.goBack()}
        alAlternarMeGusta={alternarMeGusta}
      />
    );
  };

  const Tabs = () => (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => cargando || hayError ? null : <NavegadorInferior {...props} />}
    >
      <Tab.Screen name="Inicio" component={Inicio} />
      <Tab.Screen name="Perfil" component={Perfil} />
    </Tab.Navigator>
  );

  return (
    <SafeAreaView style={styles.contenedor}>
      <StatusBar barStyle="dark-content" />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Tabs" component={Tabs} />
          <Stack.Screen name="DetallePublicacion" component={Detalle} />
        </Stack.Navigator>
      </NavigationContainer>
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
