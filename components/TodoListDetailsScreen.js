import React, { useState, useEffect } from "react";
import { StyleSheet, View, Text, FlatList, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../API/todo';
import TodoItem from './TodoItem';
import { Input } from './UI/Input';
import { theme } from './UI/theme';

export default function TodoListDetailsScreen({ route, token }) {
    const { todoListId, title } = route.params;
    const [todos, setTodos] = useState([]);
    const [count, setCount] = useState(0);
    const [filterType, setFilterType] = useState('all');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadTodos();
    }, []);

    const loadTodos = () => {
        setIsLoading(true);
        setError(null);
        getTodos(todoListId, token)
            .then(data => {
                setTodos(data);
                setCount(data.filter(item => item.done).length);
                setIsLoading(false);
            })
            .catch(err => {
                setError(err.message || 'Failed to load todos');
                setIsLoading(false);
            });
    };

    const handleAddTodo = (content) => {
        createTodo(content, todoListId, token)
            .then(newTodo => {
                const newTodos = [...todos, newTodo];
                setTodos(newTodos);
                setCount(newTodos.filter(item => item.done).length);
            })
            .catch(err => Alert.alert("Error", err.message || "Failed to add task"));
    };

    const handleDeleteTodo = (id) => {
        deleteTodo(id, token)
            .then(() => {
                const newTodos = todos.filter(item => item.id !== id);
                setTodos(newTodos);
                setCount(newTodos.filter(item => item.done).length);
            })
            .catch(err => Alert.alert("Error", err.message || "Failed to delete task"));
    };

    const handleUpdateTodo = (id, done, content, image) => {
        updateTodo(id, done, content, image, token)
            .then(updatedTodo => {
                // Since API doesn't return image, we must preserve it locally
                const todoWithImage = { ...updatedTodo, image: image };
                const newTodos = todos.map(item => item.id === id ? todoWithImage : item);
                setTodos(newTodos);
                setCount(newTodos.filter(item => item.done).length);
            })
            .catch(err => Alert.alert("Error", err.message || "Failed to update task"));
    };

    const getVisibleTodos = () => {
        switch (filterType) {
            case 'active':
                return todos.filter(item => !item.done);
            case 'done':
                return todos.filter(item => item.done);
            default:
                return todos;
        }
    };

    const progress = todos.length > 0 ? (count / todos.length) * 100 : 0;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>

            <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${progress}%` }]} />
                </View>
                <Text style={styles.progressText}>{Math.round(progress)}%</Text>
            </View>

            <View style={styles.filterContainer}>
                <TouchableOpacity
                    style={[styles.filterButton, filterType === 'all' && styles.filterButtonActive]}
                    onPress={() => setFilterType('all')}
                >
                    <Text style={[styles.filterText, filterType === 'all' && styles.filterTextActive]}>All</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, filterType === 'active' && styles.filterButtonActive]}
                    onPress={() => setFilterType('active')}
                >
                    <Text style={[styles.filterText, filterType === 'active' && styles.filterTextActive]}>Active</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, filterType === 'done' && styles.filterButtonActive]}
                    onPress={() => setFilterType('done')}
                >
                    <Text style={[styles.filterText, filterType === 'done' && styles.filterTextActive]}>Done</Text>
                </TouchableOpacity>
            </View>

            <Input
                placeholder="New Task"
                onSubmit={handleAddTodo}
                buttonText="Add"
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            {isLoading ? (
                <ActivityIndicator size="large" color={theme.colors.primary} />
            ) : (
                <FlatList
                    style={styles.list}
                    data={getVisibleTodos()}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <TodoItem
                            item={item}
                            deleteTodo={handleDeleteTodo}
                            updateTodo={handleUpdateTodo}
                        />
                    )}
                    contentContainerStyle={styles.listContent}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: theme.spacing.m,
        width: '100%',
        backgroundColor: theme.colors.background
    },
    title: {
        fontSize: theme.fontSize.xxlarge,
        fontWeight: 'bold',
        marginBottom: theme.spacing.s,
        textAlign: 'center',
        color: theme.colors.primary
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.m,
    },
    progressBar: {
        flex: 1,
        height: 10,
        backgroundColor: theme.colors.border,
        borderRadius: 5,
        marginRight: theme.spacing.s,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: theme.colors.primary,
    },
    progressText: {
        fontSize: theme.fontSize.small,
        color: theme.colors.textSecondary,
        width: 35,
        textAlign: 'right',
    },
    filterContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: theme.spacing.m,
    },
    filterButton: {
        paddingVertical: theme.spacing.xs,
        paddingHorizontal: theme.spacing.m,
        borderRadius: theme.borderRadius.medium,
        borderWidth: 1,
        borderColor: theme.colors.primary,
        marginHorizontal: theme.spacing.xs,
    },
    filterButtonActive: {
        backgroundColor: theme.colors.primary,
    },
    filterText: {
        color: theme.colors.primary,
        fontWeight: '600',
    },
    filterTextActive: {
        color: theme.colors.surface,
    },
    error: {
        color: theme.colors.error,
        marginBottom: theme.spacing.m,
        textAlign: 'center'
    },
    list: {
        marginTop: theme.spacing.s,
    },
    listContent: {
        paddingBottom: theme.spacing.xl,
    }
});

