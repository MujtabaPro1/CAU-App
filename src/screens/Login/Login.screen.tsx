import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
  TextInput,
  Alert
} from 'react-native';
import GlobalStyle from '@/theme/global.style';
import styles from './Login.style';
import { AppButton } from '@/components/Button';
import { Colors } from '@/theme/color';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { RFPercentage } from 'react-native-responsive-fontsize';
import {SafeScreen} from "@/components/templates";
import {Paths} from "@/navigation/paths";
import * as Yup from 'yup';
import {useFormik} from 'formik';
import { useDispatch } from 'react-redux';
import { setUser } from '@/store/slices/authSlice';
import { APIURL } from '@/constants/AppUrls';
import axios from 'axios';
import axiosInstance from '@/services/axiosInstance';
import PhoneInput from 'react-native-phone-number-input';

const Login = ({ navigation, route }: { navigation: any, route: any }) => {
  const dispatch = useDispatch();
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState(1);
  const [phoneError, setPhoneError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selection,setSelection] = useState(1);

  // Handle selection change between phone and email
  const handleSelectionChange = (newSelection: number) => {
    setSelection(newSelection);
    formik.resetForm();
  };
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      phone: '',
      email: '',
      password: ''
    },
    validationSchema: Yup.object({
      phone: selection === 1 ? Yup.string()
        .min(8, 'Please enter a valid phone number')
        .required('Phone number is required') : Yup.string(),
      email: selection === 2 ? Yup.string()
        .email('Invalid email address')
        .required('Email is required') : Yup.string(),
      password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required')
    }),
    onSubmit: values => {
      handleSubmit(values);
    }
  });




  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const endpoint = selection === 1
        ? 'dealer-sign-in'
        : 'dealer-sign-in-email';

      const payload = selection === 1
        ? { phone: values.phone.replace('+', ''), password: values.password }
        : { email: values.email, password: values.password };


      console.log('payload',payload);
      const response = await axiosInstance.post(`/api/auth/${endpoint}`,payload);
      if (response?.response?.data?.error) {
        Alert.alert('Error', `Invalid ${selection === 1 ? 'Phone' : 'Email'} or Password`);
        return;
      }
      const user = await response.data;

      if (user.error) {
        Alert.alert('Error', `Invalid ${selection === 1 ? 'Phone' : 'Email'} or Password`);
      } else {
        dispatch(setUser(user));
        Alert.alert(
          'Success',
          `Welcome ${user.firstName} ${user.lastName}`,
          [{ text: 'OK', onPress: () => navigation.navigate(Paths.Dashboard,{
            screen: 'Cars'
          }) }]
        );
      }
    } catch (error: any) {
      console.log(error.response.data);
      Alert.alert('Error', 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const Form = () => {
    const phoneInput = useRef<any>(null);

    return (
      <>
        <View
          style={{
            width: '100%',
            marginTop: 24,
          }}
        >
          {selection === 1 ? (
            <View style={{ marginTop: 8 }}>
              <Text>Enter your Phone Number</Text>
              <PhoneInput
                ref={phoneInput}
                containerStyle={[styles.inputContainer, { 
                  height: 50,
                  width: '100%',
                }]}
                textContainerStyle={{
                  borderRadius: 8,
                  backgroundColor: 'transparent',
                  paddingVertical: 0,
                }}
                defaultValue={formik.values.phone}
                defaultCode="ZA"
                layout="first"
                onChangeText={(text) => {
                  formik.setFieldValue('phone', text);
                }}
                onChangeFormattedText={(text) => {
                  formik.setFieldValue('phone', text);
                }}
                withDarkTheme={false}
                withShadow={false}
                autoFocus={false}
                placeholder="Enter phone number"
                textInputStyle={{
                  color: Colors.black,
                  height: 50,
                  padding: 0,
                }}
                codeTextStyle={{
                  color: Colors.textGrey,
                }}
                flagButtonStyle={{
                  width: 55,
                }}
              />
              {formik.touched.phone && formik.errors.phone && (
                <Text style={{ color: 'red' }}>{formik.errors.phone}</Text>
              )}
            </View>
          ) : (
            <View style={{ marginTop: 8 }}>
              <Text>Enter your Email address</Text>
              <TextInput
                style={[styles.inputContainer, { height: 50 }]}
                value={formik.values.email}
                onChangeText={formik.handleChange('email')}
                onBlur={formik.handleBlur('email')}
                placeholder={'Enter Email Address'}
                autoCapitalize="none"
                keyboardType="email-address"
              />
              {formik.touched.email && formik.errors.email && (
                <Text style={{ color: 'red' }}>{formik.errors.email}</Text>
              )}
            </View>
          )}

          <View style={{ marginTop: 20, position: 'relative' }}>
            <Text>Enter your Password</Text>
            <View>
              <TextInput
                style={[styles.inputContainer, { height: 48 }]}
                value={formik.values.password}
                onChangeText={formik.handleChange('password')}
                onBlur={formik.handleBlur('password')}
                placeholder={'Enter Password'}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <View style={styles.iconContainer}>
                {formik.values.password?.length >= 6 && (
                  <AntDesign
                    style={{ position: 'absolute', left: -50, top: 6 }}
                    name="checkcircle"
                    color={Colors.primary}
                    size={16}
                  />
                )}
                <TouchableOpacity
                style={{
                  position: 'absolute',
                  right: 10,
                  top: 5
                }}
                onPress={() => setShowPassword(!showPassword)}>
                  <AntDesign
                    name={showPassword ? "eyeo" : "eye"}
                    color={Colors.textGrey}
                    size={20}
                    
                  />
                </TouchableOpacity>
              </View>
            </View>
            {formik.touched.password && formik.errors.password && (
              <Text style={{ color: 'red' }}>{formik.errors.password}</Text>
            )}
          </View>
        </View>
      </>
    );
  };



  return (
    <>
      <SafeScreen >
      <KeyboardAwareScrollView>
          <View style={[GlobalStyle.dFlex, styles.container, { flex: 1, paddingTop: 60, }]}>
            <Image
              source={require('@/theme/assets/images/Logo.png')}
              style={styles.logo}
            />
            <Text
              style={[
                GlobalStyle.textBold,
                {
                  color: Colors.primary,
                  fontSize: RFPercentage(2.3),
                  alignSelf: 'flex-start',
                },
              ]}
            >
               SIGN IN
            </Text>

              <View style={styles.btnGroup}>
                  <TouchableOpacity 
                    style={[styles.btn, selection === 1 ? { backgroundColor: Colors.primary } : null]} 
                    onPress={() => handleSelectionChange(1)}
                  >
                      <Text style={[styles.btnText, selection === 1 ? { color: "white" } : null]}>Phone</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.btn, selection === 2 ? { backgroundColor: Colors.primary } : null]} 
                    onPress={() => handleSelectionChange(2)}
                  >
                      <Text style={[styles.btnText, selection === 2 ? { color: "white" } : null]}>Email</Text>
                  </TouchableOpacity>
              </View>



              <View style={styles.formContainer}>
                {Form()}
            </View>
          </View>
          <View
            style={[
              GlobalStyle.w100,
              GlobalStyle.alignCenter,
              GlobalStyle.justifyCenter,
              {
                padding: 24,
              },
            ]}
          >
            <AppButton
              style={{
                padding: 10,
              }}
              textStyle={[
                GlobalStyle.textBold,
                {
                  color: Colors.white,
                },
              ]}
              isLoading={loading}
              title={'Login'}
              disabled={selection === 1 ? !(formik.values.phone?.length > 0) : !(formik.values.email?.length > 0)}
              onClick={() => {
                handleSubmit(formik.values);
              }}
            />
                <View style={{marginTop: 20, display: 'flex',flexDirection: 'row'}}>
              <Text style={styles.dontHaveText}>Don't have an account? </Text>
                  <TouchableOpacity
                      onPress={()=>{
                          navigation.navigate(Paths.Signup)
                      }}><Text style={styles.signup}>Sign up</Text></TouchableOpacity>
              </View>
            <View style={{ marginTop: 12, marginBottom: 12 }}>
              {step == 1 && (
                <>
                  <Text
                    style={{
                      fontSize: RFPercentage(1.5),
                      opacity: 0.3,
                    }}
                  >
                    By clicking continue you agree to our{' '}
                  </Text>
                  <View
                    style={[
                      GlobalStyle.dFlex,
                      GlobalStyle.alignCenter,
                      {
                        marginTop: 4,
                      },
                    ]}
                  >
                    <TouchableOpacity
                      onPress={() => {
                        navigation.navigate(Paths.Terms);
                      }}
                    >
                      <Text
                        style={{
                          fontSize: RFPercentage(1.6),
                          color: Colors.primary,
                        }}
                      >
                        Terms & Conditions
                      </Text>
                    </TouchableOpacity>
                    <Text
                      style={{
                        opacity: 0.3,
                        fontSize: RFPercentage(1.6),
                      }}
                    >
                      &nbsp;and&nbsp;
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        navigation.navigate(Paths.Privacy);
                      }}
                    >
                      <Text
                        style={{
                          fontSize: RFPercentage(1.6),

                          color: Colors.primary,
                        }}
                      >
                          Privacy Policy
                      </Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          </View>
      </KeyboardAwareScrollView>
      </SafeScreen>
    </>
  );
};

export default Login;
