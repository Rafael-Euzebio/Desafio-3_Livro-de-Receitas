import type { Dispatch, SetStateAction } from "react";
import type { MealCategory, MealDetail, MealType } from "../types/meal";

async function GetCategories(
  setCategories: Dispatch<SetStateAction<MealCategory[]>>,
  setCategoriesError: Dispatch<SetStateAction<string | null>>,
) {
  try {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/list.php?c=list",
    )

    if (!response.ok) {
      setCategoriesError(
        "Houve um erro ao buscar as categorias, tente novamente!",
      )
      return
    }

    const data = await response.json()
    setCategories(data.meals)
  } catch (error) {
    console.error("Internal Error Server by fetching categories: ", error)
  }
}

const GetSingleCategoryRecipe = async (
  setRecipes: Dispatch<SetStateAction<MealType[]>>,
  selectedCategory: string,
  setSelectedCategoryError: Dispatch<SetStateAction<string | null>>,
) => {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`,
    )

    if (!response.ok) {
      setSelectedCategoryError(
        "Houve um erro ao buscar receita por categoria, tente novamente!",
      )
      return
    }

    const data = await response.json()
    setRecipes(data.meals)
  } catch (error) {
    console.error("Internal Error Server by fetching category recipe: ", error)
  }
};

const GetMealDetail = async (
  id: string | undefined,
  setRecipes: Dispatch<SetStateAction<MealDetail[] | null>>,
  setRecipeError: Dispatch<SetStateAction<string | null>>,
) => {
  if (!id) return
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
    )

    if (!response.ok) {
      setRecipeError(
        "Houve um erro ao buscar detalhe da receita, tente novamente!",
      )
      return
    } 

    const data = await response.json()
    setRecipes(data.meals)
  } catch (error) {
    console.error("Internal Error Server by fetching recipe detail: ", error)
  }
};

const GetMealBySearch = async (search: string, setRecipes: Dispatch<SetStateAction<MealType[]>>, setSearchError: Dispatch<SetStateAction<string>>) => {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${search}`,
    )

    if (!response.ok) {
      setSearchError(
        "Houve um erro ao buscar detalhe da receita, tente novamente!",
      )
      return
    }
    
    const data = await response.json()
    
    if (data.meals == "no data found") {
      return
    }
    setRecipes(data.meals)
  } catch (error) {
    console.error("Internal Error Server by fetching recipe detail: ", error)
  }
}

export { GetCategories, GetSingleCategoryRecipe, GetMealDetail, GetMealBySearch };
