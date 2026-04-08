let productCart = document.querySelectorAll('.product-card')
let productTitle = document.querySelectorAll('.product-card h2')
let search = document.querySelector('.search')
let searchBtn = document.querySelector('.search_btn')

search.addEventListener('input', () => {
  console.log(search.value);
  for (let i = 0; i < productCart.length; i++) {
    console.log(productTitle[i].textContent.trim());
    if (!productTitle[i].textContent.trim().toLowerCase().includes(search.value.toLowerCase())) {
      productCart[i].style.display = 'none'
    } else {
      productCart[i].style.display = 'block'
    }
  }
})