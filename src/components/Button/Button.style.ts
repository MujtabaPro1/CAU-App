import { ViewStyle, StyleSheet } from "react-native";
import { ExtendedTheme } from "@react-navigation/native";
import { RFPercentage } from "react-native-responsive-fontsize";
import Fonts from "../../theme/fonts";
import {Colors} from "@/theme/color";

interface Style {
  btn: ViewStyle;
  btnOutline: ViewStyle;
  btnText: ViewStyle;
  btnOutlineText: ViewStyle;
}

export default (theme: ExtendedTheme) => {
  return StyleSheet.create<Style>({
    btn: {
      width: "100%",
      fontSize: RFPercentage(2),
      borderRadius: 4,
      letterSpacing: 5,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: 45,
    },
    btnOutline: {
      height: 45,
      width: "100%",
      borderWidth: 1,
      fontSize: RFPercentage(2),
      borderRadius: 4,
      letterSpacing: 5,

    },
    btnText: {
      fontSize: RFPercentage(2),
      color: Colors.secondary,
    },
    btnOutlineText: {
      fontSize: RFPercentage(2),
      fontWeight: "bold",
    },
  });
};
