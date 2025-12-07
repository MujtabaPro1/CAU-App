import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  TextInput,
  Alert
} from 'react-native';
import GlobalStyle from '@/theme/global.style';
import styles from './Register.style';
import { AppButton } from '@/components/Button';
import { Colors } from '@/theme/color';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { RFPercentage } from 'react-native-responsive-fontsize';
import {SafeScreen} from "@/components/templates";
import {Paths} from "@/navigation/paths";
import {useFormik} from "formik";
import * as Yup from 'yup';
import { APIURL } from '@/config/constants';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import PhoneInput from 'react-native-phone-number-input';
import { useRef } from 'react';

const Register = ({ navigation, route }) => {
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [area, setArea] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selection,setSelection] = useState(1);

  const [firstNameError, setFirstNameError] = useState(false);
  const [lastNameError, setLastNameError] = useState(false);
  const [companyNameError, setCompanyNameError] = useState(false);
  const [areaError, setAreaError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const phoneInput = useRef<any>(null);
  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      companyName: '',
      area: '',
      phone: '',
      password: ''
    },
    validationSchema: Yup.object({
      firstName: Yup.string()
        .required('First name is required'),
      lastName: Yup.string()
        .required('Last name is required'),
      email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
      companyName: Yup.string()
        .required('Company name is required'),
      area: Yup.string()
        .required('Area is required'),
      phone: Yup.string()
        .required('Phone number is required'),
      password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required')
    }),
    onSubmit: values => {
      onSubmit(values);
    }
  });



  const onSubmit = async (values) => {
    try {

  
      setLoading(true);
      const response = await fetch(APIURL + "/api/1.0/dealer/create", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          company: values.companyName,
          companyPhone: values.phone.replace('+', ''),
          area: values.area,
          password: values.password
        })
      });

      const data = await response.json();
      
      if (data?.user) {
        // Registration successful
        navigation.navigate(Paths.Login);
      } else {
        // Show error message
        Alert.alert(
          "Registration Error",
          data?.message || "An error occurred during registration"
        );
      }
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert(
        "Error",
        "An error occurred during registration. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const Form = () => {
   
    return (
      <>
        <View
          style={{
            width: '100%',
            marginTop: 24,
          }}
        >
            <View style={{ marginTop: 20 }}>
                <Text>
                    Enter your First Name
                </Text>
                <TextInput
                    style={[styles.inputContainer,{ height: 50 }]}
                    value={formik.values.firstName}
                    onChangeText={formik.handleChange('firstName')}
                    onBlur={formik.handleBlur('firstName')}
                    placeholder={'Enter First Name'}
                />
                {formik.touched.firstName && formik.errors.firstName && (
                    <Text style={{ color: 'red' }}>
                        {formik.errors.firstName}
                    </Text>
                )}
            </View>

            <View style={{ marginTop: 20 }}>
                <Text>
                    Enter your Last Name
                </Text>
                <TextInput
                    style={[styles.inputContainer,{ height: 50 }]}
                    value={formik.values.lastName}
                    onChangeText={formik.handleChange('lastName')}
                    onBlur={formik.handleBlur('lastName')}
                    placeholder={'Enter Last Name'}
                />
                {formik.touched.lastName && formik.errors.lastName && (
                    <Text style={{ color: 'red' }}>
                        {formik.errors.lastName}
                    </Text>
                )}
            </View>

            <View style={{ marginTop: 20 }}>
                <Text>
                    Enter your Email address
                </Text>
                <TextInput
                    style={[styles.inputContainer,{ height: 50 }]}
                    value={formik.values.email}
                    onChangeText={formik.handleChange('email')}
                    onBlur={formik.handleBlur('email')}
                    placeholder={'Enter Email Address'}
                    keyboardType="email-address"
                />
                {formik.touched.email && formik.errors.email && (
                    <Text style={{ color: 'red' }}>
                        {formik.errors.email}
                    </Text>
                )}
            </View>

            <View style={{ marginTop: 20 }}>
                <Text>
                    Enter your Company Name
                </Text>
                <TextInput
                    style={[styles.inputContainer,{ height: 50 }]}
                    value={formik.values.companyName}
                    onChangeText={formik.handleChange('companyName')}
                    onBlur={formik.handleBlur('companyName')}
                    placeholder={'Enter Company Name'}
                />
                {formik.touched.companyName && formik.errors.companyName && (
                    <Text style={{ color: 'red' }}>
                        {formik.errors.companyName}
                    </Text>
                )}
            </View>

            <View style={{ marginTop: 20 }}>
                <Text>
                    Enter your Area
                </Text>
                <TextInput
                    style={[styles.inputContainer,{ height: 50 }]}
                    value={formik.values.area}
                    onChangeText={formik.handleChange('area')}
                    onBlur={formik.handleBlur('area')}
                    placeholder={'Enter Area'}
                />
                {formik.touched.area && formik.errors.area && (
                    <Text style={{ color: 'red' }}>
                        {formik.errors.area}
                    </Text>
                )}
            </View>

            <View style={{ marginTop: 20 }}>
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


          <View style={{ marginTop: 20 }}>
              <Text>
                  Enter your Password
              </Text>
            <TextInput
              style={[styles.inputContainer,{ height: 48 }]}
              value={formik.values.password}
              onChangeText={formik.handleChange('password')}
              onBlur={formik.handleBlur('password')}
              placeholder={'Enter Password'}
              secureTextEntry={true}
            />
            {formik.touched.password && formik.errors.password && (
              <Text style={{ color: 'red' }}>
                {formik.errors.password}
              </Text>
            )}
          </View>
        </View>
      </>
    );
  };



  return (
    <>
      <SafeScreen  >
      <KeyboardAwareScrollView>
          <View style={[GlobalStyle.dFlex, styles.container, { flex: 1, paddingTop: 30, }]}>

<View style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}> 

      
<TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={24} color={Colors.primary} />
        </TouchableOpacity>
        <Text
              style={[
                GlobalStyle.textBold,
                {
                  color: Colors.primary,
                  fontSize: RFPercentage(2.3),
                  alignSelf: 'flex-start',
                  marginLeft: 10
                },
              ]}
            >
               SIGN UP
            </Text>
  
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
              title={'Register'}
              disabled={!formik.isValid}
              onClick={() => {
                formik.handleSubmit();
              }}
            />


              <View style={{marginTop: 20, display: 'flex',flexDirection: 'row'}}>
                  <Text style={styles.dontHaveText}>Already have an account? </Text>
                  <TouchableOpacity
                      onPress={()=>{
                          navigation.navigate(Paths.Login)
                      }}><Text style={styles.signup}>Register</Text></TouchableOpacity>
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

export default Register;
