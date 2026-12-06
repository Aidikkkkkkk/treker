import { View, Text, StyleSheet } from "react-native";
import { useStyles } from "@/context/ThemeContext";

export default function Footer() {
   const { COLORS } = useStyles();
   const themed = StyleSheet.create({
      footerText: { color: COLORS.textSecondary },
      copyright: { color: COLORS.iconMuted },
      symbol: { color: COLORS.purple },
   });
   return (
      <View style={styles.footer}>
         <Text style={[styles.footerTitle, { color: COLORS.textPrimary }]}>Treker</Text>
         <Text style={[styles.footerText, themed.footerText]}>ТВОИ ТРЕНИРОВКИ. ТВОИ ПРАВИЛА.</Text>
         <Text style={[styles.copyright, themed.copyright]}>© {new Date().getFullYear()} OPEN SOURCE PROJECT</Text>
      </View>
   );
}

const styles = StyleSheet.create({
   footer: {
      alignItems: "center",
      marginTop: 35,
      paddingTop: 5,
   },
   symbol: {
      fontSize: 22,
      marginBottom: 7,
   },
   footerTitle: {
      fontSize: 15,
      fontWeight: "900",
      letterSpacing: -0.4,
   },
   footerText: {
      fontSize: 9,
      fontWeight: "700",
      letterSpacing: 1,
      marginTop: 8,
      textAlign: "center",
   },
   copyright: {
      fontSize: 9,
      marginTop: 13,
      letterSpacing: 0.5,
   },
});
