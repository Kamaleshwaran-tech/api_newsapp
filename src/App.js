import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from './components/NavBar';
import News from './components/News';
import { useState } from 'react';
// import Sidebar from './components/Sidebar';


function App() {
  const [categories,setCategories] = useState('general');

  return (
    <div >
      
      <NavBar setCategories={setCategories}/>
      
      <News categories={categories}/>
      {/* <Sidebar/> */}
    </div>
  );
}

export default App;
