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

const Terms = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={24} color={Colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms and Conditions</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. RECORDAL</Text>
          <Text style={styles.text}>
            • CarsAreUs is the proprietor of a business which sources pre-owned (used) motor-vehicles from persons (natural and juristic) within the Republic of South Africa and markets and sells such vehicles to buyers within its network utilising inter alia a website, mobi-sites and software applications.
          </Text>
          <Text style={styles.text}>
            • CarsAreUs is desirous of purchasing the Vehicle from the Seller and the Seller is desirous of selling the Vehicle to CarsAreUs, subject to the terms and conditions laid out below.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. SALE AND PURCHASE</Text>
          <Text style={styles.text}>
            2.1 Subject to the fulfilment of the Conditions Precedent in clause 5 below, CarsAreUs shall discharge its obligation to pay the Purchase Consideration as follows:
          </Text>
          <Text style={styles.bulletPoint}>
            • In the event the vehicle is encumbered to a financial institution, against delivery of the Vehicle to CarsAreUs, CarsAreUs shall pay the bank settlement figure to the financial institution.
          </Text>
          <Text style={styles.bulletPoint}>
            • Against delivery of the Vehicle and the Registration Certificate to CarsAreUs, if there is any surplus CarsAreUs shall pay the surplus to the Seller's nominated bank account.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. POSSESSION, OWNERSHIP AND CONTROL</Text>
          <Text style={styles.text}>
            3.1 The ownership in, risk in, benefit to and control of the Vehicle will pass to CarsAreUs upon fulfilment of the Conditions Precedent and against payment of the Purchase Consideration.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. WARRANTIES</Text>
          <Text style={styles.text}>
            4.1 The Seller hereby gives and makes to CarsAreUs the warranties and representations set out below on the basis that the Seller acknowledges that this agreement is entered into by CarsAreUs relying on each of such warranties and representations.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5. CONDITIONS PRECEDENT</Text>
          <Text style={styles.text}>
            5.1 This Agreement shall be subject to the fulfilment or waiver, by CarsAreUs only, of the following conditions precedent:
          </Text>
          <Text style={styles.bulletPoint}>
            • The Seller delivering the Vehicle to a duly authorised representative of CarsAreUs
          </Text>
          <Text style={styles.bulletPoint}>
            • The Seller furnishing CarsAreUs with the Car Registration Certificate
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>6. BREACH</Text>
          <Text style={styles.text}>
            6.1 Should any party breach any of its obligations in terms hereof and persist in such breach for a period of 7 (seven) days following a written notice, the innocent party shall be entitled to:
          </Text>
          <Text style={styles.bulletPoint}>
            • An order for specific performance and damages
          </Text>
          <Text style={styles.bulletPoint}>
            • Cancel this agreement and claim damages
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>7. GENERAL</Text>
          <Text style={styles.text}>
            7.1 This Agreement constitutes the whole agreement between the Parties and no agreement, representations or warranties between the Parties other than those set out herein are binding on the Parties.
          </Text>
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
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 12,
  },
  bulletPoint: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 8,
    paddingLeft: 16,
  },
});

export default Terms;
