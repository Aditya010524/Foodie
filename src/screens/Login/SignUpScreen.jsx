import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';

const SignUpScreen = ({navigation}) => {
  const [userColor, setuserColor] = useState('black');
  const [passColor, setpassColor] = useState('black');
  const [confPasscolor, setconfPasscolor] = useState('black')
  const [emailColor, setemailColor] = useState('black');
  const [MobColor, setMobColor] = useState('black');
  const [PasswordIcon, setPasswordIcon] = useState(false);
  const [ConfirmPassIcon, setConfirmPassIcon] = useState(false)

  return (
    <View style={styles.Container}>
      <Text style={styles.h1}>Sign Up</Text>
      <View style={styles.plcContainer}>
        <View style={styles.placeholder}>
          <AntDesign name="user" size={20} color={userColor} />
          <TextInput
            style={styles.plctext}
            placeholder="Full Name"
            onFocus={() => {
              setuserColor('#ff4242');
              setpassColor('black');
              setemailColor('black');
              setMobColor('black')
           setconfPasscolor('black')
               
            }}
          ></TextInput>
        </View>
        <View style={styles.placeholder}>
          <AntDesign name="mail" size={20} color={emailColor} />
          <TextInput
            style={styles.plctext}
            placeholder="Email"
            onFocus={() => {
             setemailColor('#ff4242')
              setpassColor('black');
              setuserColor('black');
                        setconfPasscolor('black')
              setMobColor('black')
            }}
          ></TextInput>
        </View>
        <View style={styles.placeholder}>
          <AntDesign name="mobile1" size={20} color={MobColor} />
          <TextInput
            style={styles.plctext}
            placeholder="Mobile No."
            onFocus={() => {
              setMobColor('#ff4242');
              setpassColor('black');
              setemailColor('black');
             
              setuserColor('black')
                         setconfPasscolor('black')
            }}
          ></TextInput>
        </View>
        <View style={styles.placeholder}>
          <AntDesign name="lock" size={20} color={passColor} />
          <TextInput
            secureTextEntry={PasswordIcon === false ? true : false}
            style={styles.plctext}
            onFocus={() => {
              setuserColor('black');
              setpassColor('#ff4242');
              setMobColor('black');
              setemailColor('black')
                         setconfPasscolor('black')
            }}
            placeholder="Password"
          ></TextInput>
          <View style={{ marginLeft: 250, position: 'absolute' }}>
            {PasswordIcon === false ? (
              <AntDesign
                name="eye"
                size={20}
                color="black"
                onPress={() => setPasswordIcon(!PasswordIcon)}
              />
            ) : (
              <Feather
                name="eye-off"
                color="black"
                size={20}
                onPress={() => setPasswordIcon(!PasswordIcon)}
              />
            )}
          </View>
        </View>
        <View style={styles.placeholder}>
          <AntDesign name="lock" size={20} color={confPasscolor} />
          <TextInput
            secureTextEntry={ConfirmPassIcon === false ? true : false}
            style={styles.plctext}
            onFocus={() => {
              setuserColor('black');
             setconfPasscolor('#ff4242');
             setMobColor('black')
            
              setpassColor('black');
              setemailColor('black');
              
           
            }}
            placeholder="Confirm Password"
          ></TextInput>
          <View style={{ marginLeft: 250, position: 'absolute' }}>
            {ConfirmPassIcon === false ? (
              <AntDesign
                name="eye"
                size={20}
                color="black"
                onPress={() => setConfirmPassIcon(!ConfirmPassIcon)}
              />
            ) : (
              <Feather
                name="eye-off"
                color="black"
                size={20}
                onPress={() => setConfirmPassIcon(!ConfirmPassIcon)}
              />
            )}
          </View>
        </View>
      </View>
      <TouchableOpacity style = {styles.button}>
        <Text style = {styles.btntxt}>Sign Up</Text>
      </TouchableOpacity>
      {/* <Text style = {styles.forgottxt}>Forgot Password ?</Text> */}
      <Text style = {styles.ortxt}>or</Text>
      <Text style = {styles.signInWithtxt}>Sign in with</Text>
      <View style = {styles.gf}>
<TouchableOpacity style = {styles.gficon}><AntDesign name="facebook-square" color="#1a79f5ff" size={30} /></TouchableOpacity>
<TouchableOpacity style = {styles.gficon}> <AntDesign name="google" color="#ff4242" size={30} /></TouchableOpacity>
      </View>
      <View style = {styles.hr80}></View>
      <Text  style = {styles.forgottxt}>Already have an account.
      <Text style = {styles.ortxt} onPress={()=>navigation.navigate('LoginScreen')}> Sign In</Text></Text>
    </View>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  h1: {
    color: '#ff4242',
    fontSize: 25,
  },
  placeholder: {
    padding: 5,
    backgroundColor: 'white',
    elevation: 10,
    borderRadius: 10,
    fontSize: 15,
    color: 'grey',
    flexDirection: 'row',
    alignItems: 'center',
  },
  plcContainer: {
    width: '70%',
    gap: 20,
    marginTop: 30,
  },
  plctext: { marginRight: 50 },
  button:{
    backgroundColor:'#ff4242',
    width:'70%',
       padding: 15,
   marginTop:20,
    elevation: 10,
    borderRadius: 10,
    fontSize: 15,
    color: 'grey',
    flexDirection: 'row',
  justifyContent:'center'
   
  },
  btntxt:{
    color:'white',
    fontWeight:'bold',
 
    
  },
  forgottxt:{
    color:'grey',
    marginTop:15
  },
  ortxt:{
    color:'#ff4242',
    margin:5,
  },
  signInWithtxt:{
    color:'grey',
   fontSize:20
  },
  gf:{
    flexDirection:'row',
    margin:20,
  gap:'20'
  },
  gficon:{
    padding:10,
    backgroundColor:'white',
    elevation:7,
    borderRadius:10
  },
    hr80:{
      backgroundColor:'black',
      width:'80%',
      height:'0.15%'
     },
});
