import { Tabs } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const SUBSCRIPTION_KEY = '@subscription';

type SubscriptionData = {
  isActive: boolean;
  plan: 'monthly' | 'yearly';
  purchaseDate: string;
  expiryDate: string;
};

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [initialRoute, setInitialRoute] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkSubscriptionAndSetRoute();
  }, []);

  const checkSubscriptionAndSetRoute = async () => {
    try {
      const saved = await AsyncStorage.getItem(SUBSCRIPTION_KEY);
      let hasActiveSubscription = false;
      
      if (saved) {
        const data: SubscriptionData = JSON.parse(saved);
        if (new Date(data.expiryDate) > new Date()) {
          hasActiveSubscription = true;
        } else {
          // Удаляем просроченную подписку
          await AsyncStorage.removeItem(SUBSCRIPTION_KEY);
        }
      }
      
      // Устанавливаем начальный маршрут
      setInitialRoute(hasActiveSubscription ? 'index' : 'onboard');
    } catch (error) {
      console.error('Failed to check subscription:', error);
      setInitialRoute('onboard'); // В случае ошибки показываем onboard
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={Colors[colorScheme ?? 'light'].tint} />
      </View>
    );
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
      initialRouteName={initialRoute || 'onboard'}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="onboard"
        options={{
          title: 'Onboard',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}