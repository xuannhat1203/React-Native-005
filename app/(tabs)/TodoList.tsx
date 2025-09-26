import React from 'react'
import { View, TextInput, Button, StyleSheet, FlatList } from 'react-native'
import TodoItem from './TodoItem'

export default function TodoList() {
    const [todos, setTodos] = React.useState(['Học React Native', 'Làm bài tập']);
    const [newTodo, setNewTodo] = React.useState('');

    const addTodo = () => {
        if (newTodo.trim()) {
            setTodos([...todos, newTodo]);
            setNewTodo('');
        }
    };

    const deleteTodo = (index:any) => {
        setTodos(todos.filter((_, i) => i !== index));
    };

    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Nhập công việc mới"
                    value={newTodo}
                    onChangeText={setNewTodo}
                />
                <Button title="Thêm" onPress={addTodo} />
            </View>
            
            <FlatList
                data={todos}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item, index }) => (
                    <TodoItem 
                        task={item} 
                        onDelete={() => deleteTodo(index)} 
                    />
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 10,
        marginRight: 10,
        borderRadius: 5,
    },
})
