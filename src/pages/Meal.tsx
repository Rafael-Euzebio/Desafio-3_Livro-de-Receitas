import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { MealDetail } from "../types/meal";
import { GetMealDetail } from "../services/meals";
import { ErrorComponent } from "../components/ErrorComponent";

export const Meal = () => {
  const { id } = useParams()

  const [recipe, setRecipe] = useState<MealDetail[] | null>([])
  const [recipeError, setRecipeError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRecipeError("Recipe não existe!")
      return
    }
    GetMealDetail(id, setRecipe, setRecipeError)
  }, [id])

  const renderIngredients = (meal: MealDetail) => {
    if (!meal) return null

    const ingredientList = []

    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}` as keyof MealDetail]
      const measure = meal[`strMeasure${i}` as keyof MealDetail]

      if (ingredient && ingredient.trim() && measure && measure.trim()) {
        ingredientList.push({
          id: i,
          name: ingredient.trim(),
          measure: measure.trim(),
        })
      }
    }

    return ingredientList.map((item) => (
      <li key={item.id} className="text-base text-gray-600 capitalize">
        <span className="font-semibold text-gray-800">{item.measure}</span> - {item.name}
      </li>
    ))
  }

  if (recipe && recipe.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-6 sm:p-8 text-center font-sans">
        <p className="text-gray-500 text-lg">Carregando receita...</p>
      </div>
    )
  }

  if (!recipe || recipeError) {
    return (
      <ErrorComponent error={recipeError || ''} errorText="Receita não encontrada!" goesBack />
    )
  }


  return (
    <div className="max-w-225 mx-auto p-4 sm:p-6 md:p-8 font-sans text-gray-700 leading-relaxed">
      {/* Botão Voltar */}
      <Link 
        to="/" 
        className="inline-flex items-center mb-6 text-gray-500 hover:text-gray-800 font-bold transition-colors"
      >
        Voltar
      </Link>

      {/* Cabeçalho */}
      {recipe && recipe.map((meal) => ( 
        <div key={meal.idMeal}>
          <header className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 text-gray-900 tracking-tight">{meal.strMeal}</h1>
            <div className="flex flex-wrap gap-2.5 text-sm">
              <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full font-medium shadow-sm">
                {meal.strCategory}
              </span>
              <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full font-medium shadow-sm">
                {meal.strArea}
              </span>
            </div>
          </header>
    
          {/* Conteúdo Principal (Imagem e Ingredientes) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8 sm:mb-10">
            <div className="w-full">
              <img 
                src={meal.strMealThumb} 
                alt={meal.strMeal} 
                className="w-full rounded-xl shadow-md object-cover max-h-72 sm:max-h-96 md:max-h-112.5"
              />
            </div>
    
            <div>
              <h2 className="text-xl sm:text-2xl font-bold border-b-2 border-gray-100 pb-2 mb-4 text-gray-800">
                Ingredientes
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                {renderIngredients(meal)}
              </ul>
            </div>
          </div>
    
          {/* Modo de Preparo */}
          <section className="mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl font-bold border-b-2 border-gray-100 pb-2 mb-4 text-gray-800">
              Modo de Preparo
            </h2>
            <p className="whitespace-pre-line text-base text-gray-600 antialiased">
              {meal.strInstructions}
            </p>
          </section>
    
          {/* Link do Vídeo */}
          {meal.strYoutube && (
            <section className="bg-red-50 p-4 sm:p-6 rounded-xl border border-red-100 text-center shadow-sm">
              <h3 className="text-lg font-bold text-red-700 mb-1">Acompanhe em vídeo</h3>
              <p className="text-sm text-red-600 mb-4">Assista ao passo a passo completo no YouTube.</p>
              <a 
                href={meal.strYoutube} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-md hover:shadow-lg transition-all"
              >
                Ver no YouTube 
              </a>
            </section>
          )}
        </div>
      ))}
    </div>
  ); 
};