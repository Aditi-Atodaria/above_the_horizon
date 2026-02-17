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
} from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';

export default class StartScreen1 extends Component {
  render() {
    return (
      <View
        style={{
          backgroundColor: '#f0f0ed',
          alignItems: 'center',
          resizeMode: 'cover',
        }}>
        <SafeAreaView style={Styles.safeArea}></SafeAreaView>
        <Text style={Styles.text}>WELCOME TO</Text>
        <Image
          source={require('../assets/space_bg.png')}
          style={Styles.backgroungImage}
        />
        <TouchableOpacity
          style={Styles.startButton}
          onPress={() => this.props.navigation.navigate('Home')}
          ><Text style={Styles.startButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const Styles = StyleSheet.create({
  safeArea: {
    marginTop: Platform.OS == 'android' ? StatusBar.currentHeight : 0,
  },
  backgroungImage: {
    top: RFValue(100),
    width: 320,
    height: 450,
  },
  text: {
    top: RFValue(100),
    fontSize: RFValue(30),
    textAlign: 'center',
    color: '#410dcb',
  },
  startButtonText: {
    top: RFValue(100),
    color: 'white',
    backgroundColor: '#997edc',
    padding: 10,
    borderRadius: 10,
  },
  startButton: {
    alignItems: 'center',
  },
});
