import { View, Text, StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';

export default function EjercicioIII() {
  
  const [hora, setHora] = useState('');

  useEffect(() => {
   /* utizamos useEffect como función flecha para colocar una constante que tenga los datos de la fecha
    horaria actual del dispositivo, se crean las horas minutos y segundos de tipo string y se coloca padStart
    para que cada hora, min y seg tenga 2 digitos tal y como lo declaramos, se utiliza setHora para establecer
    la hora actual y actalizamos la hora con un intervalo. En donde se recopila la hora actual y que avance cada 1000 milisegundos

   */
    const actualizarHora = () => {
      const ahora = new Date();
      const horas = ahora.getHours().toString().padStart(2, '0');
      const minutos = ahora.getMinutes().toString().padStart(2, '0');
      const segundos = ahora.getSeconds().toString().padStart(2, '0');
      setHora(`${horas}:${minutos}:${segundos}`);
  };

    actualizarHora();
    const intervalo = setInterval(actualizarHora, 1000);

  }, )
  // estructura con view, y text, implementamos hora para llamar todo nuestro reloj en tiempo real
  return (
    <View style={styles.container}>
    <Text style={styles.titulo}>Ejercicio 3: Reloj en Tiempo Real</Text>
      
      <View style={styles.reloj}>
      <Text style={styles.hora}>{hora || 'Cargando...'}</Text>
      </View>
      
      <Text style={styles.instrucciones}>
       La hora se actualiza cada segundo
      </Text>
  </View>
  );
}
 //creación de estilos
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e8fde8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  reloj: {
    backgroundColor: '#23282eff',
    borderRadius: 10,
    marginVertical: 10,
  },
  hora: {
    fontSize: 21,
    color: 'white',
    fontWeight: 'bold',
  },
  instrucciones: {
    fontSize: 10,
    color: '#7aa4a7ff',
    fontStyle: 'italic',
    marginTop: 5,
  },
});