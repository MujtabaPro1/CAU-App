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

const About = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={24} color={Colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About Us</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Your Gateway to a Nationwide Network of Cars</Text>
        
        <Text style={styles.description}>
          At CarsAreUs, we bring the future of car trading to your doorstep. Whether you're in Johannesburg or Cape Town, our platform offers unprecedented access to a diverse range of vehicles across the country
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What We Do</Text>
          <Text style={styles.description}>
            We make selling and buying cars as straightforward as possible. Here's how we do it:
          </Text>
          
          <View style={styles.listItem}>
            <Text style={styles.listItemTitle}>Free Comprehensive Car Inspection:</Text>
            <Text style={styles.listItemText}>
              We visit the seller, conduct our comprehensive 110-point inspection and snap detailed photographs. You get a complete report, wherever you are.
            </Text>
          </View>

          <View style={styles.listItem}>
            <Text style={styles.listItemTitle}>Nationwide Auctions:</Text>
            <Text style={styles.listItemText}>
              Every car we list is available for auction for 15 minutes to our registered dealers, breaking down geographical barriers and opening up a vast inventory of cars ready for your bid.
            </Text>
          </View>

          <View style={styles.listItem}>
            <Text style={styles.listItemTitle}>Guaranteed Accuracy:</Text>
            <Text style={styles.listItemText}>
              Trust in our reports; they are guaranteed for accuracy. If a detail does not match up, you are entitled to a full refund—no questions asked.
            </Text>
          </View>

          <View style={styles.listItem}>
            <Text style={styles.listItemTitle}>Forget the Paperwork:</Text>
            <Text style={styles.listItemText}>
              We handle it all. From negotiating with sellers to ensuring all documentation is spot-on, we streamline your purchasing process.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Choose Us?</Text>
          
          <View style={styles.listItem}>
            <Text style={styles.listItemTitle}>More Choice, Less Hassle:</Text>
            <Text style={styles.listItemText}>
              Enjoy access to a constant stream of cars without the need to travel. Bid on and buy cars from the comfort of your office.
            </Text>
          </View>

          <View style={styles.listItem}>
            <Text style={styles.listItemTitle}>Competitive Edge:</Text>
            <Text style={styles.listItemText}>
              With our team negotiating prices, you benefit from more competitive rates, enhancing your margins and inventory quality.
            </Text>
          </View>

          <View style={styles.listItem}>
            <Text style={styles.listItemTitle}>Peace of Mind:</Text>
            <Text style={styles.listItemText}>
              With every transaction guaranteed for satisfaction and accuracy, you can bid with confidence knowing that we back every sale.
            </Text>
          </View>
        </View>

        <Text style={styles.description}>
          Join us at CarsAreUs, where we turn the complexity of car trading into a simple, profitable experience for dealers across South Africa.
        </Text>
        <Text style={styles.callToAction}>
          Sign up today to start sourcing better, faster, and smarter.
        </Text>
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
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 20,
  },
  section: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  listItem: {
    marginBottom: 16,
  },
  listItemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  listItemText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  callToAction: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    marginTop: 8,
    marginBottom: 32,
  },
});

export default About;
