import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const UserTypeScreen = () => {
  const router = useRouter();

  const handleSelectCustomer = () => {
    router.push('/auth/register');
  };

  const handleSelectProvider = () => {
    router.push('/auth/provider-register');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Back Button */}
      <TouchableOpacity onPress={handleBack} style={styles.backButton}>
        <MaterialIcons name="arrow-back" size={24} color="#1e3b8a" />
      </TouchableOpacity>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <MaterialIcons name="construction" size={32} color="white" />
            </View>
            <Text style={styles.logoText}>SnapFix</Text>
          </View>
          
          <Text style={styles.title}>Join as a</Text>
          <Text style={styles.subtitle}>Choose how you want to use SnapFix</Text>
        </View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {/* Customer Option */}
          <TouchableOpacity
            style={styles.optionCard}
            onPress={handleSelectCustomer}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#F8FAFC', '#F1F5F9']}
              style={styles.optionGradient}
            >
              <View style={[styles.iconContainer, { backgroundColor: '#E6F0FF' }]}>
                <MaterialIcons name="person" size={40} color="#1e3b8a" />
              </View>
              <Text style={styles.optionTitle}>Customer</Text>
              <Text style={styles.optionDescription}>
                Find trusted professionals for your home needs
              </Text>
              
              <View style={styles.featureList}>
                <View style={styles.featureItem}>
                  <MaterialIcons name="check-circle" size={16} color="#10B981" />
                  <Text style={styles.featureText}>Browse services</Text>
                </View>
                <View style={styles.featureItem}>
                  <MaterialIcons name="check-circle" size={16} color="#10B981" />
                  <Text style={styles.featureText}>Compare professionals</Text>
                </View>
                <View style={styles.featureItem}>
                  <MaterialIcons name="check-circle" size={16} color="#10B981" />
                  <Text style={styles.featureText}>Book appointments</Text>
                </View>
                <View style={styles.featureItem}>
                  <MaterialIcons name="check-circle" size={16} color="#10B981" />
                  <Text style={styles.featureText}>Secure payments</Text>
                </View>
              </View>

              <View style={styles.selectButton}>
                <Text style={styles.selectButtonText}>Join as Customer</Text>
                <MaterialIcons name="arrow-forward" size={20} color="#1e3b8a" />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Provider Option */}
          <TouchableOpacity
            style={styles.optionCard}
            onPress={handleSelectProvider}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#F8FAFC', '#F1F5F9']}
              style={styles.optionGradient}
            >
              <View style={[styles.iconContainer, { backgroundColor: '#E6F7FF' }]}>
                <MaterialIcons name="handyman" size={40} color="#0891B2" />
              </View>
              <Text style={styles.optionTitle}>Service Provider</Text>
              <Text style={styles.optionDescription}>
                Grow your business and find new customers
              </Text>
              
              <View style={styles.featureList}>
                <View style={styles.featureItem}>
                  <MaterialIcons name="check-circle" size={16} color="#0891B2" />
                  <Text style={styles.featureText}>List your services</Text>
                </View>
                <View style={styles.featureItem}>
                  <MaterialIcons name="check-circle" size={16} color="#0891B2" />
                  <Text style={styles.featureText}>Get verified</Text>
                </View>
                <View style={styles.featureItem}>
                  <MaterialIcons name="check-circle" size={16} color="#0891B2" />
                  <Text style={styles.featureText}>Receive job requests</Text>
                </View>
                <View style={styles.featureItem}>
                  <MaterialIcons name="check-circle" size={16} color="#0891B2" />
                  <Text style={styles.featureText}>Get paid securely</Text>
                </View>
              </View>

              <View style={[styles.selectButton, { borderColor: '#0891B2' }]}>
                <Text style={[styles.selectButtonText, { color: '#0891B2' }]}>
                  Join as Provider
                </Text>
                <MaterialIcons name="arrow-forward" size={20} color="#0891B2" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Already have an account?{' '}
            <Text onPress={() => router.push('/auth/login')} style={styles.footerLink}>
              Sign In
            </Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 100,
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  logoIcon: {
    backgroundColor: '#1e3b8a',
    padding: 10,
    borderRadius: 10,
  },
  logoText: {
    color: '#1e3b8a',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
  },
  optionsContainer: {
    gap: 16,
    marginBottom: 24,
  },
  optionCard: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    width: '100%',
  },
  optionGradient: {
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 20,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  optionDescription: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 18,
    paddingHorizontal: 10,
  },
  featureList: {
    width: '100%',
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  featureText: {
    fontSize: 13,
    color: '#334155',
    flex: 1,
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: '#1e3b8a',
    borderRadius: 25,
    width: '100%',
  },
  selectButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e3b8a',
  },
  footer: {
    alignItems: 'center',
    marginTop: 8,
  },
  footerText: {
    fontSize: 14,
    color: '#64748B',
  },
  footerLink: {
    color: '#1e3b8a',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});

export default UserTypeScreen;