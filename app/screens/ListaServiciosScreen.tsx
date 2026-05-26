import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Avatar, Chip, Divider, IconButton, Searchbar, Text } from 'react-native-paper';

// ── Tipos ──────────────────────────────────────────────────────────────────────
type Servicio = {
    id: number;
    nombre: string;
    descripcion: string;
    categoria: string;
    precio: number;
    disponible: boolean;
    icono: string;
    colorIcono: string;
    };

    // ── Datos de ejemplo ───────────────────────────────────────────────────────────
    const serviciosData: Servicio[] = [
    {
        id: 1,
        nombre: 'Soporte técnico',
        descripcion: 'Asistencia personalizada para resolver problemas técnicos.',
        categoria: 'Tecnología',
        precio: 30.0,
        disponible: true,
        icono: 'tools',
        colorIcono: '#5b86e5',
    },
    {
        id: 2,
        nombre: 'Diseño gráfico',
        descripcion: 'Creación de logotipos, banners y material visual.',
        categoria: 'Diseño',
        precio: 75.0,
        disponible: true,
        icono: 'palette-outline',
        colorIcono: '#ab47bc',
    },
    {
        id: 3,
        nombre: 'Consultoría',
        descripcion: 'Asesoría profesional para proyectos y estrategias.',
        categoria: 'Negocios',
        precio: 120.0,
        disponible: false,
        icono: 'briefcase-outline',
        colorIcono: '#ff7043',
    },
    {
        id: 4,
        nombre: 'Fotografía',
        descripcion: 'Sesiones fotográficas profesionales para eventos y retratos.',
        categoria: 'Arte',
        precio: 90.0,
        disponible: true,
        icono: 'camera-outline',
        colorIcono: '#66bb6a',
    },
    {
        id: 5,
        nombre: 'Traducción',
        descripcion: 'Traducción de documentos en múltiples idiomas.',
        categoria: 'Idiomas',
        precio: 40.0,
        disponible: true,
        icono: 'translate',
        colorIcono: '#ffa726',
    },
    {
        id: 6,
        nombre: 'Marketing digital',
        descripcion: 'Gestión de redes sociales y campañas publicitarias.',
        categoria: 'Negocios',
        precio: 200.0,
        disponible: false,
        icono: 'bullhorn-outline',
        colorIcono: '#ef5350',
    },
    ];

    const categorias = ['Todas', ...Array.from(new Set(serviciosData.map((s) => s.categoria)))];

    // ── Componente principal ───────────────────────────────────────────────────────
    export default function ListaServiciosScreen() {
    const router = useRouter();

    const [textoBuscar, setTextoBuscar]     = useState('');
    const [categoriaActiva, setCategoriaActiva] = useState('Todas');
    const [listaFiltrada, setListaFiltrada] = useState<Servicio[]>(serviciosData);

    useEffect(() => {
        let filtrados = serviciosData;

        if (categoriaActiva !== 'Todas') {
        filtrados = filtrados.filter((s) => s.categoria === categoriaActiva);
        }

        if (textoBuscar.trim()) {
        filtrados = filtrados.filter((s) =>
            s.nombre.toLowerCase().includes(textoBuscar.toLowerCase())
        );
        }

        setListaFiltrada(filtrados);
    }, [textoBuscar, categoriaActiva]);

    // ── Render de cada servicio ──────────────────────────────────────────────────
    const renderServicio = ({ item }: { item: Servicio }) => (
        <View style={styles.card}>
        {/* Icono */}
        <Avatar.Icon
            size={48}
            icon={item.icono}
            style={[styles.iconoAvatar, { backgroundColor: item.colorIcono + '1A' }]}
            color={item.colorIcono}
        />

        {/* Contenido */}
        <View style={styles.cardContenido}>
            <View style={styles.cardEncabezado}>
            <Text variant="titleSmall" style={styles.cardTitulo} numberOfLines={1}>
                {item.nombre}
            </Text>
            <Text variant="titleSmall" style={styles.cardPrecio}>
                ${item.precio.toFixed(2)}
            </Text>
            </View>

            <Text variant="bodySmall" style={styles.cardDescripcion} numberOfLines={2}>
            {item.descripcion}
            </Text>

            <View style={styles.cardFooter}>
            <View
                style={[
                styles.badge,
                { backgroundColor: item.disponible ? '#e8f5e9' : '#fce4ec' },
                ]}
            >
                <Text
                style={[
                    styles.badgeTexto,
                    { color: item.disponible ? '#388e3c' : '#c62828' },
                ]}
                >
                {item.disponible ? 'Disponible' : 'No disponible'}
                </Text>
            </View>

            <Text style={styles.categoria}>{item.categoria}</Text>
            </View>
        </View>
        </View>
    );

    return (
        <View style={styles.container}>
        {/* Botón volver */}
        <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => router.back()}
            style={styles.backButton}
        />

        <Text variant="headlineMedium" style={styles.encabezado}>
            Servicios
        </Text>

        {/* Buscador */}
        <Searchbar
            placeholder="Buscar servicio"
            value={textoBuscar}
            onChangeText={setTextoBuscar}
            style={styles.buscador}
            inputStyle={styles.buscadorInput}
        />

        {/* Filtros de categoría */}
        <FlatList
            data={categorias}
            keyExtractor={(item) => item}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
            renderItem={({ item }) => (
            <Chip
                selected={categoriaActiva === item}
                onPress={() => setCategoriaActiva(item)}
                style={[
                styles.chip,
                categoriaActiva === item && styles.chipActivo,
                ]}
                textStyle={[
                styles.chipTexto,
                categoriaActiva === item && styles.chipTextoActivo,
                ]}
                showSelectedCheck={false}
            >
                {item}
            </Chip>
            )}
        />

        {/* Lista de servicios */}
        <FlatList
            data={listaFiltrada}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderServicio}
            contentContainerStyle={styles.lista}
            ItemSeparatorComponent={() => <Divider style={styles.separador} />}
            ListEmptyComponent={
            <Text style={styles.sinResultados}>No se encontraron servicios.</Text>
            }
        />
        </View>
    );
    }

    // ── Estilos ───────────────────────────────────────────────────────────────────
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
    chips: {
        paddingHorizontal: 16,
        gap: 8,
        marginBottom: 12,
    },
    chip: {
        backgroundColor: '#fff',
        borderWidth: 0.5,
        borderColor: '#e0e0e0',
    },
    chipActivo: {
        backgroundColor: '#5b86e5',
        borderColor: '#5b86e5',
    },
    chipTexto: {
        color: '#555',
        fontSize: 13,
    },
    chipTextoActivo: {
        color: '#fff',
        fontWeight: '600',
    },
    lista: {
        marginHorizontal: 16,
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 0.5,
        borderColor: '#e0e0e0',
        overflow: 'hidden',
        paddingBottom: 24,
    },
    separador: {
        backgroundColor: '#f0f0f0',
        marginLeft: 76,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingVertical: 14,
        paddingHorizontal: 14,
        gap: 12,
    },
    iconoAvatar: {
        borderRadius: 12,
    },
    cardContenido: {
        flex: 1,
        gap: 4,
    },
    cardEncabezado: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardTitulo: {
        fontWeight: '600',
        color: '#111',
        flex: 1,
        marginRight: 8,
    },
    cardPrecio: {
        color: '#5b86e5',
        fontWeight: '700',
        fontSize: 14,
    },
    cardDescripcion: {
        color: '#666',
        lineHeight: 18,
    },
    cardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 4,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 20,
    },
    badgeTexto: {
        fontSize: 11,
        fontWeight: '600',
    },
    categoria: {
        fontSize: 11,
        color: '#aaa',
        fontWeight: '500',
    },
    sinResultados: {
        textAlign: 'center',
        color: '#999',
        padding: 32,
    },
});
