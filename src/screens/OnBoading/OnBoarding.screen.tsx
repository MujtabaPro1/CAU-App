import React from "react";
import { 
  ScrollView, 
  View, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  SafeAreaView,
  Dimensions,
  Animated,
  Image
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axiosInstance from "@/services/axiosInstance";

interface Vehicle {
  make: string;
  logo: any;  
  models: string[];
}

interface State {
  step: number;
  selectedMakes: string[];
  selectedModels: string[];
  mileage: string;
  makes: []
}

interface Props {
  navigation: any;
}



const MILEAGE_OPTIONS = [
  "0-15,000", "15,001-30,000", "30,001-60,000", "60,001-100,000", "100,000+"
];

// Define vehicle images mapping at the top level
const vehicleImages = {
  "acura": require("../../theme/assets/images/acura.png"),
  "alfa romeo": require("../../theme/assets/images/alfa-romeo.png"),
  "alpina": require("../../theme/assets/images/alpina.png"),
  "artega": require("../../theme/assets/images/artega.png"),
  "ashok": null,
  "aston martin": require("../../theme/assets/images/aston-martin.png"),
  "audi": require("../../theme/assets/images/audi.png"),
  "baic": null,
  "bentley": require("../../theme/assets/images/bentley.png"),
  "bestune": require("../../theme/assets/images/bestune.png"),
  "bmw": require("../../theme/assets/images/bmw.png"),
  "borgward": require("../../theme/assets/images/borgward.png"),
  "brilliance": require("../../theme/assets/images/brilliance.png"),
  "bufori": require("../../theme/assets/images/bufori.png"),
  "bugatti": require("../../theme/assets/images/bugatti.png"),
  "buick": require("../../theme/assets/images/buick.png"),
  "byd": require("../../theme/assets/images/byd.png"),
  "cadillac": require("../../theme/assets/images/cadillac.png"),
  "caterham": require("../../theme/assets/images/caterham.png"),
  "changan": require("../../theme/assets/images/changan.png"),
  "chery": require("../../theme/assets/images/chery.png"),
  "chevrolet": require("../../theme/assets/images/chevrolet.png"),
  "china automobile": null,
  "chrysler": require("../../theme/assets/images/chrysler.png"),
  "citroen": require("../../theme/assets/images/citroen.png"),
  "cmc": null,
  "dacia": require("../../theme/assets/images/dacia.png"),
  "daewoo": require("../../theme/assets/images/daewoo.png"),
  "daihatsu": require("../../theme/assets/images/daihatsu.png"),
  "datsun": require("../../theme/assets/images/datsun.png"),
  "dfsk": null,
  "dodge": require("../../theme/assets/images/dodge.png"),
  "dongfeng": require("../../theme/assets/images/dongfeng.png"),
  "drocen": null,
  "eicher": require("../../theme/assets/images/eicher.png"),
  "faw": require("../../theme/assets/images/faw.png"),
  "ferrari": require("../../theme/assets/images/ferrari.png"),
  "fiat": require("../../theme/assets/images/fiat.png"),
  "fisker": require("../../theme/assets/images/fisker.png"),
  "ford": require("../../theme/assets/images/ford.png"),
  "forta": null,
  "foton": require("../../theme/assets/images/foton.png"),
  "gac": null,
  "geely": require("../../theme/assets/images/geely.png"),
  "genesis": require("../../theme/assets/images/genesis.png"),
  "gmc": require("../../theme/assets/images/gmc.png"),
  "great wall": require("../../theme/assets/images/great-wall.png"),
  "haval": require("../../theme/assets/images/haval.png"),
  "hino": require("../../theme/assets/images/hino.png"),
  "honda": require("../../theme/assets/images/honda.png"),
  "hongqi": require("../../theme/assets/images/hongqi.png"),
  "hummer": require("../../theme/assets/images/hummer.png"),
  "hyundai": require("../../theme/assets/images/hyundai.png"),
  "ineos": null,
  "infiniti": require("../../theme/assets/images/infiniti.png"),
  "international": require("../../theme/assets/images/international.png"),
  "isuzu": require("../../theme/assets/images/isuzu.png"),
  "iveco": require("../../theme/assets/images/iveco.png"),
  "jac": require("../../theme/assets/images/jac.png"),
  "jaguar": require("../../theme/assets/images/jaguar.png"),
  "jeep": require("../../theme/assets/images/jeep.png"),
  "jetour": null,
  "jinbei": null,
  "jmc": require("../../theme/assets/images/jmc.png"),
  "kia": require("../../theme/assets/images/kia.png"),
  "king long": require("../../theme/assets/images/king-long.png"),
  "koenigsegg": require("../../theme/assets/images/koenigsegg.png"),
  "ktm": require("../../theme/assets/images/ktm.png"),
  "lada": require("../../theme/assets/images/lada.png"),
  "lamborghini": require("../../theme/assets/images/lamborghini.png"),
  "lancia": require("../../theme/assets/images/lancia.png"),
  "land rover": require("../../theme/assets/images/land-rover.png"),
  "landwind": require("../../theme/assets/images/landwind.png"),
  "lexus": require("../../theme/assets/images/lexus.png"),
  "lifan": require("../../theme/assets/images/lifan.png"),
  "lincoln": require("../../theme/assets/images/lincoln.png"),
  "lotus": require("../../theme/assets/images/lotus.png"),
  "luxgen": require("../../theme/assets/images/luxgen.png"),
  "mahindra": require("../../theme/assets/images/mahindra.png"),
  "mangusta": null,
  "maserati": require("../../theme/assets/images/maserati.png"),
  "maxus": require("../../theme/assets/images/maxus.png"),
  "maybach": require("../../theme/assets/images/maybach.png"),
  "mazda": require("../../theme/assets/images/mazda.png"),
  "mclaren": require("../../theme/assets/images/mclaren.png"),
  "mercedes-benz": require("../../theme/assets/images/mercedes-benz.png"),
  "mercury": require("../../theme/assets/images/mercury.png"),
  "mg": require("../../theme/assets/images/mg.png"),
  "mini": require("../../theme/assets/images/mini.png"),
  "mitsubishi": require("../../theme/assets/images/mitsubishi.png"),
  "morgan": require("../../theme/assets/images/morgan.png"),
  "nissan": require("../../theme/assets/images/nissan.png"),
  "noble": require("../../theme/assets/images/noble.png"),
  "oldsmobile": require("../../theme/assets/images/oldsmobile.png"),
  "opel": require("../../theme/assets/images/opel.png"),
  "oullim": null,
  "pagani": require("../../theme/assets/images/pagani.png"),
  "peugeot": require("../../theme/assets/images/peugeot.png"),
  "pgo": require("../../theme/assets/images/pgo.png"),
  "polestar": require("../../theme/assets/images/polestar.png"),
  "pontiac": require("../../theme/assets/images/pontiac.png"),
  "porsche": require("../../theme/assets/images/porsche.png"),
  "proton": require("../../theme/assets/images/proton.png"),
  "qvale": null,
  "rabdan": null,
  "ram": require("../../theme/assets/images/ram.png"),
  "range rover": require("../../theme/assets/images/rover.png"),
  "renault": require("../../theme/assets/images/renault.png"),
  "rivian": require("../../theme/assets/images/rivian.png"),
  "roewe": require("../../theme/assets/images/roewe.png"),
  "rolls royce": require("../../theme/assets/images/rolls-royce.png"),
  "rover": require("../../theme/assets/images/rover.png"),
  "saab": require("../../theme/assets/images/saab.png"),
  "saic motor": require("../../theme/assets/images/saic-motor.png"),
  "scion": require("../../theme/assets/images/scion.png"),
  "seat": require("../../theme/assets/images/seat.png"),
  "seres": null,
  "skoda": require("../../theme/assets/images/skoda.png"),
  "smart": require("../../theme/assets/images/smart.png"),
  "soueast": require("../../theme/assets/images/soueast.png"),
  "spyker": require("../../theme/assets/images/spyker.png"),
  "ssangyong": require("../../theme/assets/images/ssangyong.png"),
  "subaru": require("../../theme/assets/images/subaru.png"),
  "suzuki": require("../../theme/assets/images/suzuki.png"),
  "tata": require("../../theme/assets/images/tata.png"),
  "tesla": require("../../theme/assets/images/tesla.png"),
  "toyota": require("../../theme/assets/images/toyota.png"),
  "uaz": require("../../theme/assets/images/uaz.png"),
  "vaydor": null,
  "victory": null,
  "volkswagen": require("../../theme/assets/images/volkswagen.png"),
  "volvo": require("../../theme/assets/images/volvo.png"),
  "wiesmann": require("../../theme/assets/images/wiesmann.png"),
  "zna": null,
  "zotye": require("../../theme/assets/images/zotye.png")
} as const;

export class Onboarding extends React.Component<Props, State> {
  private progressAnimation: Animated.Value;

  constructor(props: Props) {
    super(props);
    this.state = {
      step: 1,
      selectedMakes: [],
      selectedModels: [],
      mileage: "",
      makes: []
    };
    this.progressAnimation = new Animated.Value(0);
    this.getMakes();
  }


  getMakes = () => {


    axiosInstance.get('/api/1.0/car-options/car-make')
      .then(response => {
        this.setState({ makes: response?.data?.data || [], makesMap: response.data.data });
      }).catch(error => {
        console.log('Error fetching makes:', error);
      });
  }

  componentDidUpdate(prevProps: Props, prevState: State) {
    if (prevState.step !== this.state.step) {
      Animated.timing(this.progressAnimation, {
        toValue: (this.state.step - 1) / 3,
        duration: 300,
        useNativeDriver: false
      }).start();
    }

  }

  selectMake = (make: string) => {
    this.setState(prevState => {
      const selectedMakes = prevState.selectedMakes.includes(make)
        ? prevState.selectedMakes.filter(m => m !== make)
        : [...prevState.selectedMakes, make];
      
      return {
        selectedMakes,
      };
    });
  };

  selectModel = (model: string) => {
    this.setState(prevState => {
      const selectedModels = prevState.selectedModels.includes(model)
        ? prevState.selectedModels.filter(m => m !== model)
        : [...prevState.selectedModels, model];
      
      return {
        selectedModels,
        step: selectedModels.length > 0 ? 3 : 2
      };
    });
  };

  selectMileage = (mileage: string) => {
    this.setState({ mileage });
  };

  renderMakeSelection() {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Select Make(s)</Text>
        <ScrollView>
          {this.state.makes && this.state.makes.map((vehicle, index) => {
            const isSelected = this.state.selectedMakes.includes(vehicle?.name);
            const imagePath = vehicleImages[vehicle?.name.toLowerCase() as keyof typeof vehicleImages] || 
              require('../../theme/assets/images/search-car.png'); // fallback image
            
  
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.button,
                  isSelected && styles.selectedButton
                ]}
                onPress={() => this.selectMake(vehicle.name)}
              >
                <Image 
                  source={imagePath}
                  style={styles.makeIcon}
                />
                <Text style={styles.buttonText}>{vehicle.name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  }

  renderMileageSelection() {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Select Mileage</Text>
        <ScrollView>
          {MILEAGE_OPTIONS.map((mileage, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.button,
                this.state.mileage === mileage && styles.selectedButton
              ]}
              onPress={() => this.selectMileage(mileage)}
            >
              <Text style={styles.buttonText}>{mileage}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  }

  renderSummary() {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Summary</Text>
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryText}>Makes: {this.state.selectedMakes.join(', ')}</Text>
          <Text style={styles.summaryText}>Mileage: {this.state.mileage}</Text>
        </View>
        <TouchableOpacity 
          style={styles.finishButton}
          onPress={() => this.props.navigation.navigate('Dashboard')}
        >
          <Text style={styles.finishButtonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    );
  }

  renderProgressBar() {
    const width = Dimensions.get('window').width - 32;
    return (
      <View style={styles.progressContainer}>
        <Animated.View 
          style={[
            styles.progressBar,
            {
              width: this.progressAnimation.interpolate({
                inputRange: [0, 1],
                outputRange: [0, width]
              })
            }
          ]} 
        />
      </View>
    );
  }

  renderSkipButton() {
    return (
      <TouchableOpacity 
        style={styles.skipButton}
        onPress={() => {
          // Navigate to main app
          console.log("Skip onboarding");
        }}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.header}>
          {this.renderProgressBar()}
          {this.renderSkipButton()}
        </View>
        <View style={styles.container}>
          {this.state.step === 1 && this.renderMakeSelection()}
          {this.state.step === 2 && this.renderMileageSelection()}
          {this.state.step === 4 && this.renderSummary()}
        </View>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "white",
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  container: {
    padding: 16,
    flex: 1
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 24,
    color: "#1a1a1a"
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginVertical: 5,
    marginHorizontal: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  selectedButton: {
    backgroundColor: "#007AFF",
  },
  buttonText: {
    fontSize: 18,
    color: "#1a1a1a",
    fontWeight: "500"
  },
  selectedButtonText: {
    color: "white"
  },
  summaryText: {
    fontSize: 20,
    marginBottom: 16,
    color: "#1a1a1a"
  },
  summaryContainer: {
    flex: 1,
    marginVertical: 24
  },
  progressContainer: {
    height: 4,
    backgroundColor: "#f0f0f0",
    borderRadius: 2,
    flex: 1,
    marginRight: 16,
    overflow: 'hidden'
  },
  progressBar: {
    height: '100%',
    backgroundColor: "#007AFF",
    borderRadius: 2
  },
  skipButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  skipText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "600"
  },
  finishButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignSelf: 'stretch',
    marginBottom: 32,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5
  },
  finishButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center'
  },
  makeIcon: {
    width: 30,
    height: 30,
    marginRight: 10,
    resizeMode: 'contain'
  },
  makeText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4
  },
  selectedText: {
    color: '#fff'
  },
});