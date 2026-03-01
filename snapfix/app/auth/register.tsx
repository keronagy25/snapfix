import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const RegisterScreen = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    countryCode: '+1',
  });

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleRegister = () => {
    console.log('Register with:', formData);
    router.push('/auth/otp');
  };

  const handleLogin = () => {
    router.push('/auth/login');
  };

  const InputField = ({ 
    label, 
    icon, 
    placeholder, 
    value, 
    onChangeText,
    secureTextEntry,
    keyboardType = 'default',
    rightIcon,
    onRightIconPress,
  }: any) => (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <View style={styles.inputIcon}>
          <MaterialIcons name={icon} size={20} color="#9CA3AF" />
        </View>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry && !showPassword}
          keyboardType={keyboardType}
        />
        {rightIcon && (
          <TouchableOpacity 
            onPress={onRightIconPress}
            style={styles.inputRightIcon}
          >
            <MaterialIcons name={rightIcon} size={20} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >

        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <View style={styles.logoIcon}>
                <MaterialIcons name="construction" size={24} color="white" />
              </View>
              <Text style={styles.logoText}>SnapFix</Text>
            </View>
            
            <View>
              <Text style={styles.title}>Create Account</Text>
              <View style={styles.titleUnderline} />
            </View>
            
            <Text style={styles.subtitle}>
              Join our community of service pros and homeowners.
            </Text>
          </View>

          {/* Registration Form */}
          <View style={styles.form}>
            {/* Full Name */}
            <InputField
              label="Full Name"
              icon="person"
              placeholder="John Doe"
              value={formData.fullName}
              onChangeText={(text: string) => updateFormData('fullName', text)}
            />

            {/* Email Address */}
            <InputField
              label="Email Address"
              icon="mail"
              placeholder="john@example.com"
              value={formData.email}
              onChangeText={(text: string) => updateFormData('email', text)}
              keyboardType="email-address"
            />

            {/* Phone Number */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Phone Number</Text>
              <View style={styles.phoneContainer}>
                <Pressable style={styles.countryCode}>
                  <Text style={styles.countryCodeText}>{formData.countryCode}</Text>
                  <MaterialIcons name="expand-more" size={18} color="#9CA3AF" />
                </Pressable>
                
                <TextInput
                  style={styles.phoneInput}
                  placeholder="(555) 000-0000"
                  placeholderTextColor="#9CA3AF"
                  value={formData.phone}
                  onChangeText={(text) => updateFormData('phone', text)}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Password */}
            <InputField
              label="Password"
              icon="lock"
              placeholder="••••••••"
              value={formData.password}
              onChangeText={(text) => updateFormData('password', text)}
              secureTextEntry={true}
              rightIcon={showPassword ? "visibility" : "visibility-off"}
              onRightIconPress={() => setShowPassword(!showPassword)}
            />

            {/* Legal Terms */}
            <Text style={styles.legalText}>
              By signing up, you agree to our{' '}
              <Text style={styles.legalLink} onPress={() => {}}>
                Terms of Service
              </Text>{' '}
              and{' '}
              <Text style={styles.legalLink} onPress={() => {}}>
                Privacy Policy
              </Text>.
            </Text>

            {/* Action Button */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                onPress={handleRegister}
                activeOpacity={0.9}
                style={styles.buttonShadow}
              >
                <LinearGradient
                  colors={['#1e3b8a', '#2d4a9e']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.button}
                >
                  <Text style={styles.buttonText}>Create Account</Text>
                  <MaterialIcons name="arrow-forward" size={20} color="white" />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Already have an account?{' '}
            <Text onPress={handleLogin} style={styles.footerLink}>
              Login
            </Text>
          </Text>
        </View>

        {/* Home Indicator */}
        <View style={styles.homeIndicator}>
          <View style={styles.homeIndicatorBar} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardView: {
    flex: 1,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: 8,
    paddingBottom: 8,
  },
  statusBarText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  statusBarIcons: {
    flexDirection: 'row',
    gap: 6,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 32,
    paddingTop: 32,
    paddingBottom: 16,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  logoIcon: {
    backgroundColor: '#1e3b8a',
    padding: 8,
    borderRadius: 8,
  },
  logoText: {
    color: '#1e3b8a',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#111827',
    lineHeight: 36,
  },
  titleUnderline: {
    height: 4,
    width: 32,
    backgroundColor: '#22d3ee',
    marginTop: 8,
    borderRadius: 2,
  },
  subtitle: {
    color: '#6B7280',
    marginTop: 12,
    fontSize: 14,
    fontWeight: '500',
  },
  form: {
    paddingHorizontal: 32,
    flex: 1,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#374151',
    marginLeft: 4,
    marginBottom: 6,
  },
  inputWrapper: {
    position: 'relative',
  },
  inputIcon: {
    position: 'absolute',
    left: 16,
    top: 14,
    zIndex: 10,
  },
  input: {
    width: '100%',
    paddingLeft: 44,
    paddingRight: 48,
    paddingVertical: 14,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    color: '#111827',
    fontSize: 16,
  },
  inputRightIcon: {
    position: 'absolute',
    right: 16,
    top: 14,
  },
  phoneContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    minWidth: 85,
  },
  countryCodeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    color: '#111827',
    fontSize: 16,
  },
  legalText: {
    fontSize: 11,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  legalLink: {
    color: '#1e3b8a',
    fontWeight: 'bold',
  },
  buttonContainer: {
    paddingTop: 8,
  },
  buttonShadow: {
    shadowColor: '#1e3b8a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 25,
    elevation: 5,
  },
  button: {
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 12,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer: {
    padding: 32,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#F9FAFB',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '500',
    color: '#4B5563',
  },
  footerLink: {
    color: '#1e3b8a',
    fontWeight: '800',
  },
  homeIndicator: {
    alignItems: 'center',
    paddingBottom: 8,
  },
  homeIndicatorBar: {
    width: 128,
    height: 6,
    backgroundColor: '#D1D5DB',
    borderRadius: 3,
  },
});

export default RegisterScreen;