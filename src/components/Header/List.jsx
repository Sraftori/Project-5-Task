


import { Fragment } from "react";

function List({recipes}) {
    return (
        
        <ul className="grid">
            {recipes.map((recipe) => (
            <Fragment key={recipe.id}>
            <li>
          <article className="card">
            <div className="card-media">
              <img src={recipe.image} alt={recipe.name} />
              <span className="badge">{recipe.cuisine}</span>
            </div>
            <div className="card-body">
              <h2 className="card-title">{recipe.name}</h2>
              <p className="meta"><span>⏱ 40 min</span><span>🔥 300 kcal</span></p>
              <p className="meta"><span>⭐ 4.6 (98)</span><span>Easy</span></p>
              <button className="btn btn-outline" type="button">View recipe</button>
            </div>
          </article>
        </li>
        <li key={recipe.id}>
          <article className="card">
            <div className="card-media">
              <img src="https://cdn.dummyjson.com/recipe-images/2.webp" alt="Vegetarian Stir-Fry" />
              <span className="badge">Asian</span>
            </div>
            <div className="card-body">
              <h2 className="card-title">Vegetarian Stir-Fry</h2>
              <p className="meta"><span>⏱ 25 min</span><span>🔥 250 kcal</span></p>
              <p className="meta"><span>⭐ 4.7 (26)</span><span>Medium</span></p>
              <button className="btn btn-outline" type="button">View recipe</button>
            </div>
          </article>
        </li>
        <li key={recipe.id}>
          <article className="card">
            <div className="card-media">
              <img src="https://cdn.dummyjson.com/recipe-images/3.webp" alt="Chocolate Chip Cookies" />
              <span className="badge">American</span>
            </div>
            <div className="card-body">
              <h2 className="card-title">Chocolate Chip Cookies</h2>
              <p className="meta"><span>⏱ 22 min</span><span>🔥 370 kcal</span></p>
              <p className="meta"><span>⭐ 4.9 (13)</span><span>Easy</span></p>
              <button className="btn btn-outline" type="button">View recipe</button>
            </div>
          </article>
        </li>
        </Fragment>
    ))}
        
      </ul>
    );
}
export default List