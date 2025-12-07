import { StyleSheet } from 'react-native';
import { Colors } from "@/theme/color";

export default StyleSheet.create({
    container: {
        flex: 1,
    },
    imageBackground: {
        flex: 1,
        width: '100%',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        justifyContent: 'flex-end',
        padding: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: '600',
        color: Colors.white,
        marginBottom: 8,
    },
    description: {
        fontSize: 16,
        color: Colors.white,
        marginBottom: 32,
    },
    btnNext: {
        backgroundColor: Colors.primary,
        paddingVertical: 16,
        borderRadius: 8,
    },
    btnText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 24,
        position: 'absolute',
        top: '20%',
        left: 24,
        right: 24
    },
    logo: {
        width: 180,
        height: 120,
        resizeMode: 'contain',
    }
});
