import React, { Component } from 'react';
import {
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  ImageBackground,
  View,
  TouchableOpacity,
  Image,
} from 'react-native';
import { RFValue } from "react-native-responsive-fontsize";

export default class WeightScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      weight: '',
      mercury: 0,
      venus: 0,
      earth: 0,
      mars: 0,
      jupiter: 0,
      saturn: 0,
      uranus: 0,
      neptune: 0,
      moon: 0,
    };
  }

  render() {
    return (
      <View>
        <ImageBackground
          source={require('../assets/backgroungGif.gif')}
          style={styles.bgImage}>
          <TouchableOpacity
            onPress={() => this.props.navigation.navigate('Home')}>
            <Image
              source={require('../assets/arrow.png')}
              style={{ width: 50, height: 50, marginRight: 250 }}></Image>
          </TouchableOpacity>
          <Text style={styles.routeText}>Weight On Plants</Text>
          <TextInput
            placeholder="Your Weight"
            onChangeText={(text) => {
              this.setState({
                weight: text,
              });
            }}
            maxLength={3}
            placeholderTextColor="black"
            value={this.state.weight}
            keyboardType="numeric"
            style={styles.input}
          />
          <TouchableOpacity style={styles.submit} onPress={this.submitButton}>
            <Text> SUBMIT </Text>
          </TouchableOpacity>
          <View>
            {/*mercury*/}
            <View style={{ flex: 1, flexDirection: 'row', marginTop: 15 }}>
              <Text style={styles.weightText2}>On Mercury=</Text>
              <Text style={styles.weightText}>{this.state.mercury}kg</Text>
              <Image
                source={require('../assets/mercury.png')}
                style={styles.planets}></Image>
            </View>
            {/*venus*/}
            <View style={{ flex: 1, flexDirection: 'row', marginTop: -100 }}>
              <Text style={styles.weightText2}>On{'         '} Venus=</Text>
              <Text style={styles.weightText}>{this.state.venus}kg</Text>
              <Image
                source={require('../assets/venus.png')}
                style={styles.planets1}></Image>
            </View>
            {/*earth*/}
            <View style={{ flex: 1, flexDirection: 'row', marginTop: -120 }}>
              <Text style={styles.weightText2}>On{'          '}Earth=</Text>
              <Text style={styles.weightText}>{this.state.earth}kg</Text>
              <Image
                source={require('../assets/earth.png')}
                style={styles.planets1}></Image>
            </View>
            {/*mars*/}
            <View style={{ flex: 1, flexDirection: 'row', marginTop: -120 }}>
              <Text style={styles.weightText2}>On{'             '}Mars=</Text>
              <Text style={styles.weightText}>{this.state.mars}kg</Text>
              <Image
                source={require('../assets/mars.png')}
                style={styles.planets1}></Image>
            </View>
            {/*jupiter*/}
            <View style={{ flex: 1, flexDirection: 'row', marginTop: -120 }}>
              <Text style={styles.weightText2}>On{'           '}Jupiter=</Text>
              <Text style={styles.weightText}>{this.state.jupiter}kg</Text>
              <Image
                source={require('../assets/jupiter.png')}
                style={styles.planets1}></Image>
            </View>
            {/*saturn*/}
            <View style={{ flex: 1, flexDirection: 'row', marginTop: -120 }}>
              <Text style={styles.weightText2}>On{'          '}Saturn=</Text>
              <Text style={styles.weightText}>{this.state.saturn}kg</Text>
              <Image
                source={require('../assets/saturn.png')}
                style={styles.planets2}></Image>
            </View>
            {/*uranus*/}
            <View style={{ flex: 1, flexDirection: 'row', marginTop: -120 }}>
              <Text style={styles.weightText2}>On{'       '} Uranus=</Text>
              <Text style={styles.weightText}>{this.state.uranus}kg</Text>
              <Image
                source={require('../assets/uranus.png')}
                style={styles.planets1}></Image>
            </View>
            {/*neptune*/}
            <View style={{ flex: 1, flexDirection: 'row', marginTop:-120}}>
              <Text style={styles.weightText2}>On{'        '} Neptune=</Text>
              <Text style={styles.weightText}>{this.state.neptune}kg</Text>
              <Image
                source={require('../assets/neptune.png')}
                style={styles.planets1}></Image>
            </View>
            {/*moon*/}
            <View style={{ flex: 1, flexDirection: 'row', marginTop: -120 }}>
              <Text style={styles.weightText2}>On{'         '}Moon=</Text>
              <Text style={styles.weightText}>{this.state.moon}kg</Text>
              <Image
                source={require('../assets/moon.png')}
                style={styles.planets1}></Image>
            </View>
          </View>
        </ImageBackground>
      </View>
    );
  }

  submitButton = () => {
    let mercuryWeight = (this.state.weight / 9.807) * 3.7;
    let venusWeight = (this.state.weight / 9.807) * 8.87;
    let earthWeight = (this.state.weight / 9.807) * 9.807;
    let marsWeight = (this.state.weight / 9.807) * 3.721;
    let jupiterWeight = (this.state.weight / 9.807) * 24.79;
    let saturnWeight = (this.state.weight / 9.807) * 10.44;
    let uranusWeight = (this.state.weight / 9.807) * 8.87;
    let neptuneWeight = (this.state.weight / 9.807) * 11.15;
    let moonWeight = (this.state.weight / 9.807) * 1.62;
    0.3;
    this.setState({
      mercury: mercuryWeight.toFixed(2),
      venus: venusWeight.toFixed(2),
      mars: marsWeight.toFixed(2),
      earth: earthWeight,
      jupiter: jupiterWeight.toFixed(2),
      saturn: saturnWeight.toFixed(2),
      uranus: uranusWeight.toFixed(2),
      neptune: neptuneWeight.toFixed(2),
      moon: moonWeight.toFixed(2),
    });
  };
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    borderWidth: 2,
    marginTop: 40,
    margin: 10,
    color: 'black',
    padding: 6,
  },
  bgImage: {
    flex: 0,
    resizeMode: 'cover',
    alignItems: 'center',
  },
  routeText: {
    fontSize: 35,
    marginTop: 3,
  },
  planets: {
    width: 60,
    height: 65,
    marginLeft: 115,
    marginTop: 0,
  },
  planets1: {
    width: 60,
    height: 76,
    marginLeft: 100,
    marginTop: 0,
  },
  planets2: {
    width: 75,
    height: 76,
    marginLeft: 95,
    marginTop:0,
  },

  submit: {
    borderWidth: 2,
  },
  weightText: {
    // marginLeft:-5,
    marginTop: -15,
    fontWeight: 'bold',
  },
  weightText2: {
    marginLeft: 35,
    marginTop: -15,
  },
});
