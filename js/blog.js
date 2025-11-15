const blogs = document.querySelector(".blogs")
const API_URL = "https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a"

function getDrinks() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => renderDrinks(data.drinks))
}
getDrinks()

function renderDrinks(arr = []) {
    blogs.innerHTML = ""
    const limit = arr.slice(0, 12)
    for (const drink of limit) {
        blogs.innerHTML += `
            <div class="blog" onclick="goDetail(${drink.idDrink})">
                <img src="${drink.strDrinkThumb}" alt="">
                <div>к
                    <p>${drink.strCategory}</p>
                    <h5>${drink.strDrink}</h5>
                </div>
            </div>
        `
    }
}

function goDetail(id) {
    const card = event.target.closest(".blog")
    const h5Text = card.querySelector("h5").innerText
    const link = `/blog-detail.html?n=${h5Text}-${id}`
    window.location.href = link
}

const input = document.querySelector("input")
const btnFind = document.querySelector("#find")

btnFind.onclick = () => {
    const url = "https://www.thecocktaildb.com/api/json/v1/1/search.php?s="
    fetch(url + input.value)
        .then(res => res.json())
        .then(data => renderDrinks(data.drinks))
}