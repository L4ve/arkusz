import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css';
  //************************************************************************************************
  // Klasy: tytul, rodzaj, setTytul, setRodzaj, handleSubmit
  // const [tytul, setTytul] = useState('') - daje stan do forumlarza
  // const [rodzaj, setRodzaj] = useState('') - daje stan do forumlarza
  // const handleSubmit - funkcja obsługująca zdarzenie submit formularza
  // console.log('Tytuł', { tytul, rodzaj }) - console.log wyświetla wartości z forma do konsoli
  // event.preventDefault() -  preventDefault zapobiega przeładowaniu strony
  // Autor: Czarek Giepetowski
  //********************************************************************************************************
function App() {
 const [tytul, setTytul] = useState('')
  const [rodzaj, setRodzaj] = useState('')
  const handleSubmit = (event) => {
    event.preventDefault()
    console.log("Tytuł:" ,tytul, "Rodzaj:", rodzaj);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="tytul">Tytul: </label>
        <br></br>
        <input id="tytul" value={tytul} onChange={(event) => setTytul(event.target.value)} />
        <br></br>
        <label htmlFor="rodzaj">Rodzaj: </label>
        <br></br>
        <select id="rodzaj" value={rodzaj} onChange={(event) => setRodzaj(event.target.value)}>
          <option value=""></option>
          <option value="1">Komedia</option>
          <option value="2">Obyczanjowy</option>
          <option value="3">Sensacyjny</option>
          <option value="4">Horror</option>
        </select> <br></br>
       <br></br> <button  className="btn btn-primary"type="submit">Dodaj</button>
      </form>
    </>
  )
}

export default App
