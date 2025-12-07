import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  SectionList,
  TextInput,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '@/theme/color';
import messaging from '@react-native-firebase/messaging';
import { Modal, ScrollView } from 'react-native';

interface CarMake {
  id: number;
  name: string;
}

interface MakeDropdownProps {
  data: CarMake[];
  onSelect: (make: CarMake) => void;
  disabled: boolean;
  onClose: () => void;
}

const MakeDropdown = ({ data, onSelect, disabled, onClose }: MakeDropdownProps) => {
  return (
    <View style={styles.dropdownContainer}>
      <TouchableOpacity 
        style={styles.dropdownBackdrop} 
        onPress={onClose}
      />
      <View style={styles.dropdown}>
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.dropdownItem}
              onPress={() => onSelect(item)}
              disabled={disabled}
            >
              <Text style={styles.dropdownText}>{item.name}</Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.dropdownList}
          showsVerticalScrollIndicator={true}
          bounces={false}
        />
      </View>
    </View>
  );
};

const NotificationPreference = ({ navigation }) => {
  const [makeEnabled, setMakeEnabled] = useState(false);
  const [lifeOffersEnabled, setLifeOffersEnabled] = useState(false);
  const [makeInput, setMakeInput] = useState('');
  const [selectedMakes, setSelectedMakes] = useState<CarMake[]>([]);
  const [priceEnabled, setPriceEnabled] = useState(false);
  const [showPriceModal, setShowPriceModal] = useState(false);
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [priceLabel, setPriceLabel] = useState('');
  const [mileageEnabled, setMileageEnabled] = useState(false);
  const [showMileageModal, setShowMileageModal] = useState(false);
  const [mileageFrom, setMileageFrom] = useState('');
  const [mileageTo, setMileageTo] = useState('');
  const [mileageLabel, setMileageLabel] = useState('');

  // Load saved price range preferences
  useEffect(() => {
    const loadPricePreferences = async () => {
      try {
        const savedPriceEnabled = await AsyncStorage.getItem('priceEnabled');
        const savedPriceFrom = await AsyncStorage.getItem('priceFrom');
        const savedPriceTo = await AsyncStorage.getItem('priceTo');
        const savedPriceLabel = await AsyncStorage.getItem('priceLabel');
        const savedMileageEnabled = await AsyncStorage.getItem('mileageEnabled');
        const savedMileageFrom = await AsyncStorage.getItem('mileageFrom');
        const savedMileageTo = await AsyncStorage.getItem('mileageTo');
        const savedMileageLabel = await AsyncStorage.getItem('mileageLabel');

        
        console.log('Saved price preferences:', savedPriceEnabled, savedPriceFrom, savedPriceTo);
        console.log('Saved mileage preferences:', savedMileageEnabled, savedMileageFrom, savedMileageTo);

        if (savedPriceEnabled === 'true') {
          setPriceEnabled(true);
        }
        if (savedPriceFrom) {
          setPriceFrom(savedPriceFrom);
        }
        if (savedPriceTo) {
          setPriceTo(savedPriceTo);
        }
        if (savedPriceLabel) {
          setPriceLabel(savedPriceLabel);
        }
        if (savedMileageEnabled === 'true') {
          setMileageEnabled(true);
        }
        if (savedMileageFrom) {
          setMileageFrom(savedMileageFrom);
        }
        if (savedMileageTo) {
          setMileageTo(savedMileageTo);
        }
        if (savedMileageLabel) {
          setMileageLabel(savedMileageLabel);
        }
      } catch (error) {
        console.error('Error loading price preferences:', error);
      }
    };

    loadPricePreferences();
  }, []);
  const [carMakes, setCarMakes] = useState<CarMake[]>([]);
  const [filteredMakes, setFilteredMakes] = useState<CarMake[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const SELECTED_MAKES_KEY = '@selected_makes';
  const MAKE_ENABLED_KEY = '@make_enabled';

  useEffect(() => {
    loadMakeEnabled();
    loadSelectedMakes();
  }, []);

  useEffect(() => {
    saveMakeEnabled();
    if (makeEnabled) {
      fetchCarMakes();
      // Resubscribe to all makes
      selectedMakes.forEach(async (make) => {
        await messaging()
          .subscribeToTopic(make.name.toLowerCase().replace(/\s+/g, '_'))
          .then(() => console.log('Resubscribed to make:', make.name))
          .catch((e) => console.log('Error resubscribing to make:', e));
      });
    } else {
      // Unsubscribe from all makes
      selectedMakes.forEach(async (make) => {
        await messaging()
          .unsubscribeFromTopic(make.name.toLowerCase().replace(/\s+/g, '_'))
          .then(() => console.log('Unsubscribed from make:', make.name))
          .catch((e) => console.log('Error unsubscribing from make:', e));
      });
    }
  }, [makeEnabled]);

  const loadMakeEnabled = async () => {
    try {
      const savedMakeEnabled = await AsyncStorage.getItem(MAKE_ENABLED_KEY);
      if (savedMakeEnabled !== null) {
        setMakeEnabled(JSON.parse(savedMakeEnabled));
      }
    } catch (error) {
      console.error('Error loading make enabled state:', error);
    }
  };

  const saveMakeEnabled = async () => {
    try {
      await AsyncStorage.setItem(MAKE_ENABLED_KEY, JSON.stringify(makeEnabled));
    } catch (error) {
      console.error('Error saving make enabled state:', error);
    }
  };

  const loadSelectedMakes = async () => {
    try {
      const savedMakes = await AsyncStorage.getItem(SELECTED_MAKES_KEY);
      if (savedMakes) {
        const makes = JSON.parse(savedMakes);
        setSelectedMakes(makes);
      }
    } catch (error) {
      console.error('Error loading selected makes:', error);
    }
  };

  useEffect(() => {
    if (makeInput && carMakes.length > 0) {
      const searchTerm = makeInput.toLowerCase().trim();
      const filtered = carMakes.filter(make => {
        if (!make || typeof make !== 'object') return false;
        const makeName = make.name || make.toString();
        return typeof makeName === 'string' && makeName.toLowerCase().includes(searchTerm);
      });
      console.log('Filtered makes:', filtered);
      setFilteredMakes(filtered);
      setShowDropdown(true);
    } else {
      setFilteredMakes([]);
      setShowDropdown(false);
    }
  }, [makeInput, carMakes]);

  const fetchCarMakes = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('https://api.carsareus.co.za/api/1.0/car-options/car-make');
      const data = await response.json();
 
      setCarMakes(data?.data);
    } catch (error) {
      console.error('Error fetching car makes:', error);
      setCarMakes([]);
    } finally {
      setIsLoading(false);
    }
  };


  const savePreferences = () => {
    // TODO: Implement save functionality
    console.log('Saving preferences...');
  };

  const handleSelectMake = async (make: CarMake) => {
    if (selectedMakes.length < 3 && !selectedMakes.some(m => m.id === make.id)) {
      try {
        console.log('Subscribing to make:', make.name);
        await messaging()
          .subscribeToTopic(make.name)
          .then(() => console.log('Subscribed to make:', make.name))
          .catch((e) => console.log('Error subscribing to make:', e));

        if(priceEnabled && priceFrom && priceTo){
          await messaging().unsubscribeFromTopic('Price-' + priceFrom + '-' + priceTo + '-' + make.name);
        }

        const updatedMakes = [...selectedMakes, make];
        setSelectedMakes(updatedMakes);
        await AsyncStorage.setItem(SELECTED_MAKES_KEY, JSON.stringify(updatedMakes));
        setMakeInput('');
        setShowDropdown(false);
      } catch (error) {
        console.error('Error in handleSelectMake:', error);
      }
    }
  };

  const handleRemoveMake = async (make: CarMake) => {
    try {
      console.log('Unsubscribing from make:', make.name);
      await messaging()
        .unsubscribeFromTopic(make.name)
        .then(() => console.log('Unsubscribed from make:', make.name))
        .catch((e) => console.log('Error unsubscribing from make:', e));

      const updatedMakes = selectedMakes.filter(m => m.id !== make.id);
      setSelectedMakes(updatedMakes);
      await AsyncStorage.setItem(SELECTED_MAKES_KEY, JSON.stringify(updatedMakes));
    } catch (error) {
      console.error('Error in handleRemoveMake:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-left" size={24} color={Colors.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notification Preference</Text>
        </View>
        
        <View style={styles.content}>

        <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Live Offers Notifications</Text>
              <Switch
                value={lifeOffersEnabled}
                onValueChange={(val)=>{
                    if(val){
                      messaging()
                      .subscribeToTopic("new_car_pushed")
                      .then(() => console.log("Subscribed to topic:", 'new_car_pushed'))
                      .catch((e) => {
                        console.log(e);
                      });
                    }else{
                      messaging()
                      .unsubscribeFromTopic("new_car_pushed")
                      .then(() => console.log("Unsubscribed from topic:", 'new_car_pushed'))
                      .catch((e) => {
                        console.log(e);
                      });
                    }
                    setLifeOffersEnabled(val);
                }}
                trackColor={{ false: '#767577', true: Colors.primary }}
              />
            </View>
          </View>

          {/* Make Section */}
          <View style={[styles.section,{
            zIndex: 1
          }]}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Make Notifications</Text>
              <Switch
                value={makeEnabled}
                onValueChange={async (value) => {
                  setMakeEnabled(value);

                  if(value){
                    await AsyncStorage.setItem('makeEnabled', 'true');
                  }else{
                    await AsyncStorage.setItem('makeEnabled', 'false');
                  }
                  if (value) {
                    // Resubscribe to all makes when enabled
                    for (const make of selectedMakes) {
                      const topic = make.name;
                      try {
                        await messaging().subscribeToTopic(topic);
                        if(priceEnabled && priceFrom && priceTo){
                          await messaging().unsubscribeFromTopic('Price-' + priceFrom + '-' + priceTo + '-' + topic);
                          console.log('Resubscribed to make:', 'Price-' + priceFrom + '-' + priceTo + '-' + topic);
                        }else{
                          console.log('Resubscribed to make:', topic);
                        }
                      } catch (e) {
                        console.error('Error subscribing to make:', topic, e);
                      }
                    }
                  } else {
                    // Unsubscribe from all makes when disabled
                    for (const make of selectedMakes) {
                      const topic = make.name;
                      try {
                        await messaging().unsubscribeFromTopic(topic);
                        if(priceEnabled && priceFrom && priceTo){
                          await messaging().unsubscribeFromTopic('Price-' + priceFrom + '-' + priceTo + '-' + topic);
                        }
                        console.log('Unsubscribed from make:', topic);
                      } catch (e) {
                        console.error('Error unsubscribing from make:', topic, e);
                      }
                    }
                  }
                }}
                trackColor={{ false: '#767577', true: Colors.primary }}
              />
            </View>
            {makeEnabled && (
              <View>
                <View>
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Search car make (max 3)"
                      value={makeInput}
                      onChangeText={setMakeInput}
                      returnKeyType="done"
                    />
                    {isLoading && (
                      <View style={styles.loader}>
                        <ActivityIndicator color={Colors.primary} />
                      </View>
                    )}
                  </View>
                  {showDropdown && (
                    <View style={[styles.dropdown,{
                      zIndex: 1
                    }]}>
                      <FlatList
                        nestedScrollEnabled={true}
                        data={filteredMakes}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item }) => (
                          <TouchableOpacity
                            style={styles.dropdownItem}
                            onPress={() => handleSelectMake(item)}
                            disabled={selectedMakes.length >= 3}
                          >
                            <Text style={styles.dropdownText}>{item.name}</Text>
                          </TouchableOpacity>
                        )}
                        style={{ maxHeight: 300 }}
                        nestedScrollEnabled
                      />
                    </View>
                  )}
                  <View style={styles.chipsContainer}>
                    {selectedMakes.map((make) => (
                      <View key={make.id} style={styles.chip}>
                        <Text style={styles.chipText}>{make.name}</Text>
                        <TouchableOpacity
                          onPress={() => handleRemoveMake(make)}
                          style={styles.chipRemove}
                        >
                          <Icon name="close-circle" size={18} color="#666" />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            )}
          </View> 

          {/* Price Section */}
          <View style={[styles.section,{
            zIndex: -1
          }]}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Price Range Notifications</Text>
              <Switch
                value={priceEnabled}
                onValueChange={async (value)=>{
                  setPriceEnabled(value);

                  if(value){
                    await AsyncStorage.setItem('priceEnabled', 'true');
                  }else{
                    await AsyncStorage.setItem('priceEnabled', 'false');
                  }

                  try {
                    if(value && priceFrom && priceTo){

                      if(makeEnabled && selectedMakes){
                        for (const make of selectedMakes) {
                          await messaging().subscribeToTopic('Price-' + priceFrom + '-' + priceTo + '-' + make.name);
                          console.log('Subscribed to make:', 'Price-' + priceFrom + '-' + priceTo + '-' + make.name);
                        }
                      }else{
                        await messaging().subscribeToTopic('Price-' + priceFrom + '-' + priceTo);
                        console.log('Subscribed from price range:', 'Price-' + priceFrom + '-' + priceTo);
                      }
                     
                    }else{
                      if(priceFrom && priceTo) {
                   
                      if(makeEnabled && selectedMakes){
                        for (const make of selectedMakes) {
                          await messaging().unsubscribeFromTopic('Price-' + priceFrom + '-' + priceTo + '-' + make.name);
                          console.log('Unsubscribed from make:', 'Price-' + priceFrom + '-' + priceTo + '-' + make.name);
                        }
                      }else{
                        await messaging().unsubscribeFromTopic('Price-' + priceFrom + '-' + priceTo);
                        console.log('Unsubscribed from price range:', priceFrom + '-' + priceTo);
                      }

                    }
                  }

                  } catch (error) {
                    console.error('Error updating price notification status:', error);
                  }
                }}
                trackColor={{ false: '#767577', true: Colors.primary }}
              />
            </View>
            {priceEnabled && (
              <TouchableOpacity
                style={styles.dropdownButton}
                onPress={() => setShowPriceModal(true)}
              >
                <Text style={styles.dropdownButtonText}>
                  {priceFrom && priceTo
                    ? priceLabel
                    : 'Select price range'}
                </Text>
                <Icon name="chevron-down" size={24} color={Colors.dark} />
              </TouchableOpacity>


            )}
          </View>


   {/* Price Section */}
   <View style={[styles.section,{
            zIndex: -1
          }]}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Mileage Range Notifications</Text>
              <Switch
                value={mileageEnabled}
                onValueChange={async (value)=>{
                  setMileageEnabled(value);

                  if(value){
                    await AsyncStorage.setItem('mileageEnabled', 'true');
                  }else{
                    await AsyncStorage.setItem('mileageEnabled', 'false');
                  }

                  try {
                    if(value && mileageFrom && mileageTo){

                      if(mileageFrom && mileageTo){
                        await messaging().subscribeToTopic('Mileage-' + mileageFrom + '-' + mileageTo);
                        console.log('Subscribed to mileage range:', 'Mileage-' + mileageFrom + '-' + mileageTo);
                      }
                      if(makeEnabled && selectedMakes){
                        for (const make of selectedMakes) {
                          await messaging().subscribeToTopic('Mileage-' + mileageFrom + '-' + mileageTo + '-' + make.name);
                          console.log('Subscribed to make:', 'Mileage-' + mileageFrom + '-' + mileageTo + '-' + make.name);
                        }
                      }

                    }else{
                      if(mileageFrom && mileageTo){
                        await messaging().unsubscribeFromTopic('Mileage-' + mileageFrom + '-' + mileageTo);
                        console.log('Unsubscribed from mileage range:', 'Mileage-' + mileageFrom + '-' + mileageTo);
                      }
                      if(makeEnabled && selectedMakes){
                        for (const make of selectedMakes) {
                          await messaging().unsubscribeFromTopic('Mileage-' + mileageFrom + '-' + mileageTo + '-' + make.name);
                          console.log('Unsubscribed from make:', 'Mileage-' + mileageFrom + '-' + mileageTo + '-' + make.name);
                        }
                      }
                    }
                  } catch (error) {
                    console.error('Error updating mileage notification status:', error);
                  }
                }}
                trackColor={{ false: '#767577', true: Colors.primary }}
              />
            </View>
            {mileageEnabled && (
              <TouchableOpacity
                style={styles.dropdownButton}
                onPress={() => setShowMileageModal(true)}
              >
                <Text style={styles.dropdownButtonText}>
                  {mileageFrom && mileageTo
                    ? mileageLabel
                    : 'Select mileage range'}
                </Text>
                <Icon name="chevron-down" size={24} color={Colors.dark} />
              </TouchableOpacity>

            )}
          </View>


        
        </View>

        <Modal
                visible={showPriceModal}
                transparent
                animationType="slide"
                onRequestClose={() => setShowPriceModal(false)}
              >
                <TouchableOpacity
                  style={styles.modalOverlay}
                  activeOpacity={1}
                  onPress={() => setShowPriceModal(false)}
                >
                  <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                      <Text style={styles.modalTitle}>Select Price Range</Text>
                      <TouchableOpacity onPress={() => setShowPriceModal(false)}>
                        <Icon name="close" size={24} color={Colors.dark} />
                      </TouchableOpacity>
                    </View>
                    <ScrollView>
                      {[
                        { label: 'Up to ZAR 50,000', min: '1000', max: '50000' },
                        { label: 'Up to ZAR 100,000', min: '51000', max: '100000' },
                        { label: 'Up to ZAR 150,000', min: '101000', max: '150000' },
                        { label: 'Up to ZAR 200,000', min: '151000', max: '200000' },
                        { label: 'Up to ZAR 250,000', min: '201000', max: '250000' },
                        { label: 'Up to ZAR 300,000', min: '251000', max: '300000' },
                        { label: 'Up to ZAR 350,000', min: '301000', max: '350000' },
                        { label: 'Up to ZAR 400,000', min: '351000', max: '400000' },
                        { label: 'Up to ZAR 450,000', min: '401000', max: '450000' },
                        { label: 'Up to ZAR 500,000', min: '451000', max: '500000' },
                        { label: 'ZAR 500,000 and above', min: '501000', max: '550000' },
                      ].map((range, index) => (
                        <TouchableOpacity
                          key={index}
                          style={[styles.priceOption, 
                            priceFrom === range.min && priceTo === range.max && styles.selectedPriceOption
                          ]}
                          onPress={async () => {
                            try {

                              setPriceFrom(range.min);
                              setPriceTo(range.max);
                              setPriceLabel(range.label);
                              setShowPriceModal(false);

                              if(priceFrom && priceTo){

                                if(makeEnabled && selectedMakes){
                                  for (const make of selectedMakes) {
                                    await messaging().unsubscribeFromTopic('Price-' + priceFrom + '-' + priceTo + '-' + make.name);
                                    console.log('Unsubscribed from make:', 'Price-' + priceFrom + '-' + priceTo + '-' + make.name);
                                  }
                                }else{
                                  await messaging().unsubscribeFromTopic('Price-' + priceFrom + '-' + priceTo);
                                  console.log('Unsubscribed from price range:', 'Price-' + priceFrom + '-' + priceTo);
                                }

                              }
                              
                              if(priceEnabled) {
                                await messaging().subscribeToTopic('Price-' + range.min + '-' + range.max);
                                console.log('Subscribed to price range:', range.min + '-' + range.max);
                             
                                if(makeEnabled && selectedMakes){
                                  for (const make of selectedMakes) {
                                    await messaging().subscribeToTopic('Price-' + range.min + '-' + range.max + '-' + make.name);
                                    console.log('Subscribed to make:', 'Price-' + range.min + '-' + range.max + '-' + make.name);
                                  }
                                }else{
                                  await messaging().subscribeToTopic('Price-' + range.min + '-' + range.max);
                                  console.log('Subscribed from price range:', 'Price-' + range.min + '-' + range.max);
                                }
                             
                              }

                              // Save new values to storage
                              await AsyncStorage.setItem('priceFrom', range.min);
                              await AsyncStorage.setItem('priceTo', range.max);
                              await AsyncStorage.setItem('priceLabel', range.label);
                              
                           
                            } catch (error) {
                              console.error('Error updating price range:', error);
                            }
                          }}
                        >
                          <Text style={[styles.priceOptionText,
                            priceFrom === range.min && priceTo === range.max && styles.selectedPriceOptionText
                          ]}>
                            {range.label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </TouchableOpacity>
              </Modal>
    

              <Modal
                visible={showMileageModal}
                transparent
                animationType="slide"
                onRequestClose={() => setShowMileageModal(false)}
              >
                <TouchableOpacity
                  style={styles.modalOverlay}
                  activeOpacity={1}
                  onPress={() => setShowMileageModal(false)}
                >
                  <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                      <Text style={styles.modalTitle}>Select Mileage Range</Text>
                      <TouchableOpacity onPress={() => setShowMileageModal(false)}>
                        <Icon name="close" size={24} color={Colors.dark} />
                      </TouchableOpacity>
                    </View>
                    <ScrollView contentContainerStyle={{
                      marginBottom: 20
                    }}>
                      {[
                        { label: 'Up to 50,000 KM', min: '1000', max: '50000' },
                        { label: 'Up to 100,000 KM', min: '51000', max: '100000' },
                        { label: 'Up to 150,000 KM', min: '101000', max: '150000' },
                        { label: 'Up to 200,000 KM', min: '151000', max: '200000' },
                        { label: 'Up to 250,000 KM', min: '201000', max: '250000' },
                        { label: 'Up to 300,000 KM', min: '251000', max: '300000' },
                        { label: '300,000 KM and above', min: '301000', max: '350000' },
                      ].map((range, index) => (
                        <TouchableOpacity
                          key={index}
                          style={[styles.priceOption, 
                            mileageFrom === range.min && mileageTo === range.max && styles.selectedPriceOption
                          ]}
                          onPress={async () => {
                            try {





                              if(mileageFrom && mileageTo){
                               
                                if(makeEnabled && selectedMakes){
                                  for (const make of selectedMakes) {
                                    await messaging().unsubscribeFromTopic('Mileage-' + mileageFrom + '-' + mileageTo + '-' + make.name);
                                    console.log('Unsubscribed from make:', 'Mileage-' + mileageFrom + '-' + mileageTo + '-' + make.name);
                                  }
                                }else{
                                  await messaging().unsubscribeFromTopic('Mileage-' + mileageFrom + '-' + mileageTo);
                                  console.log('Unsubscribed from mileage range:', 'Mileage-' + mileageFrom + '-' + mileageTo);
                                }
                              
                              }

                              setMileageFrom(range.min);
                              setMileageTo(range.max);
                              setMileageLabel(range.label);
                              setShowMileageModal(false);

                              if(mileageFrom && mileageTo){


                                if(mileageEnabled) {
                                  await messaging().subscribeToTopic('Mileage-' + range.min + '-' + range.max);
                                  console.log('Subscribed to mileage range:', range.min + '-' + range.max);
                                }
                                
                                if(makeEnabled && selectedMakes){
                                  for (const make of selectedMakes) {
                                    await messaging().subscribeToTopic('Mileage-' + range.min + '-' + range.max + '-' + make.name);
                                    console.log('Subscribed to make:', 'Mileage-' + range.min + '-' + range.max + '-' + make.name);
                                  }
                                }else{
                                  await messaging().subscribeToTopic('Mileage-' + range.min + '-' + range.max);
                                  console.log('Subscribed from mileage range:', 'Mileage-' + range.min + '-' + range.max);
                                }
                              }
                            

                              // Save new values to storage
                              await AsyncStorage.setItem('mileageFrom', range.min);
                              await AsyncStorage.setItem('mileageTo', range.max);
                              await AsyncStorage.setItem('mileageLabel', range.label);
                              

                   
                           
                            } catch (error) {
                              console.error('Error updating price range:', error);
                            }
                          }}
                        >
                          <Text style={[styles.priceOptionText,
                            mileageFrom === range.min && mileageTo === range.max && styles.selectedPriceOptionText
                          ]}>
                            {range.label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </TouchableOpacity>
              </Modal>
    

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  dropdownButtonText: {
    fontSize: 16,
    color: Colors.dark,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.dark,
  },
  priceOption: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectedPriceOption: {
    backgroundColor: Colors.primary + '15',
  },
  priceOptionText: {
    fontSize: 16,
    color: Colors.dark,
  },
  selectedPriceOptionText: {
    color: Colors.primary,
    fontWeight: '500',
  },
  loader: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 10,
  },
  dropdownContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  dropdownBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  dropdown: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginTop: 4,
    position: 'absolute',
    top: 60,
    left: 16,
    right: 16,
    maxHeight: 300,
    zIndex: 1001,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  dropdownList: {
    paddingVertical: 4,
  },
  dropdownItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
    paddingVertical: 4,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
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
    paddingHorizontal: 16,
    marginTop: 16,
    position: 'relative',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#000',
  },
  inputContainer: {
    position: 'relative',
    zIndex: 2000,
    marginBottom: 8,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  chipText: {
    fontSize: 14,
    marginRight: 4,
    color: '#333',
  },
  chipRemove: {
    marginLeft: 4,
  },
  rangeInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rangeInput: {
    flex: 1,
  },
  rangeSeparator: {
    marginHorizontal: 8,
    fontSize: 16,
    color: '#000',
  },
  saveButton: {
    backgroundColor: Colors.primary,
    margin: 16,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default NotificationPreference;
