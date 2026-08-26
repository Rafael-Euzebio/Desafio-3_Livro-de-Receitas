import { useState, useEffect, type ChangeEvent, useRef } from 'react';
import type { MealCategory, MealType } from '../types/meal';
import { GetCategories, GetMealBySearch, GetSingleCategoryRecipe } from '../services/meals';
import { MealList } from '../components/MealList';
import { List } from 'react-window';
import { ErrorComponent } from '../components/ErrorComponent';
import { useColumns } from '../hooks/useColumns';

const skeletonCategories = Array.from({ length: 14 })
const skeletonRecipes = Array.from({ length: 15 })

export function Home() {
  const [ loading, setLoading ] = useState<boolean>(true)
  const [recipes, setRecipes] = useState<MealType[]>([])
  const [categories, setCategories] = useState<MealCategory[]>([])

  const [selectedCategory, setSelectedCategory] = useState<string>('Beef')
  const [selectedCategoryError, setSelectedCategoryError] = useState<string | null>(null)

  const [searchTerm, setSearchTerm] = useState<string>('')
  const [searchError, setSearchError] = useState<string>('')

  const columns = useColumns()
  const rowHeight = columns === 1 ? 320 : columns === 2 ? 280 : 250

  const listContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    GetSingleCategoryRecipe(setRecipes, selectedCategory, setSelectedCategoryError)
    GetCategories(setCategories, setSelectedCategoryError)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [recipes])

  useEffect(() => {
    if (searchTerm.trim() === '') {
      GetSingleCategoryRecipe(setRecipes, selectedCategory, setSelectedCategoryError)
      return
    }
    
    GetMealBySearch(searchTerm, setRecipes, setSearchError)

    const filtered = recipes.filter((el: MealType) => el.strMeal.toLowerCase().includes(searchTerm.toLowerCase()))
    
    setRecipes(filtered)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, selectedCategory])


  function handleCategories(e: string) {
    setSelectedCategory(e)
  }

  function handleSearchChange(e: ChangeEvent<HTMLInputElement>) {
    setSearchTerm(e.target.value)
  }

  const rows = Array.from(
    { length: Math.ceil(recipes.length / columns) },
    (_, rowIndex) =>
      recipes.slice(
        rowIndex * columns,
        rowIndex * columns + columns
      )
  )

  if (selectedCategoryError) {
    return <ErrorComponent error={selectedCategoryError} goesBack={false} errorText='Erro ao selecionar categoria!'/>
  }

  if (searchError) {
    return <ErrorComponent error={searchError} goesBack={false} errorText='Erro ao buscar item!'/>
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 font-sans overflow-x-hidden">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4 sm:mb-6 tracking-tight">
        Explorar Receitas
      </h1>

      {/* Seção de Filtros e Busca */}
      <div className="w-full flex flex-col md:flex-row gap-4 mb-6 min-w-0">
        <div className="flex-1 min-w-0">
          <input
            type="text"
            placeholder="Buscar receita por nome..."
            onChange={handleSearchChange}
            maxLength={60}
            className="w-full px-4 py-2 border border-gray-300 text-black rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors"
          />
        </div> 
      </div>

      {/* Carrossel de Categorias */}
      <div className="w-full max-w-full min-w-0 overflow-x-auto pb-3 mb-6 sm:mb-8 scrollbar-none">
        <div className="flex gap-2 w-max">
          {loading ? (
            skeletonCategories.map((_, index) => (
              <div 
              key={index} 
              className='shrink-0 px-8 sm:px-10 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap animate-pulse bg-gray-100 border-gray-600 text-gray-700'></div>
            ))
          ) : (
            categories.map((cat, index) => ( 
              <button
                key={index} 
                onClick={() => handleCategories(cat.strCategory)}
                className={`shrink-0 px-4 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
                  selectedCategory === cat.strCategory 
                    ? 'bg-amber-500 text-white shadow-sm' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.strCategory}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Grid Responsivo de Itens */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {skeletonRecipes.map((_, index) => (
            <div
              key={index}
              className="border border-gray-100 rounded-xl overflow-hidden shadow-sm animate-pulse"
            >
              <div className="aspect-video bg-gray-200 w-full" />
              <div className="p-4 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-5/6" />
                <div className="h-3 bg-gray-200 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : recipes && recipes.length > 0 ? (
            <div ref={listContainerRef} className="w-full max-w-full min-w-0 overflow-hidden" style={{ height: rows.length * rowHeight }}>
              <List
                rowComponent={MealList}
                rowCount={rows.length} 
                rowHeight={rowHeight}
                rowProps={{ data: rows, columns }}
                style={{ width: '100%', height: '100%' }}
              />
            </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Nenhuma receita encontrada para os filtros aplicados.</p>
        </div>
      )}
    </div>
  );
};