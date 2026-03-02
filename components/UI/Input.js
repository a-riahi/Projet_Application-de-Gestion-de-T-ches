import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { theme } from './theme';

export function Input({ placeholder, onSubmit, buttonText }) {
    const [text, setText] = useState('');

    const handleSubmit = () => {
        if (text.trim().length > 0) {
            onSubmit(text);
            setText('');
        }
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder={placeholder}
                placeholderTextColor={theme.colors.textSecondary}
                value={text}
                onChangeText={setText}
                onSubmitEditing={handleSubmit}
            />
            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                <Text style={styles.buttonText}>{buttonText || "Add"}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginBottom: theme.spacing.l,
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.medium,
        padding: theme.spacing.s,
        ...theme.shadows.card,
    },
    input: {
        flex: 1,
        padding: theme.spacing.s,
        marginRight: theme.spacing.s,
        fontSize: theme.fontSize.medium,
        color: theme.colors.text,
    },
    button: {
        backgroundColor: theme.colors.primary,
        paddingVertical: theme.spacing.s,
        paddingHorizontal: theme.spacing.m,
        borderRadius: theme.borderRadius.small,
    },
    buttonText: {
        color: theme.colors.white,
        fontWeight: 'bold',
    }
});

