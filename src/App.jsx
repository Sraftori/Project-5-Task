import Header from "./components/Header/Header";
import List from "./components/Header/List";
import Search from "./components/Header/Search";
import States from "./components/States";

function App() {

  return (
    <>
    <Header />

     
    <main className="container main">
    <Search />
    <List />
    <States />
    </main>
    </>
  )};

  export default App;