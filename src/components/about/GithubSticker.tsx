import { View, StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useStyles } from "@/context/ThemeContext";

export default function GithubSticker() {
   const { COLORS } = useStyles();

   const themed = StyleSheet.create({
      githubSticker: {
         backgroundColor: COLORS.purple,
         borderColor: COLORS.textPrimary,
      },
      githubDecoration: {
         backgroundColor: COLORS.purpleSoft,
      },
      githubDot: {
         backgroundColor: COLORS.accent,
      },
   });

   return (
      <View style={[styles.githubSticker, themed.githubSticker]}>
         <View style={[styles.githubDecoration, themed.githubDecoration]} />
         <Svg width={53} height={53} viewBox="0 0 24 24">
            <Path
               fill={COLORS.textPrimary}
               d="M12 .297c-6.63 0-12 5.373-12 12
          0 5.303 3.438 9.8 8.205 11.387
          .6.111.82-.261.82-.577
          0-.285-.01-1.04-.015-2.04
          -3.338.724-4.042-1.61-4.042-1.61
          -.546-1.387-1.333-1.756-1.333-1.756
          -1.09-.745.083-.729.083-.729
          1.205.084 1.84 1.237 1.84 1.237
          1.07 1.834 2.807 1.304 3.492.997
          .108-.775.418-1.305.762-1.605
          -2.665-.3-5.467-1.333-5.467-5.93
          0-1.31.468-2.38 1.236-3.22
          -.124-.303-.536-1.523.117-3.176
          0 0 1.008-.322 3.3 1.23
          .957-.266 1.983-.399 3.003-.404
          1.02.005 2.047.138 3.006.404
          2.29-1.552 3.296-1.23 3.296-1.23
          .655 1.653.243 2.873.12 3.176
          .77.84 1.235 1.91 1.235 3.22
          0 4.61-2.807 5.625-5.48 5.92
          .43.372.814 1.102.814 2.222
          0 1.606-.015 2.898-.015 3.293
          0 .319.216.694.825.576
          C20.565 22.092 24 17.597 24 12.297
          c0-6.627-5.373-12-12-12"
               transform="translate(1 0) scale(.92)"
            />
         </Svg>
         <View style={[styles.githubDot, themed.githubDot]} />
      </View>
   );
}

const styles = StyleSheet.create({
   githubSticker: {
      width: 85,
      height: 85,
      borderRadius: 25,
      justifyContent: "center",
      alignItems: "center",
      transform: [{ rotate: "5deg" }],
      overflow: "hidden",
      borderWidth: 3,
   },
   githubDecoration: {
      position: "absolute",
      width: 75,
      height: 75,
      borderRadius: 20,
      top: -40,
      right: -25,
   },
   githubDot: {
      position: "absolute",
      width: 12,
      height: 12,
      borderRadius: 6,
      bottom: 8,
      right: 8,
   },
});
