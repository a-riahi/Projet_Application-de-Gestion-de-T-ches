import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { deleteUsers, checkUsername, updateUsers } from '../API/sign';
import { theme } from './UI/theme';

export default function SignOutScreen({ token, username, setToken, setUsername }) {
    const [newUsername, setNewUsername] = useState(username || '');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setNewUsername(username || '');
    }, [username]);

    const handleUpdate = () => {
        // Validation
        if (!newUsername || newUsername.trim() === '') {
            Alert.alert('Error', 'Username cannot be empty');
            return;
        }

        if (!password || password === '') {
            Alert.alert('Requirement', 'Please enter your password (current or new) to update your account.');
            return;
        }

        Alert.alert(
            'Confirm Update',
            'Are you sure you want to update your account? You will be signed out after the update.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Update',
                    onPress: () => {
                        // Check if username exists (only if changing username)
                        if (newUsername !== username) {
                            setIsLoading(true);
                            checkUsername(newUsername)
                                .then(exists => {
                                    if (exists) {
                                        setIsLoading(false);
                                        Alert.alert('Error', 'Username already exists');
                                    } else {
                                        performUpdate();
                                    }
                                })
                                .catch(err => {
                                    setIsLoading(false);
                                    Alert.alert('Error', 'Failed to check username availability');
                                });
                        } else {
                            performUpdate();
                        }
                    }
                }
            ]
        );
    };

    const performUpdate = () => {
        setIsLoading(true);
        console.log('Starting Update...');

        updateUsers(username, newUsername, password, token)
            .then(() => {
                console.log('User updated');
                setIsLoading(false);
                Alert.alert(
                    'Success',
                    'Account updated successfully! Please sign in with your new credentials.',
                    [
                        {
                            text: 'OK',
                            onPress: () => {
                                // Log out after update
                                setToken(null);
                                setUsername(null);
                            }
                        }
                    ]
                );
            })
            .catch(err => {
                setIsLoading(false);
                console.error('Update Failed:', err);
                Alert.alert('Error', 'Update failed. Please try again.');
            });
    };

    const handleDelete = () => {
        Alert.alert(
            'Delete Account',
            'Are you sure? This cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        setIsLoading(true);
                        deleteUsers(username, token)
                            .then(() => {
                                console.log('User deleted');
                                setToken(null);
                                setUsername(null);
                            })
                            .catch(err => {
                                setIsLoading(false);
                                console.error('Delete Failed:', err);
                                Alert.alert('Error', 'Failed to delete account: ' + err.message);
                            });
                    }
                }
            ]
        );
    };

    const handleSignOut = () => {
        setToken(null);
        setUsername(null);
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Manage Account</Text>

            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Update Profile</Text>

                <Text style={styles.label}>Username</Text>
                <TextInput
                    style={styles.input}
                    value={newUsername}
                    onChangeText={setNewUsername}
                    placeholder="Username"
                    autoCapitalize="none"
                />

                <Text style={styles.label}>New Password (Required)</Text>
                <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Enter password"
                    secureTextEntry
                />

                {isLoading ? (
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                ) : (
                    <TouchableOpacity style={styles.primaryButton} onPress={handleUpdate}>
                        <Text style={styles.primaryButtonText}>Update Account</Text>
                    </TouchableOpacity>
                )}
            </View>

            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Actions</Text>

                <TouchableOpacity style={styles.secondaryButton} onPress={handleSignOut}>
                    <Text style={styles.secondaryButtonText}>Sign Out</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.dangerButton} onPress={handleDelete}>
                    <Text style={styles.dangerButtonText}>Delete Account</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: theme.spacing.m,
        backgroundColor: theme.colors.background,
    },
    title: {
        fontSize: theme.fontSize.xxlarge,
        fontWeight: 'bold',
        color: theme.colors.primary,
        textAlign: 'center',
        marginBottom: theme.spacing.xl,
        marginTop: theme.spacing.l,
    },
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.medium,
        padding: theme.spacing.m,
        marginBottom: theme.spacing.l,
        ...theme.shadows.card,
    },
    sectionTitle: {
        fontSize: theme.fontSize.large,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.m,
    },
    label: {
        fontSize: theme.fontSize.medium,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xs,
    },
    input: {
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.small,
        padding: theme.spacing.s,
        marginBottom: theme.spacing.m,
        fontSize: theme.fontSize.medium,
    },
    primaryButton: {
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.medium,
        alignItems: 'center',
        ...theme.shadows.button,
    },
    primaryButtonText: {
        color: theme.colors.white,
        fontWeight: 'bold',
        fontSize: theme.fontSize.medium,
    },
    secondaryButton: {
        backgroundColor: theme.colors.secondary,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.medium,
        alignItems: 'center',
        marginBottom: theme.spacing.m,
        ...theme.shadows.button,
    },
    secondaryButtonText: {
        color: theme.colors.text, // Better contrast for secondary
        fontWeight: 'bold',
        fontSize: theme.fontSize.medium,
    },
    dangerButton: {
        backgroundColor: theme.colors.error,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.medium,
        alignItems: 'center',
        ...theme.shadows.button,
    },
    dangerButtonText: {
        color: theme.colors.white,
        fontWeight: 'bold',
        fontSize: theme.fontSize.medium,
    }
});
