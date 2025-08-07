import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import "./styles/css/main.css"

import Header from './components/Header.jsx';
import Home from './components/Home.jsx';
import Catalog from './components/Catalog.jsx';
import RegisterMain from './components/RegisterMain.jsx';
import Main from './components/Main.jsx';
import Dashboard from './components/Dashboard.jsx';

function App () {
  return(
    <BrowserRouter>
    <Header/>
      <Routes>
        <Route path='/' element={<Main />}></Route>
        <Route path='/home' element={<Home />}></Route>
        <Route path='/propertyCatalog' element={<Catalog />}></Route>
        <Route path="/register" element={<RegisterMain />}></Route>
        <Route path='/dashboard' element={<Dashboard />}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;


/*function App () {
  const ejemplo2 = "Propiedad"
  return(
    <>
      <h1>Home</h1>
      <CardProperty ejemplo={ejemplo2}/>
    </>
  );
};

export default App;*/





















//ASI DEBERIA QUEDAR EL COMPONENTE APP cuando se aplique React Router

/*function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/propiedades" element={<PropertiesContainer/>}/>
        <Route path="/propiedades/modo/:mode" element={<PropertiesContainer/>}/>
        <Route path="/propiedades/tipo/:tipo" element={<PropertiesContainer/>} />
        <Route path="/propiedades/detalle/:id" element={<ItemDetailContainer/>} />
        <Route path="/carrito" element={<Cart/>}/>
        <Route path="*" element={<div>La pagina no existe</div>} />
      </Routes>
    </BrowserRouter>
  )
}*/


















/*function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Wasaaaaaaaa</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App*/
