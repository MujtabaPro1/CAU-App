import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeScreen } from '@/components/templates';
import GlobalStyle from '@/theme/global.style';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from './Home.style';
import { Paths } from '@/navigation/paths';

const Home = ({ navigation }) => {
  const features = [
    {
      title: 'Live Auctions',
      description: 'Join our daily live auctions with pre-inspected premium vehicles',
      icon: 'gavel',
    },
    {
      title: 'Verified Dealers',
      description: 'Exclusive platform for licensed car dealers',
      icon: 'shield-check',
    },
    {
      title: 'Pre-Inspected Cars',
      description: 'All vehicles undergo thorough inspection',
      icon: 'car-wrench',
    },
  ];

  const stats = [
    { number: '1000+', label: 'Cars Sold' },
    { number: '500+', label: 'Active Dealers' },
    { number: '98%', label: 'Success Rate' },
  ];

  return (
      <ScrollView
      style={styles.container} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={['#05382D', '#FFD505']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.gradientHeader}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>PREMIUM CAR AUCTIONS</Text>
            <Text style={styles.headerSubtitle}>MONDAY - FRIDAY • 10 AM to 3 PM</Text>
            <Text style={styles.headerDescription}>
              Exclusive Marketplace for Licensed Car Dealers
            </Text>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate(Paths.Cars)}>
              <Text style={styles.actionButtonText}>Join Today's Auction</Text>
              <Icon name="arrow-right" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statItem}>
              <Text style={styles.statNumber}>{stat.number}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Why Choose Us?</Text>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureCard}>
              <Icon name={feature.icon} size={32} color="#05382D" />
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.upcomingSection}>
          <Text style={styles.sectionTitle}>Upcoming Auctions</Text>
          <View style={styles.auctionPreview}>
            <Image 
              source={{
                uri: 'https://d2hucwwplm5rxi.cloudfront.net/wp-content/uploads/2021/05/06080217/Abu-Dhabi-Auction-Cover-060520211233.jpg'
              }} 
              style={styles.auctionImage}
              resizeMode="cover"
            />
            <View style={styles.auctionInfo}>
              <Text style={styles.auctionTime}>Today at 10:00 AM</Text>
              <Text style={styles.auctionCars}>50+ Premium Cars</Text>
              <TouchableOpacity style={styles.viewButton}>
                <Text style={styles.viewButtonText}>View Catalog</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
  );
};

export default Home;
