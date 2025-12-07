import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '@/theme/color';
import WebView from 'react-native-webview';

const Contact = ({ navigation }) => {
  const handleOpenLink = (url: string) => {
    Linking.openURL(url);
  };

  const handleCall = () => {
    Linking.openURL('tel:0818940728');
  };

  const handleEmail = () => {
    Linking.openURL('mailto:Enquiry@carsareus.co.za');
  };

  const handleWhatsApp = () => {
    Linking.openURL('https://wa.me/27656815059');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={24} color={Colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contact Us</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.contactButtons}>
          <TouchableOpacity style={styles.contactButton} onPress={handleCall}>
            <Icon name="phone" size={24} color={Colors.primary} />
            <Text style={styles.contactButtonText}>0818940728</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactButton} onPress={handleEmail}>
            <Icon name="email" size={24} color={Colors.primary} />
            <Text style={styles.contactButtonText}>Enquiry@carsareus.co.za</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.mapContainer}>
          <WebView
            style={styles.map}
            source={{
              html: '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3581.9347501897287!2d28.067870199999998!3d-26.133670400000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950d1e796e25b1%3A0xb22c3ee42f061249!2s1%20Melrose%20Blvd%2C%20Melrose%2C%20Johannesburg%2C%202196%2C%20South%20Africa!5e0!3m2!1sen!2sae!4v1719824920689!5m2!1sen!2sae" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"></iframe>'
            }}
          />
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Our Location</Text>
          <Text style={styles.sectionText}>
            1 Melrose Boulevard, Melrose Arch{'\n'}
            Johannesburg, Gauteng{'\n'}
            2196
          </Text>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Business Hours</Text>
          <Text style={styles.sectionText}>
            Monday - Sunday : 8:00 AM - 6:00 PM
          </Text>
        </View>

        <View style={styles.socialSection}>
          <Text style={styles.sectionTitle}>Social Media</Text>
          
          <TouchableOpacity 
            style={styles.socialButton}
            onPress={() => handleOpenLink('https://www.facebook.com/people/Cars-Are-Us/61558191490215/')}
          >
            <Icon name="facebook" size={32} color={Colors.primary} />
            <View style={styles.socialTextContainer}>
              <Text style={styles.socialTitle}>Facebook</Text>
              <Text style={styles.socialLink}>facebook.com/carsareus</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.socialButton}
            onPress={() => handleOpenLink('https://www.instagram.com/carsareus.co.za/')}
          >
            <Icon name="instagram" size={32} color={Colors.primary} />
            <View style={styles.socialTextContainer}>
              <Text style={styles.socialTitle}>Instagram</Text>
              <Text style={styles.socialLink}>instagram.com/carsareus.co.za</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.socialButton}
            onPress={handleWhatsApp}
          >
            <Icon name="whatsapp" size={32} color={Colors.primary} />
            <View style={styles.socialTextContainer}>
              <Text style={styles.socialTitle}>WhatsApp</Text>
              <Text style={styles.socialLink}>+27656815059</Text>
            </View>
          </TouchableOpacity>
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
    borderBottomColor: '#eee',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  content: {
    flex: 1,
  },
  contactButtons: {
    padding: 16,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    marginBottom: 12,
  },
  contactButtonText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#000',
  },
  mapContainer: {
    height: 380,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
  infoSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  socialSection: {
    padding: 16,
    paddingBottom: 32,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  socialTextContainer: {
    marginLeft: 12,
  },
  socialTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  socialLink: {
    fontSize: 14,
    color: '#666',
  },
});

export default Contact;
