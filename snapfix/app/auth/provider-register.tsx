import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';
import { ProviderData, Certificate } from '../../types/provider';

const ProviderRegisterScreen = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState<ProviderData>({
    // Step 1: Basic Info
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    
    // Step 2: Professional Info
    professionalTitle: '',
    experienceYears: 0,
    serviceCategories: [],
    bio: '',
    
    // Step 3: Official Documents
    nationalId: {
      number: '',
      frontImage: null,
      backImage: null,
    },
    
    // Step 4: Certifications
    certificates: [],
    
    // Step 5: Location & Availability
    city: '',
    areasOfService: [],
    workingHours: {
      days: [],
      from: '09:00',
      to: '17:00',
    },
    
    // Step 6: Portfolio
    portfolioImages: [],
    
    // Bank Info (optional)
    bankAccount: undefined,
    
    // Account Status
    verificationStatus: 'pending',
    rating: 0,
    completedJobs: 0,
  });

  // Mock data - replace with API calls
  const serviceCategories = [
    { id: '1', name: 'Plumbing', icon: 'plumbing' },
    { id: '2', name: 'Electrical', icon: 'electrical-services' },
    { id: '3', name: 'Carpentry', icon: 'handyman' },
    { id: '4', name: 'Painting', icon: 'format-paint' },
    { id: '5', name: 'HVAC', icon: 'ac-unit' },
    { id: '6', name: 'Cleaning', icon: 'cleaning-services' },
    { id: '7', name: 'Moving', icon: 'local-moving' },
    { id: '8', name: 'Gardening', icon: 'yard' },
    { id: '9', name: 'Appliance Repair', icon: 'precision-manufacturing' },
    { id: '10', name: 'Smart Home', icon: 'smart-home' },
  ];

  const cities = [
    { id: '1', name: 'Cairo', areas: ['Downtown', 'Zamalek', 'Maadi', 'Heliopolis', 'Nasr City'] },
    { id: '2', name: 'Giza', areas: ['Dokki', 'Mohandessin', 'Haram', 'Sheikh Zayed', '6th October'] },
    { id: '3', name: 'Alexandria', areas: ['Montazah', 'Sidi Gaber', 'Smouha', 'Miami', 'Stanley'] },
  ];

  const daysOfWeek = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ];

  const updateFormData = <K extends keyof ProviderData>(key: K, value: ProviderData[K]) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const pickImage = async (type: 'front' | 'back' | 'certificate' | 'portfolio') => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission Needed', 'Please allow access to your photo library');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      if (type === 'front') {
        setFormData({
          ...formData,
          nationalId: { ...formData.nationalId, frontImage: result.assets[0].uri }
        });
      } else if (type === 'back') {
        setFormData({
          ...formData,
          nationalId: { ...formData.nationalId, backImage: result.assets[0].uri }
        });
      } else if (type === 'certificate') {
        const newCertificate: Certificate = {
          name: '',
          file: result.assets[0].uri,
          issuedBy: '',
          year: new Date().getFullYear(),
        };
        setFormData({
          ...formData,
          certificates: [...formData.certificates, newCertificate]
        });
      } else if (type === 'portfolio') {
        setFormData({
          ...formData,
          portfolioImages: [...formData.portfolioImages, result.assets[0].uri]
        });
      }
    }
  };

  const toggleCategory = (categoryName: string) => {
    const newCategories = formData.serviceCategories.includes(categoryName)
      ? formData.serviceCategories.filter(c => c !== categoryName)
      : [...formData.serviceCategories, categoryName];
    setFormData({ ...formData, serviceCategories: newCategories });
  };

  const toggleArea = (area: string) => {
    const newAreas = formData.areasOfService.includes(area)
      ? formData.areasOfService.filter(a => a !== area)
      : [...formData.areasOfService, area];
    setFormData({ ...formData, areasOfService: newAreas });
  };

  const toggleDay = (day: string) => {
    const newDays = formData.workingHours.days.includes(day)
      ? formData.workingHours.days.filter(d => d !== day)
      : [...formData.workingHours.days, day];
    setFormData({
      ...formData,
      workingHours: { ...formData.workingHours, days: newDays }
    });
  };

  const updateCertificate = (index: number, field: keyof Certificate, value: string | number) => {
    const updatedCertificates = [...formData.certificates];
    updatedCertificates[index] = { ...updatedCertificates[index], [field]: value };
    setFormData({ ...formData, certificates: updatedCertificates });
  };

  const removeCertificate = (index: number) => {
    const updatedCertificates = formData.certificates.filter((_, i) => i !== index);
    setFormData({ ...formData, certificates: updatedCertificates });
  };

  const removePortfolioImage = (index: number) => {
    const updatedImages = formData.portfolioImages.filter((_, i) => i !== index);
    setFormData({ ...formData, portfolioImages: updatedImages });
  };

  const validateStep = (): boolean => {
    switch (currentStep) {
      case 1:
        if (!formData.fullName || !formData.email || !formData.phone || !formData.password) {
          Alert.alert('Error', 'Please fill all required fields');
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          Alert.alert('Error', 'Passwords do not match');
          return false;
        }
        if (formData.password.length < 6) {
          Alert.alert('Error', 'Password must be at least 6 characters');
          return false;
        }
        break;

      case 2:
        if (!formData.professionalTitle || !formData.experienceYears || !formData.bio) {
          Alert.alert('Error', 'Please fill all professional information');
          return false;
        }
        if (formData.serviceCategories.length === 0) {
          Alert.alert('Error', 'Please select at least one service category');
          return false;
        }
        break;

      case 3:
        if (!formData.nationalId.number) {
          Alert.alert('Error', 'Please enter your National ID number');
          return false;
        }
        if (!formData.nationalId.frontImage || !formData.nationalId.backImage) {
          Alert.alert('Error', 'Please upload both sides of your National ID');
          return false;
        }
        break;

      case 5:
        if (!formData.city) {
          Alert.alert('Error', 'Please select your city');
          return false;
        }
        if (formData.areasOfService.length === 0) {
          Alert.alert('Error', 'Please select at least one service area');
          return false;
        }
        if (formData.workingHours.days.length === 0) {
          Alert.alert('Error', 'Please select your working days');
          return false;
        }
        break;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (currentStep < 6) {
        setCurrentStep(currentStep + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Provider Registration Data:', formData);
      
      Alert.alert(
        'Application Submitted!',
        'Thank you for registering as a provider. We will review your information and contact you within 2-3 business days.',
        [
          {
            text: 'OK',
            onPress: () => router.replace('/auth/login')
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {[1, 2, 3, 4, 5, 6].map((step) => (
        <View key={step} style={styles.stepItem}>
          <View style={[
            styles.stepCircle,
            currentStep >= step && styles.stepCircleActive
          ]}>
            <Text style={[
              styles.stepCircleText,
              currentStep >= step && styles.stepCircleTextActive
            ]}>
              {step}
            </Text>
          </View>
          {step < 6 && <View style={[
            styles.stepLine,
            currentStep > step && styles.stepLineActive
          ]} />}
        </View>
      ))}
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Basic Information</Text>
      <Text style={styles.stepSubtitle}>Step 1 of 6 - Personal Details</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Full Name <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. John Doe"
          value={formData.fullName}
          onChangeText={(text) => updateFormData('fullName', text)}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email Address <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="john@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={formData.email}
          onChangeText={(text) => updateFormData('email', text)}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Phone Number <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="+20 123 456 7890"
          keyboardType="phone-pad"
          value={formData.phone}
          onChangeText={(text) => updateFormData('phone', text)}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="Minimum 6 characters"
          secureTextEntry
          value={formData.password}
          onChangeText={(text) => updateFormData('password', text)}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Confirm Password <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="Re-enter password"
          secureTextEntry
          value={formData.confirmPassword}
          onChangeText={(text) => updateFormData('confirmPassword', text)}
        />
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Professional Information</Text>
      <Text style={styles.stepSubtitle}>Step 2 of 6 - Tell us about your expertise</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Professional Title <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Master Plumber, Licensed Electrician"
          value={formData.professionalTitle}
          onChangeText={(text) => updateFormData('professionalTitle', text)}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Years of Experience <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 5"
          keyboardType="numeric"
          value={formData.experienceYears.toString()}
          onChangeText={(text) => updateFormData('experienceYears', parseInt(text) || 0)}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Bio <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Tell us about your experience, skills, and expertise..."
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          value={formData.bio}
          onChangeText={(text) => updateFormData('bio', text)}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Service Categories <Text style={styles.required}>*</Text></Text>
        <Text style={styles.hint}>Select all that apply</Text>
        <View style={styles.categoriesContainer}>
          {serviceCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryChip,
                formData.serviceCategories.includes(category.name) && styles.categoryChipSelected
              ]}
              onPress={() => toggleCategory(category.name)}
            >
              <MaterialIcons 
                name={category.icon as any} 
                size={16} 
                color={formData.serviceCategories.includes(category.name) ? '#FFFFFF' : '#64748B'} 
              />
              <Text style={[
                styles.categoryChipText,
                formData.serviceCategories.includes(category.name) && styles.categoryChipTextSelected
              ]}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Official Documents</Text>
      <Text style={styles.stepSubtitle}>Step 3 of 6 - National ID Verification</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>National ID Number <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 12345678901234"
          keyboardType="numeric"
          value={formData.nationalId.number}
          onChangeText={(text) => setFormData({
            ...formData,
            nationalId: { ...formData.nationalId, number: text }
          })}
        />
      </View>

      <View style={styles.imageSection}>
        <Text style={styles.label}>Front Side of ID <Text style={styles.required}>*</Text></Text>
        <TouchableOpacity 
          style={styles.imageUploader}
          onPress={() => pickImage('front')}
        >
          {formData.nationalId.frontImage ? (
            <View>
              <Image source={{ uri: formData.nationalId.frontImage }} style={styles.uploadedImage} />
              <TouchableOpacity style={styles.removeImage} onPress={() => setFormData({
                ...formData,
                nationalId: { ...formData.nationalId, frontImage: null }
              })}>
                <MaterialIcons name="close" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <MaterialIcons name="camera-alt" size={40} color="#9CA3AF" />
              <Text style={styles.uploadText}>Tap to upload front side</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.imageSection}>
        <Text style={styles.label}>Back Side of ID <Text style={styles.required}>*</Text></Text>
        <TouchableOpacity 
          style={styles.imageUploader}
          onPress={() => pickImage('back')}
        >
          {formData.nationalId.backImage ? (
            <View>
              <Image source={{ uri: formData.nationalId.backImage }} style={styles.uploadedImage} />
              <TouchableOpacity style={styles.removeImage} onPress={() => setFormData({
                ...formData,
                nationalId: { ...formData.nationalId, backImage: null }
              })}>
                <MaterialIcons name="close" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <MaterialIcons name="camera-alt" size={40} color="#9CA3AF" />
              <Text style={styles.uploadText}>Tap to upload back side</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Certifications</Text>
      <Text style={styles.stepSubtitle}>Step 4 of 6 - Upload your certificates (Optional)</Text>
      
      {formData.certificates.map((cert, index) => (
        <View key={index} style={styles.certificateItem}>
          <View style={styles.certificateHeader}>
            <Text style={styles.certificateTitle}>Certificate {index + 1}</Text>
            <TouchableOpacity onPress={() => removeCertificate(index)}>
              <MaterialIcons name="delete-outline" size={24} color="#EF4444" />
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.input}
            placeholder="Certificate name"
            value={cert.name}
            onChangeText={(text) => updateCertificate(index, 'name', text)}
          />

          <TextInput
            style={styles.input}
            placeholder="Issued by"
            value={cert.issuedBy}
            onChangeText={(text) => updateCertificate(index, 'issuedBy', text)}
          />

          <TextInput
            style={styles.input}
            placeholder="Year"
            keyboardType="numeric"
            value={cert.year.toString()}
            onChangeText={(text) => updateCertificate(index, 'year', parseInt(text) || new Date().getFullYear())}
          />

          {cert.file && (
            <Image source={{ uri: cert.file }} style={styles.certificateImage} />
          )}
        </View>
      ))}

      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => pickImage('certificate')}
      >
        <MaterialIcons name="add" size={24} color="#1e3b8a" />
        <Text style={styles.addButtonText}>Add Certificate</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep5 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Location & Availability</Text>
      <Text style={styles.stepSubtitle}>Step 5 of 6 - Where do you work?</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>City <Text style={styles.required}>*</Text></Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={formData.city}
            onValueChange={(value) => updateFormData('city', value)}
          >
            <Picker.Item label="Select city" value="" />
            {cities.map((city) => (
              <Picker.Item key={city.id} label={city.name} value={city.name} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Service Areas <Text style={styles.required}>*</Text></Text>
        <Text style={styles.hint}>Select neighborhoods you serve</Text>
        <View style={styles.areasContainer}>
          {cities.find(c => c.name === formData.city)?.areas.map((area) => (
            <TouchableOpacity
              key={area}
              style={[
                styles.areaChip,
                formData.areasOfService.includes(area) && styles.areaChipSelected
              ]}
              onPress={() => toggleArea(area)}
            >
              <Text style={[
                styles.areaChipText,
                formData.areasOfService.includes(area) && styles.areaChipTextSelected
              ]}>
                {area}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Working Days <Text style={styles.required}>*</Text></Text>
        <View style={styles.daysContainer}>
          {daysOfWeek.map((day) => (
            <TouchableOpacity
              key={day}
              style={[
                styles.dayChip,
                formData.workingHours.days.includes(day) && styles.dayChipSelected
              ]}
              onPress={() => toggleDay(day)}
            >
              <Text style={[
                styles.dayChipText,
                formData.workingHours.days.includes(day) && styles.dayChipTextSelected
              ]}>
                {day.substring(0, 3)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.row}>
        <View style={[styles.inputContainer, { flex: 1, marginRight: 8 }]}>
          <Text style={styles.label}>From</Text>
          <TextInput
            style={styles.input}
            placeholder="09:00"
            value={formData.workingHours.from}
            onChangeText={(text) => setFormData({
              ...formData,
              workingHours: { ...formData.workingHours, from: text }
            })}
          />
        </View>

        <View style={[styles.inputContainer, { flex: 1, marginLeft: 8 }]}>
          <Text style={styles.label}>To</Text>
          <TextInput
            style={styles.input}
            placeholder="17:00"
            value={formData.workingHours.to}
            onChangeText={(text) => setFormData({
              ...formData,
              workingHours: { ...formData.workingHours, to: text }
            })}
          />
        </View>
      </View>
    </View>
  );

  const renderStep6 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Portfolio</Text>
      <Text style={styles.stepSubtitle}>Step 6 of 6 - Show your work (Optional)</Text>
      
      <View style={styles.portfolioGrid}>
        {formData.portfolioImages.map((image, index) => (
          <View key={index} style={styles.portfolioItem}>
            <Image source={{ uri: image }} style={styles.portfolioImage} />
            <TouchableOpacity 
              style={styles.removePortfolioImage}
              onPress={() => removePortfolioImage(index)}
            >
              <MaterialIcons name="close" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        ))}
        
        <TouchableOpacity 
          style={styles.addPortfolioButton}
          onPress={() => pickImage('portfolio')}
        >
          <MaterialIcons name="add-photo-alternate" size={32} color="#9CA3AF" />
          <Text style={styles.addPortfolioText}>Add Photos</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.summaryContainer}>
        <Text style={styles.summaryTitle}>Review Your Information</Text>
        <Text style={styles.summaryText}>✓ Basic information provided</Text>
        <Text style={styles.summaryText}>✓ Professional details added</Text>
        <Text style={styles.summaryText}>✓ Documents uploaded</Text>
        <Text style={styles.summaryText}>
          {formData.certificates.length} certificate{formData.certificates.length !== 1 ? 's' : ''} added
        </Text>
        <Text style={styles.summaryText}>
          Serving {formData.areasOfService.length} area{formData.areasOfService.length !== 1 ? 's' : ''}
        </Text>
        <Text style={styles.summaryText}>
          {formData.portfolioImages.length} portfolio image{formData.portfolioImages.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <View style={styles.termsContainer}>
        <Text style={styles.termsText}>
          By submitting this application, you agree to our{' '}
          <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
          <Text style={styles.termsLink}>Provider Agreement</Text>.
        </Text>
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

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="#1e3b8a" />
          </TouchableOpacity>
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <MaterialIcons name="construction" size={24} color="white" />
            </View>
            <Text style={styles.logoText}>SnapFix</Text>
          </View>
          <View style={{ width: 40 }} />
        </View>

        {/* Step Indicator */}
        {renderStepIndicator()}

        {/* Form Content */}
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
          {currentStep === 5 && renderStep5()}
          {currentStep === 6 && renderStep6()}

          {/* Navigation Buttons */}
          <View style={styles.navigationButtons}>
            {currentStep > 1 && (
              <TouchableOpacity
                onPress={handleBack}
                style={[styles.navButton, styles.backNavButton]}
              >
                <Text style={styles.backNavButtonText}>Back</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={handleNext}
              style={[
                styles.navButton,
                styles.nextNavButton,
                currentStep === 1 && { flex: 1 }
              ]}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.nextNavButtonText}>
                  {currentStep === 6 ? 'Submit Application' : 'Continue'}
                </Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Login Link */}
          {currentStep === 1 && (
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/auth/login')}>
                <Text style={styles.loginLink}>Login</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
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
    color: '#1e3b8a',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    marginBottom: 24,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActive: {
    backgroundColor: '#1e3b8a',
    borderColor: '#1e3b8a',
  },
  stepCircleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  stepCircleTextActive: {
    color: '#FFFFFF',
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 4,
  },
  stepLineActive: {
    backgroundColor: '#1e3b8a',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  stepContainer: {
    marginBottom: 24,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  stepSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  required: {
    color: '#EF4444',
  },
  hint: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 8,
  },
  input: {
    height: 48,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#0F172A',
  },
  textArea: {
    height: 100,
    paddingTop: 12,
    paddingBottom: 12,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 4,
  },
  categoryChipSelected: {
    backgroundColor: '#1e3b8a',
    borderColor: '#1e3b8a',
  },
  categoryChipText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  categoryChipTextSelected: {
    color: '#FFFFFF',
  },
  imageSection: {
    marginBottom: 20,
  },
  imageUploader: {
    width: '100%',
    height: 160,
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removeImage: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadText: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 8,
  },
  certificateItem: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  certificateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  certificateTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
  certificateImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginTop: 12,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 16,
    gap: 8,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e3b8a',
  },
  pickerContainer: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    overflow: 'hidden',
  },
  areasContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  areaChip: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  areaChipSelected: {
    backgroundColor: '#1e3b8a',
    borderColor: '#1e3b8a',
  },
  areaChipText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  areaChipTextSelected: {
    color: '#FFFFFF',
  },
  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dayChip: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 50,
    alignItems: 'center',
  },
  dayChipSelected: {
    backgroundColor: '#1e3b8a',
    borderColor: '#1e3b8a',
  },
  dayChipText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  dayChipTextSelected: {
    color: '#FFFFFF',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  portfolioGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  portfolioItem: {
    width: (Platform.OS === 'ios' ? 100 : 110),
    height: (Platform.OS === 'ios' ? 100 : 110),
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  portfolioImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removePortfolioImage: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPortfolioButton: {
    width: (Platform.OS === 'ios' ? 100 : 110),
    height: (Platform.OS === 'ios' ? 100 : 110),
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPortfolioText: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },
  summaryContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  summaryText: {
    fontSize: 14,
    color: '#334155',
    marginBottom: 8,
  },
  termsContainer: {
    marginBottom: 20,
  },
  termsText: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: '#1e3b8a',
    fontWeight: '600',
  },
  navigationButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
    marginBottom: 20,
  },
  navButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backNavButton: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  nextNavButton: {
    backgroundColor: '#1e3b8a',
  },
  backNavButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
  },
  nextNavButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  loginText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  loginLink: {
    fontSize: 14,
    color: '#1e3b8a',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});

export default ProviderRegisterScreen;