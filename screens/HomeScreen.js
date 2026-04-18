import React from 'react';
import { View, FlatList, Text, StyleSheet, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import TicketCard from '../components/TicketCard';

const data = [
  { id: 1, title: 'Avengers: Endgame', price: 1200 },
  { id: 2, title: 'Coldplay Concert', price: 2500 },
  { id: 3, title: 'City Bus Ticket', price: 1800 },
  { id: 4, title: 'Standup Comedy', price: 1500 },
  { id: 5, title: 'Jazz Night', price: 900 }
];

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Background Gradient */}
      <LinearGradient
        colors={['#0a0a0a', '#121212']}
        style={StyleSheet.absoluteFillObject}
      />
      
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome back,</Text>
        <Text style={styles.headline}>Discover Amazing</Text>
        <Text style={styles.headlineHighlight}>Events</Text>
      </View>

      <FlatList 
        data={data} 
        keyExtractor={i => String(i.id)} 
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TicketCard 
            item={item} 
            onPress={() => navigation.navigate('Booking', { item })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    padding: 24,
    paddingTop: 40,
  },
  greeting: {
    color: '#9e9e9e',
    fontSize: 16,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  headline: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: '800',
  },
  headlineHighlight: {
    color: '#00e5ff',
    fontSize: 36,
    fontWeight: '900',
    textShadowColor: 'rgba(0, 229, 255, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    marginBottom: 10,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  }
});
