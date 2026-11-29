function Search({search, onSearchChange, count}) {

    function handleSubmit(event) {
        event.preventDefault();
    }
    return (
        <>
        <form className="search" role="search" onSubmit={handleSubmit}>

        <label className="sr-only" htmlFor="search">Search recipes</label>

        <input id="search" className="search-input" type="search" value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search recipes, e.g. pizza" />

        <button className="btn" type="submit">Search</button>

      </form>

      <p className="count">
        {count} {count === 1 ? "recipe" : "recipes"} found
      </p>

        </>
    );
}
export default Search