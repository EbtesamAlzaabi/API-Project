
  const mealSelect = document.getElementById('mealSelect');
  const recipesRow = document.getElementById('recipesRow');

  async function fetchRecipes(category) {
    // Use TheMealDB API search endpoint with category keyword
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${category}`);
    const data = await res.json();
    return data.meals || [];
  }

  function displayRecipes(recipes) {
    recipesRow.innerHTML = '';
    if (recipes.length === 0) {
      recipesRow.innerHTML = '<p class="text-center text-white-50">No recipes found.</p>';
      return;
    }

    recipes.forEach(recipe => {
      const col = document.createElement('div');
      col.className = 'col-sm-12 col-md-6 col-lg-4';

      col.innerHTML = `
        <div class="card h-100">
          <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}" />
          <div class="card-body d-flex flex-column justify-content-between">
            <h5 class="card-title">${recipe.strMeal}</h5>
            <a href="${recipe.strSource || '#'}" target="_blank" class="btn btn-primary mt-3">Go somewhere</a>
          </div>
        </div>
      `;
      recipesRow.appendChild(col);
    });
  }

  async function updateRecipes() {
    const category = mealSelect.value;
    const recipes = await fetchRecipes(category);
    displayRecipes(recipes);
  }

  mealSelect.addEventListener('change', updateRecipes);

  // Load default recipes on page load
  updateRecipes();
