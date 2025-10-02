const searchForm = document.querySelector('.search-bar form'); 
const searchInput = document.querySelector('.search-bar input');
const recipeGallery = document.querySelector('.video-container');

const apiKey = '43b6be0a8eaf4877a8b8196e63527918'; 

searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    
    const ingredients = searchInput.value.trim();
    
    findRecipes(ingredients);
});

function findRecipes(ingredients) {
    if (!ingredients) {
        alert('Please enter some ingredients.');
        return;
    }

    const apiUrl = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&number=9&apiKey=${apiKey}`;
    
    recipeGallery.innerHTML = '<h2>Searching for recipes...</h2>';

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            displayRecipes(data);
        })
        .catch(error => {
            console.error('Error fetching recipes:', error);
            recipeGallery.innerHTML = '<h2>Sorry, something went wrong. Please try again.</h2>';
        });
}

function displayRecipes(recipes) {
    recipeGallery.innerHTML = '';

    if (recipes.length === 0) {
        recipeGallery.innerHTML = '<h2>No recipes found. Try different ingredients!</h2>';
        return;
    }

    recipes.forEach(recipe => {
        const recipeCardHTML = `
            <div class="recipe-card">
                <img src="${recipe.image}" alt="${recipe.title}">
                <h3>${recipe.title}</h3>
            </div>
        `;

        recipeGallery.insertAdjacentHTML('beforeend', recipeCardHTML);
    });
}