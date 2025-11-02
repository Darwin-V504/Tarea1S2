import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import { useState } from 'react';
import EjercicioI from './src/components/EjercicioI';
import EjercicioII from './src/components/EjercicioII';
import EjercicioIII from './src/components/EjercicioIII';
import EjercicioIV from './src/components/EjercicioIV';

export default function App() {
  // Estados para el Ejercicio 1
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.tituloApp}>Tarea 1 - Semana 2</Text>
      <Text style={styles.subtitulo}>Programación Móvil</Text>
      
      
        {/* EJERCICIO 1 */}
        <View style={styles.ejercicioContainer}>
          <Text style={styles.tituloEjercicio}>Ejercicio 1: Formulario de Usuario</Text>
          
          {/* Input para el nombre */}
          <EjercicioI 
            type="text"
            placeholder="Escribe tu nombre"
            value={nombre}
            text="nombre"
            onChangeText={setNombre}
          />
          
          {/* Input para la edad */}
          <EjercicioI 
            type="number"
            placeholder="Ingresa tu edad"
            value={edad}
            text="edad"
            onChangeText={setEdad}
          />
          
          {/* Mensaje que se muestra cuando ambos campos están llenos */}
          {nombre && edad && (
            <Text style={styles.mensajeFinal}>
              Hola, {nombre}. Tienes {edad} años.
            </Text>
          )}
        </View>

        {/* EJERCICIO 2 */}
        <EjercicioII />
        
        {/* EJERCICIO 3 */}
        <EjercicioIII />
  
        {/* EJERCICIO 4 */}
        <EjercicioIV />
      
      <StatusBar style="auto" />
    </View>
  );
}
 //estilos para card de app
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#868080ff',
    paddingTop: 50,
  },
  tituloApp: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffffff',
  },
  subtitulo: {
    fontSize: 14,
    textAlign: 'center',
    color: '#ffffffff',
    marginBottom: 20,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 15,
  },
  ejercicioContainer: {
    backgroundColor: '#ffffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  tituloEjercicio: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#06284bff',
    marginBottom: 15,
    textAlign: 'center',
  },
  mensajeFinal: {
    fontSize: 16,
    color: '#27ae60',
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '500',
    backgroundColor: '#d4edda',
    padding: 10,
    borderRadius: 5,
  },
});