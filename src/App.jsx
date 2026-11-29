import { useState, useEffect } from "react";
import axios from "axios";

import Header from "./components/Header/Header";
import List from "./components/Header/List";
import Search from "./components/Header/Search";
import States from "./components/States";




function App() {

  // L1 => Data

const [recipes, setRecipes] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const [search, setSearch] = useState("");




  // L2 => API
  async function fetchRecipes() {

    setLoading(true);

    setError(null);

    try {
      const response = await axios.get(`https://dummyjson.com/recipes?limit=0`);
      setRecipes(response.data.recipes);
    } 
    catch (error) {
      setError(error.message || "Something went wrong");
    } 
    finally {
      setLoading(false);
    }
    
  }
    // L3 => Handler
    useEffect(() => {fetchRecipes()}, []);


    const filteredRecipes = recipes.filter((recipe) => 
      recipe.name.toLowerCase().includes(search.toLowerCase())
    );

    const isEmpty = !loading && !error && filteredRecipes.length === 0;
   

      // L4 => View

  return (
    <>
    <Header />

     
    <main className="container main">
    <Search
    search={search}
    onSearchChange={setSearch}
    count={filteredRecipes.length}
    />
    
    {loading || error || isEmpty ? (<States 
    loading={loading}
    error={error}
    isEmpty={isEmpty}
    onRetry={fetchRecipes}
    />) : (<List recipes={filteredRecipes} />)}
    
    </main>
    </>
  )};

  export default App;