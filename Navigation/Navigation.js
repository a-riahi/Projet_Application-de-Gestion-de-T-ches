import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import SignInScreen from '../components/SignInScreen';
import SignUpScreen from '../components/SignUpScreen';
import HomeScreen from '../components/HomeScreen';
import TodoListsScreen from '../components/TodoListsScreen';
import TodoListDetailsScreen from '../components/TodoListDetailsScreen';
import SignOutScreen from '../components/SignOutScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const TodoStack = createNativeStackNavigator();

function TodoStackNavigator({ token, username }) {
    return (
        <TodoStack.Navigator>
            <TodoStack.Screen name="TodoLists">
                {(props) => <TodoListsScreen {...props} token={token} username={username} />}
            </TodoStack.Screen>
            <TodoStack.Screen name="TodoListDetails">
                {(props) => <TodoListDetailsScreen {...props} token={token} />}
            </TodoStack.Screen>
        </TodoStack.Navigator>
    );
}

export default function Navigation({ token, setToken, username, setUsername }) {
    return (
        <NavigationContainer>
            {token == null ? (
                <Stack.Navigator>
                    <Stack.Screen name="SignIn">
                        {(props) => <SignInScreen {...props} setToken={setToken} setUsername={setUsername} />}
                    </Stack.Screen>
                    <Stack.Screen name="SignUp">
                        {(props) => <SignUpScreen {...props} setToken={setToken} setUsername={setUsername} />}
                    </Stack.Screen>
                </Stack.Navigator>
            ) : (
                <Tab.Navigator screenOptions={{ headerShown: false }}>
                    <Tab.Screen name="Home">
                        {(props) => <HomeScreen {...props} username={username} />}
                    </Tab.Screen>
                    <Tab.Screen name="Todo">
                        {() => <TodoStackNavigator token={token} username={username} />}
                    </Tab.Screen>
                    <Tab.Screen name="SignOut">
                        {(props) => <SignOutScreen {...props} token={token} username={username} setToken={setToken} setUsername={setUsername} />}
                    </Tab.Screen>
                </Tab.Navigator>
            )}
        </NavigationContainer>
    );
}
