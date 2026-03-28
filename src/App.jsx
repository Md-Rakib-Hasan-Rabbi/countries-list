import './App.css'
import Countries from './components/Countries/Countries'

  const countries = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())
function App() {

  return (
    <>
      
      <Countries />
       

    </>
  )
}

export default App
