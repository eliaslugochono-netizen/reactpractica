import { useState } from 'react';


//import './itemCounter.css'
import styles from './itemCounter.module.css';


interface props {
  name: string;
  quantity: number;
}





export const ItemCounter = ({ name, quantity }: props) => {

const [ count, setCount ] = useState(quantity);

const handleAdd = () => {
  setCount(count + 1);
};

const handleSubtract = () => {
if (count === 1) return;

  setCount(count - 1);



  
}


  return (
    <section className={ styles.itemRow}
      // style={{
      //   display: "flex",
      //   alignItems: "center",
      //   gap: 10,
      //   marginTop: 10,
      // }}
    >
      <span
      className={ styles.itemText}
        style={{
          color: count === 1 ? 'red' :   'black',
        }}
      >
        { name }
      </span>
      <button
      onClick={handleAdd}>+1</button>
      <span>{ count }</span>
      <button onClick= { handleSubtract}>-1</button>
    </section>
  );
};
