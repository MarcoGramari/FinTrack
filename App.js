import { StatusBar } from 'expo-status-bar';
import { ExpenseProvider } from './src/context/ExpenseContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <ExpenseProvider>
      <StatusBar style="light" />
      <AppNavigator />
    </ExpenseProvider>
  );
}