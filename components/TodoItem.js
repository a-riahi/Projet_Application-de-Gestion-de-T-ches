import React, { useState, useEffect } from "react";
import { Image, View, Text, StyleSheet, Switch, TouchableOpacity, TextInput, Alert, Platform } from 'react-native';
import { theme } from './UI/theme';

export default function TodoItem(props) {
    const [done, setDone] = useState(props.item.done);
    const [isEditing, setIsEditing] = useState(false);
    const [content, setContent] = useState(props.item.content);
    const [image, setImage] = useState(props.item.image);

    useEffect(() => {
        setDone(props.item.done);
        setContent(props.item.content);
        setImage(props.item.image);
    }, [props.item]);

    const handleToggle = () => {
        const newDone = !done;
        setDone(newDone);
        props.updateTodo(props.item.id, newDone, content, image);
    };

    const handleUpdate = () => {
        if (content.trim() === '') return;
        props.updateTodo(props.item.id, done, content, image);
        setIsEditing(false);
    };

    const cancelEdit = () => {
        setIsEditing(false);
        setContent(props.item.content);
        setImage(props.item.image);
    };

    const pickImage = () => {
        if (Platform.OS === 'web') {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.onchange = (event) => {
                const file = event.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        const newImage = e.target.result;
                        setImage(newImage);
                        props.updateTodo(props.item.id, done, content, newImage);
                    };
                    reader.readAsDataURL(file);
                }
            };
            input.click();
        } else {
            Alert.alert("Not Supported", "File browsing without libraries is only supported on Web.");
        }
    };

    return (
        <View style={styles.content}>
            <Switch
                value={done}
                onValueChange={handleToggle}
                trackColor={{ false: theme.colors.border, true: theme.colors.primaryVariant }}
                thumbColor={done ? theme.colors.primary : theme.colors.surface}
            />

            {isEditing ? (
                <View style={styles.editContainer}>
                    <TextInput
                        style={styles.editInput}
                        value={content}
                        onChangeText={setContent}
                        autoFocus
                        onSubmitEditing={handleUpdate}
                    />
                    <View style={styles.editActions}>
                        <TouchableOpacity onPress={handleUpdate}>
                            <Text style={styles.iconText}>✅</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={cancelEdit}>
                            <Text style={styles.iconText}>❌</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ) : (
                <>
                    <View style={styles.mainContent}>
                        <TouchableOpacity
                            style={styles.textContainer}
                            onPress={() => setIsEditing(true)}
                            onLongPress={() => setIsEditing(true)}
                        >
                            <Text style={[styles.text_item, { textDecorationLine: done ? 'line-through' : 'none', color: done ? theme.colors.textSecondary : theme.colors.text }]}>
                                {props.item.content}
                            </Text>
                            {image && <Image source={{ uri: image }} style={styles.itemImage} />}
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity onPress={pickImage} style={styles.actionButton}>
                        <Text style={styles.iconText}>📷</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => props.deleteTodo(props.item.id)} style={styles.actionButton}>
                        <Image source={require('../assets/trash-can-outline.png')} style={styles.icon} />
                    </TouchableOpacity>
                </>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: theme.spacing.m,
        marginBottom: theme.spacing.s,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.medium,
        ...theme.shadows.card,
    },
    textContainer: {
        flex: 1,
        marginHorizontal: theme.spacing.s,
    },
    text_item: {
        fontSize: theme.fontSize.medium,
        marginBottom: theme.spacing.xs,
    },
    icon: {
        height: 24,
        width: 24,
        tintColor: theme.colors.primary,
    },
    iconText: {
        fontSize: 20,
    },
    actionButton: {
        marginLeft: theme.spacing.s,
        padding: theme.spacing.xs,
    },
    editContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: theme.spacing.s,
    },
    editInput: {
        flex: 1,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.primary,
        fontSize: theme.fontSize.medium,
        padding: theme.spacing.xs,
        marginRight: theme.spacing.s,
        color: theme.colors.text,
    },
    editActions: {
        flexDirection: 'row',
    },
    itemImage: {
        width: 100,
        height: 100,
        borderRadius: theme.borderRadius.small,
        marginTop: theme.spacing.xs,
    },
    mainContent: {
        flex: 1,
    },
    urlInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: theme.spacing.s,
        marginHorizontal: theme.spacing.s,
    },
    urlInput: {
        flex: 1,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.primary,
        fontSize: theme.fontSize.small,
        padding: theme.spacing.xs,
        marginRight: theme.spacing.s,
        color: theme.colors.text,
    }
});