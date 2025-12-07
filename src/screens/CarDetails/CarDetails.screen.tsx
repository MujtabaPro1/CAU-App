import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  Modal,
  Pressable,
  TextInput,
  Linking,
  Animated,
  Platform,
  KeyboardAvoidingView,
  Share,
  FlatList,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { PanGestureHandler, GestureHandlerRootView, State } from 'react-native-gesture-handler';
import {
  SafeScreen
} from "@/components/templates";
import { Colors } from "@/theme/color";
import styles from './CarDetails.style';
import ImageView from "react-native-image-viewing";
import service from '@/services/axiosInstance';
import IoniconsIcon from 'react-native-vector-icons/Ionicons';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
import { inspectionData } from '@/utils';
import { useSelector } from 'react-redux';
import useStateRef  from '@/theme/hooks/useStateRef';

interface Car {
  id: string;
  make: string;
  model: string;
  modelYear: string;
  sellingPrice: number;
  InspectionData: any;
  auctionEndTime: string;
  Bid: {
    minBid: number;
    currentBid: number;
  };
  Inspection: any;
  exactModel: string;
  exactMileage: number;
  bookValue: number;
  retailValue: number;
}

const numberWithCommas = (x: any) => {
    return x ? x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '';
  };

const formatNumber = (num: string) => {
    // Remove any existing commas first
    const value = num.replace(/,/g, '');
    // Only add commas if it's a valid number
    if (/^\d*\.?\d*$/.test(value)) {
      return numberWithCommas(value);
    }
    return value;
  };

const CarDetails = ({ navigation, route }) => {
  const { id } = route.params;
  const flatListRef = useRef(null);
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [imageIndex, setImageIndex] = useState(0);

  const [localBidAmount, setLocalBidAmount] = useState('');

  const [showImageViewer, setShowImageViewer] = useState(false);
  const [showBidSheet, setShowBidSheet] = useState(false);
  const [bidAmount, setBidAmount,bidAmountRef]: any = useStateRef(0);
  const [images, setImages] = useState([]);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    "Car Body": true
  });
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const scrollY = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const panRef = useRef(null);
  const user = useSelector((state: any) => state.auth.user);

  const windowWidth = Dimensions.get('window').width;
  const position = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (flatListRef.current) {
      flatListRef?.current?.scrollToIndex({
        index: imageIndex,
        animated: true
      });
    }
  }, [imageIndex]);

  useEffect(() => {
    position.setValue(-imageIndex * windowWidth);
  }, [imageIndex]);

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX } }],
    { useNativeDriver: true }
  );

  const onHandlerStateChange = event => {
    if (event.nativeEvent.state === State.END) {
      const { translationX, velocityX } = event.nativeEvent;

      // Calculate the projected final position based on velocity and current translation
      const projection = translationX + velocityX * 0.2;

      // Determine if we should change the image based on projection and translation
      if (Math.abs(projection) > windowWidth * 0.3 || Math.abs(translationX) > windowWidth * 0.5) {
        const direction = projection > 0 ? -1 : 1;
        const newIndex = Math.max(0, Math.min(images.length - 1, imageIndex + direction));

        if (newIndex !== imageIndex) {
          setImageIndex(newIndex);
        }
      }

      // Animate back to the nearest position with spring physics
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
        tension: 40,
        friction: 7,
        velocity: velocityX * 0.1
      }).start();
    }
  };

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const calculateTimeLeft = () => {
    if (!car?.auctionEndTime) return { hours: 0, minutes: 0, seconds: 0 };

    const endTime = new Date(car.auctionEndTime).getTime();
    const now = new Date().getTime();
    const difference = endTime - now;

    if (difference <= 0) {
      return { hours: 0, minutes: 0, seconds: 0 };
    }

    const hours = Math.floor(difference / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return { hours, minutes, seconds };
  };



  const getBid = (bids: Car['Bid'] | null, type: string) => {
    if (!bids) return 0;

    if (type === 'min') {
      return bids.minBid;
    } else {
      return bids.currentBid;
    }
  };

  const getMin = () => {
    if (car?.Bid) {
      const highestBid = getBid(car?.Bid, 'max');
      return highestBid > 0 ? highestBid + 1000 : car?.sellingPrice;
    }
    return car?.sellingPrice;
  };

  useEffect(() => {
    fetchCarDetails();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, [car?.auctionEndTime]);




  const fetchCarDetails = async () => {
    try {
      setLoading(true);
      const response = await service.get(`/api/1.0/car/car-details/${id}`);


      let _inspectionData = inspectionData;
      let _car = response?.data?.car;

    
      if(getBid(response?.data?.car?.Bid,'max') > 0){
        let _bid = getBid(response?.data?.car?.Bid,'max') + 1000;;
        setBidAmount(_bid.toString());
      }else{
          setBidAmount(response?.data?.car?.sellingPrice);
      }



      if(_car['Inspection']){
          _car['InspectionData'] = JSON.parse(_car?.Inspection?.[0]?.inspectionJson);
          _inspectionData.map((i: any)=>{
              i.fields.map((_i: any)=>{
                  Object.keys(_car['InspectionData']).map((cKey)=>{
                      if(cKey.replace(/_/g, " ") == _i.fieldName){
                          if(cKey == 'Warranty_Valid_Till'){
                              _i.value = _car['InspectionData'][cKey] ? new Date(_car['InspectionData'][cKey]).toDateString() : 'N/A';
                          }
                          else if(cKey == 'Service_Plan_Valid_Till'){
                              _i.value = _car['InspectionData'][cKey] ? new Date(_car['InspectionData'][cKey]).toDateString(): 'N/A';
                          }
                          else{
                              _i.value = _car['InspectionData'][cKey] ;
                          }

                      }
                  })
              })
              i['isHidden'] = i.name != 'General Information';

              if(_car['InspectionData'].overview){
                  console.log(_car['InspectionData'].overview,i.name);
                  i['overview'] = _car['InspectionData'].overview[i.name];
              }

          })
      }


      _car['InspectionData'] = _inspectionData;



      setCar(_car);
      if (response.data.images?.length) {
        setImages(response.data.images.map(img => ({
          uri: img.url
        })));
      }
    } catch (error) {
      console.error('Error fetching car details:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRemarks = () => {
    if (!car?.Inspection?.length) {
      return null;
    }

    let carDetail = car?.Inspection?.[0]?.inspectionJson;

    if (carDetail) {
      try {
        carDetail = JSON.parse(carDetail);
      } catch (e) {
        console.error('Error parsing inspection JSON:', e);
        return null;
      }
    }

    if (carDetail?.Remarks) {
      return (
        <View style={styles.remarksContainer}>
          <Text style={styles.remarksText}>{carDetail.Remarks}</Text>
        </View>
      );
    }

    return null;
  };


  const isGuaranteed = (label,value) => {

    if(label == 'Paint'){
           return  value != 'Potion Repainted'
     }

     if(label == 'Bonnet Condition' || label == 'Roof Condition' || label == 'Sunroof / Moonroof Condition' || label == 'Warning Signals Active?'){
          return  getHex(label,value) == 'text-dark'
     }

     return label == 'Make' || label == 'Model' || label == 'Transmission' || label == 'Year' || label == 'Engine Cylinders' || label == 'Body' || label == 'Color' || label == 'Engine Size' || label == 'Fuel Type' || label == 'Number of Keys' || label == 'Roof'  || label == 'Air Conditioning System';
}



const getHex = (field,val) => {
  if(field.toString().trim() == 'Floor Mat'){
      if(val == 'Yes' || val == 'N/A' || val == 'Not Available'){
          return 'text-dark';
      }
      return 'text-danger'
  }

  if(field.toString().trim() == 'Tire Matching'){
      if(val == 'Yes' || val == 'N/A' || val == 'Not Available'){
          return 'text-dark';
      }
      return 'text-danger'
  }

  if(val == 'N/A'){
      return 'text-dark';
  }

  if(val == 'Okay' || val == 'Original Paint' || val == 'No' || val == 'Available'){
      return 'text-dark';
  }

  return 'text-danger'
}



   

const renderInspectionReport = () => {
  if (!car?.InspectionData?.length) return null;

  return (
      <View style={styles.inspectionContainer}>
          {car.InspectionData.map((section: { name: string; fields: Array<{ fieldName: string; value: any }> }, index: number) => {
              // Skip certain sections
              if (['Remarks', 'Document Images', 'Extras', 'Car Media'].includes(section.name)) {
                  return null;
              }

              return (
                  <View key={section.name} style={styles.sectionContainer}>
                     

                      <TouchableOpacity 
                style={styles.sectionHeader}
                onPress={() => setExpandedSections(prev => ({
                  ...prev,
                  [section.name]: !prev[section.name]
                }))}
              >
                <Text style={styles.sectionName}>{section.name}</Text>
                <View style={styles.headerRight}>
                  {section.overview && (section.overview.problem > 0 || section.overview.non_problem > 0) && (
                    <View style={styles.overviewContainer}>
                      <FontAwesomeIcon name="check-circle" color="#00CD00" size={16} />
                      <Text style={styles.overviewText}>{section.overview.non_problem}</Text>
                      <FontAwesomeIcon name="times-circle" color="#FF0000" size={16} />
                      <Text style={styles.overviewText}>{section.overview.problem}</Text>
                    </View>
                  )}
                  {expandedSections[section.name] ? 
                    <IoniconsIcon name="chevron-up" size={16} /> : 
                    <IoniconsIcon name="chevron-down" size={16} />
                  }
                </View>
              </TouchableOpacity>

                      {expandedSections[section.name] && (
                          <View style={styles.fieldsContainer}>
                              {section.fields.map((field, fieldIndex) => {
                                  const fieldValue = typeof field.value === 'object' ? field.value?.value || 'N/A' : field.value || 'N/A';
                                  const isFieldGuaranteed = isGuaranteed(field.fieldName, fieldValue);
                                  const isErrorField = fieldValue === 'Portion Repainted' || fieldValue === 'Need Replacement' || fieldValue === 'Not Working' || fieldValue === 'Damaged' || fieldValue === 'Repainted';

                                  if (field.fieldName === 'Warranty_Valid_Till') {
                                      const warrantyPlan = section.fields.find(f => f.fieldName === 'Warranty Plan');
                                      return (
                                          <View key={field.fieldName} style={styles.fieldRow}>
                                              <Text style={[styles.fieldName, isFieldGuaranteed && { color: '#006000' }]}>
                                                  {isFieldGuaranteed && <Icon name="shield-checkmark" size={16} color="#82B108" />}
                                                  {field.fieldName}
                                              </Text>
                                              <Text style={[styles.fieldValue, isFieldGuaranteed && { color: '#006000' }]}>
                                                  {warrantyPlan?.value?.value === 'No' ? 'N/A' : fieldValue}
                                              </Text>
                                          </View>
                                      );
                                  }

                                  if (field.fieldName === 'Service_Plan_Valid_Till') {
                                      const servicePlan = section.fields.find(f => f.fieldName === 'Service Plan');
                                      return (
                                          <View key={field.fieldName} style={styles.fieldRow}>
                                              <Text style={[styles.fieldName, isFieldGuaranteed && { color: '#006000' }]}>
                                                  {isFieldGuaranteed && <Icon name="shield-checkmark" size={16} color="#82B108" />}
                                                  {field.fieldName}
                                              </Text>
                                              <Text style={[styles.fieldValue, isFieldGuaranteed && { color: '#006000' }]}>
                                                  {servicePlan?.value?.value === 'No' ? 'N/A' : fieldValue}
                                              </Text>
                                          </View>
                                      );
                                  }

                                  return (
                                      <View key={field.fieldName} style={styles.fieldRow}>
                                          <Text style={[styles.fieldName, isFieldGuaranteed && { color: '#006000' }]}>
                                              {isFieldGuaranteed && <Icon name="shield-checkmark" size={16} color="#82B108" />}
                                              {field.fieldName}
                                          </Text>
                                          <Text style={[styles.fieldValue, isFieldGuaranteed && { color: '#006000' }, isErrorField && { color: '#FF0000' }]}>
                                              {fieldValue}
                                          </Text>
                                      </View>
                                  );
                              })}
                          </View>
                      )}
                  </View>
              );
          })}
      </View>
  );
};




    const registerBid = async () => {
    try {
      setShowBidSheet(false);
      const data: {
        carId?: string;
        bidAmount: any;
        whatsappNumber?: string;
        dealerId?: string;
      } = {
        carId: car?.id,
        bidAmount: bidAmountRef.current,
        whatsappNumber: user?.phone
      };

      if (user?.dealer?.length) {
        data.dealerId = user?.dealer?.[0]?.id;
      }

      const response = await service.post(`/api/1.0/car/bid/${car?.id}`, data);

      console.log('Response:', response);
      if (response.status === 200 || response.status === 201) {
        Alert.alert("Your bid has been received. Good Luck!");
        fetchCarDetails(); // Refresh the data instead of reloading
      } else {
        if (response?.data?.message) {
          Alert.alert(response?.data?.message);
        } else {
          Alert.alert("Something went wrong");
        }
      }
    } catch (err) {
      console.log('err', err);
      alert(err?.message || "Something went wrong");
    }
  };

  const openWhatsApp = () => {
    const message = `Hi! I am Interested in the ${car?.make} ${car?.model} ${car?.modelYear} on CarsAreUs! Please let me know how I can place my bid?`;
    const whatsappUrl = `whatsapp://send?phone=27818940728&text=${encodeURIComponent(message)}`;

    Linking.canOpenURL(whatsappUrl)
      .then(supported => {
        if (supported) {
          return Linking.openURL(whatsappUrl);
        } else {
          // Fallback to web WhatsApp if app is not installed
          const webWhatsappUrl = `https://wa.me/27818940728?text=${encodeURIComponent(message)}`;
          return Linking.openURL(webWhatsappUrl);
        }
      })
      .catch(err => console.error('Error opening WhatsApp:', err));
  };

  if (loading) {
    return (
      <SafeScreen>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </SafeScreen>
    );
  }


  const InterestBid = () => {

    const handleBidSubmit = () => {
      if (!localBidAmount || isNaN(Number(localBidAmount))) {
        Alert.alert('Error', 'Please enter a valid amount');
        return;
      }

      const message = encodeURIComponent(
        `Good day!\n\nI would like to submit my bid of R ${numberWithCommas(localBidAmount)} for the ${car?.make} ${car?.model} ${car?.modelYear}.\n\nHow may we proceed?`
      );

      const whatsappNumber = '27818940728';
      const whatsappUrl = `whatsapp://send?phone=${whatsappNumber}&text=${message}`;

      Linking.canOpenURL(whatsappUrl)
        .then(supported => {
          if (supported) {
            return Linking.openURL(whatsappUrl);
          } else {
            // Fallback to web WhatsApp if app is not installed
            const webWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
            return Linking.openURL(webWhatsappUrl);
          }
        })
        .catch(err => console.error('Error opening WhatsApp:', err));
    };

    return (
      <View style={styles.interestBidContainer}>
        <View style={styles.bidFormContainer}>
          <View style={styles.bidHeaderContainer}>
            <Text style={styles.bidTitle}>Your Offer Amount</Text>
            <Text style={styles.bidDescription}>
              Enter the amount you're willing to pay for this vehicle. Our team will review your offer and contact you via WhatsApp to proceed with the purchase.
            </Text>
          </View>
          <View style={styles.bidInputContainer}>
            <View style={styles.currencyContainer}>
              <Text style={styles.currencySymbol}>R</Text>
            </View>
            <TextInput
              style={styles.bidInput}
              keyboardType="numeric"
              value={localBidAmount}
              onChangeText={setLocalBidAmount}
              placeholder={`${numberWithCommas(car?.sellingPrice || 0)}`}
              placeholderTextColor="#999"
            />
          </View>
          <TouchableOpacity
            style={[styles.submitButton, !localBidAmount && styles.disabledButton]}
            onPress={handleBidSubmit}
            disabled={!localBidAmount}
          >
            <Text style={styles.submitButtonText}>Submit Offer</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <SafeScreen>
       <Animated.View
        style={{
          display: 'none',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: 'white',
          zIndex: 1,
          opacity: headerOpacity,
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
          elevation: 5,
          flexDirection: 'row',
          alignItems: 'center',
          padding: 10,
          paddingTop: Platform.OS === 'ios' ? 50 : 20,
        }}
      >
        <Image
          source={{ uri: images?.[0]?.uri }}
          style={{ width: 50, height: 50, borderRadius: 100, marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: '600' }} numberOfLines={1}>
            {car?.make} {car?.model} {car?.modelYear}
          </Text>
        </View>
        <TouchableOpacity
          onPress={openWhatsApp}
          style={{
            backgroundColor: '#25D366',
            padding: 8,
            borderRadius: 20,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <FontAwesomeIcon name="whatsapp" size={16} color="#fff" />
          <Text style={{ color: '#fff', fontWeight: '500', fontSize: 12 }}>Interested</Text>
        </TouchableOpacity>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <View style={styles.contentContainer}>
          {/* Image Gallery */}
          <View style={styles.imageContainer}>
            <View>
              <View style={{ position: 'relative' }}>
                <TouchableOpacity
                  style={styles.backButton}
                  onPress={() => navigation.goBack()}
                >
                  <IoniconsIcon name="chevron-back" size={24} color={'black'} />
                </TouchableOpacity>
                <FlatList
                  ref={(ref) => {
                    if (ref) {
                      flatListRef.current = ref;
                    }
                  }}
                  data={images}
                  horizontal
                  pagingEnabled
                  showsHorizontalScrollIndicator={false}
                  onMomentumScrollEnd={(event) => {
                    const newIndex = Math.round(
                      event.nativeEvent.contentOffset.x / event.nativeEvent.layoutMeasurement.width
                    );
                    setImageIndex(newIndex);
                  }}
                  renderItem={({ item }) => (
                    <Image
                      source={{ uri: item.uri || '../../assets/images/car-placeholder.png' }}
                      style={styles.mainImage}
                    />
                  )}
                  keyExtractor={(_, index) => index.toString()}
                  initialScrollIndex={imageIndex}
                  getItemLayout={(_, index) => ({
                    length: Dimensions.get('window').width,
                    offset: Dimensions.get('window').width * index,
                    index,
                  })}
                />
              </View>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.thumbnailContainer}
            >
              {images.map((image, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setImageIndex(index)}
                >
                  <Image
                    source={{ uri: image.uri }}
                    style={[
                      styles.thumbnail,
                      imageIndex === index && styles.selectedThumbnail
                    ]}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Car Details */}
          <View style={styles.detailsContainer}>
            <Text style={styles.title}>
              {`${car?.make} ${car?.model} ${car?.modelYear} ${car?.exactModel ? `| ${car?.exactModel}` : ''}`}
            </Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={[styles.subtitle,{
                fontWeight: 'bold'
              }]}>
                {`${numberWithCommas(car?.exactMileage)} KM `}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  Share.share({
                    message: `Check out this ${car?.make} ${car?.model} ${car?.modelYear}

https://www.carsareus.co.za/cars/details/${car?.id}`
                  });
                }}
                style={{ padding: 8 }}
              >
                <Icon name="share-outline" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            {/* Values */}
            <View style={styles.valuesContainer}>
              <View style={styles.valueItem}>
                <Text style={styles.valueLabel}>Trade Value</Text>
                <View style={styles.priceContainer}>
                  <Text style={styles.currency}>ZAR</Text>
                  <Text style={styles.price}>
                    {numberWithCommas(car?.bookValue)}
                  </Text>
                </View>
              </View>

              <View style={styles.valueItem}>
                <Text style={styles.valueLabel}>Retail Value</Text>
                <View style={styles.priceContainer}>
                  <Text style={styles.currency}>ZAR</Text>
                  <Text style={styles.price}>
                    {numberWithCommas(car?.retailValue)}
                  </Text>
                </View>
              </View>
            </View>



            {getRemarks()}
            {InterestBid()}
            {renderInspectionReport()}


          </View>
        </View>
      </ScrollView>

      <ImageView
        images={images}
        imageIndex={imageIndex}
        visible={showImageViewer}
        onRequestClose={() => setShowImageViewer(false)}
      />

      {car?.auctionEndTime && !(timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0) ? (
        <View style={styles.timerContainer}>
          <View style={styles.timerSection}>
            <Text style={styles.timerLabel}>Time Remaining</Text>
            <Text style={styles.timerText}>
              {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.bidButton}
            onPress={() => setShowBidSheet(true)}
          >
            <Text style={styles.bidButtonText}>Place Bid</Text>
          </TouchableOpacity>
        </View>
      ): <></>}



      <Modal
        animationType="slide"
        transparent={true}
        visible={showBidSheet}
        onRequestClose={() => setShowBidSheet(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowBidSheet(false)}
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1, justifyContent: 'flex-end' }}
          >
            <Pressable>
              <View style={styles.modalContainer}>
                <ScrollView
                  contentContainerStyle={styles.modalContent}
                  keyboardShouldPersistTaps="handled"
                  showsVerticalScrollIndicator={false}
                >
                  <View style={styles.bottomSheetContent}>
                    <View style={styles.bottomSheetHeader}>
                      <Text style={styles.bottomSheetTitle}>Bank Details</Text>
                      <TouchableOpacity onPress={() => setShowBidSheet(false)}>
                        <IoniconsIcon name="close" size={24} color={Colors.dark} />
                      </TouchableOpacity>
                    </View>

                    <View style={styles.bankDetailsContainer}>
                      <View style={styles.bankDetailItem}>
                        <Text style={styles.bankDetailLabel}>Bank Name:</Text>
                        <Text style={styles.bankDetailValue}>First National Bank</Text>
                      </View>

                      <View style={styles.bankDetailItem}>
                        <Text style={styles.bankDetailLabel}>Account Number:</Text>
                        <Text style={styles.bankDetailValue}>63104864615</Text>
                      </View>

                      <View style={styles.bankDetailItem}>
                        <Text style={styles.bankDetailLabel}>IFSC Code:</Text>
                        <Text style={styles.bankDetailValue}>FIRNZAJJ</Text>
                      </View>

                      <View style={styles.bankDetailItem}>
                        <Text style={styles.bankDetailLabel}>Account Holder Name:</Text>
                        <Text style={styles.bankDetailValue}>CARSAREUS</Text>
                      </View>
                    </View>

                    <View style={styles.priceInputContainer}>
                      <View style={styles.priceInputWrapper}>
                        <View style={styles.currencyLabel}>
                          <Text style={styles.currencyText}>ZAR</Text>
                        </View>
                        <TextInput
                          style={styles.priceInput}
                          keyboardType="numeric"
                          placeholder="0.00"
                          value={bidAmountRef.current}
                          onChangeText={(value) => setBidAmount(formatNumber(value))}
                          placeholderTextColor="#666"
                        />
                      </View>
                      <Text style={styles.vatText}>
                        <Text style={styles.asterisk}>*</Text>
                        All bids placed are inclusive of VAT
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={[
                        styles.confirmBidButton,
                        (!bidAmount && styles.disabledButton)
                      ]}
                      onPress={registerBid}
                      disabled={!bidAmount}
                    >
                      <Text style={styles.confirmBidButtonText}>Place Bid</Text>
                    </TouchableOpacity>
                  </View>
                </ScrollView>
              </View>
            </Pressable>
          </KeyboardAvoidingView>
        </Pressable>
      </Modal>

      <TouchableOpacity
        onPress={openWhatsApp}
        style={{
          position: 'absolute',
          bottom: 100,
          right: 20,
          backgroundColor: '#25D366',
          padding: 15,
          borderRadius: 30,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
          elevation: 5,
          zIndex: 50,
        }}
      >
        <FontAwesomeIcon name="whatsapp" size={24} color="#fff" />
        <Text style={{ color: '#fff', fontWeight: '500' }}>Interested</Text>
      </TouchableOpacity>
    </SafeScreen>
  );
};

export default CarDetails;
