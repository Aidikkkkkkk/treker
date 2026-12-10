import { View, Text, Image, StyleSheet } from "react-native";
import { useStyles } from "@/context/ThemeContext";
import CustomBackButton from "../global/CustomBackButton";
import { Link } from "expo-router";

export default function Header() {
   const { COLORS } = useStyles();
   const themed = StyleSheet.create({
      label: { color: COLORS.textSecondary },
      openSource: { backgroundColor: COLORS.lightSoft },
      statusDot: { backgroundColor: COLORS.light },
      openSourceText: { color: COLORS.light },
      avatarShadow: { backgroundColor: COLORS.purpleSoft },
      avatarFrame: {
         borderColor: COLORS.textPrimary,
         backgroundColor: COLORS.accentSoft,
      },
      avatarBadge: {
         backgroundColor: COLORS.accent,
         borderColor: COLORS.textPrimary,
      },
      avatarBadgeText: { color: COLORS.textPrimary },

      githubTitle: { color: COLORS.textPrimary },
      githubSubtitle: { color: COLORS.textSecondary },
      repositoryLink: { color: COLORS.purple },

      title: { color: COLORS.textPrimary },
      versionBadge: { backgroundColor: COLORS.purpleSoft },
      versionText: { color: COLORS.purple },
      subtitle: { color: COLORS.purple },
      description: { color: COLORS.textSecondary },
   });

   return (
      <View>
         <CustomBackButton />
         <View style={styles.heroRow}>
            <View style={styles.avatarWrapper}>
               <View style={[styles.avatarShadow, themed.avatarShadow]} />
               <View style={[styles.avatarFrame, themed.avatarFrame]}>
                  <Image source={require("../../../assets/avatar.webp")} style={styles.avatar} resizeMode="cover" />
               </View>
            </View>
            <View style={styles.githubBlock}>
               <View style={[styles.avatarFrame, themed.avatarFrame]}>
                  <Image
                     source={require("../../../assets/githubAvatar.webp")}
                     style={styles.avatar}
                     resizeMode="cover"
                  />
               </View>
               <Text style={[styles.githubTitle, themed.githubTitle]}>GitHub</Text>
               <Text style={[styles.githubSubtitle, themed.githubSubtitle]}>Исходный код проекта</Text>

               <Link
                  style={[styles.repositoryLink, themed.repositoryLink]}
                  href="https://github.com/Aidikkkkkkk/treker"
               >
                  <Text>https://github.com/Aidikkkkkkk/treker</Text>
               </Link>
            </View>
         </View>
         <View style={styles.heading}>
            <View style={styles.titleRow}>
               <Text style={[styles.title, themed.title]}>Treker</Text>
               <Text style={[styles.subtitle, themed.title]}>OPEN SOURCE APP</Text>
            </View>
            <Text style={[styles.subtitle, themed.subtitle]}>Тренировки под твоим контролем.</Text>
            <Text style={[styles.description, themed.description]}>
               Простое приложение для учёта тренировочного плана. Только то, что действительно нужно.
            </Text>
         </View>
      </View>
   );
}

const styles = StyleSheet.create({
   topBar: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 8,
      marginBottom: 30,
      gap: 8,
   },
   label: {
      fontSize: 9,
      fontWeight: "900",
      letterSpacing: 1.3,
   },
   openSource: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: 20,
   },
   statusDot: {
      width: 7,
      height: 7,
      borderRadius: 5,
      marginRight: 7,
   },
   openSourceText: {
      fontSize: 8,
      fontWeight: "900",
      letterSpacing: 0.8,
   },

   heroRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 25,
   },
   avatarWrapper: {
      width: 142,
      height: 142,
      justifyContent: "space-between",
      alignItems: "center",
   },
   avatarShadow: {
      position: "absolute",
      width: 121,
      height: 121,
      borderRadius: 31,
      transform: [{ rotate: "-9deg" }, { translateY: 6 }],
   },
   avatarFrame: {
      width: 129,
      height: 129,
      borderRadius: 29,
      overflow: "hidden",
      borderWidth: 4,
      transform: [{ rotate: "-4deg" }],
   },
   avatar: {
      width: "100%",
      height: "100%",
   },
   avatarBadge: {
      position: "absolute",
      right: 0,
      top: 3,
      width: 29,
      height: 29,
      borderRadius: 11,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 2,
   },
   avatarBadgeText: {
      fontSize: 16,
   },

   githubBlock: {
      alignItems: "center",
      flex: 1,
      marginLeft: 12,
   },
   githubTitle: {
      fontSize: 15,
      fontWeight: "900",
      marginTop: 11,
   },
   githubSubtitle: {
      fontSize: 10,
      marginTop: 4,
      textAlign: "center",
   },
   repositoryLink: {
      fontSize: 14,
      fontWeight: "700",
      marginLeft: 24,
   },

   heading: {
      marginTop: 3,
   },
   titleRow: {
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
      padding: 6,
   },
   title: {
      fontSize: 46,
      fontWeight: "900",
      letterSpacing: -2.5,
   },
   versionBadge: {
      borderRadius: 8,
      paddingHorizontal: 9,
      paddingVertical: 5,
      marginLeft: 12,
      marginTop: 5,
   },
   versionText: {
      fontSize: 9,
      fontWeight: "900",
      letterSpacing: 1,
   },
   subtitle: {
      fontSize: 16,
      fontWeight: "900",
      marginTop: 4,
   },
   description: {
      fontSize: 12,
      lineHeight: 20,
      marginTop: 12,
   },
});
