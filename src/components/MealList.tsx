import { type RowComponentProps } from "react-window";
import type { MealType } from "../types/meal";
import { Link } from "react-router-dom";

export function MealList({
  index,
  data,
  columns,
  style
}: RowComponentProps<{
  data: MealType[][]
  columns: number
}>) {
  const row = data[index]

  return (
    <div
      style={{
        ...style,
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap: '1rem',
        width: '100%',
        maxWidth: '100%',
        boxSizing: 'border-box',
      }}
    >
      {row.map((recipe) => (
        <Link
          key={recipe.idMeal}
          to={`/meal/${recipe.idMeal}`}
          className="min-w-0 bg-white mb-6 border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-amber-300 cursor-pointer transition-all duration-200 group"
        >
          <div className="overflow-hidden aspect-video bg-gray-100">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              loading="lazy"
            />
          </div>

          <div className="p-3 sm:p-4 md:p-2 min-w-0">
            <h3 className="font-semibold text-gray-800 text-base sm:text-lg line-clamp-1 group-hover:text-amber-600 transition-colors">
              {recipe.strMeal}
            </h3>

            <p className="text-xs text-amber-500 font-medium mt-1 uppercase tracking-wider">
              Ver Receita
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}