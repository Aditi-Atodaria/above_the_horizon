import React from 'react';
import { Text, View } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';

export default class Weather extends Component {
  constructor(props) {
    super(props);
    this.state = {
      weather: [],
    };
  }

  componentDidMount() {
    this.getData();
  }

  getData = () => {
    axios
      .get(
        'https://api.nasa.gov/insight_weather/?api_key=kaQ6aJLDdXzDp9A8dgrGbk1sJKO2ZS1zwwTSqtVM&feedtype=json&ver=1.0'
      )
      .then((response) => {
        this.setState({ weather: response });
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  render() {
    return <View></View>;
  }
}
