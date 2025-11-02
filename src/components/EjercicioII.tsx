import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';

export default function EjercicioII() {
  //creación de usesState con sus métodos de setContador y setMnesaje
  const [contador, setContador] = useState(0);
  const [mensaje, setMensaje] = useState('');
  //utilizar useEffect para cambiar una acción o que realize algo useState
  useEffect(() => {
    //validación de que cuando contador tenga un multiplo de 5 lo valide y aparezca un mensaje
    if (contador > 0 && contador % 5 === 0) {
      setMensaje('¡Ha alcanzado un múltiplo de 5!');
    } else {
    // Si no es así, no va aparecer nada
      setMensaje('');
    }
  }, [contador]);
   //Función flecha para que contador aumente en 1 cada vez que se use button
  const aumentar = () => {
    setContador(contador + 1);
  };
// estructuración del contador con sus respectivos estilos e implementación de contador para Touchable que actua como boton
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Ejercicio 2: Contador</Text>
      
      <Text style={styles.contador}>{contador}</Text>
      
      <TouchableOpacity style={styles.boton} onPress={aumentar}>
      <Text style={styles.botonTexto}>Presionar para aumentar</Text>
      </TouchableOpacity>
      
      {mensaje ? (
        <Text style={styles.mensajeMultiplo}>{mensaje}</Text>
      ) : null}
    </View>
  );
}
 //estilos para cada componente
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fde8e8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0e1013ff',
    marginBottom: 15,
  },
  contador: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#66157aff',
    marginVertical: 10,
  },
  boton: {
    backgroundColor: '#643145ff',
    padding: 12,
    borderRadius: 5,
    marginTop: 10,
  },
  botonTexto: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  mensajeMultiplo: {
    fontSize: 16,
    color: '#0baaa2ff',
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
});