import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, View } from 'react-native';
import { Button, IconButton, Searchbar, Text } from 'react-native-paper';

import elementosData from '../../assets/elementos.json';

type Elemento = {
    id: number;
    titulo: string;
    descripcion: string;
    urlImagen: string;
    precio: number;
    mostrarTodo: boolean;
    };

    export default function ListaElementosScreen() {
    const router = useRouter();

    const [textoBuscar, setTextoBuscar]       = useState('');
    const [elementos, setElementos]           = useState<Elemento[]>(elementosData);
    const [listaFiltrada, setListaFiltrada]   = useState<Elemento[]>(elementosData);

    // Filtrar cada vez que cambia textoBuscar
    useEffect(() => {
        const filtrados = elementos.filter((el) =>
        el.titulo.toLowerCase().includes(textoBuscar.toLowerCase())
        );
        setListaFiltrada(filtrados);
    }, [textoBuscar]);

    // Alternar mostrarTodo de un elemento
    const toggleMostrarTodo = (id: number) => {
        const actualizados = elementos.map((el) =>
        el.id === id ? { ...el, mostrarTodo: !el.mostrarTodo } : el
        );
        setElementos(actualizados);
        setListaFiltrada(
        actualizados.filter((el) =>
            el.titulo.toLowerCase().includes(textoBuscar.toLowerCase())
        )
        );
    };

    const renderItem = ({ item }: { item: Elemento }) => (
        <View style={styles.card}>

        {/* Imagen */}
        <Image
            source={{ uri: item.urlImagen }}
            style={styles.imagen}
            resizeMode="cover"
        />

        {/* Contenido */}
        <View style={styles.cardContenido}>

            <Text variant="titleMedium" style={styles.titulo}>
            {item.titulo}
            </Text>

            {/* Descripción con Ver más / Ver menos */}
            <Text variant="bodySmall" style={styles.descripcion}>
            {item.mostrarTodo
                ? item.descripcion
                : item.descripcion.substring(0, 30) + '...'}
            </Text>

            <Text
            style={styles.verMas}
            onPress={() => toggleMostrarTodo(item.id)}
            >
            {item.mostrarTodo ? 'Ver menos' : 'Ver más'}
            </Text>

            {/* Botón acción */}
            <Button
            mode="contained"
            compact
            onPress={() =>
                router.push({
                pathname: '/screens/DetalleElementoScreen',
                params: { id: item.id },
                })
            }
            style={styles.botonAccion}
            labelStyle={styles.botonLabel}
            >
            Acción
            </Button>

        </View>
        </View>
    );

    return (
        <View style={styles.container}>

        <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => router.back()}
            style={styles.backButton}
        />

        <Text variant="headlineMedium" style={styles.encabezado}>
            Lista
        </Text>

        {/* Buscador */}
        <Searchbar
            placeholder="Buscar"
            value={textoBuscar}
            onChangeText={setTextoBuscar}
            style={styles.buscador}
            inputStyle={styles.buscadorInput}
        />

        {/* Lista */}
        <FlatList
            data={listaFiltrada}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.lista}
            ListEmptyComponent={
            <Text style={styles.sinResultados}>
                No se encontraron elementos.
            </Text>
            }
        />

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
    encabezado: {
        paddingHorizontal: 20,
        fontWeight: '700',
        color: '#111',
        marginBottom: 10,
    },
    buscador: {
        marginHorizontal: 16,
        marginBottom: 12,
        borderRadius: 10,
        backgroundColor: '#fff',
        elevation: 0,
        borderWidth: 0.5,
        borderColor: '#e0e0e0',
    },
    buscadorInput: {
        fontSize: 14,
    },
    lista: {
        paddingHorizontal: 16,
        paddingBottom: 24,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 12,
        overflow: 'hidden',
        borderWidth: 0.5,
        borderColor: '#e0e0e0',
    },
    imagen: {
        width: 80,
        height: '100%',
        minHeight: 100,
    },
    cardContenido: {
        flex: 1,
        padding: 12,
        gap: 4,
    },
    titulo: {
        fontWeight: '600',
        color: '#111',
    },
    descripcion: {
        color: '#555',
        lineHeight: 18,
    },
    verMas: {
        color: '#5b86e5',
        fontSize: 12,
        fontWeight: '600',
    },
    botonAccion: {
        alignSelf: 'flex-end',
        borderRadius: 6,
        backgroundColor: '#5b86e5',
        marginTop: 4,
    },
    botonLabel: {
        fontSize: 12,
    },
    sinResultados: {
        textAlign: 'center',
        color: '#999',
        marginTop: 40,
    },
});