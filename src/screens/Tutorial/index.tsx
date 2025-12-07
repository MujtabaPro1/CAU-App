import React, { useEffect, useState } from 'react';
import { Dimensions, Image, Text, View, TouchableOpacity, ImageBackground } from 'react-native';
import GlobalStyle from '@/theme/global.style';
import styles from './style';
import { Colors } from '@/theme/color';
import messaging from '@react-native-firebase/messaging';
import { RFPercentage } from 'react-native-responsive-fontsize';
import {Paths} from "@/navigation/paths";

const Tutorials = ({ navigation }) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        messaging()
            .requestPermission({
                provisional: true,
            })
            .then(res => {
                console.log(res);
            });
    }, []);

    return (
        <View style={styles.container}>
            <ImageBackground
                source={{
                    uri: 'https://images.unsplash.com/photo-1469285994282-454ceb49e63c?q=80&w=2971&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                }}
                style={styles.imageBackground}
            >
            <View style={styles.overlay}>
            <View style={styles.logoContainer}>
                <Image
                    source={require('@/theme/assets/images/Logo.png')}
                    style={styles.logo}
                />
            </View> 
                <Text style={styles.title}>
                    Welcome to Cars Are Us
                </Text>
                <Text style={styles.description}>
                    Discover and explore the finest collection of classic and unique automobiles
                </Text>
                <TouchableOpacity
                    style={styles.btnNext}
                    onPress={() => navigation.navigate(Paths.Login)}
                >
                    <Text style={styles.btnText}>Get Started</Text>
                </TouchableOpacity>
            </View>
            </ImageBackground>
        </View>
    );
};

export default Tutorials;
