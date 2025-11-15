const h1 = document.querySelector("h1")
const img = document.querySelector("#img")
const pIns = document.querySelector(".ins")

const params = new URLSearchParams(window.location.search)
const drinkName = params.get("n")
h1.innerText = drinkName.split("-")[0]
const idDrink = drinkName.split("-")[1]

function getDrinkDetail() {
    fetch("https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=" + idDrink)
        .then(res => res.json())
        .then(data => {
            const drink = data.drinks[0]
            img.src = drink.strDrinkThumb
            pIns.innerText = drink.strInstructions
        })
}
getDrinkDetail()