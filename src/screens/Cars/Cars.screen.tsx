import React, { useEffect, useState, useCallback } from 'react';
import { 
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  ActionSheetIOS,
  Platform,
  Modal
} from 'react-native';
import {
  SafeScreen
} from "@/components/templates";
import { Colors } from "@/theme/color";
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { RFPercentage } from 'react-native-responsive-fontsize';
import styles from './Cars.style';
import { debounce } from 'lodash';
import { Paths } from '@/navigation/paths';
import CustomHeader from '@/components/CustomHeader/CustomHeader';
import { useSelector } from 'react-redux';
import { initPushNotify } from '../../utils/notifications';
import useStateRef from 'react-usestateref';
import axios from 'axios';
import  CarItem  from '@/components/CarItem';

const Cars = ({ navigation, route }: { navigation: any; route: any }) => {
  const [cars, setCars,carsRef] = useStateRef([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [showInfo, setShowInfo,showRef] = useStateRef(false);
  const [sort, setSort] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const LIMIT = 100;
  const user = useSelector((state: any) => state.auth.user);
  const auctionText = [
    { title: "Auction Timing:", content: "Auctions run every weekday from 10 a.m. to 3 p.m. Registered dealers can bid on live cars during this period." },
    { title: "Live Cars:", content: "Cars that are listed as \"live\" are available for bidding until the auction ends at 3 p.m. that day." },
    { title: "Listed Cars:", content: "A \"listed\" car is not currently on auction but is available for dealers to express interest..." },
    { title: "Bid with Confidence:", content: "We encourage dealers to bid whatever you're comfortable with! The CarsAreUs team will handle the negotiation process to secure the best outcome." },
    { title: "Highest Bid Submission:", content: "After 3 p.m., the highest bid is submitted to the seller. The CarsAreUs team will work with the seller to ensure a smooth transaction." },
    { title: "If the Bid is Accepted:", content: "If the seller accepts the highest bid, CarsAreUs will notify the winning dealer via email or phone immediately." },
    { title: "If the Bid is Not Accepted:", content: "If the seller does not accept the bid, the car may be re-listed in the auction the following day." },
    { title: "Outbid Notification:", content: "Dealers will be notified via message or phone call if they are outbid during the auction." },
    { title: "Inspection Report:", content: "All cars listed include a comprehensive 120-point inspection report and over 25 images." },
    { title: "Voetstoots (Sold As Is):", content: "Cars are sold as advertised, in their current condition (\"Voetstoots\")." },
    { title: "Privacy Protection:", content: "For the seller’s privacy, car images are edited to blur the background." }
  ];
  




  useEffect(() => {
    if(user?.id) {
      initPushNotify();
    }
  }, []);

  // Handle refresh from notification
  useEffect(() => {
    if (route.params?.refresh) {
      fetchCars(true);
    }
  }, [route.params?.refresh]);

  const debouncedFetch = useCallback(
    debounce(async () => {
      if (loading || !hasMore) return;
      await fetchCars();
    }, 2000, { leading: false, trailing: true }),
    [page, sort]
  );

  useEffect(() => {
    // Set up 15-minute interval for fetching cars
    const interval = setInterval(() => {
      fetchCars(true);
    }, 15 * 60 * 1000); // 15 minutes in milliseconds

    return () => {
      debouncedFetch.cancel();
      clearInterval(interval);
    };
  }, []);

  const fetchCars = async (isRefresh = false) => {

      setLoading(true);
      await axios.get(
        `https://api.carsareus.co.za/api/1.0/car/get-all?page=${isRefresh ? 1 : page}&limit=${LIMIT}&sort=${sort}`
      ).then(res => {
        const data = res.data;

        if (isRefresh) {
          setCars(data.data);
        } else {
          setCars(prev => {
            // Create a map of existing cars by ID
            const existingCarsMap = new Map(prev.map(car => [car.id, car]));
            
            // Add new cars only if they don't exist
            data.data.forEach(newCar => {
              if (!existingCarsMap.has(newCar.id)) {
                existingCarsMap.set(newCar.id, newCar);
              }
            });
            
            return Array.from(existingCarsMap.values());
          });
        }

        setPage(prev => prev + 1);
        setHasMore(data.data.length === LIMIT);
        setLoading(false);
        setRefreshing(false);
      
    }).catch((error) => {
      setLoading(false);
      console.error('Error fetching cars:', error);
    }); 
  };

  useEffect(() => {
    fetchCars(true);
  }, [sort]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchCars(true);
  }, []);

  const handleSort = (index: number) => {
    const sortValues = ['', 'new_to_old', 'old_to_new', 'price_high_to_low', 'price_low_to_high'];
    setSort(sortValues[index - 1]);
    setModalVisible(false);
  };

  const showSortOptions = () => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: [
            'Cancel',
            'Best Recommended',
            'Newest First',
            'Oldest First',
            'Price High To Low',
            'Price Low To High'
          ],
          cancelButtonIndex: 0,
        },
        (buttonIndex) => {
          if (buttonIndex === 0) return;
          handleSort(buttonIndex);
        }
      );
    } else {
      setModalVisible(true);
    }
  };



  const renderHeader = useCallback(() => {
    return (
      <View>
        <View style={styles.infoContainer}>
          <TouchableOpacity 
            style={styles.infoHeader}
            onPress={() => setShowInfo(!showRef.current)}>
            <View style={styles.infoTitleContainer}>
              <Text style={styles.infoTitle}>How Cars Are Us Works</Text>
              <Ionicons 
                name="information-circle-outline" 
                size={20} 
                color={Colors.primary} 
                style={styles.infoIcon}
              />
            </View>
            <AntDesign 
              name={showRef.current ? "up" : "down"} 
              size={16} 
              color={Colors.secondary} 
            />
          </TouchableOpacity>

          {showRef.current && (
            <View style={styles.infoContent}>
        
                {auctionText.map((item, index) => (
            <View key={index + "auction_text"} style={styles.textBlock}>
              <Text style={[styles.title,{
                color: Colors.primary
              }]}>{item.title}</Text>
              <Text style={styles.content}>{item.content}</Text>
            </View>
          ))}
            </View>
          )}
        </View>

        <View style={styles.navigationContainer}>
          <Text style={styles.breadcrumb}>
            HOME / <Text style={styles.breadcrumbActive}>Used Cars in Saudi Arabia</Text>
          </Text>

          <View style={styles.sortingContainer}>
            <Text style={styles.totalCars}>
              {carsRef?.current?.length} INSPECTED CARS
            </Text>
            
            <TouchableOpacity 
              style={styles.sortButton}
              onPress={showSortOptions}
            >
              <Text style={styles.sortButtonText}>Sort By</Text>
              <AntDesign name="down" size={12} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }, []);

  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  };

  return (
    <SafeScreen>
      <CustomHeader showLogo={true} showNotification={false} />
      <View style={styles.container}>
        <FlatList
          data={carsRef?.current}
          renderItem={({item, index}) => <CarItem key={item.id} index={index} navigation={navigation} item={item} />}
          keyExtractor={(item: any) => item.id}
          contentContainerStyle={styles.listContainer}
          onEndReached={debouncedFetch}
          onEndReachedThreshold={0.5}
          ListHeaderComponent={renderHeader}
          ListFooterComponent={renderFooter}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[Colors.primary]}
            />
          }
        />
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <TouchableOpacity style={styles.modalOption} onPress={() => handleSort(1)}>
              <Text style={styles.modalOptionText}>Best Recommended</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalOption} onPress={() => handleSort(2)}>
              <Text style={styles.modalOptionText}>Newest First</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalOption} onPress={() => handleSort(3)}>
              <Text style={styles.modalOptionText}>Oldest First</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalOption} onPress={() => handleSort(4)}>
              <Text style={styles.modalOptionText}>Price High To Low</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalOption} onPress={() => handleSort(5)}>
              <Text style={styles.modalOptionText}>Price Low To High</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.modalOption, styles.cancelButton]} 
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeScreen>
  );
};

export default Cars;
