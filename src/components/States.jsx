function States({loading, error, isEmpty, onRetry}) {

    if (loading) {
        return (
            <section className="state" role="status">
                <div className="spinner"></div>
                <span className="sr-only">Loading</span>
            </section>
        )
    }

    if (error) {
        return (
            <section className="state state-error" role="alert">
                <h2>Oops!</h2>
                <p>Something went wrong</p>
                <button className="btn" type="button" onClick={onRetry}>Try again</button>
            </section>
        )
    }
    if (isEmpty) {
        return (
            <section className="state">
                <p className="state-emoji">🔍</p>
                <h2>No recipes found</h2>
                <p className="muted">Try a different search term.</p>
            </section>
        )
    }
        return null;
}

   
export default States