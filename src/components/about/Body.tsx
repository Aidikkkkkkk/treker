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
      sectionLabel: { color: COLORS.textSecondary },
      featuresCard: {
         backgroundColor: COLORS.surface,
         shadowColor: COLORS.background,
      },
      featureDivider: { backgroundColor: COLORS.border },
      storyCard: {
         backgroundColor: COLORS.surface,
         borderColor: COLORS.border,
      },
      storyLabel: { color: COLORS.purple },
      storyTitle: { color: COLORS.textPrimary },
      storyText: { color: COLORS.textSecondary },
      storyHighlight: { color: COLORS.textPrimary },
      quoteCard: { backgroundColor: COLORS.accentSoft },
      quoteDecoration: { backgroundColor: COLORS.purpleSoft },
      quoteStar: { color: COLORS.purple },
      quoteTitle: { color: COLORS.textPrimary },
      quoteText: { color: COLORS.textSecondary },
      techChip: { backgroundColor: COLORS.textPrimary },
      techText: { color: COLORS.accent },
   });

   return (
      <>
         <View style={styles.divider}>
            <View style={[styles.dividerLine, themed.dividerLine]} />
            <View style={[styles.dividerLine, themed.dividerLine]} />
         </View>
         <Text style={[styles.sectionLabel, themed.sectionLabel]}>ЧТО ВНУТРИ?</Text>
         <View style={[styles.featuresCard, themed.featuresCard]}>
            <Feature
               emoji="📅"
               title="Тренировочные планы"
               description="Составляй расписание по неделям, добавляй упражнения, подходы и повторения. Всё в одном месте."
               color={COLORS.purpleSoft}
            />
            <View style={[styles.featureDivider, themed.featureDivider]} />
            <Feature
               emoji="📊"
               title="История тренировок"
               description="Сохраняй выполненные занятия и возвращайся к своим записям. Твой прогресс не потеряется."
               color={COLORS.accentSoft}
            />
            <View style={[styles.featureDivider, themed.featureDivider]} />
            <Feature
               emoji="📦"
               title="Резервные копии"
               description="Экспортируй свои данные, делись ими и восстанавливай сохранённую информацию в любой момент."
               color={COLORS.dangerSoft}
            />
            <View style={[styles.featureDivider, themed.featureDivider]} />
            <Feature
               emoji="🎨"
               title="Персонализация"
               description="Выбирай готовые цветовые палитры и оформляй приложение так, как нравится именно тебе."
               color={COLORS.purpleSoft}
            />
            <View style={[styles.featureDivider, themed.featureDivider]} />
            <Feature
               emoji="🚫"
               title="Никакой рекламы"
               description="Ни баннеров, ни всплывающих окон, ни рекламных пауз. Приложение не отвлекает от тренировок."
               color={COLORS.accentSoft}
            />
         </View>

         <View style={[styles.storyCard, themed.storyCard]}>
            <Text style={[styles.storyLabel, themed.storyLabel]}>ПОЧЕМУ НЕ СКАЧАТЬ ГОТОВОЕ? ЗАЧЕМ МУЧИТЬСЯ?</Text>
            <Text style={[styles.storyTitle, themed.storyTitle]}>Иногда проще написать своё.</Text>
            <Text style={[styles.storyText, themed.storyText]}>
               Захотел начать отслеживать свой прогресс. Скачал Fitness Point, открыл его и понял, что написать своё
               будет легче, чем терпеть рекламу и перегруженный интерфейс.
            </Text>
            <View style={styles.storyBottom}>
               <Text style={[styles.storyHighlight, themed.storyHighlight]}>Так появился Treker.</Text>
            </View>
         </View>
         <View style={[styles.quoteCard, themed.quoteCard]}>
            <View style={[styles.quoteDecoration, themed.quoteDecoration]} />
            <Text style={[styles.quoteTitle, themed.quoteTitle]}>Меньше отвлечений. Больше результата.</Text>
            <Text style={[styles.quoteText, themed.quoteText]}>
               Запланируй тренировку, выполни её и сохрани результат. Всё остальное Treker оставит за кадром.
            </Text>
         </View>
         <View style={styles.techSection}>
            <Text style={[styles.sectionLabel, themed.sectionLabel]}>РАЗРАБОТКА</Text>
            <View style={styles.techRow}>
               {["Expo", "React Native", "Android"].map((item) => (
                  <View key={item} style={[styles.techChip, themed.techChip]}>
                     <Text style={[styles.techText, themed.techText]}>{item}</Text>
                  </View>
               ))}
            </View>
            <Text style={[styles.techDescription, themed.storyText]}>
               Разработка провадилась на React Native с помощью фраемворка Expo. Сборка происходила локально в Docker
               контейнере.
            </Text>
         </View>
      </>
   );
}

const styles = StyleSheet.create({
   divider: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: 27,
   },
   dividerLine: {
      flex: 1,
      height: 1,
   },
   sectionLabel: {
      fontSize: 10,
      fontWeight: "900",
      letterSpacing: 1.8,
      marginBottom: 14,
   },
   featuresCard: {
      borderRadius: 23,
      paddingHorizontal: 16,
      paddingVertical: 5,
      shadowOpacity: 0.05,
      shadowRadius: 14,
      elevation: 3,
   },
   feature: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 16,
   },
   featureIcon: {
      width: 45,
      height: 45,
      borderRadius: 15,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 13,
   },
   featureEmoji: {
      fontSize: 21,
   },
   featureText: {
      flex: 1,
   },
   featureTitle: {
      fontSize: 13,
      fontWeight: "900",
      marginBottom: 5,
   },
   featureDescription: {
      fontSize: 11,
      lineHeight: 17,
   },
   featureDivider: {
      height: StyleSheet.hairlineWidth,
   },

   storyCard: {
      marginTop: 22,
      padding: 20,
      borderRadius: 23,
      borderWidth: 1,
   },
   storyLabel: {
      fontSize: 9,
      fontWeight: "900",
      letterSpacing: 1.6,
      marginBottom: 12,
   },
   storyTitle: {
      fontSize: 19,
      fontWeight: "900",
      letterSpacing: -0.5,
      marginBottom: 12,
   },
   storyText: {
      fontSize: 12,
      lineHeight: 20,
      marginBottom: 11,
   },
   storyBottom: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 5,
   },
   storyHighlight: {
      fontSize: 13,
      fontWeight: "900",
   },
   storyEmoji: {
      fontSize: 19,
   },

   quoteCard: {
      marginTop: 18,
      borderRadius: 23,
      padding: 21,
      overflow: "hidden",
   },
   quoteDecoration: {
      position: "absolute",
      width: 125,
      height: 125,
      borderRadius: 65,
      right: -48,
      bottom: -60,
   },
   quoteStar: {
      fontSize: 21,
      marginBottom: 10,
   },
   quoteTitle: {
      fontSize: 17,
      fontWeight: "900",
      marginBottom: 9,
   },
   quoteText: {
      fontSize: 12,
      lineHeight: 19,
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
      fontWeight: "800",
   },
   techDescription: {
      fontSize: 11,
      lineHeight: 17,
      marginTop: 12,
   },
});
