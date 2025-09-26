import React from 'react'
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native'

export default function TrafficLight() {
    const [currentLight, setCurrentLight] = React.useState('red');

    const changeLight = () => {
        if (currentLight === 'red') {
            setCurrentLight('green');
        } else if (currentLight === 'green') {
            setCurrentLight('yellow');
        } else {
            setCurrentLight('red');
        }
    };

    const getLightStyle = (color:any) => {
        const isActive = currentLight === color;
        return {
            backgroundColor: color,
            opacity: isActive ? 1 : 0.3,
        };
    };

    return (
        <View style={styles.container}>
            <View style={styles.trafficLight}>
                <View style={[styles.light, styles.redLight, getLightStyle('red')]} />
                <View style={[styles.light, styles.yellowLight, getLightStyle('yellow')]} />
                <View style={[styles.light, styles.greenLight, getLightStyle('green')]} />
            </View>
            
            <TouchableOpacity style={styles.button} onPress={changeLight}>
                <Text style={styles.buttonText}>Chuyển Đèn</Text>
            </TouchableOpacity>
            
            <Text style={styles.statusText}>
                Đèn hiện tại: {currentLight === 'red' ? 'Đỏ' : currentLight === 'yellow' ? 'Vàng' : 'Xanh'}
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        padding: 20,
    },
    trafficLight: {
        backgroundColor: '#333',
        padding: 20,
        borderRadius: 20,
        marginBottom: 30,
    },
    light: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginVertical: 10,
        borderWidth: 2,
        borderColor: '#666',
    },
    redLight: {
        backgroundColor: '#ff0000',
    },
    yellowLight: {
        backgroundColor: '#ffff00',
    },
    greenLight: {
        backgroundColor: '#00ff00',
    },
    button: {
        backgroundColor: '#007bff',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 25,
        marginBottom: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    statusText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
})
