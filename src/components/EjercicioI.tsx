import { View, TextInput, StyleSheet, Text } from 'react-native';
import { useState } from 'react';

type Props = {
    type?: 'text' | 'number';
    placeholder: string;
    value: string; 
    text: string;
    onChangeText: (value: string) => void;
}

export default function EjercicioI({ type, placeholder, value, text, onChangeText }: Props) {
    const [error, setError] = useState('');
     
    const handleChangeText = (value: string) => {
        if (type === 'number') {
            // Solo para números: validar que sean solo dígitos
            if (/^[0-9]*$/.test(value)) {
                onChangeText(value);
                setError('');
            } else {
                setError('Solo se permiten números (0-9)');
            }
        } else {
           //Método para que se pueda cambiar el texto
            onChangeText(value);
        }
    }

   

    return (
        <View style={styles.inputContainer}>
            <Text style={styles.label}></Text>
            <TextInput
                style={[
                    styles.input, 
                    error ? styles.inputError : null,
                ]}
                placeholder={placeholder}
                value={value}
                onChangeText={handleChangeText}
                
            /> 

            {error ? (
                <Text style={styles.errorText}>{error}</Text>
            ) : null}
    
        </View>
        // Declarar un estilo ternario, cuando el usuario ingrese letras en lugar de numeros a edad
    );
}
 //estilos para cada componente
const styles = StyleSheet.create({
    inputContainer: {
        width: '100%',
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#333',
    },
    input: {
        borderWidth: 1,
        borderColor: '#000000',
        padding: 12,
        borderRadius: 8,
        backgroundColor: 'white',
        fontSize: 16,
        width: '100%',
    },
    inputError: {
        borderColor: '#ff0000',
        borderWidth: 2,
    },
    errorText: {
        color: '#d32f2f',
        fontSize: 12,
        marginTop: 5,
    },
});