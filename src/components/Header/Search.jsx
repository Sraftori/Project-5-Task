function Search() {
    return (
        <>
        <form className="search" role="search">
        <label className="sr-only" htmlFor="search">Search recipes</label>
        <input id="search" className="search-input" type="search" placeholder="Search recipes, e.g. pizza" />
        <button className="btn" type="submit">Search</button>
      </form>

      <p className="count">3 recipes found</p>

        </>
    )
}
export default Search