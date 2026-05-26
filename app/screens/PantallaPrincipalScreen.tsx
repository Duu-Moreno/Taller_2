import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Button, IconButton, Text } from 'react-native-paper';

export default function PantallaPrincipalScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>

        <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => router.back()}
            style={styles.backButton}
        />

        <View style={styles.contenido}>

            {/* Avatar ilustrativo */}
            <View style={styles.ilustracionContainer}>
            <View style={styles.tarjetaIlustracion}>
                <View style={styles.avatarIlustracion}>
                <IconButton icon="account-circle" size={48} iconColor="#5b86e5" />
                </View>
                <View style={styles.lineaIlustracion} />
                <View style={styles.lineaIlustracionCorta} />
            </View>
            </View>

            {/* Texto de bienvenida */}
            <Text variant="headlineMedium" style={styles.titulo}>
            ¡Bienvenido!
            </Text>
            <Text variant="bodyMedium" style={styles.subtitulo}>
            ¡Nos alegra tenerte aquí!
            </Text>

            {/* Botón empezar */}
            <Button
            mode="contained"
            onPress={() => router.push('/app/screens/ListaElementosScreen.tsx')}
            style={styles.boton}
            contentStyle={styles.botonContenido}
            labelStyle={styles.botonLabel}
            >
            Empezar
            </Button>

        </View>

        </View>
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
    contenido: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 32,
        paddingBottom: 60,
    },
    ilustracionContainer: {
        marginBottom: 32,
    },
    tarjetaIlustracion: {
        width: 160,
        height: 180,
        backgroundColor: '#fff',
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 0.5,
        borderColor: '#e0e0e0',
        gap: 10,
    },
    avatarIlustracion: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: '#e8f0ff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    lineaIlustracion: {
        width: 100,
        height: 8,
        backgroundColor: '#e0e7ff',
        borderRadius: 4,
    },
    lineaIlustracionCorta: {
        width: 70,
        height: 8,
        backgroundColor: '#e0e7ff',
        borderRadius: 4,
    },
    titulo: {
        fontWeight: '700',
        color: '#111',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitulo: {
        color: '#777',
        textAlign: 'center',
        marginBottom: 40,
    },
    boton: {
        borderRadius: 30,
        backgroundColor: '#5b86e5',
        paddingHorizontal: 20,
    },
    botonContenido: {
        height: 48,
        paddingHorizontal: 16,
    },
    botonLabel: {
        fontSize: 16,
        fontWeight: '600',
    },
});