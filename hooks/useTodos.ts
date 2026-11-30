import { useReducer, useState } from 'react';

// Yhden tehtävän muoto: tunniste, teksti ja tieto onko se tehty
export type Todo = {
  id: string;
  text: string;
  done: boolean;
};

// Kaikki "käskyt" eli toiminnot, joita listalle voi tehdä
type Action =
  | { type: 'ADD'; text: string }    // lisää uusi tehtävä
  | { type: 'TOGGLE'; id: string }   // vaihda tehty / ei tehty
  | { type: 'REMOVE'; id: string };  // poista tehtävä

// Reducer: saa nykyisen listan ja käskyn, palauttaa UUDEN listan.
// Vanhaa listaa ei muuteta, vaan tehdään aina uusi.
function todoReducer(todos: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD':
      // Kopioidaan vanhat tehtävät ja lisätään uusi loppuun.
      // Date.now() antaa uniikin numeron, jota käytetään tunnisteena.
      return [...todos, { id: Date.now().toString(), text: action.text, done: false }];

    case 'TOGGLE':
      // Kun oikea tehtävä löytyy, käännetään sen done-arvo.
      // Muut tehtävät jäävät ennalleen.
      return todos.map(todo =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );

    case 'REMOVE':
      // Pidetään kaikki muut paitsi se, jonka id täsmää
      return todos.filter(todo => todo.id !== action.id);

    default:
      // Tuntematon käsky: palautetaan lista sellaisenaan
      return todos;
  }
}

// Oma hook: kaikki tila ja toiminnot yhdessä paikassa
export function useTodos() {
  // todos = tehtävälista, dispatch = funktio jolla lähetetään käsky reducerille
  const [todos, dispatch] = useReducer(todoReducer, []);

  // Tekstikentän sisältö
  const [newTaskText, setNewTaskText] = useState('');

  // Lisää tehtävä, jos kenttä ei ole tyhjä, ja tyhjennä kenttä
  const addTodo = () => {
    if (newTaskText.trim() === '') return; // trim() poistaa välilyönnit alusta ja lopusta
    dispatch({ type: 'ADD', text: newTaskText.trim() });
    setNewTaskText('');
  };

  // Merkitse tehtävä tehdyksi tai takaisin tekemättömäksi
  const toggleTodo = (id: string) => dispatch({ type: 'TOGGLE', id });

  // Poista tehtävä
  const removeTodo = (id: string) => dispatch({ type: 'REMOVE', id });

  // Palautetaan kaikki mitä App.tsx tarvitsee
  return { todos, newTaskText, setNewTaskText, addTodo, toggleTodo, removeTodo };
}