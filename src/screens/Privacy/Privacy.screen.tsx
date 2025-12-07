import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '@/theme/color';

const Privacy = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={24} color={Colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.introText}>
            Welcome to Cars Are Us. We are committed to protecting your privacy and ensuring that your personal information is collected
            and used properly, transparently, and according to applicable law.
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>1. Information We Collect</Text>
            <Text style={styles.subTitle}>Personal Information:</Text>
            <Text style={styles.text}>
              This includes any information that identifies or relates specifically to you, such
              as your name, age, identification number, contact details, and information about your vehicle
              (including make, model, year of manufacture, and mileage).
            </Text>
            <Text style={styles.subTitle}>Usage Data:</Text>
            <Text style={styles.text}>
              We collect information on how our website is accessed and used. This may include details such as
              your computer's Internet Protocol address (e.g., IP address), browser type, browser version, and
              the pages of our site that you visit.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>2. How We Use Your Information</Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• To notify you about changes to our service</Text>
              <Text style={styles.bulletItem}>• To allow you to participate in interactive features</Text>
              <Text style={styles.bulletItem}>• To provide customer support</Text>
              <Text style={styles.bulletItem}>• To gather analysis or valuable information</Text>
              <Text style={styles.bulletItem}>• To detect, prevent and address technical issues</Text>
              <Text style={styles.bulletItem}>• To send you marketing communications</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>3. Sharing Your Information</Text>
            <Text style={styles.text}>We may share your personal information with:</Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Service providers who perform services for us</Text>
              <Text style={styles.bulletItem}>• Our affiliates</Text>
              <Text style={styles.bulletItem}>• Third parties you authorize</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>4. Storage and Security of Your Information</Text>
            <Text style={styles.text}>
              We are committed to ensuring that your information is secure. In order to prevent unauthorized
              access or disclosure, we have put in place suitable physical, electronic, and managerial
              procedures to safeguard and secure the information we collect online.
            </Text>
          </View>

          <View style={[styles.section, { marginBottom: 40 }]}>
            <Text style={styles.sectionTitle}>5. Your Data Protection Rights</Text>
            <Text style={styles.text}>Under the data protection laws of South Africa, you have rights including:</Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Right to access your personal data</Text>
              <Text style={styles.bulletItem}>• Right to rectification of inaccurate data</Text>
              <Text style={styles.bulletItem}>• Right to erasure of your data</Text>
              <Text style={styles.bulletItem}>• Right to restrict processing</Text>
              <Text style={styles.bulletItem}>• Right to object to processing</Text>
              <Text style={styles.bulletItem}>• Right to data portability</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 16,
    color: Colors.primary,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  introText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
    color: '#333',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: Colors.primary,
  },
  subTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#444',
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
    color: '#333',
  },
  bulletList: {
    marginTop: 8,
  },
  bulletItem: {
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 8,
    color: '#333',
  },
});

export default Privacy;
