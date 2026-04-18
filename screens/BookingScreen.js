import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, ScrollView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { saveBooking } from '../database/sqlite';

export default function BookingScreen({ route, navigation }) {
  const { item } = route.params;
  const [seats, setSeats] = useState(1);
  const taxRate = 0.18; // 18% tax
  
  const subtotal = item.price * seats;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const handleBooking = async () => {
    await saveBooking(item.title, seats, total);
    if (Platform.OS === 'web') {
      window.alert(`Booking Confirmed! Enjoy your experience at ${item.title}`);
      navigation.goBack();
    } else {
      Alert.alert(
        'Booking Confirmed!', 
        `Enjoy your experience at ${item.title}`,
        [{ text: 'Great', onPress: () => navigation.goBack() }]
      );
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#121212', '#0a0a0a']} style={StyleSheet.absoluteFillObject} />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Ticket Header */}
        <View style={styles.headerCard}>
          <View style={styles.titleRow}>
            <MaterialCommunityIcons name="ticket-confirmation" size={36} color="#00e5ff" />
            <Text style={styles.title}>{item.title}</Text>
          </View>
          <Text style={styles.basePrice}>Base Price: Rs {item.price} per seat</Text>
        </View>

        {/* Seat Selection */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Select Seats</Text>
          <View style={styles.stepperContainer}>
            <TouchableOpacity 
              style={styles.stepperButton} 
              onPress={() => setSeats(Math.max(1, seats - 1))}
              disabled={seats <= 1}
            >
              <MaterialCommunityIcons name="minus" size={24} color={seats <= 1 ? '#555' : '#fff'} />
            </TouchableOpacity>
            
            <Text style={styles.seatsCount}>{seats}</Text>
            
            <TouchableOpacity 
              style={styles.stepperButton} 
              onPress={() => setSeats(seats + 1)}
            >
              <MaterialCommunityIcons name="plus" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Subtotal ({seats} seats)</Text>
            <Text style={styles.summaryValue}>Rs {subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Taxes & Fees (18%)</Text>
            <Text style={styles.summaryValue}>Rs {tax.toFixed(2)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalText}>Total Amount</Text>
            <Text style={styles.totalValue}>Rs {total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Checkout Button */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={handleBooking} activeOpacity={0.8} style={{ width: '100%' }}>
          <LinearGradient
            colors={['#ff4081', '#f50057']}
            start={[0, 0]}
            end={[1, 0]}
            style={styles.checkoutButton}
          >
            <Text style={styles.checkoutButtonText}>Confirm Booking</Text>
            <MaterialCommunityIcons name="arrow-right-bold-circle-outline" size={24} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  headerCard: {
    backgroundColor: '#1c1c1e',
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#3a3a3c',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    marginLeft: 12,
    flexShrink: 1,
  },
  basePrice: { color: '#00e5ff', fontSize: 16, fontWeight: '600' },
  card: {
    backgroundColor: '#1c1c1e',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#3a3a3c',
  },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0a0a0a',
    borderRadius: 12,
    padding: 8,
  },
  stepperButton: {
    backgroundColor: '#2c2c2e',
    padding: 12,
    borderRadius: 8,
  },
  seatsCount: { color: '#00e5ff', fontSize: 24, fontWeight: 'bold' },
  summaryCard: {
    backgroundColor: 'rgba(255, 64, 129, 0.05)',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 64, 129, 0.2)',
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryText: { color: '#bbb', fontSize: 16 },
  summaryValue: { color: '#fff', fontSize: 16, fontWeight: '600' },
  divider: { height: 1, backgroundColor: 'rgba(255, 255, 255, 0.1)', marginVertical: 12 },
  totalText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  totalValue: { color: '#ff4081', fontSize: 20, fontWeight: '900' },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#121212',
    borderTopWidth: 1,
    borderTopColor: '#272729',
  },
  checkoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  checkoutButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
