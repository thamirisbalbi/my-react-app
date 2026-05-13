import './App.css' 
import { useState } from 'react';

function MyButton() {
  const [count, setCount] = useState(0);

  {/*responding to events*/ }
  function onClick() {
    setCount(count + 1);
  }

  return (
    <>
    <button className='button' onClick={onClick}>
      Clicked me {count} times
    </button>
    </>
  );
}

function AboutPage() {
  return(
    <>
      <h1>About</h1>
      <p>Hello there! <br /> </p>
    </>
  );
}

const products = [
  { title: 'Cabbage', isFruit: false, id: 1 },
  { title: 'Garlic', isFruit: false, id: 2 },
  { title: 'Apple', isFruit: true, id: 3 },
  { title: 'Strawberry', isFruit: true, id: 4 }

]; {/*rendering lists*/ }

 function ShoppingList() {
  const listItems = products.map(product =>
    <li key={product.id}
      className= {product.isFruit ? 'fruit' : 'vegetable'}>
      {product.title}
    </li>
  );

  return (
    <ul>{listItems}</ul>
  );
}
{/* map transf em array de li*/ }

export default function MyApp() {
  return (
    <div>
      <h1>Welcome to my app</h1>
      <MyButton /> {/*componentes react c letra maiuscula*/ }
      <AboutPage />
      <h3>My shopping list: </h3>
      <ShoppingList />
      <MyButton />
    </div>
  );
}

