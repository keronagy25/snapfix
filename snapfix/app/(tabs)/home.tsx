import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Image,
  FlatList,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const HomeScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    { id: '1', name: 'All', icon: 'apps' },
    { id: '2', name: 'Plumbing', icon: 'plumbing' },
    { id: '3', name: 'Electrical', icon: 'electrical-services' },
    { id: '4', name: 'Carpentry', icon: 'handyman' },
    { id: '5', name: 'Painting', icon: 'format-paint' },
    { id: '6', name: 'Cleaning', icon: 'cleaning-services' },
  ];

  const featuredServices = [
    {
      id: '1',
      title: 'Emergency Plumbing',
      provider: 'John\'s Plumbing',
      rating: 4.8,
      reviews: 128,
      price: '$80',
      image: 'https://via.placeholder.com/300x200',
    },
    {
      id: '2',
      title: 'Electrical Repair',
      provider: 'Spark Electric',
      rating: 4.9,
      reviews: 256,
      price: '$95',
      image: 'https://via.placeholder.com/300x200',
    },
    {
      id: '3',
      title: 'Furniture Assembly',
      provider: 'Handy Pros',
      rating: 4.7,
      reviews: 89,
      price: '$65',
      image: 'https://via.placeholder.com/300x200',
    },
  ];

  const recentBookings = [
    {
      id: '1',
      service: 'AC Repair',
      date: '2024-01-15',
      status: 'Completed',
      provider: 'Cool Tech',
    },
    {
      id: '2',
      service: 'Plumbing',
      date: '2024-01-20',
      status: 'Scheduled',
      provider: 'Pipe Masters',
    },
  ];

  const CategoryItem = ({ category, onPress, isSelected }: any) => (
    <TouchableOpacity 
      style={[styles.categoryItem, isSelected && styles.categoryItemSelected]}
      onPress={() => onPress(category.name)}
    >
      <MaterialIcons 
        name={category.icon} 
        size={24} 
        color={isSelected ? '#1e3b8a' : '#64748B'} 
      />
      <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );

  const ServiceCard = ({ service }: any) => (
    <TouchableOpacity style={styles.serviceCard}>
      <View style={styles.serviceImagePlaceholder}>
        <MaterialIcons name="construction" size={40} color="#CBD5E1" />
      </View>
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.serviceGradient}
      />
      <View style={styles.serviceInfo}>
        <View style={styles.serviceHeader}>
          <Text style={styles.serviceTitle}>{service.title}</Text>
          <View style={styles.ratingContainer}>
            <MaterialIcons name="star" size={16} color="#FBBF24" />
            <Text style={styles.ratingText}>{service.rating}</Text>
          </View>
        </View>
        <Text style={styles.serviceProvider}>{service.provider}</Text>
        <View style={styles.serviceFooter}>
          <Text style={styles.servicePrice}>{service.price}</Text>
          <Text style={styles.serviceReviews}>({service.reviews} reviews)</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const BookingItem = ({ booking }: any) => (
    <View style={styles.bookingItem}>
      <View style={styles.bookingLeft}>
        <MaterialIcons 
          name={booking.status === 'Completed' ? 'check-circle' : 'schedule'} 
          size={24} 
          color={booking.status === 'Completed' ? '#10B981' : '#F59E0B'} 
        />
        <View style={styles.bookingDetails}>
          <Text style={styles.bookingService}>{booking.service}</Text>
          <Text style={styles.bookingProvider}>{booking.provider}</Text>
        </View>
      </View>
      <View style={styles.bookingRight}>
        <Text style={styles.bookingDate}>{booking.date}</Text>
        <View style={[
          styles.statusBadge,
          { backgroundColor: booking.status === 'Completed' ? '#D1FAE5' : '#FEF3C7' }
        ]}>
          <Text style={[
            styles.statusText,
            { color: booking.status === 'Completed' ? '#10B981' : '#F59E0B' }
          ]}>
            {booking.status}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <MaterialIcons name="construction" size={24} color="white" />
            </View>
            <Text style={styles.logoText}>SnapFix</Text>
          </View>
          
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <MaterialIcons name="notifications-none" size={24} color="#334155" />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <MaterialIcons name="chat-bubble-outline" size={24} color="#334155" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Welcome Message */}
        <View style={styles.welcomeSection}>
          <Text style={styles.greeting}>Hello, Ahmed! 👋</Text>
          <Text style={styles.welcomeText}>What service do you need today?</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <MaterialIcons name="search" size={24} color="#94A3B8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for services..."
            placeholderTextColor="#94A3B8"
          />
          <TouchableOpacity style={styles.filterButton}>
            <MaterialIcons name="tune" size={24} color="#1e3b8a" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Categories */}
        <View style={styles.categoriesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map((category) => (
              <CategoryItem
                key={category.id}
                category={category}
                isSelected={selectedCategory === category.name}
                onPress={setSelectedCategory}
              />
            ))}
          </ScrollView>
        </View>

        {/* Featured Services */}
        <View style={styles.featuredSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Services</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredContainer}
          >
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </ScrollView>
        </View>

        {/* Recent Bookings */}
        <View style={styles.bookingsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Bookings</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {recentBookings.map((booking) => (
            <BookingItem key={booking.id} booking={booking} />
          ))}
        </View>

        {/* Promo Banner */}
        <LinearGradient
          colors={['#1e3b8a', '#2d4a9e']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.promoBanner}
        >
          <View style={styles.promoContent}>
            <Text style={styles.promoTitle}>First Service 20% Off!</Text>
            <Text style={styles.promoSubtitle}>Use code: SNAPFIX20</Text>
            <TouchableOpacity style={styles.promoButton}>
              <Text style={styles.promoButtonText}>Book Now</Text>
            </TouchableOpacity>
          </View>
          <MaterialIcons name="local-offer" size={80} color="rgba(255,255,255,0.2)" />
        </LinearGradient>

        {/* Bottom Padding */}
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoIcon: {
    backgroundColor: '#1e3b8a',
    padding: 8,
    borderRadius: 8,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1e3b8a',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  iconButton: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  welcomeSection: {
    marginBottom: 16,
  },
  greeting: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 4,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#0F172A',
  },
  filterButton: {
    padding: 8,
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  categoriesSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e3b8a',
  },
  categoriesContainer: {
    gap: 12,
  },
  categoryItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginRight: 12,
    minWidth: 80,
  },
  categoryItemSelected: {
    backgroundColor: '#EFF6FF',
    borderColor: '#1e3b8a',
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 4,
  },
  categoryTextSelected: {
    color: '#1e3b8a',
  },
  featuredSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  featuredContainer: {
    gap: 16,
  },
  serviceCard: {
    width: 280,
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 16,
    position: 'relative',
  },
  serviceImagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
  },
  serviceInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  serviceProvider: {
    fontSize: 12,
    color: '#E2E8F0',
    marginBottom: 4,
  },
  serviceFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  servicePrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  serviceReviews: {
    fontSize: 12,
    color: '#E2E8F0',
  },
  bookingsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  bookingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  bookingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bookingDetails: {
    gap: 4,
  },
  bookingService: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
  bookingProvider: {
    fontSize: 12,
    color: '#64748B',
  },
  bookingRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  bookingDate: {
    fontSize: 12,
    color: '#64748B',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  promoBanner: {
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  promoContent: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  promoSubtitle: {
    fontSize: 14,
    color: '#E2E8F0',
    marginBottom: 12,
  },
  promoButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  promoButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e3b8a',
  },
});

export default HomeScreen;