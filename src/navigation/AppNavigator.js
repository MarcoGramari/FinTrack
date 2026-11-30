import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import AddExpenseScreen from '../screens/AddExpenseScreen';
import ExpenseDetailsScreen from '../screens/ExpenseDetailsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#1B5E3B' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#F2F7F3' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'FinTrack' }}
        />
        <Stack.Screen
          name="Cadastro"
          component={AddExpenseScreen}
          options={{ title: 'Nova despesa' }}
        />
        <Stack.Screen
          name="Detalhes"
          component={ExpenseDetailsScreen}
          options={{ title: 'Detalhes da despesa' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}