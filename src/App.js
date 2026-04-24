import './App.css';
import "bootstrap/dist/css/bootstrap.css";
import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproducts from './components/Getproducts';
import Makepayment from './components/Makepayment';




function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header className="App-header"
        style={{height: '10vh', 
                  background: 'beige',
                  fontFamily: "'Inter', sans-serif"
                  }}>
          <h1 className='text-success display-3'
          ><b>FitiWear - All wears in one Store!</b></h1>
          <marque className='text-dark fs-3'>Get Wear Anywhere</marque>
        </header>

        {/* navigation links */}
        <nav className='m-4'>
          <Link to="/" className='btn btn-outline-dark mx-2'>Home</Link> | 
          <Link to="/addproduct" className='btn btn-outline-dark mx-2'>Add Product</Link> |
          <Link to="/signup" className='btn btn-outline-dark mx-2'>Sign Up</Link> |
          <Link to="/signin" className='btn btn-outline-dark mx-2'>Sign In</Link>
        </nav>


        {/* routes section */}
        <Routes>
          {/* home / default page load when app opens */}
          <Route path='/' element={<Getproducts/>}/>

          <Route path='/addproduct' element={<Addproduct/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/signin' element={<Signin/>}/>
          <Route path='/makepayment' element={<Makepayment/>}/>
        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;
