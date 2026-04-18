import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function TicketCard({ item, onPress }) {
  // Choose an icon based on title (or randomly if not matched)
  let iconName = 'ticket';
  if (item.title.toLowerCase().includes('movie') || item.title.toLowerCase().includes('avenger')) iconName = 'movie-open';
  else if (item.title.toLowerCase().includes('concert')) iconName = 'music';
  else if (item.title.toLowerCase().includes('bus')) iconName = 'bus';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.cardContainer}>
      <LinearGradient
        colors={['#1c1c1e', '#2c2c2e']}
        start={[0, 0]}
        end={[1, 1]}
        style={styles.card}
      >
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name={iconName} size={32} color="#00e5ff" />
        </View>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>Tap to view details</Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.priceText}>Rs {item.price}</Text>
        </View>
        {/* Decorative ticket cutouts */}
        <View style={[styles.cutout, styles.cutoutTop]} />
        <View style={[styles.cutout, styles.cutoutBottom]} />
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 20,
    shadowColor: '#00e5ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#3a3a3c',
    position: 'relative',
    overflow: 'hidden',
  },
  iconContainer: {
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    padding: 12,
    borderRadius: 12,
    marginRight: 16,
  },
  contentContainer: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    color: '#9e9e9e',
    fontSize: 14,
  },
  priceContainer: {
    backgroundColor: 'rgba(255, 64, 129, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 64, 129, 0.4)',
  },
  priceText: {
    color: '#ff4081',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cutout: {
    position: 'absolute',
    width: 24,
    height: 24,
    backgroundColor: '#0a0a0a',
    borderRadius: 12,
  },
  cutoutTop: {
    top: -12,
    right: 80,
  },
  cutoutBottom: {
    bottom: -12,
    right: 80,
  },
});
