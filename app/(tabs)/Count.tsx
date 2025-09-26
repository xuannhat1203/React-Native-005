import React, { useEffect } from 'react'
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Count() {
    const [count, setCount] = React.useState(0);
    const [status, setStatus] = React.useState(false);
    
    useEffect(() => {
        if (count <= 0) {
            setCount(0);
            setStatus(true);
        } else {
            setStatus(false);
        }
    }, [count]);

    const handleIncrease = () => {
        setCount(count + 1);
    };

    const handleDecrease = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.countContainer}>
                    <Text style={styles.countLabel}>Count</Text>
                    <Text style={styles.countValue}>{count}</Text>
                </View>
                
                <View style={styles.buttonContainer}>
                    <TouchableOpacity 
                        style={[styles.button, styles.increaseButton]} 
                        onPress={handleIncrease}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.buttonText}>+ Increase</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                        style={[
                            styles.button, 
                            styles.decreaseButton,
                            status && styles.disabledButton
                        ]} 
                        onPress={handleDecrease}
                        disabled={status}
                        activeOpacity={status ? 1 : 0.8}
                    >
                        <Text style={[
                            styles.buttonText,
                            status && styles.disabledButtonText
                        ]}>
                            - Decrease
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    content: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 40,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 8,
        borderWidth: 1,
        borderColor: '#e9ecef',
        minWidth: 300,
    },
    countContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    countLabel: {
        fontSize: 18,
        color: '#6c757d',
        marginBottom: 10,
        fontWeight: '500',
    },
    countValue: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#495057',
        textAlign: 'center',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        gap: 15,
    },
    button: {
        flex: 1,
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 50,
    },
    increaseButton: {
        backgroundColor: '#28a745',
        shadowColor: '#28a745',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    decreaseButton: {
        backgroundColor: '#dc3545',
        shadowColor: '#dc3545',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    disabledButton: {
        backgroundColor: '#6c757d',
        shadowOpacity: 0,
        elevation: 0,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },
    disabledButtonText: {
        color: '#adb5bd',
    },
})
