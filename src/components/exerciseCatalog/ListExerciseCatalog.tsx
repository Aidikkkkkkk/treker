import { View, Text } from "react-native";
import List from "../global/CustomList";
import { IExerciseCatalogResult } from "@/types";
import { useStyles } from "@/context/ThemeContext";

interface ListExerciseCatalogProps {
   items: IExerciseCatalogResult[];
   onDelete: (item: IExerciseCatalogResult) => void;
   onEdit?: (item: IExerciseCatalogResult) => void;
   onChart?: (item: IExerciseCatalogResult) => void;
}

export default function ListExerciseCatalog({ items, onDelete, onEdit, onChart }: ListExerciseCatalogProps) {
   const { LIST_ITEM_STYLES } = useStyles();
   function renderItem({ item }: { item: IExerciseCatalogResult }) {
      return (
         <View style={LIST_ITEM_STYLES.row}>
            <Text style={LIST_ITEM_STYLES.title}>{item.nameExercise}</Text>
         </View>
      );
   }
   return (
      <List<IExerciseCatalogResult>
         data={items}
         keyExtractor={(item) => item.id.toString()}
         renderItem={renderItem}
         onEdit={onEdit}
         onDelete={onDelete}
         onChart={onChart}
      />
   );
}
