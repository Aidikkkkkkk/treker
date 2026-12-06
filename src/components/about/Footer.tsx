import { View, Text, StyleSheet } from "react-native";
import { useStyles } from "@/context/ThemeContext";

export default function Footer() {
   const { COLORS } = useStyles();

   const themed = StyleSheet.create({
      footerSymbol: { color: COLORS.purple },
      footerTitle: { color: COLORS.textPrimary },
      footerText: { color: COLORS.textSecondary },
      copyright: { color: COLORS.iconMuted },
   });

   return (
      <View style={styles.footer}>
         <Text style={[styles.footerSymbol, themed.footerSymbol]}>✳</Text>
         <Text style={[styles.footerTitle, themed.footerTitle]}>Сделано с заботой о прогрессе.</Text>
         <Text style={[styles.footerText, themed.footerText]}>treker · personal workout tracker</Text>
         <Text style={[styles.copyright, themed.copyright]}>© {new Date().getFullYear()} · Open source project</Text>
      </View>
   );
}

const styles = StyleSheet.create({
   footer: {
      alignItems: "center",
      marginTop: 38,
   },
   footerSymbol: {
      fontSize: 25,
      marginBottom: 9,
   },
   footerTitle: {
      fontSize: 13,
      fontWeight: "800",
   },
   footerText: {
      fontSize: 10,
      marginTop: 7,
   },
   copyright: {
      fontSize: 9,
      marginTop: 13,
   },
});
