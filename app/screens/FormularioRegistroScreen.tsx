import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Divider, IconButton, Text, TextInput } from 'react-native-paper';

import usuarios from '../../assets/usuarios.json';

type Usuario = {
    id: number;
    nombre: string;
    email: string;
    password: string;
    };

    export default function FormularioRegistroScreen() {
    const router = useRouter();

    const [nombre, setNombre]               = useState('');
    const [correo, setCorreo]               = useState('');
    const [password, setPassword]           = useState('');
    const [confirmar, setConfirmar]         = useState('');
    const [verPassword, setVerPassword]     = useState(false);
    const [verConfirmar, setVerConfirmar]   = useState(false);

    const registrarUsuario = () => {

        // 1. Verificar que ningún campo esté vacío
        if (!nombre || !correo || !password || !confirmar) {
        Alert.alert('Campos vacíos', 'Por favor completa todos los campos.');
        return;
        }

        // 2. Verificar formato básico de correo
        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
        if (!emailValido) {
        Alert.alert('Correo inválido', 'Ingresa un correo electrónico válido.');
        return;
        }

        // 3. Verificar que las contraseñas coincidan
        if (password !== confirmar) {
        Alert.alert('Error', 'Las contraseñas no coinciden.');
        return;
        }

        // 4. Verificar que la contraseña tenga mínimo 6 caracteres
        if (password.length < 6) {
        Alert.alert('Contraseña débil', 'La contraseña debe tener mínimo 6 caracteres.');
        return;
        }

        // 5. Verificar si el usuario ya existe en el JSON
        const usuarioExistente = (usuarios as Usuario[]).find(
        (u) => u.email.toLowerCase() === correo.toLowerCase()
        );

        if (usuarioExistente) {
        Alert.alert('Advertencia', 'Ya existe un usuario registrado con ese correo.');
        return;
        }

        // 6. Usuario creado con éxito
        Alert.alert(
        'Registro exitoso',
        `El usuario ${nombre} fue creado con éxito.`,
        [
            {
            text: 'Aceptar',
            onPress: () => router.back(),
            },
        ]
        );
    };

    const limpiarFormulario = () => {
        setNombre('');
        setCorreo('');
        setPassword('');
        setConfirmar('');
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
                Registro
            </Text>

            <Divider style={styles.divider} />

            {/* Campo nombre */}
            <Text variant="labelMedium" style={styles.label}>Nombre</Text>
            <TextInput
                value={nombre}
                onChangeText={setNombre}
                mode="outlined"
                placeholder="Tu nombre completo"
                left={<TextInput.Icon icon="account-outline" />}
                style={styles.input}
            />

            {/* Campo correo */}
            <Text variant="labelMedium" style={styles.label}>Correo electrónico</Text>
            <TextInput
                value={correo}
                onChangeText={setCorreo}
                mode="outlined"
                placeholder="correo@ejemplo.com"
                keyboardType="email-address"
                autoCapitalize="none"
                left={<TextInput.Icon icon="email-outline" />}
                style={styles.input}
            />

            {/* Campo contraseña */}
            <Text variant="labelMedium" style={styles.label}>Contraseña</Text>
            <TextInput
                value={password}
                onChangeText={setPassword}
                mode="outlined"
                placeholder="Mínimo 6 caracteres"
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

            {/* Campo confirmar contraseña */}
            <Text variant="labelMedium" style={styles.label}>Confirmar contraseña</Text>
            <TextInput
                value={confirmar}
                onChangeText={setConfirmar}
                mode="outlined"
                placeholder="Repite tu contraseña"
                secureTextEntry={!verConfirmar}
                left={<TextInput.Icon icon="lock-check-outline" />}
                right={
                <TextInput.Icon
                    icon={verConfirmar ? 'eye-off-outline' : 'eye-outline'}
                    onPress={() => setVerConfirmar(!verConfirmar)}
                />
                }
                style={styles.input}
            />

            {/* Botón registrarse */}
            <Button
                mode="contained"
                onPress={registrarUsuario}
                style={styles.botonRegistrar}
                contentStyle={styles.botonContenido}
                labelStyle={styles.botonLabel}
            >
                Registrarse
            </Button>

            {/* Botón limpiar */}
            <Button
                mode="outlined"
                onPress={limpiarFormulario}
                style={styles.botonLimpiar}
                contentStyle={styles.botonContenido}
                labelStyle={styles.botonLimpiarLabel}
            >
                Limpiar formulario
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
        fontWeight: '700',
        color: '#111',
        marginTop: 8,
        marginBottom: 4,
    },
    divider: {
        marginBottom: 20,
        backgroundColor: '#e0e0e0',
    },
    label: {
        color: '#555',
        marginBottom: 4,
        marginLeft: 2,
    },
    input: {
        backgroundColor: '#fff',
        marginBottom: 16,
    },
    botonRegistrar: {
        borderRadius: 10,
        backgroundColor: '#5b86e5',
        marginTop: 8,
        marginBottom: 10,
    },
    botonLimpiar: {
        borderRadius: 10,
        borderColor: '#5b86e5',
        marginBottom: 8,
    },
    botonContenido: {
        height: 48,
    },
    botonLabel: {
        fontSize: 15,
        fontWeight: '700',
    },
    botonLimpiarLabel: {
        fontSize: 15,
        color: '#5b86e5',
    },
});