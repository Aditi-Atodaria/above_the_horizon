import React, { Component } from 'react';
import {
  Text,
  View,
  Alert,
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  SafeAreaView,
  Platform,
  StatusBar,
  TouchableOpacity,
} from 'react-native';

import axios from 'axios';
import { RFValue } from "react-native-responsive-fontsize";

export default class MarsScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      mars: [],
    };
  }

  componentDidMount() {
    this.getData();
  }

  getData = () => {
    axios
      .get(
        'https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?sol=1000&page=2&api_key=GjrTL8KMxMmgAmS8jebzPrOPFzjw1yOpdw28J6zA'
      )
      .then((response) => {
        this.setState({ mars: response.data.photos });
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  renderItem = ({ item }) => {
    return (
      <View style={styles.listContainer}>
        <Image
          source={{ uri: item.img_src }}
          style={{ width: '100%', height: RFValue(230), borderRadius: 10 }}></Image>
        <View style={{ padding: RFValue(20) }}>
          <Text style={styles.explanationText}>
            CAMERA:- {item.camera.name}
          </Text>
          <Text style={styles.explanationText}>
            FULL CAMERA NAME:- {item.camera.full_name}
          </Text>
          <Text style={styles.explanationText}>ROVER:- {item.rover.name}</Text>
          <Text style={styles.infoText}>
            ROVER LAUNCH DATE:- {item.rover.launch_date}
          </Text>
          <Text style={styles.infoText}>
            ROVER LANDING DATE:- {item.rover.landing_date}
          </Text>
          <Text style={styles.infoText}>
            ROVER STATUS:- {item.rover.status}
          </Text>
        </View>
      </View>
    );
  };

  keyExtractor = (item, index) => index.toString();

  render() {
    if (Object.keys(this.state.mars).length === 0) {
      return (
        <View style={styles.listContainer}>
          <Text>Loading</Text>
        </View>
      );
    } else {
      return (
        <View style={styles.container}>
          <SafeAreaView style={styles.droidSafeArea} />
          <ImageBackground
            source={require('../assets/backgroungGif.gif')}
            style={styles.backgroundImage}>
            <View
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                bottom: RFValue(50),
              }}>
              <TouchableOpacity
                onPress={() => this.props.navigation.navigate('Home')}>
                <Image
                  source={require('../assets/arrow.png')}
                  style={{
                    width: RFValue(50),
                    height: RFValue(50),
                    marginRight: RFValue(250),
                    marginTop: RFValue(-30),
                  }}></Image>
              </TouchableOpacity>
              <Text style={styles.routeText}>Mars Rovers</Text>
              <View>
              <Image
                source={require('../assets/marRover(curiosity).jpg')}
                style={{
                  width: RFValue(200),
                  height: RFValue(250),
                  top: RFValue(40),
                  borderRadius: 10,
                }}></Image>
              <Text style={{ fontSize: RFValue(25), top: RFValue(40) }}>CURIOSITY ROVER</Text>
            </View>
            <View style={{ flex: 1, marginTop: 50 }}>
              {
                <FlatList
                  keyExtractor={this.keyExtractor}
                  data={this.state.mars}
                  renderItem={this.renderItem}
                  initialNumToRender={1}
                />
              }
            </View>
            </View>
          </ImageBackground>
        </View>
      );
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  droidSafeArea: {
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  routeText: {
    fontSize: 35,

    color: 'black',
    textAlign: 'center',
    top: 40,
  },
  explanationText: {
    fontSize: 18,

    color: 'white',
  },
  listContainer: {
    backgroundColor: 'rgba(52, 52, 52, 0.5)',
    flex: 0.98,

    borderRadius: 10,
    alignItems: 'center',
    top: 10,
    marginTop: 10,
    marginLeft:20,
    marginRight:20
  },
  infoText: {
    fontSize: 15,
    color: 'white',
    marginTop: 5,
  },
});
