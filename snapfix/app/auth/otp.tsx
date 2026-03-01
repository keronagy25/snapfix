import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

const OTPScreen = () => {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState(['', '', '', '']);
  const [showOTP, setShowOTP] = useState(false);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  
  const inputRefs = useRef<Array<TextInput | null>>([]);

  // Timer for resend code
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (showOTP && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [showOTP, timer]);

  const handleSendCode = () => {
    if (!phoneNumber) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }
    console.log('Sending code to:', phoneNumber);
    setShowOTP(true);
    setTimer(30);
    setCanResend(false);
  };

  const handleResendCode = () => {
    if (!canResend) return;
    console.log('Resending code to:', phoneNumber);
    setTimer(30);
    setCanResend(false);
    // Reset OTP inputs
    setOtpCode(['', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otpCode];
    newOtp[index] = text;
    setOtpCode(newOtp);

    // Auto-focus next input
    if (text && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyPress = (e: any, index: number) => {
    // Handle backspace to focus previous input
    if (e.nativeEvent.key === 'Backspace' && !otpCode[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = () => {
    const code = otpCode.join('');
    if (code.length !== 4) {
      Alert.alert('Error', 'Please enter the 4-digit code');
      return;
    }
    console.log('Verifying OTP:', code);
    // Navigate to main app or complete registration
    router.replace('/(tabs)');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        {/* Background Decorations */}
        <View style={styles.bgDecoration}>
          <View style={styles.bgBlur1} />
          <View style={styles.bgBlur2} />
        </View>

        {/* Back Button */}
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="#1e3b8a" />
        </TouchableOpacity>

        <View style={styles.content}>
          {/* Illustration */}
          <View style={styles.illustrationContainer}>
            <View style={styles.illustration}>
              <View style={styles.illustrationRing} />
              <MaterialIcons 
                name="shield-lock" 
                size={60} 
                color="#06b6d4" 
              />
            </View>
          </View>

          {/* Welcome Message */}
          <View style={styles.welcomeContainer}>
            <Text style={styles.title}>
              Welcome to <Text style={styles.titleHighlight}>SnapFix</Text>
            </Text>
            <Text style={styles.subtitle}>
              Enter your phone number to receive a secure verification code.
            </Text>
          </View>

          {/* Phone Input */}
          <View style={styles.phoneContainer}>
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.phoneInputContainer}>
              <View style={styles.countryCode}>
                <Text style={styles.flag}>🇺🇸</Text>
                <Text style={styles.countryCodeText}>+1</Text>
                <MaterialIcons name="keyboard-arrow-down" size={20} color="#9CA3AF" />
              </View>
              <TextInput
                style={styles.phoneInput}
                placeholder="(555) 000-0000"
                placeholderTextColor="#9CA3AF"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                editable={!showOTP}
              />
            </View>
          </View>

          {/* Send Code Button */}
          {!showOTP && (
            <TouchableOpacity
              onPress={handleSendCode}
              style={styles.sendButton}
            >
              <Text style={styles.sendButtonText}>Send Code</Text>
            </TouchableOpacity>
          )}

          {/* OTP Section */}
          {showOTP && (
            <View style={styles.otpSection}>
              <View style={styles.otpHeader}>
                <Text style={styles.otpLabel}>Verification Code</Text>
                <TouchableOpacity 
                  onPress={handleResendCode}
                  disabled={!canResend}
                >
                  <Text style={[
                    styles.resendText,
                    !canResend && styles.resendDisabled
                  ]}>
                    Resend {!canResend && `(${timer}s)`}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.otpContainer}>
                {otpCode.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(ref) => inputRefs.current[index] = ref}
                    style={styles.otpInput}
                    value={digit}
                    onChangeText={(text) => handleOtpChange(text, index)}
                    onKeyPress={(e) => handleOtpKeyPress(e, index)}
                    keyboardType="number-pad"
                    maxLength={1}
                    selectTextOnFocus
                  />
                ))}
              </View>

              <Text style={styles.otpMessage}>
                We've sent a 4-digit code to <Text style={styles.phoneHighlight}>{phoneNumber || '+1 555-0123'}</Text>
              </Text>

              <TouchableOpacity
                onPress={handleVerifyOTP}
                style={styles.verifyButton}
              >
                <Text style={styles.verifyButtonText}>Verify Code</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              By continuing, you agree to our{'\n'}
              <Text style={styles.footerLink} onPress={() => {}}>
                Terms of Service
              </Text>{' '}
              &{' '}
              <Text style={styles.footerLink} onPress={() => {}}>
                Privacy Policy
              </Text>
            </Text>
          </View>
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
  bgDecoration: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
    opacity: 0.2,
  },
  bgBlur1: {
    position: 'absolute',
    top: -96,
    left: -96,
    width: 384,
    height: 384,
    backgroundColor: '#1e3b8a',
    borderRadius: 192,
    opacity: 0.2,
  },
  bgBlur2: {
    position: 'absolute',
    bottom: -96,
    right: -96,
    width: 384,
    height: 384,
    backgroundColor: '#06b6d4',
    borderRadius: 192,
    opacity: 0.2,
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
  backButton: {
    marginLeft: 16,
    padding: 8,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    paddingBottom: 40,
  },
  illustrationContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  illustration: {
    width: 128,
    height: 128,
    backgroundColor: '#F0F3FA',
    borderRadius: 64,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  illustrationRing: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 2,
    borderColor: '#06b6d4',
    borderRadius: 64,
    borderStyle: 'dashed',
    opacity: 0.3,
  },
  welcomeContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 36,
    marginBottom: 8,
  },
  titleHighlight: {
    color: '#1e3b8a',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
    lineHeight: 20,
  },
  phoneContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 8,
    marginLeft: 4,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#F1F5F9',
    borderRadius: 12,
    height: 56,
    paddingHorizontal: 16,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingRight: 16,
    borderRightWidth: 1,
    borderRightColor: '#E2E8F0',
  },
  flag: {
    fontSize: 20,
  },
  countryCodeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
  },
  phoneInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#0F172A',
  },
  sendButton: {
    height: 56,
    backgroundColor: '#1e3b8a',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1e3b8a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  sendButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  otpSection: {
    marginTop: 48,
    paddingTop: 32,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  otpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  otpLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
  },
  resendText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#06b6d4',
  },
  resendDisabled: {
    color: '#9CA3AF',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24,
  },
  otpInput: {
    width: 64,
    height: 64,
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#F1F5F9',
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  otpMessage: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 24,
  },
  phoneHighlight: {
    color: '#334155',
    fontWeight: '600',
  },
  verifyButton: {
    height: 56,
    backgroundColor: '#06b6d4',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#06b6d4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  verifyButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 20,
  },
  footerText: {
    fontSize: 10,
    color: '#94A3B8',
    textAlign: 'center',
    letterSpacing: 0.5,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  footerLink: {
    color: '#1e3b8a',
    fontWeight: 'bold',
  },
  homeIndicator: {
    alignItems: 'center',
    paddingBottom: 8,
  },
  homeIndicatorBar: {
    width: 128,
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
  },
});

export default OTPScreen;