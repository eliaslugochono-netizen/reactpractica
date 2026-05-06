import type { CSSProperties } from 'react';

const firstName = 'Elias';
const lastName ='Lugo';

const favoritegames = ['Clash Royale', 'Smash Bros', 'Rocket League', 'The Last Of Us: Remastered'];
const isActive = false;


const address = {
    zipcode: 'ABC-123',
    country: 'Canada',
};

const myStyles: CSSProperties = {
    backgroundColor: 'blue',
    borderRadius: 10,
    padding: 10,
    marginTop: 20,
};

export const MyAwesomeApp = () => {
    return (
        <div data-testid="div-app">
        <h1 data-testid="first-name-title"> {firstName} </h1>
        <h3> {lastName} </h3>
        <p className="mi-clase-favorita">{favoritegames.join(', ')}</p>
        <p>{2 + 2}</p>

      <h1>{isActive ? 'Active' : 'No activo'}</h1>

      <p style={myStyles}>{JSON.stringify(address)}</p>
        </div>
    );
};






// export function MyAwesomeApp() {
//     return (
//     <>
//     <h1>Elias</h1>
//         <h3>Lugo</h3>
//     </>
//     );
// }

