import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

export default function ColorPicker() {
    const [red, setRed] = React.useState(128);
    const [green, setGreen] = React.useState(128);
    const [blue, setBlue] = React.useState(128);

    const adjustColor = (color:number, delta:number) => {
        const newValue = color + delta;
        return Math.max(0, Math.min(255, newValue));
    };

    const increaseRed = () => setRed(adjustColor(red, 10));
    const decreaseRed = () => setRed(adjustColor(red, -10));
    const increaseGreen = () => setGreen(adjustColor(green, 10));
    const decreaseGreen = () => setGreen(adjustColor(green, -10));
    const increaseBlue = () => setBlue(adjustColor(blue, 10));
    const decreaseBlue = () => setBlue(adjustColor(blue, -10));

    const backgroundColor = `rgb(${red}, ${green}, ${blue})`;

    return (
        <View style={styles.container}>
            <View style={[styles.preview, { backgroundColor }]} />
            
            <View style={styles.controls}>
                <View style={styles.colorRow}>
                    <Text style={styles.colorLabel}>Red: {red}</Text>
                    <TouchableOpacity style={styles.button} onPress={decreaseRed}>
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} onPress={increaseRed}>
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.colorRow}>
                    <Text style={styles.colorLabel}>Green: {green}</Text>
                    <TouchableOpacity style={styles.button} onPress={decreaseGreen}>
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} onPress={increaseGreen}>
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.colorRow}>
                    <Text style={styles.colorLabel}>Blue: {blue}</Text>
                    <TouchableOpacity style={styles.button} onPress={decreaseBlue}>
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} onPress={increaseBlue}>
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    preview: {
        height: 200,
        borderRadius: 15,
        marginBottom: 30,
        borderWidth: 2,
        borderColor: '#ddd',
    },
    controls: {
        flex: 1,
    },
    colorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#eee',
    },
    colorLabel: {
        flex: 1,
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    button: {
        backgroundColor: '#007bff',
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
})
