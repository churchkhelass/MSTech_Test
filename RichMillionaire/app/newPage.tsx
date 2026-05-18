// newPage.tsx

import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function NewPage() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/beach.jpeg')}
          style={styles.beachImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Выберите идеальную подписку</ThemedText>
      </ThemedView>

      {/* Текст с преимуществами подписки */}
      <ThemedView style={styles.textContainer}>
        <ThemedText style={styles.description}>
          🌊 Получите максимум удовольствия от отдыха на пляже с нашей премиум-подпиской!
        </ThemedText>
        <ThemedText style={styles.description}>
          🏖️ Ранний доступ к лучшим шезлонгам, бесплатные коктейли и скидки до 50% на пляжные 
          развлечения — это лишь малая часть того, что вас ждёт.
        </ThemedText>
        <ThemedText style={styles.description}>
          🍹 Присоединяйтесь к сообществу любителей пляжного отдыха и получайте уникальные 
          предложения каждый месяц.
        </ThemedText>
        <ThemedText style={styles.description}>
          ✨ Оформите подписку сегодня и получите первую неделю бесплатно!
        </ThemedText>
      </ThemedView>

      {/* Кнопка для вызова модального окна подписки */}
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal" >
            <ThemedText style={styles.buttonText}>Оформить подписку</ThemedText>
        </Link>
      </ThemedView>

      {/* Дополнительная информация */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText style={styles.noteText}>
          Нажмите на кнопку выше, чтобы просмотреть доступные тарифы и выбрать подходящий.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  beachImage: {
    height: 250,
    width: '100%',
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  textContainer: {
    gap: 12,
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  description: {
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'left',
    color: '#2c3e50',
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  noteText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#7f8c8d',
    marginTop: 8,
  },
});