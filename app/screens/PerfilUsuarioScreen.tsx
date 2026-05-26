import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Avatar, Divider, IconButton, List, Searchbar, Text } from 'react-native-paper';

import usuariosData from '../../assets/usuarios.json';

type Usuario = {
    id: number;
    nombre: string;
    email: string;
    password: string;
    };

    export default function PerfilUsuarioScreen() {
    const router = useRouter();

    const [textoBuscar, setTextoBuscar]       = useState('');
    const [listaFiltrada, setListaFiltrada]   = useState<Usuario[]>(usuariosData);
    const [usuarioSeleccionado, setUsuarioSeleccionado] = useState<Usuario | null>(null);

    // Filtrar usuarios por nombre
    useEffect(() => {
        const filtrados = (usuariosData as Usuario[]).filter((u) =>
        u.nombre.toLowerCase().includes(textoBuscar.toLowerCase())
        );
        setListaFiltrada(filtrados);
    }, [textoBuscar]);

    // Obtener iniciales del nombre
    const obtenerIniciales = (nombre: string) => {
        const partes = nombre.trim().split(' ');
        if (partes.length >= 2) {
        return (partes[0][0] + partes[1][0]).toUpperCase();
        }
        return partes[0][0].toUpperCase();
    };

    // ── VISTA DETALLE DEL USUARIO SELECCIONADO ──
    if (usuarioSeleccionado) {
        return (
        <View style={styles.container}>

            <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => setUsuarioSeleccionado(null)}
            style={styles.backButton}
            />

            {/* Avatar y datos principales */}
            <View style={styles.perfilHeader}>
            <Avatar.Text
                size={90}
                label={obtenerIniciales(usuarioSeleccionado.nombre)}
                style={styles.avatar}
                labelStyle={styles.avatarLabel}
            />
            <Text variant="headlineSmall" style={styles.perfilNombre}>
                {usuarioSeleccionado.nombre}
            </Text>
            <Text variant="bodyMedium" style={styles.perfilEmail}>
                {usuarioSeleccionado.email}
            </Text>
            </View>

            {/* Opciones del perfil */}
            <View style={styles.seccion}>

            <List.Item
                title="Editar perfil"
                titleStyle={styles.itemTitulo}
                style={styles.item}
                left={(props) => (
                <List.Icon {...props} icon="square-edit-outline" color="#5b86e5" />
                )}
                right={(props) => (
                <List.Icon {...props} icon="chevron-right" color="#c0c5cc" />
                )}
                onPress={() => {}}
            />

            <Divider style={styles.divider} />

            <List.Item
                title="Notificaciones"
                titleStyle={styles.itemTitulo}
                style={styles.item}
                left={(props) => (
                <List.Icon {...props} icon="bell-outline" color="#ff7043" />
                )}
                right={(props) => (
                <List.Icon {...props} icon="chevron-right" color="#c0c5cc" />
                )}
                onPress={() => {}}
            />

            <Divider style={styles.divider} />

            <List.Item
                title="Configuración"
                titleStyle={styles.itemTitulo}
                style={styles.item}
                left={(props) => (
                <List.Icon {...props} icon="cog-outline" color="#66bb6a" />
                )}
                right={(props) => (
                <List.Icon {...props} icon="chevron-right" color="#c0c5cc" />
                )}
                onPress={() => router.push('/screens/ConfiguracionScreen')}
            />

            <Divider style={styles.divider} />

            <List.Item
                title="Ayuda"
                titleStyle={styles.itemTitulo}
                style={styles.item}
                left={(props) => (
                <List.Icon {...props} icon="help-circle-outline" color="#ab47bc" />
                )}
                right={(props) => (
                <List.Icon {...props} icon="chevron-right" color="#c0c5cc" />
                )}
                onPress={() => {}}
            />

            </View>

            <Text
            style={styles.cerrarSesion}
            onPress={() => router.push('/')}
            >
            Cerrar sesión
            </Text>

        </View>
        );
    }

    // ── VISTA LISTA DE USUARIOS ──
    return (
        <View style={styles.container}>

        <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => router.back()}
            style={styles.backButton}
        />

        <Text variant="headlineMedium" style={styles.encabezado}>
            Usuarios
        </Text>

        {/* Buscador */}
        <Searchbar
            placeholder="Buscar usuario"
            value={textoBuscar}
            onChangeText={setTextoBuscar}
            style={styles.buscador}
            inputStyle={styles.buscadorInput}
        />

        {/* Lista de usuarios */}
        <FlatList
            data={listaFiltrada}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.lista}
            ListEmptyComponent={
            <Text style={styles.sinResultados}>
                No se encontraron usuarios.
            </Text>
            }
            renderItem={({ item }) => (
            <List.Item
                title={item.nombre}
                description={item.email}
                titleStyle={styles.itemTitulo}
                descriptionStyle={styles.itemDescripcion}
                style={styles.itemUsuario}
                left={() => (
                <Avatar.Text
                    size={44}
                    label={obtenerIniciales(item.nombre)}
                    style={styles.avatarLista}
                    labelStyle={styles.avatarListaLabel}
                />
                )}
                right={(props) => (
                <List.Icon {...props} icon="chevron-right" color="#c0c5cc" />
                )}
                onPress={() => setUsuarioSeleccionado(item)}
            />
            )}
            ItemSeparatorComponent={() => (
            <Divider style={styles.divider} />
            )}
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
        marginBottom: 12,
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
        marginHorizontal: 16,
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 0.5,
        borderColor: '#e0e0e0',
        overflow: 'hidden',
    },
    itemUsuario: {
        paddingVertical: 6,
        paddingHorizontal: 12,
    },
    itemTitulo: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111',
    },
    itemDescripcion: {
        fontSize: 13,
        color: '#999',
    },
    avatarLista: {
        backgroundColor: '#e8f0ff',
        alignSelf: 'center',
        marginRight: 4,
    },
    avatarListaLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: '#5b86e5',
    },
    divider: {
        marginLeft: 72,
        backgroundColor: '#f0f0f0',
    },
    sinResultados: {
        textAlign: 'center',
        color: '#999',
        padding: 24,
    },

    // ── Estilos detalle perfil ──
    perfilHeader: {
        alignItems: 'center',
        paddingVertical: 24,
        paddingHorizontal: 16,
    },
    avatar: {
        backgroundColor: '#5b86e5',
        marginBottom: 14,
    },
    avatarLabel: {
        fontSize: 32,
        fontWeight: '700',
        color: '#fff',
    },
    perfilNombre: {
        fontWeight: '700',
        color: '#111',
        textAlign: 'center',
    },
    perfilEmail: {
        color: '#888',
        marginTop: 4,
        textAlign: 'center',
    },
    seccion: {
        backgroundColor: '#fff',
        marginHorizontal: 16,
        borderRadius: 12,
        borderWidth: 0.5,
        borderColor: '#e0e0e0',
        overflow: 'hidden',
    },
    item: {
        paddingVertical: 4,
    },
    cerrarSesion: {
        textAlign: 'center',
        color: '#5b86e5',
        fontSize: 15,
        fontWeight: '600',
        paddingVertical: 20,
    },
});