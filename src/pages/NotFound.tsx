import React from 'react';

export const NotFound: React.FC = () => {
  return (
    <div className='text-center p-12'>
      <h1>404 - Página Não Encontrada</h1>
      <p>A rota que você tentou acessar não existe.</p>
      <a
      className='text-red-500 underline' 
      href="/">Voltar para o Início</a>
    </div>
  );
};
