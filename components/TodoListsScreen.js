import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, ActivityIndicator, TextInput, Alert } from 'react-native';
import { getTodoLists, createTodoList, deleteTodoList, updateTodoList } from '../API/todoList';
import { Input } from './UI/Input';
import { theme } from './UI/theme';

export default function TodoListsScreen({ navigation, username, token }) {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState('');

    useEffect(() => {
        loadTodoLists();
    }, []);

    const loadTodoLists = () => {
        setIsLoading(true);
        setError(null);
        getTodoLists(username, token)
            .then(data => {
                setData(data);
                setIsLoading(false);
            })
            .catch(err => {
                setError(err.message || 'Failed to load lists');
                setIsLoading(false);
            });
    };

    const handleCreateTodoList = (title) => {
        createTodoList(username, title, token)
            .then(newTodoList => {
                setData([...data, newTodoList]);
            })
            .catch(err => Alert.alert("Error", err.message || "Failed to create list"));
    };

    const handleDeleteTodoList = (id) => {
        deleteTodoList(id, token)
            .then(() => {
                setData(data.filter(item => item.id !== id));
            })
            .catch(err => Alert.alert("Error", err.message || "Failed to delete list"));
    };

    const startEditing = (id, title) => {
        setEditingId(id);
        setEditTitle(title);
    };

    const cancelEditing = () => {
        setEditingId(null);
        setEditTitle('');
    };

    const handleUpdateTodoList = (id) => {
        if (editTitle.trim() === '') return;

        updateTodoList(id, editTitle, token)
            .then(updatedList => {
                setData(data.map(item => item.id === id ? updatedList : item));
                setEditingId(null);
                setEditTitle('');
            })
            .catch(err => Alert.alert("Error", err.message || "Failed to update list"));
    };

    const renderItem = ({ item }) => {
        const isEditing = editingId === item.id;

        return (
            <View style={styles.item}>
                {isEditing ? (
                    <View style={styles.editContainer}>
                        <TextInput
                            style={styles.editInput}
                            value={editTitle}
                            onChangeText={setEditTitle}
                            autoFocus
                        />
                        <View style={styles.editActions}>
                            <TouchableOpacity onPress={() => handleUpdateTodoList(item.id)}>
                                <Text style={styles.iconText}>✅</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={cancelEditing}>
                                <Text style={styles.iconText}>❌</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ) : (
                    <>
                        <TouchableOpacity
                            style={styles.contentContainer}
                            onPress={() => navigation.navigate('TodoListDetails', { todoListId: item.id, title: item.title })}
                        >
                            <Text style={styles.itemText}>{item.title}</Text>
                        </TouchableOpacity>
                        <View style={styles.actions}>
                            <TouchableOpacity onPress={() => startEditing(item.id, item.title)} style={styles.actionButton}>
                                <Text style={styles.iconText}>✏️</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleDeleteTodoList(item.id)} style={styles.actionButton}>
                                <Image source={require('../assets/trash-can-outline.png')} style={styles.icon} />
                            </TouchableOpacity>
                        </View>
                    </>
                )}
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Input
                placeholder="New TodoList"
                onSubmit={handleCreateTodoList}
                buttonText="Create"
            />

            {error ? (
                <View style={styles.errorContainer}>
                    <Text style={styles.error}>{error}</Text>
                    <TouchableOpacity onPress={loadTodoLists} style={styles.retryButton}>
                        <Text style={styles.retryText}>Retry</Text>
                    </TouchableOpacity>
                </View>
            ) : null}

            {isLoading ? (
                <ActivityIndicator size="large" color={theme.colors.primary} />
            ) : (
                <FlatList
                    data={data}
                    keyExtractor={item => item.id}
                    renderItem={renderItem}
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
        backgroundColor: theme.colors.background
    },
    listContent: {
        paddingBottom: theme.spacing.xl,
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: theme.spacing.m,
        marginBottom: theme.spacing.m,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.medium,
        ...theme.shadows.card,
    },
    contentContainer: {
        flex: 1,
    },
    itemText: {
        fontSize: theme.fontSize.medium,
        fontWeight: '500',
        color: theme.colors.text
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionButton: {
        marginLeft: theme.spacing.s,
        padding: theme.spacing.xs,
    },
    icon: {
        height: 24,
        width: 24,
        tintColor: theme.colors.primary,
    },
    iconText: {
        fontSize: 20,
    },
    editContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    editInput: {
        flex: 1,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.primary,
        fontSize: theme.fontSize.medium,
        padding: theme.spacing.xs,
        marginRight: theme.spacing.m,
        color: theme.colors.text,
    },
    editActions: {
        flexDirection: 'row',
    },
    errorContainer: {
        alignItems: 'center',
        marginBottom: theme.spacing.m,
    },
    error: {
        color: theme.colors.error,
        marginBottom: theme.spacing.s,
        textAlign: 'center'
    },
    retryButton: {
        padding: theme.spacing.s,
    },
    retryText: {
        color: theme.colors.primary,
        fontWeight: 'bold',
    }
});

