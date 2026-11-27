
//import 'react-native-gesture-handler';
//import 'react-native-reanimated';

import { useNavigationState } from '@react-navigation/native';
import React, { useContext, useEffect, useState, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Image, Text, View, StyleSheet, Alert, ImageBackground, Animated, Platform } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { AuthContext } from './components/AuthContext';
import { ActivityIndicator, Provider as PaperProvider } from 'react-native-paper';
import { LoginScreen } from './components/login';
import RegisterScreen from './components/registro';
import Perfil from './components/perfil';
import Principal from './components/principal';
import { PagerChat } from './components/pagerChat';
import { PantallaDeslizable } from './components/pantallaDeslizable';
import { AuthProvider } from './components/AuthProvider';
import { Ranking } from './components/ranking';
import { Sagas } from './components/sagas';
import { PoderesUnicos } from './components/poderesUnicos';
import { useAudioPlayer } from 'expo-audio';
import { Logros } from './components/logros';
import { ErrorBoundary } from './ErrorBoundary';
import FlashMessage from 'react-native-flash-message';
import { NarradorPanel } from './components/narrador';
import { ObjetosMagicos } from './components/objetosMagicos';
import { Neotecnia } from './components/neotecnia';
import { Herbolaria } from './components/herbolaria';
import { Animaciones } from './components/animaciones';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

//SplashScreen.preventAutoHideAsync();

const App = () => {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    const prepararApp = async () => {
      try {
        await SplashScreen.preventAutoHideAsync();
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
        await SplashScreen.hideAsync();
      }
    };

    prepararApp();
  }, []);

  if (!appIsReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'black' }}>
        <Text style={{ color: 'white' }}>Cargando aplicación...</Text>
      </View>
    );
  }

  return (
    <ErrorBoundary>
      <PaperProvider>
        <AuthProvider>
          <NavigationContainer>
            <MainStack />
          </NavigationContainer>
        </AuthProvider>
      </PaperProvider>
    </ErrorBoundary>
  );
};

// Lógica para mostrar pantallas según login
const MainStack = () => {
  const { userToken, isLoading } = useContext(AuthContext);
  const sonidoCarga = useAudioPlayer(require('./assets/intro2.mp3'));

  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(translateY, {
          toValue: -800,
          duration: 40000,
          useNativeDriver: true,
        }),
        Animated.delay(1000),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    const controlarMusica = async () => {
      try {
        if (isLoading) {
          sonidoCarga.loop = true;
          sonidoCarga.volume = 0.075;

          await sonidoCarga.seekTo(0);
          sonidoCarga.play();
        } else {
          sonidoCarga.pause();
          await sonidoCarga.seekTo(0);
        }
      } catch (error) {
        console.log("Error reproduciendo audio", error);
      }
    };

    controlarMusica();
  }, [isLoading]);

  const textoCarga = `
Pero las castas seguían enviando hordas, y los mismísimos hijos mayores de los señores oscuros comenzaron a llegar uno tras otro.

Las luchas de Susanowo eran cada vez más riesgosas, dejándolo casi al borde de la aniquilación en una oportunidad.

Amaterasu deseaba que aquellos que llevarían las marcas del destino —las futuras estrellas— nacieran en un lugar apacible.

Eran la única esperanza de poder darle a todos los seres, nuevamente, una vida armoniosa.
`;

if (isLoading) {
  return (
    <ImageBackground
      source={{ uri: 'https://ik.imagekit.io/mb7t05tbw/Fondos/saga_14.jpg' }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
       <View
  style={{
    height: "85%",
    overflow: 'hidden',
    width: '100%',
    marginTop: 60,
  }}
>
  <Animated.View
    style={{
      transform: [{ translateY }],
      width: '100%',
      paddingTop: 30,
      paddingBottom: 50,
    }}
  >
    <Text style={styles.loadingText}>
      {textoCarga}
    </Text>
  </Animated.View>
</View>

        {/* Naka */}
        <View
          style={{
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Animaciones scaleSize={0.5} />
        </View>

      </View>
    </ImageBackground>
  );
}

  return (
    <>
      <Stack.Navigator initialRouteName={userToken ? 'Home' : 'Login'}>
        {!userToken ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />

            {/* Protegidas por userToken */}
            <Stack.Screen
              name="PantallaDeslizable"
              component={PantallaDeslizable}
              options={{ headerShown: false }}
            />

            <Stack.Screen
              name="Narradores"
              component={NarradorPanel}
              options={{
                headerTitle: 'Narradores',
                headerBackButtonDisplayMode: 'minimal',
                headerStyle: {
                  backgroundColor: '#121212',
                  height: 80,
                },
                headerTintColor: 'white',
                headerTitleStyle: {
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: 20,
                },
              }}
            />

            <Stack.Screen
              name="Ranking"
              component={Ranking}
              options={{
                headerTitle: 'Ranking',
                headerBackButtonDisplayMode: 'minimal',
                headerStyle: {
                  backgroundColor: '#121212',
                  height: 80,
                },
                headerTintColor: 'white',
                headerTitleStyle: {
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: 20,
                },
              }}
            />

            <Stack.Screen
              name="Sagas"
              component={Sagas}
              options={{
                headerTitle: 'Sagas',
                headerBackButtonDisplayMode: 'minimal',
                headerStyle: {
                  backgroundColor: '#121212',
                  height: 80,
                },
                headerTintColor: 'white',
                headerTitleStyle: {
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: 20,
                },
              }}
            />

            <Stack.Screen
              name="Poderes Unicos"
              component={PoderesUnicos}
              options={{
                headerTitle: 'Poderes Unicos',
                headerBackButtonDisplayMode: 'minimal',
                headerStyle: {
                  backgroundColor: '#121212',
                  height: 80,
                },
                headerTintColor: 'white',
                headerTitleStyle: {
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: 20,
                },
              }}
            />

            <Stack.Screen
              name="Logros"
              component={Logros}
              options={{
                headerTitle: 'Logros',
                headerBackButtonDisplayMode: 'minimal',
                headerStyle: {
                  backgroundColor: '#121212',
                  height: 80,
                },
                headerTintColor: 'white',
                headerTitleStyle: {
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: 20,
                },
              }}
            />

            <Stack.Screen
              name="Tesoros del universo"
              component={ObjetosMagicos}
              options={{
                headerTitle: 'Tesoros del universo',
                headerBackButtonDisplayMode: 'minimal',
                headerStyle: {
                  backgroundColor: '#121212',
                  height: 80,
                },
                headerTintColor: 'white',
                headerTitleStyle: {
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: 20,
                },
              }}
            />

            <Stack.Screen
              name="Neotecnia"
              component={Neotecnia}
              options={{
                headerTitle: 'Neotecnia',
                headerBackButtonDisplayMode: 'minimal',
                headerStyle: {
                  backgroundColor: '#121212',
                  height: 80,
                },
                headerTintColor: 'white',
                headerTitleStyle: {
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: 20,
                },
              }}
            />

            <Stack.Screen
              name="Herbolaria"
              component={Herbolaria}
              options={{
                headerTitle: 'Herbolaria',
                headerBackButtonDisplayMode: 'minimal',
                headerStyle: {
                  backgroundColor: '#121212',
                  height: 80,
                },
                headerTintColor: 'white',
                headerTitleStyle: {
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: 20,
                },
              }}
            />
          </>
        )}
      </Stack.Navigator>

      <FlashMessage position="top" />
    </>
  );
};

// esto es para cuando ya ingresamos a la pantalla de navegacion principal
const TabNavigator = () => {
  const state = useNavigationState(state => state);

  useEffect(() => {
    if (Platform.OS === 'web') {
      document.activeElement?.blur?.();
    }
  }, [state.index]);

  return (
    <Tab.Navigator
      initialRouteName="Principal"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Principal') {
            iconName = 'home-outline';
          } else if (route.name === 'Chat') {
            iconName = 'chatbox-outline';
          } else if (route.name === 'Perfil') {
            iconName = 'person-outline';
          } /*else if (route.name === 'Configuracion') {
            iconName = 'settings-outline';
          }*/

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: 'black',
          borderTopColor: 'white',
          borderTopWidth: 0.5,
        },
        headerShown: true,
        headerTitleAlign: 'center',
        headerStyle: {
          backgroundColor: '#121212',
        },
        headerTintColor: 'white',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerTitle: () => (
          <View style={styles.nav}>
            <Image
              source={require('./assets/mitamaDorada.png')}
              style={{ width: 40, height: 40, marginRight: 10 }}
              resizeMode="contain"
            />
            <Text style={styles.tituloNav}>
              {route.name}
            </Text>
          </View>
        ),
      })}
    >
      <Tab.Screen name="Principal" component={Principal} options={{ title: 'Inicio' }} />
      <Tab.Screen name="Chat" component={PagerChat} options={{ title: 'Chat' }} />
      <Tab.Screen name="Perfil" component={Perfil} options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tituloNav: {
    color: "white",
    fontWeight: 'bold',
    fontSize: 18,
    backgroundColor: '#000',
  },
  nav: {
    flexDirection: "row",
    alignItems: "center",
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingBottom: 60,
    borderRadius: 15,
    borderWidth: 0.4,
    borderColor: "gold",
  },
  loadingText: {
    color: 'gold',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 28,
    fontFamily: 'System',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    fontWeight: '600',
  },
});

export default App;
