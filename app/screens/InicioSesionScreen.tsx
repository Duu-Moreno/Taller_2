import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, IconButton, Text, TextInput } from 'react-native-paper';

import usuarios from '../../assets/usuarios.json';

export default function InicioSesionScreen() {
    const router = useRouter();

    const [correo, setCorreo]       = useState('');
    const [password, setPassword]   = useState('');
    const [verPassword, setVerPassword] = useState(false);

    const buscarUsuario = () => {

        // 1. Verificar que los campos no estén vacíos
        if (!correo || !password) {
        Alert.alert('Campos vacíos', 'Por favor completa todos los campos.');
        return;
        }

        // 2. Buscar si el correo existe en el JSON
        const usuarioEncontrado = usuarios.find(
        (u) => u.email.toLowerCase() === correo.toLowerCase()
        );

        // 3. El usuario no existe
        if (!usuarioEncontrado) {
        Alert.alert('Error', 'El usuario no existe.');
        return;
        }

        // 4. El correo existe pero la contraseña es incorrecta
        if (usuarioEncontrado.password !== password) {
        Alert.alert('Error', 'Datos de acceso incorrecto.');
        return;
        }

        // 5. Todo correcto
        Alert.alert(
        'Acceso correcto',
        `Bienvenido, ${usuarioEncontrado.nombre}!`
        );
    };

    return (
        <ScrollView style={styles.container}>

        <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => router.back()}
            style={styles.backButton}
        />

        <Card style={styles.card}>
            <Card.Content>

            <Text variant="headlineSmall" style={styles.titulo}>
                INICIAR SESIÓN
            </Text>

            {/* Campo correo */}
            <TextInput
                label="Correo electrónico"
                value={correo}
                onChangeText={setCorreo}
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                left={<TextInput.Icon icon="email-outline" />}
                style={styles.input}
            />

            {/* Campo contraseña */}
            <TextInput
                label="Contraseña"
                value={password}
                onChangeText={setPassword}
                mode="outlined"
                secureTextEntry={!verPassword}
                left={<TextInput.Icon icon="lock-outline" />}
                right={
                <TextInput.Icon
                    icon={verPassword ? 'eye-off-outline' : 'eye-outline'}
                    onPress={() => setVerPassword(!verPassword)}
                />
                }
                style={styles.input}
            />

            <Text style={styles.olvidaste}>¿Olvidaste tu contraseña?</Text>

            {/* Botón principal */}
            <Button
                mode="contained"
                onPress={buscarUsuario}
                style={styles.botonPrincipal}
                contentStyle={styles.botonContenido}
                labelStyle={styles.botonLabel}
            >
                INICIAR SESIÓN
            </Button>

            {/* Separador */}
            <View style={styles.separadorContainer}>
                <View style={styles.linea} />
                <Text style={styles.separadorTexto}>o</Text>
                <View style={styles.linea} />
            </View>

            {/* Botón Google */}
            <Button
                mode="outlined"
                icon="google"
                onPress={() => Alert.alert('Google', 'Función no implementada')}
                style={styles.botonSocial}
                contentStyle={styles.botonContenido}
            >
                Iniciar sesión con Google
            </Button>

            {/* Botón Apple */}
            <Button
                mode="outlined"
                icon="apple"
                onPress={() => Alert.alert('Apple', 'Función no implementada')}
                style={styles.botonSocial}
                contentStyle={styles.botonContenido}
            >
                Iniciar sesión con Apple
            </Button>

            </Card.Content>
        </Card>

        </ScrollView>
    );
    }

    const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f2f7',
    },
    backButton: {
        marginTop: 10,
        marginLeft: 6,
    },
    card: {
        marginHorizontal: 16,
        marginTop: 8,
        marginBottom: 24,
        borderRadius: 16,
        backgroundColor: '#fff',
        elevation: 0,
    },
    titulo: {
        textAlign: 'center',
        fontWeight: '700',
        color: '#111',
        marginVertical: 20,
        letterSpacing: 1,
    },
    input: {
        marginBottom: 12,
        backgroundColor: '#fff',
    },
    olvidaste: {
        textAlign: 'right',
        color: '#6aa5ff',
        fontSize: 13,
        marginBottom: 20,
    },
    botonPrincipal: {
        borderRadius: 10,
        backgroundColor: '#4a6cf7',
        marginBottom: 16,
    },
    botonContenido: {
        height: 48,
    },
    botonLabel: {
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 1,
    },
    separadorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    linea: {
        flex: 1,
        height: 0.5,
        backgroundColor: '#ddd',
    },
    separadorTexto: {
        marginHorizontal: 10,
        color: '#999',
        fontSize: 13,
    },
    botonSocial: {
        borderRadius: 10,
        marginBottom: 10,
        borderColor: '#ddd',
    },
});