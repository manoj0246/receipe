import React, { useState, useEffect, useCallback } from 'react';
import { Search, X, ChefHat, Soup, Loader2 } from 'lucide-react';

// Main App Component
const App = () => {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to fetch recipes from the API
  const fetchRecipes = useCallback(async (searchQuery) => {
    if (!searchQuery) {
        setRecipes([]);
        setLoading(false);
        return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
      const data = await response.json();
      if (data.meals) {
        setRecipes(data.meals);
      } else {
        setRecipes([]);
        setError('No recipes found. Try another search!');
      }
    } catch (e) {
      setError('Failed to fetch recipes. Please try again later.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch initial set of recipes on component mount
  useEffect(() => {
    fetchRecipes('chicken');
  }, [fetchRecipes]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRecipes(query);
  };
  
  // Function to process and display recipe details in a modal
  const handleRecipeClick = (recipe) => {
    // Extract ingredients and measures
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      if (recipe[`strIngredient${i}`]) {
        ingredients.push({
          name: recipe[`strIngredient${i}`],
          measure: recipe[`strMeasure${i}`]
        });
      }
    }
    setSelectedRecipe({ ...recipe, ingredients });
  };

  const closeModal = () => {
    setSelectedRecipe(null);
  };

  return (
    <>
      <style>{`
        :root {
          --bg-main: #F9FAFB;
          --text-dark: #1F2937;
          --text-light: #6B7280;
          --amber: #F59E0B;
          --amber-dark: #D97706;
          --border-color: #D1D5DB;
          --white: #FFFFFF;
          --black: #000000;
          --red: #EF4444;
          --red-light: #FEE2E2;
        }
        body {
          font-family: sans-serif;
          background-color: var(--bg-main);
          margin: 0;
        }
        .container {
          max-width: 1280px;
          margin-left: auto;
          margin-right: auto;
          padding: 2rem;
        }
        .app-header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .app-title-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }
        .app-title {
          font-size: 2.25rem;
          font-weight: 700;
          color: var(--text-dark);
        }
        .app-subtitle {
          color: var(--text-light);
        }
        .search-form {
          max-width: 42rem;
          margin-left: auto;
          margin-right: auto;
          margin-bottom: 3rem;
          display: flex;
        }
        .search-input {
          width: 100%;
          padding: 0.75rem 1.25rem;
          color: var(--text-dark);
          background-color: var(--white);
          border: 1px solid var(--border-color);
          border-radius: 9999px 0 0 9999px;
          transition: box-shadow 0.3s;
        }
        .search-input:focus {
          outline: none;
          box-shadow: 0 0 0 2px var(--amber);
        }
        .search-button {
          background-color: var(--amber);
          color: var(--white);
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 0 9999px 9999px 0;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: background-color 0.3s;
        }
        .search-button:hover {
          background-color: var(--amber-dark);
        }
        .loader-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 16rem;
        }
        .loader {
          animation: spin 1s linear infinite;
          color: var(--amber);
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .error-message {
          text-align: center;
          color: var(--red);
          background-color: var(--red-light);
          padding: 1rem;
          border-radius: 0.5rem;
        }
        .recipe-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 2rem;
        }
        .recipe-card {
          background-color: var(--white);
          border-radius: 0.75rem;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s;
        }
        .recipe-card:hover {
          box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
          transform: translateY(-0.5rem);
        }
        .recipe-card-image-wrapper {
          position: relative;
        }
        .recipe-card-image {
          width: 100%;
          height: 12rem;
          object-fit: cover;
        }
        .recipe-card-overlay {
          position: absolute;
          inset: 0;
          background-color: var(--black);
          opacity: 0.2;
          transition: opacity 0.3s;
        }
        .recipe-card:hover .recipe-card-overlay {
          opacity: 0.4;
        }
        .recipe-card-content {
          padding: 1rem;
        }
        .recipe-card-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-dark);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .recipe-card-details {
          font-size: 0.875rem;
          color: var(--text-light);
        }
        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(0,0,0,0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          z-index: 50;
        }
        .modal-content {
          background-color: var(--white);
          border-radius: 1rem;
          box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
          width: 100%;
          max-width: 48rem;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          animation: scale-in 0.2s ease-out forwards;
        }
        @keyframes scale-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          border-bottom: 1px solid #e5e7eb;
        }
        .modal-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-dark);
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .modal-close-button {
          color: #9ca3af;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.2s;
        }
        .modal-close-button:hover {
          color: var(--text-dark);
        }
        .modal-body {
          overflow-y: auto;
          padding: 1.5rem;
        }
        .modal-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        .modal-image {
          width: 100%;
          height: auto;
          object-fit: cover;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
        }
        .modal-section-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-top: 1rem;
          margin-bottom: 0.5rem;
          color: var(--text-dark);
        }
        .modal-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          color: var(--text-light);
        }
        .modal-list-item {
          display: flex;
          justify-content: space-between;
        }
        .modal-list-item .measure {
          font-weight: 500;
          color: #4b5563;
        }
        .modal-instructions {
          color: var(--text-light);
          white-space: pre-wrap;
          line-height: 1.6;
        }
        /* Responsive Grid */
        @media (min-width: 640px) {
          .recipe-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 768px) {
          .recipe-grid { grid-template-columns: repeat(3, 1fr); }
          .modal-grid { grid-template-columns: repeat(2, 1fr); }
          .app-title { font-size: 3rem; }
        }
        @media (min-width: 1024px) {
          .recipe-grid { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>
      <div className="container">
        <header className="app-header">
          <div className="app-title-wrapper">
            <ChefHat style={{color: 'var(--amber)'}} size={40} />
            <h1 className="app-title">Recipe Finder</h1>
          </div>
          <p className="app-subtitle">Find your next favorite meal!</p>
        </header>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a dish (e.g., pasta, chicken curry...)"
            className="search-input"
          />
          <button type="submit" className="search-button">
            <Search size={20} />
          </button>
        </form>

        <main>
          {loading ? (
            <div className="loader-container">
              <Loader2 className="loader" size={48} />
            </div>
          ) : error ? (
            <p className="error-message">{error}</p>
          ) : (
            <div className="recipe-grid">
              {recipes.map((recipe) => (
                <RecipeCard key={recipe.idMeal} recipe={recipe} onClick={() => handleRecipeClick(recipe)} />
              ))}
            </div>
          )}
        </main>
      </div>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={closeModal} />
      )}
    </>
  );
};

// Recipe Card Component
const RecipeCard = ({ recipe, onClick }) => (
  <div className="recipe-card" onClick={onClick}>
    <div className="recipe-card-image-wrapper">
      <img src={recipe.strMealThumb} alt={recipe.strMeal} className="recipe-card-image" />
      <div className="recipe-card-overlay"></div>
    </div>
    <div className="recipe-card-content">
      <h3 className="recipe-card-title">{recipe.strMeal}</h3>
      <p className="recipe-card-details">{recipe.strArea} | {recipe.strCategory}</p>
    </div>
  </div>
);

// Recipe Modal Component
const RecipeModal = ({ recipe, onClose }) => {
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2 className="modal-title"><Soup style={{color: 'var(--amber)'}} size={28}/>{recipe.strMeal}</h2>
          <button onClick={onClose} className="modal-close-button">
            <X size={24} />
          </button>
        </header>
        
        <div className="modal-body">
          <div className="modal-grid">
            <div>
              <img src={recipe.strMealThumb} alt={recipe.strMeal} className="modal-image" />
              <h3 className="modal-section-title">Ingredients</h3>
              <ul className="modal-list">
                {recipe.ingredients.map((ing, index) => (
                  <li key={index} className="modal-list-item">
                    <span>{ing.name}</span>
                    <span className="measure">{ing.measure}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="modal-section-title">Instructions</h3>
              <p className="modal-instructions">{recipe.strInstructions}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
