import { View, Text, Image, StyleSheet } from "react-native";
import { useStyles } from "@/context/ThemeContext";
import GithubSticker from "./GithubSticker";

export default function Header() {
   const { COLORS } = useStyles();

   const themed = StyleSheet.create({
      topLabel: { color: COLORS.textSecondary },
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
      <>
         {/* Верхняя часть */}
         <View style={styles.topBar}>
            <Text style={[styles.topLabel, themed.topLabel]}>ABOUT THE PROJECT</Text>
            <View style={[styles.openSource, themed.openSource]}>
               <View style={[styles.statusDot, themed.statusDot]} />
               <Text style={[styles.openSourceText, themed.openSourceText]}>OPEN SOURCE</Text>
            </View>
         </View>

         {/* Аватар и GitHub */}
         <View style={styles.heroRow}>
            <View style={styles.avatarWrapper}>
               <View style={[styles.avatarShadow, themed.avatarShadow]} />
               <View style={[styles.avatarFrame, themed.avatarFrame]}>
                  <Image source={require("../../../assets/avatar.webp")} style={styles.avatar} resizeMode="cover" />
               </View>
               <View style={[styles.avatarBadge, themed.avatarBadge]}>
                  <Text style={[styles.avatarBadgeText, themed.avatarBadgeText]}>✦</Text>
               </View>
            </View>

            <View style={styles.githubBlock}>
               <GithubSticker />
               <Text style={[styles.githubTitle, themed.githubTitle]}>GitHub</Text>
               <Text style={[styles.githubSubtitle, themed.githubSubtitle]}>Source code</Text>
               {/* TODO: Добавить ссылку на репозиторий */}
               <Text style={[styles.repositoryLink, themed.repositoryLink]}>your-repository ↗</Text>
            </View>
         </View>

         {/* Название */}
         <View style={styles.heading}>
            <View style={styles.titleRow}>
               <Text style={[styles.title, themed.title]}>treker</Text>
               <View style={[styles.versionBadge, themed.versionBadge]}>
                  <Text style={[styles.versionText, themed.versionText]}>ANDROID</Text>
               </View>
            </View>

            <Text style={[styles.subtitle, themed.subtitle]}>Твои тренировки. Твой ритм. Твоя история.</Text>

            <Text style={[styles.description, themed.description]}>
               Небольшое приложение для тех, кто хочет держать свои тренировки под контролем, не превращая планирование
               в отдельную тренировку.
            </Text>
         </View>
      </>
   );
}

const styles = StyleSheet.create({
   topBar: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 27,
   },
   topLabel: {
      fontSize: 10,
      fontWeight: "800",
      letterSpacing: 2,
   },
   openSource: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 11,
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
      fontSize: 9,
      fontWeight: "800",
      letterSpacing: 1,
   },

   heroRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 27,
   },
   avatarWrapper: {
      width: 158,
      height: 158,
      justifyContent: "center",
      alignItems: "center",
   },
   avatarShadow: {
      position: "absolute",
      width: 137,
      height: 137,
      borderRadius: 35,
      transform: [{ rotate: "-9deg" }, { translateY: 6 }],
   },
   avatarFrame: {
      width: 143,
      height: 143,
      borderRadius: 33,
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
      right: 2,
      top: 4,
      width: 30,
      height: 30,
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 2,
   },
   avatarBadgeText: {
      fontSize: 17,
   },

   githubBlock: {
      alignItems: "center",
      flex: 1,
      marginLeft: 15,
   },
   githubTitle: {
      fontSize: 15,
      fontWeight: "900",
      marginTop: 13,
   },
   githubSubtitle: {
      fontSize: 11,
      marginTop: 3,
   },
   repositoryLink: {
      fontSize: 10,
      fontWeight: "700",
      marginTop: 8,
   },

   heading: {
      marginTop: 4,
   },
   titleRow: {
      flexDirection: "row",
      alignItems: "center",
   },
   title: {
      fontSize: 43,
      fontWeight: "900",
      letterSpacing: -2,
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
      fontSize: 15,
      fontWeight: "800",
      marginTop: 5,
   },
   description: {
      fontSize: 13,
      lineHeight: 21,
      marginTop: 13,
   },
});
