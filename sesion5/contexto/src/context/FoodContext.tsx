import { createContext, type Dispatch, type SetStateAction } from "react";
import type { MenuItem } from "../entities/entities";

interface FoodContextValue {
  menuItems: MenuItem[];
  setMenuItems: Dispatch<SetStateAction<MenuItem[]>>;
}

export const FoodItemsContext = createContext<FoodContextValue | null>(null);
