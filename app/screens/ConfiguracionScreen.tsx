import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import { Divider, IconButton, List, Text } from 'react-native-paper';
import { useState } from 'react';

type OpcionSwitch = {
    id: number;
    titulo: string;
    icon: string;
    color: string;
    valor: boolean;
    };

    type OpcionNavegar = {
    id: number;
    titulo: string;
    icon: string;
    color: string;
    };

    const opcionesNavegar: OpcionNavegar[] = [
    { id: 1, titulo: 'Cuenta',      icon: 'account-outline',       color: '#5b86e5' },
    { id: 2, titulo: 'Privacidad',  icon: 'shield-outline',        color: '#66bb6a' },
    { id: 3, titulo: 'Seguridad',   icon: 'lock-outline',          color: '#ff7043' },
    { id: 4, titulo: 'Ayuda',       icon: 'help-circle-outline',   color: '#ab47bc' },
    ];

    export default function ConfiguracionScreen() {
    const router = useRouter();

    const [switches, setSwitches] = useState<OpcionSwitch[]>([
        { id: 1, titulo: 'Notificaciones',  icon: 'bell-outline',        color: '#5b86e5', valor: true  },
        { id: 2, titulo: 'Modo oscuro',     icon: 'weather-night',       color: '#555',    valor: false },
        { id: 3, titulo: 'Ubicación',       icon: 'map-marker-outline',  color: '#66bb6a', valor: false },
        { id: 4, titulo: 'Sincronización',  icon: 'sync',                color: '#ff7043', valor: true  },
    ]);

    const toggleSwitch = (id: number) => {
        setSwitches((prev) =>
        prev.map((s) => (s.id === id ? { ...s, valor: !s.valor } : s))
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

        <Text variant="headlineMedium" style={styles.encabezado}>
            Ajustes
        </Text>

        {/* Sección opciones con switch */}
        <Text variant="labelMedium" style={styles.seccionLabel}>
            PREFERENCIAS
        </Text>

        <View style={styles.seccion}>
            {switches.map((item, index) => (
            <View key={item.id}>
                <List.Item
                title={item.titulo}
                titleStyle={styles.itemTitulo}
                style={styles.item}
                left={(props) => (
                    <List.Icon {...props} icon={item.icon} color={item.color} />
                )}
                right={() => (
                    <Switch
                    value={item.valor}
                    onValueChange={() => toggleSwitch(item.id)}
                    color="#5b86e5"
                    style={styles.switch}
                    />
                )}
                />
                {index < switches.length - 1 && (
                <Divider style={styles.divider} />
                )}
            </View>
            ))}
        </View>

        {/* Sección opciones de navegación */}
        <Text variant="labelMedium" style={styles.seccionLabel}>
            GENERAL
        </Text>

        <View style={styles.seccion}>
            {opcionesNavegar.map((item, index) => (
            <View key={item.id}>
                <List.Item
                title={item.titulo}
                titleStyle={styles.itemTitulo}
                style={styles.item}
                left={(props) => (
                    <List.Icon {...props} icon={item.icon} color={item.color} />
                )}
                right={(props) => (
                    <List.Icon {...props} icon="chevron-right" color="#c0c5cc" />
                )}
                onPress={() => {}}
                />
                {index < opcionesNavegar.length - 1 && (
                <Divider style={styles.divider} />
                )}
            </View>
            ))}
        </View>

        {/* Cerrar sesión */}
        <Text
            style={styles.cerrarSesion}
            onPress={() => router.push('/')}
        >
            Cerrar sesión
        </Text>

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
    encabezado: {
        paddingHorizontal: 20,
        fontWeight: '700',
        color: '#111',
        marginBottom: 20,
    },
    seccionLabel: {
        paddingHorizontal: 20,
        color: '#999',
        fontSize: 12,
        letterSpacing: 1,
        marginBottom: 6,
    },
    seccion: {
        backgroundColor: '#fff',
        marginHorizontal: 16,
        borderRadius: 12,
        marginBottom: 24,
        borderWidth: 0.5,
        borderColor: '#e0e0e0',
        overflow: 'hidden',
    },
    item: {
        paddingVertical: 4,
    },
    itemTitulo: {
        fontSize: 15,
        color: '#111',
    },
    divider: {
        marginLeft: 56,
        backgroundColor: '#f0f0f0',
    },
    switch: {
        alignSelf: 'center',
        marginRight: 8,
    },
    cerrarSesion: {
        textAlign: 'center',
        color: '#5b86e5',
        fontSize: 15,
        fontWeight: '600',
        paddingVertical: 16,
        marginBottom: 24,
    },
});