import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react'

import { MyAwesomeApp } from '../MyAwesomeApp';

describe('myAwesomeApp', () => {
    test('should render firstName and lastName', () => {
      const { container } = render (<MyAwesomeApp/>);

    // screen.debug();

    //  console.log(container.innerHTML);

     const h1 = container.querySelector('h1');
     const h3 = container.querySelector('h3');


     expect(h1?.innerHTML).toContain('Elias')
     expect(h3?.innerHTML).toContain('Lugo')

    });
});


// test('should render firstName and lastName - screen', () => {
//   render (<MyAwesomeApp/>);
//     screen.debug();

//     //  console.log(container.innerHTML);

//     //   const h1 = screen.getByRole('heading',{
//     //    level: 1
//     //   });

//      const h1 = screen.getByTestId('first-name-title');
//      expect(h1.innerHTML).toContain('Elias')
// });

test('should match snapshot', () => {
  render(<MyAwesomeApp />);

  expect( screen.getByTestId('div-app') ).toMatchSnapshot();
});