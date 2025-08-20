import Home from "./Pages/Home/Home";
import ViewProd from './Pages/viewProduct/ViewProd';
import Login from './Pages/Login';
import Cart from './Pages/Cart'; 
import { Routes, Route } from 'react-router-dom';
import { useAuth } from './Context/AuthProvider';


function App() {
  const { user } = useAuth();

  return (
    <>
      {
        user ? (
          <>
          
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/view/:id" element={<ViewProd />} />
              <Route path="/cart" element={<Cart />} />   
            </Routes>
          </>
        ) : (
          <Routes>
            <Route path="*" element={<Login />} />
          </Routes>
        )
      }
    </>
  );
}

export default App;
