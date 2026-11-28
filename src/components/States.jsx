function States() {
    return (
        <>
        <hr className="divider" />
      <p className="note">Below: the other states your app needs. Show only one at a time in your real app.</p>

      <section className="state" role="status">
        <div className="spinner"></div>
        <span className="sr-only">Loading</span>
      </section>

      <section className="state state-error" role="alert">
        <h2>Oops!</h2>
        <p>Something went wrong</p>
        <button className="btn" type="button">Try again</button>
      </section>

      <section className="state">
        <p className="state-emoji">🔍</p>
        <h2>No recipes found</h2>
        <p className="muted">Try a different search term.</p>
      </section>
        </>
    )
}
export default States