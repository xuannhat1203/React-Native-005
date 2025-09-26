import React from 'react'
import { View, Text, Button, StyleSheet } from 'react-native'

interface TodoItemProps {
    task: string;
    onDelete: () => void;
}

export default function TodoItem({ task, onDelete }: TodoItemProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>{task}</Text>
            <Button title="Xóa" onPress={onDelete} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        borderWidth: 1,
        borderColor: '#eee',
        marginBottom: 5,
        borderRadius: 5,
    },
    text: {
        flex: 1,
        fontSize: 16,
    },
})
