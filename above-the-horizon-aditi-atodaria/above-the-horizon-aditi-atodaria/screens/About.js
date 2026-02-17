import React, { Component } from 'react';
import {
  Text,
  View,
  Image,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  StatusBar,
  SafeAreaView,
  Linking,
  ScrollView,
} from 'react-native';
import { RFValue } from "react-native-responsive-fontsize";


export default class AboutScreen extends Component {
  render() {
    return (
      <View style={Styles.container}>
        <SafeAreaView style={Styles.droidSafeArea}></SafeAreaView>
        <ImageBackground
          source={require('../assets/backgroungGif.gif')}
          style={Styles.backgroundImage}>
          <View>
            <TouchableOpacity
              onPress={() => this.props.navigation.navigate('Home')}>
              <Image
                source={require('../assets/arrow.png')}
                style={{ width: RFValue(50), height: RFValue(50), marginLeft: RFValue(50) }}></Image>
            </TouchableOpacity>
            <Text style={Styles.routeText}>ABOUT THE APP</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Image
              source={require('../assets/rover.png')}
              style={{
                width: RFValue(300),
                height: RFValue(200),
                bottom: RFValue(-20),
              }}></Image>
          </View>
          <ScrollView style={Styles.listContainer}>
            <Text style={Styles.explanationText}>
              HELLO, this app's name is 'ABOVE THE HORIZON'. This app will give
              you a brief description about MARS weather. This app also shows
              you pictures clicked by rovers on Mars and will also give brief
              description about the rover and the camera. This app will also
              give daily update and will give you facts about the space and if
              you are curious about your weight on diffferent planets it will
              also show you that. THANK YOU. This app is developed by ADITI
              ATODARIA.
            </Text>
          </ScrollView>
        </ImageBackground>
      </View>
    );
  }
}

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  droidSafeArea: {
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  routeText: {
    fontSize: RFValue(35),

    color: 'black',
    textAlign: 'center',
    marginTop: RFValue(5),
  },
  explanationText: {
    fontSize: RFValue(15),

    color: 'white',
    marginTop: RFValue(30),
    textAlign: 'center',
  },
  listContainer: {
    backgroundColor: 'rgba(52, 52, 52, 0.5)',
    flex: 1,
    marginLeft: RFValue(10),
    marginRight: RFValue(10),
    marginTop: RFValue(30),
    borderRadius: 10,
    height: RFValue(10),
    marginBottom: RFValue(130)
  },
});
