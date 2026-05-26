import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Image, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Divider, IconButton, Text } from 'react-native-paper';

import elementosData from '../../assets/elementos.json';

type Elemento = {
    id: number;
    titulo: string;
    descripcion: string;
    urlImagen: string;
    precio: number;
    mostrarTodo: boolean;
    };

    export default function DetalleElementoScreen() {
    const router = useRouter();

    // Recibir el id enviado desde ListaElementosScreen
    const { id } = useLocalSearchParams();

    // Buscar el elemento en el JSON por id
    const elemento: Elemento | undefined = elementosData.find(
        (el) => el.id === Number(id)
    );

    // Si no se encuentra el elemento
    if (!elemento) {
        return (
        <View style={styles.errorContainer}>
            <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => router.back()}
            />
            <Text variant="bodyLarge" style={styles.errorTexto}>
            Elemento no encontrado.
            </Text>
        </View>
        );
    }

    return (
        <ScrollView style={styles.container}>

        <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => router.back()}
            style={styles.backButton}
        />

        {/* Imagen principal */}
        <Image
            source={{ uri: elemento.urlImagen }}
            style={styles.imagen}
            resizeMode="cover"
        />

        {/* Contenido */}
        <View style={styles.contenido}>

            {/* Título y precio */}
            <Text variant="headlineSmall" style={styles.titulo}>
            {elemento.titulo}
            </Text>

            <Text variant="titleMedium" style={styles.precio}>
            ${elemento.precio.toFixed(2)}
            </Text>

            <Divider style={styles.divider} />

            {/* Descripción completa */}
            <Text variant="bodyMedium" style={styles.descripcion}>
            {elemento.descripcion}
            </Text>

            <Divider style={styles.divider} />

            {/* Fila de detalles extra */}
            <View style={styles.detalleRow}>
            <IconButton icon="identifier" size={18} iconColor="#5b86e5" />
            <Text variant="bodySmall" style={styles.detalleLabel}>ID</Text>
            <Text variant="bodySmall" style={styles.detalleValor}>
                {elemento.id}
            </Text>
            </View>

            <View style={styles.detalleRow}>
            <IconButton icon="image-outline" size={18} iconColor="#5b86e5" />
            <Text variant="bodySmall" style={styles.detalleLabel}>Imagen</Text>
            <Text
                variant="bodySmall"
                style={styles.detalleUrl}
                numberOfLines={1}
            >
                {elemento.urlImagen}
            </Text>
            </View>

            {/* Botón acción */}
            <Button
            mode="contained"
            onPress={() =>
                Alert.alert('Acción', `Ejecutando acción sobre: ${elemento.titulo}`)
            }
            style={styles.boton}
            contentStyle={styles.botonContenido}
            labelStyle={styles.botonLabel}
            >
            Acción
            </Button>

        </View>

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
    imagen: {
        width: '100%',
        height: 260,
        backgroundColor: '#e0e7ff',
    },
    contenido: {
        padding: 20,
    },
    titulo: {
        fontWeight: '700',
        color: '#111',
        marginBottom: 6,
    },
    precio: {
        color: '#5b86e5',
        fontWeight: '700',
        marginBottom: 16,
    },
    divider: {
        marginVertical: 16,
        backgroundColor: '#e0e0e0',
    },
    descripcion: {
        color: '#555',
        lineHeight: 22,
    },
    detalleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    detalleLabel: {
        color: '#999',
        width: 60,
    },
    detalleValor: {
        color: '#111',
        fontWeight: '600',
    },
    detalleUrl: {
        color: '#5b86e5',
        flex: 1,
    },
    boton: {
        borderRadius: 10,
        backgroundColor: '#5b86e5',
        marginTop: 24,
    },
    botonContenido: {
        height: 48,
    },
    botonLabel: {
        fontSize: 15,
        fontWeight: '700',
    },
    errorContainer: {
        flex: 1,
        backgroundColor: '#f2f2f7',
        alignItems: 'center',
        justifyContent: 'center',
    },
    errorTexto: {
        color: '#999',
    },
});