import React, { useState, useCallback, useRef, useEffect } from 'react';
import { View, StatusBar, Platform, BackHandler, Keyboard, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView, initialWindowMetrics } from 'react-native-safe-area-context';
import FinancialIntelligenceSplash from './screens/FinancialIntelligenceSplash';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import HomeScreen from './screens/HomeScreen';
import BudgetsScreen from './screens/BudgetsScreen';
import ExpensesScreen from './screens/ExpensesScreen';
import AllExpensesScreen from './screens/AllExpensesScreen';
import SavingsScreen from './screens/SavingsScreen';
import AddCategoryScreen from './screens/AddCategoryScreen';
import AddExpenseScreen from './screens/AddExpenseScreen';
import AddGoalScreen from './screens/AddGoalScreen';
import AddSavingsScreen from './screens/AddSavingsScreen';
import ContributionHistoryScreen from './screens/ContributionHistoryScreen';
import IncomeScreen from './screens/IncomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import PersonalInformationScreen from './screens/PersonalInformationScreen';
import PasswordSecurityScreen from './screens/PasswordSecurityScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import FinAIScreen from './screens/FinAIScreen';
import { C, Nav } from './screens/ScreenKit';

const routes = {
  login: LoginScreen,
  signup: SignupScreen,
  forgot: ForgotPasswordScreen,
  reset: ForgotPasswordScreen,
  home: HomeScreen,
  budgets: BudgetsScreen,
  expenses: ExpensesScreen,
  allExpenses: AllExpensesScreen,
  savings: SavingsScreen,
  addCategory: AddCategoryScreen,
  editCategory: AddCategoryScreen,
  addExpense: AddExpenseScreen,
  editExpense: AddExpenseScreen,
  addGoal: AddGoalScreen,
  editGoal: AddGoalScreen,
  addSavings: AddSavingsScreen,
  history: ContributionHistoryScreen,
  incomeSetup: IncomeScreen,
  incomeEdit: IncomeScreen,
  incomeView: IncomeScreen,
  profile: ProfileScreen,
  logout: ProfileScreen,
  personal: PersonalInformationScreen,
  password: PasswordSecurityScreen,
  notifications: NotificationsScreen,
  fin: FinAIScreen,
};

const tabs = ['home', 'budgets', 'expenses', 'savings'];

export default function App() {
  const [page, setPage] = useState('splash');
  const [rawIncome, setRawIncome] = useState('');
  const [periodStart, setPeriodStart] = useState('');
  const [periodEnd, setPeriodEnd] = useState('');

  const current = useRef('splash');
  const history = useRef([]);

  const go = useCallback(dest => {
    Keyboard.dismiss();
    let next = dest;

    if (next === 'demoLogin') {
      setRawIncome('');
      setPeriodStart('');
      setPeriodEnd('');
      next = 'incomeSetup';
    }

    if (next === 'back') {
      next = history.current.pop() || 'home';
    } else if (['home', 'login', 'splash'].includes(next)) {
      history.current = [];
    } else if (next !== current.current) {
      history.current.push(current.current);
    }

    if (next === 'login') {
      setRawIncome('');
      setPeriodStart('');
      setPeriodEnd('');
    }

    current.current = next;
    setPage(next);
  }, []);

  const finishSplash = useCallback(() => go('login'), [go]);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (current.current === 'login' || current.current === 'splash') {
          return false;
        }
        go('back');
        return true;
      }
    );

    return () => subscription.remove();
  }, [go]);

  function saveIncome(value, period) {
    setRawIncome(value);
    setPeriodStart(period.startDate);
    setPeriodEnd(period.endDate);
    go(page === 'incomeSetup' ? 'home' : 'back');
  }

  const income = rawIncome
    ? Number(rawIncome).toLocaleString('en-PK', {
        maximumFractionDigits: 2,
      })
    : '0';

  const Active = routes[page];

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <SafeAreaView
        style={styles.outer}
        edges={['top', 'right', 'bottom', 'left']}
      >
        <StatusBar barStyle="light-content" backgroundColor={C.bg} />
        <View style={styles.app}>
          {page === 'splash' ? (
            <FinancialIntelligenceSplash onFinish={finishSplash} />
          ) : (
            <>
              <Active
                key={page}
                go={go}
                page={page}
                income={income}
                rawIncome={rawIncome}
                periodStart={periodStart}
                periodEnd={periodEnd}
                saveIncome={saveIncome}
              />
              {tabs.includes(page) && <Nav page={page} go={go} />}
            </>
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    backgroundColor: C.bg,
  },
  app: {
    flex: 1,
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
    backgroundColor: C.bg,
  },
});