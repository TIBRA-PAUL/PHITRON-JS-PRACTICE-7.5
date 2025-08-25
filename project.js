const searchBtn = document.getElementById("search-btn");
const mealContainer = document.getElementById("meal-container");
const detailsContainer = document.getElementById("details-container");

searchBtn.addEventListener("click", () => {
  const query = document.getElementById("search-box").value.trim();
  if (query === "") {
    mealContainer.innerHTML = "<p>Please enter a search term</p>";
    return;
  }
  loadMeals(query);
});
const loadMeals = (searchText) => {
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.meals) {
        displayMeals(data.meals);
      } else {
        mealContainer.innerHTML = "<h3>Not found</h3>";
      }
    })
    .catch((err) => {
      console.log(err);
      mealContainer.innerHTML = "<h3>Something went wrong</h3>";
    });
};
const displayMeals = (meals) => {
  mealContainer.innerHTML = "";
  detailsContainer.innerHTML = "";
  meals.forEach((meal) => {
    const div = document.createElement("div");
    div.classList.add("meal-card");
    div.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <h4>${meal.strMeal}</h4>
      <button onclick="loadDetails('${meal.idMeal}')">Details</button>
    `;
    mealContainer.appendChild(div);
  });
};
const loadDetails = (id) => {
  fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then((res) => res.json())
    .then((data) => {
      displayDetails(data.meals[0]);
    });
};
const displayDetails = (meal) => {
  detailsContainer.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" width="300" />
    <p><b>Category:</b> ${meal.strCategory}</p>
    <p><b>Area:</b> ${meal.strArea}</p>
    <p><b>Instructions:</b> ${meal.strInstructions.slice(0, 200)}...</p>
  `;
};