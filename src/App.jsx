import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1>Minhas Compras</h1>
        <p>Organize suas idas ao supermercado de forma inteligente</p>
      </header>

      <main className="content-wrapper">
        <aside>
          <ItemForm />
        </aside>
        
        <section>
          <ItemList />
        </section>
      </main>
    </div>
  );
}

export default App;
