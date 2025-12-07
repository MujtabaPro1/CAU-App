import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import styles from './styles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { Colors } from '../../constants/Colors';
import { useSelector } from 'react-redux';
import { Paths } from '../../navigation/paths';
import { numberWithCommas } from '../../utils';
import { getBid, getCarDetails } from '../../utils/carHelpers';

const CarItem = ({ navigation, item, index }: { navigation: any, item: any, index: number }) => {
  
  
    const targetTime = item?.auctionEndTime ?? new Date();
    const user = useSelector((state: any) => state.auth.user);
  
  
    const calculateTimeLeft = () => {
      const now: any = new Date();
      const targetDate: any = new Date(targetTime);
      const difference = targetDate - now;
  
      if (difference <= 0) {
        return { hours: '00', minutes: '00', seconds: '00' };
      }
  
      return {
        hours: padNumber(Math.floor(difference / (1000 * 60 * 60))),
        minutes: padNumber(Math.floor((difference / 1000 / 60) % 60)),
        seconds: padNumber(Math.floor((difference / 1000) % 60))
      };
    };
  
    const padNumber = (num: number) => num > 9 ? num.toString() : '0' + num;
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  
    useEffect(() => {
      const timer = setInterval(() => {
        setTimeLeft(calculateTimeLeft());
      }, 1000);
      return () => clearInterval(timer);
    }, []);
  
    const renderBadge = () => (
      <View style={styles.badgeContainer}>
        <Text style={[styles.badge, {
          color: item?.organizationId ? Colors.primary : '#970032'
        }]}>
          {item?.organizationId ? "Corporate" : "Individual"}
        </Text>
      </View>
    );
  
    const renderTimer = () => (
      item?.auctionEndTime && 
      (timeLeft.hours > 0 || timeLeft.minutes > 0 || timeLeft.seconds > 0) && (
        <View style={styles.timer}>
          <Ionicons name="timer-outline" size={12} color={Colors.white} />
          <Text style={styles.timerText}>
            {`${timeLeft.hours}:${timeLeft.minutes}:${timeLeft.seconds}`}
          </Text>
        </View>
      )
    );
  
    const renderCarImage = () => (
      <View style={styles.imageContainer}>
        <Image
          source={{uri: item?.coverImage?.url || '../../assets/images/car-placeholder.png'}}
          style={styles.image}
        />
        {renderBadge()}
        {renderTimer()}
      </View>
    );
  
    const renderCarInfo = () => (
      <View>
        <Text style={styles.title} numberOfLines={2}>
          {`${item?.make} ${item?.model} ${item?.modelYear}${item?.exactModel ? ` | ${item?.exactModel}` : ''}`}
        </Text>
        <Text style={[styles.details,{
          fontWeight: 'bold'
        }]} numberOfLines={1}>{getCarDetails(item)}</Text>
      </View>
    );
  
    const renderValue = (label: string, value: string | number, locked: boolean = false) => (
      <View style={styles.valueItem}>
        <Text style={[styles.label, { fontSize: RFPercentage(1.0), color: '#000',    opacity: 0.75, }]}>{label}</Text>
        <View style={[styles.priceContainer, { marginTop: 4 }]}>
          {!locked && value ? (
            <>
              <Text style={[styles.currency, { fontSize: RFPercentage(1.0), color: label == 'Selling Price' ? '#05382d' : Colors.black }]}>ZAR </Text>
              <Text style={[styles.price, { fontSize: RFPercentage(1.4), fontWeight: '600', color: label == 'Selling Price' ? '#05382d' : Colors.black }]}>
                {numberWithCommas(value)}
              </Text>
            </>
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <AntDesign name="lock" size={RFPercentage(2)} color={Colors.gray} />
              <Text style={{ marginLeft: 4, fontSize: RFPercentage(1.4), color: Colors.gray }}>Login to view</Text>
            </View>
          )}
        </View>
      </View>
    );
  
    const renderValues = () => (
      <View>
        <View style={styles.valueRow}>
          {renderValue('Trade Value', item?.bookValue, !user)}
          {renderValue('Retail Value', item?.retailValue, !user)}
        </View>
        {user && (
          <View style={[styles.valueRow,{
            marginTop: 8,
          }]}>
            { item?.sellingPrice ? renderValue('Selling Price', item?.sellingPrice,false) : <></>}
          </View>
        )}
      </View>
    );
  
    return (
      <TouchableOpacity
        style={[styles.card, {
          backgroundColor: index % 2 === 0 ? '#F5F5F5' : '#fff',
          position: 'relative'
        }]}
        onPress={() => {
          navigation.navigate(Paths.CarDetails, { id: item.id })
        }}
      >
        {renderCarImage()}
        <View style={styles.content}>
          {renderCarInfo()}
          {renderValues()}
        </View>
      </TouchableOpacity>
    );
  };
  

  export default CarItem;