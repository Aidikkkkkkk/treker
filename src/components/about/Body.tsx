import { View, Text, StyleSheet } from "react-native";
import { useStyles } from "@/context/ThemeContext";

type FeatureProps = {
   emoji: string;
   title: string;
   description: string;
   color: string;
};

function Feature({ emoji, title, description, color }: FeatureProps) {
   const { COLORS } = useStyles();

   const themed = StyleSheet.create({
      featureIcon: { backgroundColor: color },
      featureTitle: { color: COLORS.textPrimary },
      featureDescription: { color: COLORS.textSecondary },
   });

   return (
      <View style={styles.feature}>
         <View style={[styles.featureIcon, themed.featureIcon]}>
            <Text style={styles.featureEmoji}>{emoji}</Text>
         </View>
         <View style={styles.featureText}>
            <Text style={[styles.featureTitle, themed.featureTitle]}>{title}</Text>
            <Text style={[styles.featureDescription, themed.featureDescription]}>{description}</Text>
         </View>
      </View>
   );
}

export default function Body() {
   const { COLORS } = useStyles();

   const themed = StyleSheet.create({
      dividerLine: { backgroundColor: COLORS.border },
      dividerSymbol: { color: COLORS.purple },
      sectionLabel: { color: COLORS.textSecondary },
      featuresCard: {
         backgroundColor: COLORS.surface,
         shadowColor: COLORS.background,
      },
      featureDivider: { backgroundColor: COLORS.border },

      quoteCard: { backgroundColor: COLORS.accentSoft },
      quoteDecoration: { backgroundColor: COLORS.purpleSoft },
      quoteStar: { color: COLORS.purple },
      quoteTitle: { color: COLORS.textPrimary },
      quoteText: { color: COLORS.textSecondary },
      quoteSignature: { color: COLORS.purple },

      techChip: { backgroundColor: COLORS.textPrimary },
      techText: { color: COLORS.textSecondary },
   });

   return (
      <>
         {/* Разделитель */}
         <View style={styles.divider}>
            <View style={[styles.dividerLine, themed.dividerLine]} />
            <Text style={[styles.dividerSymbol, themed.dividerSymbol]}>✳</Text>
            <View style={[styles.dividerLine, themed.dividerLine]} />
         </View>

         {/* Возможности */}
         <Text style={[styles.sectionLabel, themed.sectionLabel]}>ЧТО ВНУТРИ?</Text>

         <View style={[styles.featuresCard, themed.featuresCard]}>
            <Feature
               emoji="📅"
               title="Тренировочные недели"
               description="Записывай упражнения, количество подходов и выстраивай собственный тренировочный план."
               color={COLORS.purpleSoft}
            />

            <View style={[styles.featureDivider, themed.featureDivider]} />

            <Feature
               emoji="📦"
               title="Бэкапы и импорт"
               description="Создавай резервные копии своих данных и восстанавливай их в любой момент. Твои записи остаются твоими."
               color={COLORS.dangerSoft}
            />

            <View style={[styles.featureDivider, themed.featureDivider]} />

            <Feature
               emoji="🎨"
               title="Темы наугад"
               description="Не можешь определиться с оформлением? Доверь выбор случаю и найди неожиданное сочетание цветов."
               color={COLORS.accentSoft}
            />
         </View>

         {/* Изюминка */}
         <View style={[styles.quoteCard, themed.quoteCard]}>
            <View style={[styles.quoteDecoration, themed.quoteDecoration]} />
            <Text style={[styles.quoteStar, themed.quoteStar]}>✦</Text>
            <Text style={[styles.quoteTitle, themed.quoteTitle]}>Маленькие шаги тоже прогресс.</Text>
            <Text style={[styles.quoteText, themed.quoteText]}>
               Не нужно каждый раз начинать с понедельника. Просто записывай, что сделал сегодня, и постепенно складывай
               свою историю.
            </Text>
            <Text style={[styles.quoteSignature, themed.quoteSignature]}>— treker philosophy</Text>
         </View>

         {/* Технологии */}
         <View style={styles.techSection}>
            <Text style={[styles.sectionLabel, themed.sectionLabel]}>ПОД КАПОТОМ</Text>

            <View style={styles.techRow}>
               {["Expo", "React Native", "Android", "Open Source"].map((item) => (
                  <View key={item} style={[styles.techChip, themed.techChip]}>
                     <Text style={[styles.techText, themed.techText]}>{item}</Text>
                  </View>
               ))}
            </View>
         </View>
      </>
   );
}

const styles = StyleSheet.create({
   // Feature
   feature: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 17,
   },
   featureIcon: {
      width: 47,
      height: 47,
      borderRadius: 16,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 13,
   },
   featureEmoji: {
      fontSize: 22,
   },
   featureText: {
      flex: 1,
   },
   featureTitle: {
      fontSize: 14,
      fontWeight: "800",
      marginBottom: 5,
   },
   featureDescription: {
      fontSize: 11,
      lineHeight: 17,
   },

   // Body
   divider: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: 27,
   },
   dividerLine: {
      flex: 1,
      height: 1,
   },
   dividerSymbol: {
      fontSize: 19,
      marginHorizontal: 15,
   },

   sectionLabel: {
      fontSize: 10,
      fontWeight: "900",
      letterSpacing: 2,
      marginBottom: 15,
   },
   featuresCard: {
      borderRadius: 23,
      paddingHorizontal: 17,
      paddingVertical: 7,
      shadowOpacity: 0.06,
      shadowRadius: 15,
      elevation: 3,
   },
   featureDivider: {
      height: 1,
   },

   quoteCard: {
      marginTop: 23,
      borderRadius: 23,
      padding: 21,
      overflow: "hidden",
   },
   quoteDecoration: {
      position: "absolute",
      width: 130,
      height: 130,
      borderRadius: 65,
      right: -48,
      bottom: -60,
   },
   quoteStar: {
      fontSize: 21,
      marginBottom: 10,
   },
   quoteTitle: {
      fontSize: 18,
      fontWeight: "900",
      marginBottom: 10,
   },
   quoteText: {
      fontSize: 12,
      lineHeight: 19,
   },
   quoteSignature: {
      fontSize: 10,
      fontWeight: "800",
      marginTop: 14,
   },

   techSection: {
      marginTop: 27,
   },
   techRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
   },
   techChip: {
      paddingHorizontal: 12,
      paddingVertical: 9,
      borderRadius: 11,
   },
   techText: {
      fontSize: 10,
      fontWeight: "700",
   },
});
