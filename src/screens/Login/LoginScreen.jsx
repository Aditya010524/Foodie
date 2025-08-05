import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';

const LginScreen = ({navigation}) => {
  const [userColor, setuserColor] = useState('black');
  const [passColor, setpassColor] = useState('black');
  const [onPass, setonPass] = useState(false);
  return (
    <View style={styles.Container}>
      <Text style={styles.h1}>Sign in</Text>
      <View style={styles.plcContainer}>
        <View style={styles.placeholder}>
          <AntDesign name="user" size={20} color={userColor} />
          <TextInput
            style={styles.plctext}
            placeholder="Email"
            onFocus={() => {
              setuserColor('#ff4242');
              setpassColor('black');
            }}
          ></TextInput>
        </View>
        <View style={styles.placeholder}>
          <AntDesign name="lock" size={20} color={passColor} />
          <TextInput
            secureTextEntry={onPass === false ? true : false}
            style={styles.plctext}
            onFocus={() => {
              setuserColor('black');
              setpassColor('#ff4242');
            }}
            placeholder="Password"
          ></TextInput>
          <View style={{ marginLeft: 250, position: 'absolute' }}>
            {onPass === false ? (
              <AntDesign
                name="eye"
                size={20}
                color="black"
                onPress={() => setonPass(!onPass)}
              />
            ) : (
              <Feather
                name="eye-off"
                color="black"
                size={20}
                onPress={() => setonPass(!onPass)}
              />
            )}
          </View>
        </View>
      </View>
      <TouchableOpacity style = {styles.button}>
        <Text style = {styles.btntxt}>Sign in</Text>
      </TouchableOpacity>
      <Text style = {styles.forgottxt}>Forgot Password ?</Text>
      <Text style = {styles.ortxt}>or</Text>
      <Text style = {styles.signInWithtxt}>Sign in with</Text>
      <View style = {styles.gf}>
<TouchableOpacity style = {styles.gficon}><AntDesign name="facebook-square" color="#1a79f5ff" size={30} /></TouchableOpacity>
<TouchableOpacity style = {styles.gficon}> <AntDesign name="google" color="#ff4242" size={30} /></TouchableOpacity>
      </View>
      <View style = {styles.hr80}></View>
      <Text  style = {styles.forgottxt}>Dont have an account.
      <Text style = {styles.ortxt} onPress={()=>navigation.navigate('SignUpScreen')}> SignUp</Text></Text>
    </View>
  );
};

export default LginScreen;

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
