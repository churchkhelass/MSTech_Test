// modal.tsx
import { useState } from 'react';
import { Link } from 'expo-router';
import { StyleSheet, TouchableOpacity, Alert, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const SUBSCRIPTION_KEY = '@subscription';

// Reusable Subscription Card Component
interface SubscriptionCardProps {
  title: string;
  price: string;
  discountedPrice?: string;
  period: string;
  isPopular?: boolean;
  isSelected: boolean;
  onSelect: () => void;
}

function SubscriptionCard({
  title,
  price,
  discountedPrice,
  period,
  isPopular = false,
  isSelected,
  onSelect,
}: SubscriptionCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, isSelected && styles.cardSelected]}
      onPress={onSelect}
      activeOpacity={0.7}
    >
      {isPopular && (
        <ThemedView style={styles.popularBadge}>
          <ThemedText style={styles.popularText}>Most Popular</ThemedText>
        </ThemedView>
      )}
      
      <ThemedText style={styles.cardTitle}>{title}</ThemedText>
      
      <View style={styles.priceContainer}>
        {discountedPrice ? (
          <>
            <ThemedText style={styles.originalPrice}>{price}</ThemedText>
            <ThemedText style={styles.discountedPrice}>{discountedPrice}</ThemedText>
          </>
        ) : (
          <ThemedText style={styles.price}>{price}</ThemedText>
        )}
      </View>
      
      <ThemedText style={styles.periodText}>за {period}</ThemedText>
      
      {discountedPrice && (
        <ThemedText style={styles.saveText}>
          Выгоднее на {Math.round((1 - parseFloat(discountedPrice.replace('$', '')) / parseFloat(price.replace('$', ''))) * 100)}%
        </ThemedText>
      )}
      
      <View style={[styles.radioButton, isSelected && styles.radioButtonSelected]}>
        {isSelected && <View style={styles.radioButtonInner} />}
      </View>
    </TouchableOpacity>
  );
}

export default function ModalScreen() {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');
  const [isPurchasing, setIsPurchasing] = useState(false);

  const plans = {
    monthly: {
      title: 'Месячная подписка',
      price: '$9.99',
      period: 'месяц',
    },
    yearly: {
      title: 'Годовая подписка',
      price: '$119.88',
      discountedPrice: '$49.99',
      period: 'год',
      isPopular: true,
    },
  };

  const handlePurchase = async () => {
  setIsPurchasing(true);
  
  // Simulate purchase process
  setTimeout(async () => {
    setIsPurchasing(false);
    
    const now = new Date();
    const expiryDate = new Date(now);
    const plan = selectedPlan === 'monthly' ? 'monthly' : 'yearly';
    
    if (plan === 'monthly') {
      expiryDate.setMonth(expiryDate.getMonth() + 1);
    } else {
      expiryDate.setFullYear(expiryDate.getFullYear() + 1);
    }
    
    const subscriptionData = {
      isActive: true,
      plan,
      purchaseDate: now.toISOString(),
      expiryDate: expiryDate.toISOString(),
    };
    
    await AsyncStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(subscriptionData));
    
    router.setParams({ refresh: Date.now().toString() });
    
    Alert.alert(
      'Покупка оформлена! 🎉',
      `Вы оформили ${plan === 'monthly' ? 'месячную' : 'годовую'} подписку.\nСпасибо за поддержку!`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  }, 500);
};


  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          Разблокируйте премиум-функции
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Получите доступ ко всему премиальному контенту и функциям.
        </ThemedText>
      </ThemedView>

      <View style={styles.cardsContainer}>
        <SubscriptionCard
          title={plans.monthly.title}
          price={plans.monthly.price}
          period={plans.monthly.period}
          isSelected={selectedPlan === 'monthly'}
          onSelect={() => setSelectedPlan('monthly')}
        />

        <SubscriptionCard
          title={plans.yearly.title}
          price={plans.yearly.price}
          discountedPrice={plans.yearly.discountedPrice}
          period={plans.yearly.period}
          isPopular={plans.yearly.isPopular}
          isSelected={selectedPlan === 'yearly'}
          onSelect={() => setSelectedPlan('yearly')}
        />
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.continueButton, isPurchasing && styles.buttonDisabled]}
          onPress={handlePurchase}
          disabled={isPurchasing}
        >
          <ThemedText style={styles.continueButtonText}>
            {isPurchasing ? 'Processing...' : 'Continue'}
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.restoreButton}>
          <ThemedText style={styles.restoreText}>Restore Purchases</ThemedText>
        </TouchableOpacity>

        <Link href="/" dismissTo style={styles.link}>
          <ThemedText style={styles.cancelText}>Cancel</ThemedText>
        </Link>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    // opacity: 0.7,
  },
  cardsContainer: {
    gap: 10,
    marginBottom: 10,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    backgroundColor: '#ffffff',
    position: 'relative',
  },
  cardSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f8ff',
  },
  
  popularBadge: {
    position: 'absolute',
    top: -12,
    right: 20,
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    color: 'black'
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  price: {
    fontSize: 32,
    lineHeight: 32,
    fontWeight: '700',
    color: '#439dfe',
  },
  originalPrice: {
    fontSize: 20,
    fontWeight: '400',
    textDecorationLine: 'line-through',
    lineHeight: 32,
    color: '#0000006e'
  },
  discountedPrice: {
    fontSize: 32,
    lineHeight: 32,
    fontWeight: '700',
    color: '#007AFF',
  },
  periodText: {
    fontSize: 14,
    color: 'black',
    marginBottom: 8,
  },
  saveText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CD964',
    marginTop: 4,
  },
  radioButton: {
    position: 'absolute',
    right: 20,
    top: 20,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    backgroundColor: '#007AFF',
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
  footer: {
    marginTop: 'auto',
    marginBottom: 20,
    gap: 12,
  },
  continueButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  continueButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  restoreButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  restoreText: {
    fontSize: 14,
    color: '#007AFF',
  },
  link: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  cancelText: {
    fontSize: 14,
  },
});