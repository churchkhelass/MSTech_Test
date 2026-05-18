// index.tsx (onboard.tsx)
import { useState, useEffect, useCallback  } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { router } from 'expo-router';
import { StyleSheet, TouchableOpacity, Alert, View, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

const SUBSCRIPTION_KEY = '@subscription';

type SubscriptionData = {
  isActive: boolean;
  plan: 'monthly' | 'yearly';
  purchaseDate: string;
  expiryDate: string;
};

// Проверка доступности AsyncStorage
const checkAsyncStorage = async () => {
  try {
    await AsyncStorage.setItem('@test', 'test');
    await AsyncStorage.removeItem('@test');
    return true;
  } catch (error) {
    console.error('AsyncStorage не доступен:', error);
    return false;
  }
};

export default function SubscriptionStatusScreen() {
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const isAvailable = await checkAsyncStorage();
      if (!isAvailable) {
        Alert.alert('Ошибка', 'Хранилище не доступно. Перезапустите приложение.');
      }
      await loadSubscriptionStatus();
    };

    init();
  }, []);

  useEffect(() => {
  const checkStorage = async () => {
    try {
      const AsyncStorageModule = require('@react-native-async-storage/async-storage');
      console.log('Module loaded:', !!AsyncStorageModule);
      console.log('Default export:', !!AsyncStorageModule.default);
    } catch (err) {
      console.error('Module error:', err);
    }
  };
  checkStorage();
}, []);

  const loadSubscriptionStatus = async () => {
    try {
      const saved = await AsyncStorage.getItem(SUBSCRIPTION_KEY);
      if (saved) {
        const data: SubscriptionData = JSON.parse(saved);
        if (new Date(data.expiryDate) > new Date()) {
          setSubscription(data);
        } else {
          await AsyncStorage.removeItem(SUBSCRIPTION_KEY);
          setSubscription(null);
        }
      }
    } catch (error) {
      console.error('Failed to load subscription:', error);
      Alert.alert('Ошибка', 'Не удалось загрузить данные подписки');
    } finally {
      setIsLoading(false);
    }
  };

  const openPurchaseModal = () => {
    router.push('/modal');
  };

  // Слушаем событие при возврате из модалки
  useFocusEffect(
    useCallback(() => {
      loadSubscriptionStatus();
    }, [])
  );

  if (isLoading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ThemedText>Загрузка...</ThemedText>
      </ThemedView>
    );
  }

  const hasActiveSubscription = subscription?.isActive && new Date(subscription.expiryDate) > new Date();
  const expiryDateFormatted = subscription?.expiryDate
    ? new Date(subscription.expiryDate).toLocaleDateString('ru-RU')
    : '';

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <IconSymbol
          size={60}
          color={hasActiveSubscription ? '#4CD964' : '#808080'}
          name="crown.fill"
          style={styles.headerIcon}
        />
        <ThemedText type="title" style={styles.title}>
          Премиум доступ
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.statusCard}>
        {hasActiveSubscription ? (
          <>
            <ThemedView style={styles.activeBadge}>
              <IconSymbol size={20} color="#fff" name="checkmark.circle.fill" />
              <ThemedText style={styles.activeText}>Активна</ThemedText>
            </ThemedView>

            <ThemedText style={styles.planTitle}>
              {subscription.plan === 'monthly' ? 'Месячная подписка' : 'Годовая подписка'}
            </ThemedText>

            <ThemedView style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>Оформлена:</ThemedText>
              <ThemedText style={styles.infoValue}>
                {new Date(subscription.purchaseDate).toLocaleDateString('ru-RU')}
              </ThemedText>
            </ThemedView>

            <ThemedView style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>Действует до:</ThemedText>
              <ThemedText style={styles.infoValue}>{expiryDateFormatted}</ThemedText>
            </ThemedView>

            <TouchableOpacity style={styles.cancelButton} onPress={async () => {
              try {
                await AsyncStorage.removeItem(SUBSCRIPTION_KEY);
                setSubscription(null);
                Alert.alert('Подписка отменена', 'Доступ к премиум-функциям будет утерян');
              } catch (error) {
                Alert.alert('Ошибка', 'Не удалось отменить подписку');
              }
            }}
            >
              <ThemedText style={styles.cancelButtonText}>Отменить подписку</ThemedText>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <IconSymbol size={80} color="#ccc" name="lock.fill" style={styles.lockIcon} />
            <ThemedText style={styles.noSubscriptionTitle}>
              У вас еще нет подписки
            </ThemedText>
            <ThemedText style={styles.noSubscriptionText}>
              Оформите премиум-доступ, чтобы пользоваться всеми функциями приложения
            </ThemedText>

            <TouchableOpacity style={styles.buyButton} onPress={openPurchaseModal}>
              <ThemedText style={styles.buyButtonText}>Купить подписку</ThemedText>
            </TouchableOpacity>
          </>
        )}
      </ThemedView>
    </ThemedView >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
  headerIcon: {
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontFamily: Fonts.rounded,
    textAlign: 'center',
  },
  statusCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 20,
  },
  activeBadge: {
    flexDirection: 'row',
    backgroundColor: '#4CD964',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  activeText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  planTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  cancelButton: {
    marginTop: 24,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FF3B30',
  },
  cancelButtonText: {
    color: '#FF3B30',
    fontSize: 14,
    fontWeight: '500',
  },
  lockIcon: {
    marginBottom: 16,
  },
  noSubscriptionTitle: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  noSubscriptionText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  buyButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  buyButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});