import React, {useState} from 'react'
 import Section1 from './components/section-1/Section-1.jsx';
import Add_plants from './components/section-2/add_plants';
import Plants from './components/section-1/Plants.jsx'
import Navbar from './components/section-2/navbar.jsx';
 
 const App = () => {
  function App() {
  const[plantName] = useState('');
  return(
    <>
     <Add_plants.provider value = {plantName}>
      <Plants />
     </Add_plants.provider>
    </>
  );
}
   return (
     <div>
      <Navbar />
     <Section1 />
     </div>
   )
 }
 
 export default App
 