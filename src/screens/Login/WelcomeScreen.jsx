import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import logo from '../../../assets/images/logo.png';

const welcomeScreen = ({navigation}) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.h1}>Welcome To Foodie</Text>
      </View>
      <View style={styles.imgContainer}>
        <Image source={logo} style={styles.img} />
      </View>
      <View style = {styles.hr80}></View>
      <Text style = {styles.h2}>Find the best food around you at lowest price</Text>
      <View style = {styles.hr80}></View>
      <View style = {styles.btnContainer}>
        <TouchableOpacity style = {styles.btn}
        onPress={()=>{navigation.navigate('SignUpScreen')}}
        >
          
          <Text style = {styles.btntxt}>Sign up</Text>
          </TouchableOpacity>
        <TouchableOpacity style = {styles.btn} onPress={()=>navigation.navigate('LoginScreen')}>
         <Text  style = {styles.btntxt}>Sign in</Text>
          </TouchableOpacity>
      </View>
    </View>
    
  );
};

export default welcomeScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ff4242',
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  h1: {
    fontSize: 50,
    color: 'white',
    textAlign: 'center',
  },
  imgContainer: {
     height: '30%',
 
      width: '60%',
     
     },
     img:{
      height:'100%',
      width:'100%',
      resizeMode:'contain'
   
     },
     hr80:{
      backgroundColor:'white',
      width:'80%',
      height:'0.1%'
     },
     h2:{
      width:'70%',
      padding:'10',
      fontSize:16,

      color:'white',
      textAlign:'center'
     },
     btnContainer:{
      marginTop:40,
      flexDirection:'row',
      gap:40
     
     },
     btn:{
      backgroundColor:"white",
      padding:'10',
      paddingHorizontal:20,
      borderRadius:10,
     
     },
     btntxt:{
      color:'#ff4242',
      fontWeight:'bold',
      fontSize:15
     }
});
