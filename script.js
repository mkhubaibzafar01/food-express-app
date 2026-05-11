const foodList = document.getElementById('food-list')
const loaderContainer = document.getElementById('loader-container')
const statusUpdate = document.getElementById('status-update')
const orderBtn = document.getElementById('order-btn')

function delay (ms) {
    return new Promise((resolve) => {
        setTimeout(resolve,ms)
    })
}

 async function  getFoodsAPI() {
   await   delay (3000)
   return ["Pizza", "Burger", "Sendwish", "Pasta"]
}

async function displayFoods() {

    loaderContainer.style.display = 'block';
    const items = await getFoodsAPI()
    loaderContainer.style.display = 'none';

    items.forEach (item => {foodList.innerHTML += "<li>" +item + "</li>"})
}
displayFoods();

