import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { theme } from './theme';

export function Button({ title, onPress, loading, disabled, style, textStyle, color = 'primary' }) {
    const backgroundColor = theme.colors[color] || theme.colors.primary;

    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor: disabled ? theme.colors.textSecondary : backgroundColor },
                style
            ]}
            onPress={onPress}
            disabled={disabled || loading}
        >
            {loading ? (
                <ActivityIndicator color={theme.colors.white} />
            ) : (
                <Text style={[styles.text, textStyle]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: theme.spacing.m,
        paddingHorizontal: theme.spacing.l,
        borderRadius: theme.borderRadius.medium,
        alignItems: 'center',
        justifyContent: 'center',
        ...theme.shadows.button,
    },
    text: {
        color: theme.colors.white,
        fontSize: theme.fontSize.medium,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    }
});
