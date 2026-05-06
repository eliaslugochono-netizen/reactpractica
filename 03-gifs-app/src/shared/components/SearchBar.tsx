import { useEffect, useState } from "react";

interface Props {
  placeholder?: string;

  onQuery: (query: string) => void;
}

export const SearchBar = ({ placeholder = "Buscar", onQuery }: Props) => {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onQuery(query);
    }, 600);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [query, onQuery]);

  const handleSearch = () => {
    onQuery(query);
    //setQuery('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSearch}>Buscar</button>
    </div>
  );
};






// .previous-searches-list li {
//   padding: 5px 10px;
//   border: 1px solid #ccc;
//   border-radius: 5px;
//   cursor: pointer;
//   font-size: 14px;
//   font-weight: 400;
//   font-style: normal;
//   color: #fff;
//   background-color: #000;
//   margin-bottom: 20px;
// }

















// html,
// body {
//   background-color: #242424;
//   color: #fff;
//   font-family: 'Montserrat Alternates', sans-serif;
// }

// h1 {
//   font-size: 2rem;
//   font-weight: 700;
//   margin: 0;
//   font-style: normal;
//   text-align: center;
// }

// .content-center {
//   display: flex;
//   flex-direction: column;
//   align-items: center;
// }

// .montserrat-light {
//   font-family: 'Montserrat Alternates', sans-serif;
//   font-weight: 300;
//   font-style: normal;
// }

// .montserrat-regular {
//   font-family: 'Montserrat Alternates', sans-serif;
//   font-weight: 400;
//   font-style: normal;
// }

// .montserrat-bold {
//   font-family: 'Montserrat Alternates', sans-serif;
//   font-weight: 700;
//   font-style: normal;
// }

// .search-container {
//   display: flex;
//   flex-direction: row;
//   align-items: center;
//   justify-content: center;
//   gap: 10px;
// }

// .search-container input {
//   width: 100%;
//   max-width: 300px;
//   padding: 10px;
//   border: 1px solid #ccc;
//   border-radius: 5px;
//   font-size: 16px;
//   color: #333;
// }

// .search-container button {
//   padding: 10px;
//   border: 1px solid #ccc;
//   border-radius: 5px;
//   font-size: 16px;
//   color: #333;
//   background-color: #000;
//   color: #fff;
//   cursor: pointer;
//   transition: background-color 0.3s ease;
// }

// .search-container button:hover {
//   background-color: #333;
//   transition: background-color 0.3s ease;
// }

// /* Trending searches */

// .previous-searches-container {
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   text-align: center;
//   gap: 10px;
// }

// .search-pill {
//   background: #1a1a2e;
//   color: #fff;
//   border: none;
//   padding: 7px 20px;
//   border-radius: 6px;
//   font-weight: 700;
//   font-size: 0.9rem;
//   cursor: pointer;
// }

// .search-pill:hover {
//   background: #0d0d1f;
// }



// .previous-searches {
//   display: flex;
//   align-items: center;
//   width: 100%;
//   text-align: center;
// }

// .previous-searches .tags {
//   flex-direction: row;
//   display: flex;
//   justify-content: center;
//   flex-wrap: wrap;
//   gap: 8px;
// }

// .previous-searches-list {
//   display: flex;       
//   flex-direction: row;
//   flex-wrap: wrap;
//   gap: 8px;
//   list-style: none;   
//   padding: 0;
//   margin: 0;
// }

// .previous-searches-list li:hover {
//   background-color: #333;
//   transition: background-color 0.3s ease;
// }

// /* Gifs */
// .gifs-container {
//   display: grid;
//   grid-template-columns: repeat(2, 1fr);
//   gap: 10px;
//   width: 100%;
//   max-width: 1200px;
//   margin: 0 auto;
// }

// .gif-card {
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   justify-content: center;
//   margin-bottom: 50px;
// }

// .gifs-container img {
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   border-radius: 10px;
// }

// @media (min-width: 768px) {
//   .gifs-container {
//     grid-template-columns: repeat(3, 1fr);
//     gap: 20px;
//   }
// }

// @media (min-width: 1024px) {
//   .gifs-container {
//     grid-template-columns: repeat(4, 1fr);
//     gap: 30px;
//   }
// }

// @media (min-width: 1280px) {
//   .gifs-container {
//     grid-template-columns: repeat(5, 1fr);
//     gap: 40px;
//   }
// }