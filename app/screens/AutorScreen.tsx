import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Avatar, Card, Divider, IconButton, Text } from 'react-native-paper';

const autor = {
    nombre: 'Tu Nombre Completo',
    programa: 'Ingeniería de Sistemas',
    universidad: 'Universidad Tecnológica del Chocó',
    correo: 'tunombre@email.com',
    telefono: '+57 300 000 0000',
    semestre: '6° Semestre',
    ciudad: 'Quibdó, Chocó',
    };

    export default function AutorScreen() {
    const router = useRouter();

    return (
        <ScrollView style={styles.container}>

        {/* Botón volver */}
        <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => router.back()}
            style={styles.backButton}
        />

        {/* Cabecera con avatar */}
        <View style={styles.header}>
            <Avatar.Text
            size={90}
            label="TN"
            style={styles.avatar}
            labelStyle={styles.avatarLabel}
            />
            <Text variant="headlineSmall" style={styles.nombre}>
            {autor.nombre}
            </Text>
            <Text variant="bodyMedium" style={styles.programa}>
            {autor.programa}
            </Text>
            <Text variant="bodySmall" style={styles.universidad}>
            {autor.universidad}
            </Text>
        </View>

        {/* Tarjeta con datos personales */}
        <Card style={styles.card}>
            <Card.Content>

            <View style={styles.infoRow}>
                <IconButton icon="email-outline" size={20} iconColor="#6aa5ff" />
                <View>
                <Text variant="labelSmall" style={styles.label}>Correo electrónico</Text>
                <Text variant="bodyMedium" style={styles.valor}>{autor.correo}</Text>
                </View>
            </View>

            <Divider />

            <View style={styles.infoRow}>
                <IconButton icon="phone-outline" size={20} iconColor="#66bb6a" />
                <View>
                <Text variant="labelSmall" style={styles.label}>Teléfono</Text>
                <Text variant="bodyMedium" style={styles.valor}>{autor.telefono}</Text>
                </View>
            </View>

            <Divider />

            <View style={styles.infoRow}>
                <IconButton icon="school-outline" size={20} iconColor="#ab47bc" />
                <View>
                <Text variant="labelSmall" style={styles.label}>Semestre</Text>
                <Text variant="bodyMedium" style={styles.valor}>{autor.semestre}</Text>
                </View>
            </View>

            <Divider />

            <View style={styles.infoRow}>
                <IconButton icon="map-marker-outline" size={20} iconColor="#ff7043" />
                <View>
                <Text variant="labelSmall" style={styles.label}>Ciudad</Text>
                <Text variant="bodyMedium" style={styles.valor}>{autor.ciudad}</Text>
                </View>
            </View>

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
    header: {
        alignItems: 'center',
        paddingVertical: 20,
        paddingHorizontal: 16,
    },
    avatar: {
        backgroundColor: '#6aa5ff',
        marginBottom: 14,
    },
    avatarLabel: {
        fontSize: 32,
        fontWeight: '700',
        color: '#fff',
    },
    nombre: {
        fontWeight: '700',
        color: '#111',
        textAlign: 'center',
    },
    programa: {
        color: '#555',
        marginTop: 4,
        textAlign: 'center',
    },
    universidad: {
        color: '#888',
        marginTop: 2,
        textAlign: 'center',
    },
    card: {
        marginHorizontal: 16,
        marginBottom: 24,
        borderRadius: 16,
        backgroundColor: '#fff',
        elevation: 0,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
    },
    label: {
        color: '#999',
        fontSize: 11,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    valor: {
        color: '#111',
        marginTop: 1,
    },
});