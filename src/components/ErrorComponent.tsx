import { Link } from 'react-router-dom'

interface ErrorProps {
  error: string;
  errorText: string;
  goesBack: boolean;
}

export function ErrorComponent ({ error, errorText, goesBack } : ErrorProps) {
  return (
    <div className="max-w-2xl mx-auto p-8 text-center font-sans">
        <p className="text-red-600 text-lg font-medium mb-4">{error || errorText}</p>
        {goesBack && (
            <Link to="/" className="text-blue-600 hover:text-blue-800 underline transition-colors">
            Voltar para a página inicial
            </Link>
        )}
      </div> 
  )
}
