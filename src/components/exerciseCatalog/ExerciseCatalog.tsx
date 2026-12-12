import { Alert, View, Text } from "react-native";
import { router } from "expo-router";
import CustomCreateButton from "../global/CustomCreateButton";
import CustomBackButton from "../global/CustomBackButton";
import ListExerciseCatalog from "./ListExerciseCatalog";
import ExerciseCatalogModal from "./ExerciseCatalogModal";
import ConfirmDelete from "../global/ConfirmDelete";
import { GlobalError } from "../global/GlobalError";
import { useExerciseCatalog } from "@/hooks/useExerciseCatalog";
import { useEntityModal } from "@/hooks/global/useEntityModal";
import { IDtoExerciseCatalogChange, IExerciseCatalogResult } from "@/types";
import { useStyles } from "@/context/ThemeContext";
import { ServiceError } from "@/service/errorHandler";

export default function ExerciseCatalog() {
   const { SCREEN_STYLES } = useStyles();
   const {
      exerciseCatalog,
      createExerciseCatalog,
      changeExerciseCatalog,
      deleteFromExerciseCatalog,
      getExerciseCatalogUsage,
   } = useExerciseCatalog();
   const modal = useEntityModal<IDtoExerciseCatalogChange>();

   async function handleDelete(item: IExerciseCatalogResult) {
      try {
         const usage = await getExerciseCatalogUsage(item.id);
         if (usage.exercises === 0) {
            ConfirmDelete(item, "упражнение из каталога", deleteFromExerciseCatalog);
            return;
         }
         Alert.alert(
            "Упражнение используется",
            `«${item.nameExercise}» уже есть в тренировках: упражнений — ${usage.exercises}, подходов — ${usage.reps}, тренировок — ${usage.workouts}.\n\nПри удалении вся эта история будет удалена безвозвратно. Если историю нужно сохранить, переименуйте упражнение вместо удаления.`,
            [
               { text: "Отмена", style: "cancel" },
               { text: "Удалить везде", style: "destructive", onPress: () => deleteFromExerciseCatalog(item.id) },
            ],
         );
      } catch (error) {
         if (error instanceof ServiceError) {
            GlobalError.show({ message: error.message, error: error.error });
         } else {
            GlobalError.show({
               message: "Не удалось проверить упражнение",
               error: "Произошла непредвиденная ошибка",
            });
         }
      }
   }

   return (
      <View style={SCREEN_STYLES.content}>
         <View style={SCREEN_STYLES.header}>
            <CustomBackButton />
            <Text style={SCREEN_STYLES.title}>Каталог упражнений</Text>
         </View>
         <ListExerciseCatalog
            items={exerciseCatalog}
            onDelete={handleDelete}
            onEdit={modal.openEdit}
            onChart={(item) =>
               router.push({ pathname: "./Shedule", params: { nameExercise: item.nameExercise } })
            }
         />
         <CustomCreateButton title="Добавить" onPress={modal.openCreate} />

         {modal.editing ? (
            <ExerciseCatalogModal
               mode="edit"
               visible={modal.visible}
               initialData={modal.editing}
               onClose={modal.close}
               onChange={changeExerciseCatalog}
            />
         ) : (
            <ExerciseCatalogModal
               mode="create"
               visible={modal.visible}
               onClose={modal.close}
               onCreate={createExerciseCatalog}
            />
         )}
      </View>
   );
}
