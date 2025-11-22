"use strict";
//Variables
let sideNav = document.querySelector(".side-nav");
let links = document.querySelector(".side-left .links");
let navLinks = document.querySelectorAll(".side-left .links ul li");
let openCloseIcon = document.querySelector("#openCloseIcon");
let sections = document.querySelectorAll("section");
let searchInputName = document.querySelector("#searchInputName");
let searchInputLetter = document.querySelector("#searchInputLetter");
const searchRow = document.querySelector("#searchSection .rowData");
const heroRow = document.querySelector(".hero .rowData");
const categoryRow = document.querySelector("#categorySection .rowData");
const areaRow = document.querySelector("#areaSection .rowData");
const ingredientRow = document.querySelector("#ingredientSection .rowData");
const contactInputName = document.querySelector("#contactInputName");
const contactInputEmail = document.querySelector("#contactInputEmail");
const contactInputPhone = document.querySelector("#contactInputPhone");
const contactInputAge = document.querySelector("#contactInputAge");
const contactInputPass = document.querySelector("#contactInputPass");
const contactInputRepass = document.querySelector("#contactInputRepass");
let inputs = document.querySelectorAll("#contactSection .input1");
const submitBtn = document.querySelector("#submitBtn");
let detailsSection = document.querySelector("#mealDetailsSection");
let categoryMealsSection = document.querySelector("#categoryMealsSection");
let areaMealsSection = document.querySelector("#areaMealsSection");
let ingredientMealsSection = document.querySelector("#ingredientMealsSection");

// Otherfunction
//replace x , list
function toggleIcon() {
  if (sideNav.classList.contains("active")) {
    openCloseIcon.classList.add("fa-xmark");
    openCloseIcon.classList.remove("fa-bars");
  } else {
    openCloseIcon.classList.add("fa-bars");
    openCloseIcon.classList.remove("fa-xmark");
  }
}
//hide all section
function hiddenSection() {
  for (let i = 0; i < sections.length; i++) {
    sections[i].classList.add("d-none");
  }
}
// show sction whish i want thatt click on
function showSection(sectionId) {
  hiddenSection();
  document.querySelector(sectionId).classList.replace("d-none", "d-block");
  sideNav.classList.remove("active");
  links.classList.remove("active");
  toggleIcon();
}
//contact links bl click when click ynfz fun and show sec
function navLinksSection() {
  navLinks[0].addEventListener("click", () => showSection("#searchSection"));
  navLinks[1].addEventListener("click", () => showSection("#categorySection"));
  navLinks[2].addEventListener("click", () => showSection("#areaSection"));
  navLinks[3].addEventListener("click", () =>
    showSection("#ingredientSection")
  );
  navLinks[4].addEventListener("click", () => showSection("#contactSection"));
}
// validation contact
function validateForm(element) {
  var regex = {
    contactInputName: /^[\w\s-]{3,15}$/,
    contactInputEmail: /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/,
    contactInputPhone: /^\d{10,15}$/,
    contactInputAge: /^(?:1[01][0-9]|120|[1-9][0-9]?)$/,
    contactInputPass: /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/,
  };
  if (regex[element.id].test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.replace("d-block", "d-none");
    return true;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    element.nextElementSibling.classList.replace("d-none", "d-block");
    return false;
  }
}
// validation of password b repass
function validateRepass() {
  if (
    contactInputRepass.value === contactInputPass.value &&
    contactInputRepass.value !== ""
  ) {
    contactInputRepass.classList.add("is-valid");
    contactInputRepass.classList.remove("is-invalid");
    contactInputRepass.nextElementSibling.classList.replace(
      "d-block",
      "d-none"
    );
    return true;
  } else {
    contactInputRepass.classList.add("is-invalid");
    contactInputRepass.classList.remove("is-valid");
    contactInputRepass.nextElementSibling.classList.replace(
      "d-none",
      "d-block"
    );
    return false;
  }
}
// zrar submit
function btnDisabled() {
  let valid = true;
  for (let i = 0; i < inputs.length; i++) {
    if (!inputs[i].classList.contains("is-valid")) {
      valid = false;
    }
    if (!contactInputRepass.classList.contains("is-valid")) {
      valid = false;
    }
    submitBtn.disabled = !valid;
  }
}

// GetApiData
async function meals(name = "", firstLetter = "") {
  try {
    let response;
    if (firstLetter) {
      response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?f=${firstLetter}`
      );
    } else {
      response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
      );
    }
    let dataApi = await response.json();
    return dataApi;
  } catch (error) {
    console.log(error);
  }
}

async function getCategories() {
  try {
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/categories.php`
    );
    let dataApi = await response.json();
    return dataApi.categories;
  } catch (error) {
    console.log(error);
  }
}

async function getAreas() {
  try {
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
    );
    let dataApi = await response.json();
    return dataApi.meals;
  } catch (error) {
    console.log(error);
  }
}

async function getIngredients() {
  try {
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
    );
    let dataApi = await response.json();
    return dataApi.meals;
  } catch (error) {
    console.log(error);
  }
}

async function getMealDetails(id) {
  try {
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    let data = await response.json();
    let meal = data.meals[0];
    displayMealDetails(meal);
    showSection("#mealDetailsSection");
  } catch (error) {
    console.log(error);
  }
}

//ClickEvent
function mealClickEvent(row) {
  let mealsCards = row.querySelectorAll(".meal-card");
  for (let i = 0; i < mealsCards.length; i++) {
    mealsCards[i].addEventListener("click", async function () {
      let mealId = this.dataset.id;
      await getMealDetails(mealId);
    });
  }
}

function categoryClickEvent() {
  const categoriesCards = categoryRow.querySelectorAll(".col-md-3");
  for (let i = 0; i < categoriesCards.length; i++) {
    categoriesCards[i].addEventListener("click", async function () {
      let categoryName = this.querySelector("h3").innerText;
      let response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
      );
      let data = await response.json();
      displayMeals(data.meals, categoryMealsSection.querySelector(".rowData"));
      showSection("#categoryMealsSection");
    });
  }
}

function areaClickEvent() {
  const areaCards = areaRow.querySelectorAll(".col-md-3");
  for (let i = 0; i < areaCards.length; i++) {
    areaCards[i].addEventListener("click", async function () {
      let areaName = this.querySelector("h3").innerText;
      let response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`
      );
      let data = await response.json();
      displayMeals(data.meals, areaMealsSection.querySelector(".rowData"));
      showSection("#areaMealsSection");
    });
  }
}

function ingredientClickEvent() {
  const ingredientCards = ingredientRow.querySelectorAll(".col-md-3");
  for (let i = 0; i < ingredientCards.length; i++) {
    ingredientCards[i].addEventListener("click", async function () {
      let ingredientName = this.querySelector("h3").innerText;
      let response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientName}`
      );
      let data = await response.json();
      displayMeals(
        data.meals,
        ingredientMealsSection.querySelector(".rowData")
      );
      showSection("#ingredientMealsSection");
    });
  }
}

// Display
function displayMealDetails(meal) {
  let ingredients = [];
  for (let i = 1; i <= 20; i++) {
    let ingredient = meal[`strIngredient${i}`];
    let measure = meal[`strMeasure${i}`];
    if (ingredient.trim() !== "") {
      ingredients.push(` ${measure} ${ingredient} `);
    }
  }
  let ingredientsList = ingredients
    .map((item) => `<li class="alert alert-info m-2 p-1">${item}</li>`)
    .join("");
  detailsSection.innerHTML = `
      <div class="meal-details d-flex ">
        <div class="img-wrapper mb-4 col-4">
        <img src="${meal.strMealThumb}" class="w-100 rounded-1" alt="">
        <h3>${meal.strMeal}</h3>
        </div>
        <div class="content col-8 px-4">
        <h3 class=" mb-2">Instructions</h3>
        <p class=" mb-3">${meal.strInstructions.split(" ", 100).join(" ")}</p>
        <h3><strong>Area:</strong> ${meal.strArea}</h3>
        <h3><strong>Category:</strong> ${meal.strCategory}</h3>
        <h3><strong>Recipes :</strong></h3>
        <ul class="list-unstyled d-flex gap-3  flex-wrap">
        ${ingredientsList}
        </ul>
        <p><strong>Tags:</strong></p>
        <a class="btn btn-success " href="${
          meal.strSource
        }" target="_blank">Source</a>
        <a class="btn btn-danger" href="${
          meal.strYoutube
        }" target="_blank">Youtube</a>
        </div>
      </div>
    `;
}

function displayMeals(arr, row) {
  let catoona = "";
  for (let i = 0; i < arr.length; i++) {
    catoona += `<div class="col-md-3 meal-card " data-id="${arr[i].idMeal}">
            <div class="img-wrapper position-relative">
              <img src="${arr[i].strMealThumb}" class="w-100 rounded-1" alt="">
              <div class="overlay d-flex align-items-center p-2 rounded-1"><h3>${arr[i].strMeal}</h3></div>
            </div>
          </div>`;
  }
  row.innerHTML = catoona;
  mealClickEvent(row);
}

function displayCategories(arr, row) {
  let catoona = "";
  for (let i = 0; i < arr.length; i++) {
    catoona += `<div class="col-md-3 categoty-card">
            <div class="img-wrapper position-relative">
              <img src="${
                arr[i].strCategoryThumb
              }" class="w-100 rounded-1" alt="">
              <div class="overlay d-flex  flex-column gap-3  p-2 rounded-1">
              <h3 class="text-center">${arr[i].strCategory}</h3>
              <p class="text-center" >${arr[i].strCategoryDescription
                .split(" ", 20)
                .join(" ")}</p>
              </div>
            </div>
          </div>`;
  }
  row.innerHTML = catoona;
  categoryClickEvent();
}

function displayAreas(arr, row) {
  let catoona = "";
  for (let i = 0; i < arr.length; i++) {
    catoona += `<div class="col-md-3 area-card">
            <div class="icon-wrapper position-relative">
              <i class="fa-solid fa-house-laptop fa-4x"></i>
              <h3>${arr[i].strArea}</h3>
            </div>
          </div>`;
  }
  row.innerHTML = catoona;
  areaClickEvent();
}

function displayIngredients(arr, row) {
  let catoona = "";
  for (let i = 0; i < arr.length; i++) {
    catoona += `<div class="col-md-3 ingredient-card">
            <div class="icon-wrapper position-relative">
              <i class="fa-solid fa-drumstick-bite fa-4x"></i>
              <h3>${arr[i].strIngredient}</h3>
              <p class="text-center" >${arr[i].strDescription
                .split(" ", 20)
                .join(" ")}</p>
            </div>
          </div>`;
  }
  row.innerHTML = catoona;
  ingredientClickEvent();
}

async function startApp() {
  navLinksSection();
  let data = await meals();
  let categDate = await getCategories();
  let areaDate = await getAreas();
  let ingredDate = await getIngredients();
  let initiLData = data.meals.slice(0, 20);
  displayMeals(initiLData, heroRow);
  displayCategories(categDate, categoryRow);
  displayAreas(areaDate, areaRow);
  displayIngredients(ingredDate.slice(0, 20), ingredientRow);
}

startApp();

for (let i = 0; i < inputs.length; i++) {
  inputs[i].addEventListener("input", function (eventinfo) {
    validateForm(this);
    btnDisabled();
  });
}

contactInputRepass.addEventListener("input", function (e) {
  validateRepass();
  btnDisabled();
});

openCloseIcon.addEventListener("click", function (e) {
  sideNav.classList.toggle("active");
  links.classList.toggle("active");
  toggleIcon();
});

searchInputName.addEventListener("input", async function (e) {
  let inputName = searchInputName.value.trim();

  if (inputName !== "") {
    let data = await meals(inputName, "");
    if (data.meals) {
      displayMeals(data.meals.slice(0, 20), searchRow);
    } else {
      searchRow.innerHTML = "";
    }
  } else {
    searchRow.innerHTML = "";
  }
});

searchInputLetter.addEventListener("input", async function (e) {
  let inputLetter = searchInputLetter.value.trim();
  if (inputLetter !== "") {
    let data = await meals("", inputLetter);
    if (data.meals) {
      displayMeals(data.meals.slice(0, 20), searchRow);
    } else {
      searchRow.innerHTML = "";
    }
  } else {
    searchRow.innerHTML = "";
  }
});
