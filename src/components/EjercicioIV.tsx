import { View, Text, StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';

export default function EjercicioIV() {
  //Declaramos un Estado que sea verdadero con sus respectivos métodos
  const [loadingsim, setCargando] = useState(true);

  //utilizamos useEffect para utilizar setTimeout y lo declaramos como timer para utilizarlo en return
  useEffect(() => {
    //función flecha en donde cargando será false hasta que se cumplan 10 segundos
    const timer = setTimeout(() => {
      setCargando(false);
    }, 300);
    //cuando ya terminen los 3 segundos, limpiamos  el temporizador para dejar de simular lo que se está cargando
    return () => clearTimeout(timer);
  }, []);
 //implementación de estrictura, utilizando estilos y const loadingsim de useState para utilizar el temporizador, mostramos cargas de texto 
 // y estilos para hacerlo mas real
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ejercicio 4: Simulación de Carga</Text>
      
      {loadingsim ? (
        <View style={styles.loadingsim}>
        <Text style={styles.textload}>Cargando...</Text>
        <Text style={styles.waiting}>Espera 3 segundos</Text>
        </View>
      ) :
      (
        <View style={styles.wectext}>
          <Text style={styles.sectext}>¡Bienvenido a la aplicación!</Text>
        </View>
      )}
    </View>
     );
    }
  //estilos para cada componente
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8e8fd',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#205d9bff',
    marginBottom: 15,
    textAlign: 'center',
  },
  loadingsim: {
    alignItems: 'center',
    padding: 10,
  },
  textload: {
    fontSize: 18,
    color: '#9b59b6',
    fontWeight: 'bold',
  },
  waiting: {
    fontSize: 11,
    color: '#7f8c8d',
    marginTop: 5,
  },
  wectext: {
    alignItems: 'center',
    padding: 10,
  },
  sectext: {
    fontSize: 18,
    color: '#0d1b13ff',
    
  },
});