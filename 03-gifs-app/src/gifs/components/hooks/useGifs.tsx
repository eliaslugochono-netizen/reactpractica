import { useRef,useState } from 'react';
import { getGifsByQuery } from '../actions/get-gifs-by-query.action';

import type { Gif } from '../interfaces/gif.interface';

//onst gifsCache: Record<string, Gif[]> = {};

export const useGifs = () => {

const [gifs, setgifs] = useState<Gif[]>([]);
const [previousTerms, setPreviousTerms] = useState<string[]>([]);

const gifsCache = useRef<Record<string, Gif[]>>({});



  const handleTermClicked = async (term: string) => {
  if (gifsCache.current[term]) {
    setgifs(gifsCache.current[term]);
    return;
  }

  const gifs = await getGifsByQuery(term);
  setgifs(gifs);
  gifsCache.current[term] = gifs;
 };

 const handleSearch = async ( query: string = '' ) => {
   query = query.trim().toLowerCase();

   if (query.length === 0) return;

   if (previousTerms.includes(query)) return;

   const currentTerms = previousTerms.slice(0, 6);
   currentTerms.unshift(query);

   setPreviousTerms([query, ...previousTerms].splice(0, 8));

   const gifs =await getGifsByQuery(query);

   setgifs(gifs);

   gifsCache.current[query] = gifs;
   console.log(gifsCache);
 };

 return {
    //properties
     gifs,

     //methods
    previousTerms,
    handleSearch,
    handleTermClicked,
 };
};
