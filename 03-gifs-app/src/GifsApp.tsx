

import { GifList } from './gifs/components/GifList';
import { PreviousSearches } from './gifs/components/PreviousSearches';
import { CustomHeader } from './shared/components/CustomHeader';
import { SearchBar } from './shared/components/SearchBar';

//import { getGifsByQuery } from './gifs/components/actions/get-gifs-by-query.action';
import { useGifs } from './gifs/components/hooks/useGifs';


export const GifsApp = () => {

  const { previousTerms, handleSearch, handleTermClicked, gifs } = useGifs();

  return (
    <>
      {/* Header */}
      <CustomHeader title="Buscador de Gifs" description="Descubre y comparte el Gif perfecto" />

      {/* Search */}
      <SearchBar placeholder="Busca lo que quieras" onQuery={handleSearch} />

      {/* Busquedas previas */}
       <PreviousSearches searches={previousTerms} 
       onLabelClicked={handleTermClicked} 
      />

      {/* GIFs */}
      <GifList gifs={gifs} />
    </>
  );
};
