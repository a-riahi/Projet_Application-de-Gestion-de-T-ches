import React, { useState } from "react";
import { StyleSheet, View, TextInput, Button, Text, FlatList, Switch, TouchableOpacity } from 'react-native';

import todoData from '../Helpers/todoData';
import TodoItem from './TodoItem';

export function TodoList() {
    const [todos, setTodos] = useState(todoData);
    const [count, setCount] = useState(todoData.filter(item => item.done).length);
    const [newTodoText, setNewTodoText] = useState("");
    const [filterType, setFilterType] = useState('all'); // 'all', 'active', 'done'

    const deleteTodo = (id) => {
        const newTodos = todos.filter(item => item.id != id);
        setTodos(newTodos);
        setCount(newTodos.filter(item => item.done).length);
    }

    const updateTodo = (id, done, content, image) => {
        const newTodos = todos.map(item => {
            if (item.id === id) {
                return { ...item, done: done, content: content, image: image };
            }
            return item;
        });
        setTodos(newTodos);
        setCount(newTodos.filter(item => item.done).length);
    }

    const addNewTodo = () => {
        if (newTodoText.trim().length === 0) return;

        const newId = todos.length > 0 ? Math.max(...todos.map(item => item.id)) + 1 : 1;
        const newTodo = {
            id: newId,
            content: newTodoText,
            done: false
        };

        const newTodos = [...todos, newTodo];
        setTodos(newTodos);
        setCount(newTodos.filter(item => item.done).length);
        setNewTodoText("");
    }

    const getVisibleTodos = () => {
        switch (filterType) {
            case 'active':
                return todos.filter(item => !item.done);
            case 'done':
                return todos.filter(item => item.done);
            default:
                return todos;
        }
    }

    const checkAll = () => {
        const newTodos = todos.map(item => ({ ...item, done: true }));
        setTodos(newTodos);
        setCount(newTodos.length);
    }

    const uncheckAll = () => {
        const newTodos = todos.map(item => ({ ...item, done: false }));
        setTodos(newTodos);
        setCount(0);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.counter}>Tasks completed: {count}</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    onChangeText={setNewTodoText}
                    placeholder='saisir ici un nouvel item'
                    onSubmitEditing={addNewTodo}
                    value={newTodoText}
                />
                <Button title="New" onPress={addNewTodo} />
            </View>

            <View style={styles.filters}>
                <Button title="Toutes" onPress={() => setFilterType('all')} disabled={filterType === 'all'} />
                <Button title="Actives" onPress={() => setFilterType('active')} disabled={filterType === 'active'} />
                <Button title="Terminées" onPress={() => setFilterType('done')} disabled={filterType === 'done'} />
            </View>

            <View style={styles.filters}>
                <Button title="Cocher toutes" onPress={checkAll} />
                <Button title="Décocher toutes" onPress={uncheckAll} />
            </View>

            <FlatList
                style={{ paddingLeft: 10, marginTop: 10 }}
                data={getVisibleTodos()}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TodoItem
                        item={item}
                        deleteTodo={deleteTodo}
                        updateTodo={updateTodo}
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
        width: '100%'
    },
    counter: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center'
    },
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 10,
        alignItems: 'center'
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginRight: 10,
        borderRadius: 5
    },
    filters: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10
    }
});