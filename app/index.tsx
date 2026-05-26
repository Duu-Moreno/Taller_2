import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import { List, Text } from 'react-native-paper';

const items = [
    { title: 'Autor',                icon: 'account-circle', route: '/screens/AutorScreen',           color: '#e91e8c' },
    { title: 'Inicio de sesión',     icon: 'lock',           route: '/screens/InicioSesionScreen',    color: '#ff4da6' },
    { title: 'Pantalla principal',   icon: 'home',           route: '/screens/PantallaPrincipalScreen', color: '#6aa5ff' },
    { title: 'Lista de elementos',   icon: 'view-list',      route: '/screens/ListaElementosScreen',  color: '#ff6b6b' },
    { title: 'Detalle de elemento',  icon: 'account',        route: '/screens/DetalleElementoScreen', color: '#ab47bc' },
    { title: 'Formulario de registro', icon: 'cog',          route: '/screens/FormularioRegistroScreen', color: '#66bb6a' },
    { title: 'Configuración',        icon: 'account',        route: '/screens/ConfiguracionScreen',   color: '#42a5f5' },
    { title: 'Perfil de usuario',    icon: 'account',        route: '/screens/PerfilUsuarioScreen',   color: '#26a69a' },
    { title: 'Lista de servicios',   icon: 'view-list',      route: '/screens/ListaServiciosScreen',  color: '#42a5f5' },
    ];

    export default function MenuScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
        <Text variant="headlineMedium" style={styles.title}>Pantallas</Text>
        <FlatList
            data={items}
            keyExtractor={(item) => item.route}
            renderItem={({ item }) => (
            <List.Item
                title={item.title}
                titleStyle={styles.itemTitle}
                style={styles.itemContainer}
                left={(props) => (
                <List.Icon {...props} icon={item.icon} color={item.color} />
                )}
                right={(props) => (
                <List.Icon {...props} icon="chevron-right" color="#A5AEBC" />
                )}
                onPress={() => router.push(item.route as any)}
            />
            )}
        />
        </View>
    );
    }

    const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f2f7',
        paddingTop: 50,
    },
    title: {
        paddingHorizontal: 20,
        paddingBottom: 15,
        fontWeight: '700',
        color: '#111',
    },
    itemContainer: {
        backgroundColor: '#ffffff',
        marginHorizontal: 16,
        marginBottom: 10,
        borderRadius: 12,
        elevation: 0,
    },
    itemTitle: {
        fontSize: 17,
        color: '#111',
    },
});