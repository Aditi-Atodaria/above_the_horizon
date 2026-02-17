import React, { Component } from 'react';
import {
  Text,
  View,
  StyleSheet,
  SafeAreaView,
  Platform,
  StatusBar,
  ImageBackground,
  TouchableOpacity,
  Image,
  ScrollView
} from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';

export default class HomeScreen extends Component {
  render() {
    return (
      <View style={Styles.container}>
        <SafeAreaView style={Styles.safeArea}></SafeAreaView>
        <ImageBackground
          source={require('../assets/backgroungGif.gif')}
          style={Styles.backgroungImage}>
          <View>
            <Text style={Styles.title}>ABOVE THE HORIZON</Text>
          </View>
         
           <TouchableOpacity
            style={Styles.buttons}
            onPress={() => this.props.navigation.navigate('Mars')}>
            <Text style={Styles.buttonText}> Mars Weather</Text>
            <Text style={Styles.buttonNumber}>1</Text>
            <Text style={Styles.buttonLink}>Know More</Text>
            <Image
              source={require('../assets/temperature.png')}
              style={Styles.buttonImage}></Image>
          </TouchableOpacity>

          <TouchableOpacity
            style={Styles.buttons}
            onPress={() => this.props.navigation.navigate('Mars')}>
            <Text style={Styles.buttonText}> Mars Rovers</Text>
            <Text style={Styles.buttonNumber}>2</Text>
            <Text style={Styles.buttonLink}>Know More</Text>
            <Image
              source={require('../assets/planet4.png')}
              style={Styles.buttonImage2}></Image>
          </TouchableOpacity>

          <TouchableOpacity
            style={Styles.buttons}
            onPress={() => this.props.navigation.navigate('Daily')}>
            <Text style={Styles.buttonText}> Daily Update</Text>
            <Text style={Styles.buttonNumber}>3</Text>
            <Text style={Styles.buttonLink}>Know More</Text>
            <Image
              source={require('../assets/planet2.png')}
              style={Styles.buttonImage4}></Image>
          </TouchableOpacity>

          <TouchableOpacity
            style={Styles.buttons}
            onPress={() => this.props.navigation.navigate('Weight')}>
            <Text style={Styles.buttonText}> Weight</Text>
            <Text style={Styles.buttonNumber}>4</Text>
            <Text style={Styles.buttonLink}>Know More</Text>
            <Image
              source={require('../assets/planet3.png')}
              style={Styles.buttonImage2}></Image>
          </TouchableOpacity>

          <TouchableOpacity
            style={Styles.buttons}
            onPress={() => this.props.navigation.navigate('About')}>
            <Text style={Styles.buttonText}> About App</Text>
            <Text style={Styles.buttonNumber}>5</Text>
            <Text style={Styles.buttonLink}>Know More</Text>
            <Image
              source={require('../assets/moreInfo.png')}
              style={Styles.buttonImage3}></Image>
          </TouchableOpacity>
         
        </ImageBackground>
      </View>
    );
  }
}

const Styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    flex: 1,
  },
  safeArea: {
    marginTop: Platform.OS == 'android' ? StatusBar.currentHeight : 0,
  },
  backgroungImage: {
    flex: 1,
    resizeMode: 'cover',
    alignItems: 'center',
  },
  title: {
    fontSize:RFValue(30),
    color: 'black',
    top:RFValue(20),
  },
  buttons: {
    flex:1,
    marginLeft:RFValue(50),
    marginRight: RFValue(50),
    marginTop: RFValue(55),
    borderRadius: 30,
    backgroundColor: 'white',
    height:RFValue(10),
    width: RFValue(250),
  },
  buttonText: {
    fontSize:RFValue(30),
    fontWeight: 'lighter',
    marginTop: RFValue(10),
    paddingLeft: 5,
  },
  buttonNumber: {
    fontSize: RFValue(80),
    color: 'rgba(183,183,183,.7)',
    position: 'absolute',
    right: RFValue(9),
    bottom:RFValue(-2)
  },
  buttonLink: {
    fontSize:RFValue(15),
    paddingLeft: RFValue(15),
    color: '#2596be',
  },
  buttonImage: {
    position: 'absolute',
    height:RFValue(60),
    width:RFValue(60),
    right:RFValue(170),
    top:RFValue(-40),
  },
  buttonImage2: {
    position: 'absolute',
    height:RFValue(60),
    width:RFValue(60),
    right:RFValue(45),
    top:RFValue(-40),
  },
  buttonImage3: {
    position: 'absolute',
    height: RFValue(55),
    width: RFValue(55),
    right:RFValue(180),
    top:RFValue(-35),
  },
  buttonImage4: {
    position: 'absolute',
    height:RFValue(60),
    width:RFValue(100),
    right:RFValue(170),
    top:RFValue(-40),
  },
});
