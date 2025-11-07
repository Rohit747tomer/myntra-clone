


let bagProducts = [];
onload();



function onload(){
  displayBagIcon();
  displayItemsOnHomePage()
  loadBagFromStorage();
}
displayBagIcon();

   function loadBagFromStorage() {
     const saved = localStorage.getItem('bagProducts');
     if (saved) {
       bagProducts = JSON.parse(saved);
       console.log("Loaded bag:", bagProducts);
     }
   }

function addToBag(productId) {
  
  productId = String(productId);

  
  if (!bagProducts.includes(productId)) {
    bagProducts.push(productId);
    console.log("Added to bag:", productId);
    console.log("Current bag:", bagProducts);
  } else {
    console.log("Already in bag:", productId);
  }
  displayBagIcon();
 localStorage.setItem('bagProducts', JSON.stringify(bagProducts));

}
function displayBagIcon(){
  let bagItemCountElement = document.querySelector('.bag-item-count');
  if (bagProducts.length > 0){
    bagItemCountElement.style.visibility = 'visible';
    bagItemCountElement.innerText = bagProducts.length;
  }
 else{
  bagItemCountElement.style.visibility = 'hidden';
 }
}



function displayItemsOnHomePage(){
  
let itemsContainerElement = document.querySelector(".items-container");
let itemsContainerElement1 = document.querySelector(".items-container1");
let itemsContainerElement2 = document.querySelector(".items-container2");
let itemsContainerElement3 = document.querySelector(".items-container3");
let itemsContainerElement4 = document.querySelector(".items-container4");
let itemsContainerElement5 = document.querySelector(".items-container5");
let itemsContainerElement6 = document.querySelector(".items-container6");
let itemsContainerElement7 = document.querySelector(".items-container7");
let itemsContainerElement8 = document.querySelector(".items-container8");
let itemsContainerElement9 = document.querySelector(".items-container9");
let itemsContainerElement10 = document.querySelector(".items-container10");
let itemsContainerElement11 = document.querySelector(".items-container11");
let itemsContainerElement12 = document.querySelector(".items-container12");
let itemsContainerElement13 = document.querySelector(".items-container13");
let itemsContainerElement14 = document.querySelector(".items-container14");

let item = {id:`0`,
  item_image: "https://rukminim3.flixcart.com/image/1034/972/xif0q/t-shirt/f/y/x/xxl-t2-z1-autna-original-imaggzbxt8kkbhyt.jpeg?q=60&crop=false",
  rating: { stars: 4.5, noOfReviews: 1400 },
  company_name: "Autna Wear",
  item_name: "Classic Black Printed T-Shirt",
  original_price: 1299,
  current_price: 749,
  discount_percentage: 42,
};

let item1 = {id:`01`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/xif0q/shopsy-t-shirt/c/f/h/m-sy-ovts-1401-camel-flect-original-imahbfuqhmupbuvq.jpeg?q=60&crop=false",
  rating: { stars: 4.6, noOfReviews: 1200 },
  company_name: "Flect Wear",
  item_name: "Camel Oversized Tee",
  original_price: 899,
  current_price: 499,
  discount_percentage: 45,
};

let item2 = { id:`02`,
  item_image: "https://rukminim3.flixcart.com/image/1034/972/xif0q/t-shirt/f/y/x/xxl-t2-z1-autna-original-imaggzbxt8kkbhyt.jpeg?q=60&crop=false",
  rating: { stars: 4.3, noOfReviews: 980 },
  company_name: "Street Edge",
  item_name: "Urban Style Tee",
  original_price: 1099,
  current_price: 699,
  discount_percentage: 36,
};

let item3 = {id:`03`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/xif0q/shopsy-ring/o/2/o/adjustable-2-ring-521-ring-set-shopglobal-original-imahy9jnwzynz2zn.jpeg?q=60&crop=false",
  rating: { stars: 4.4, noOfReviews: 720 },
  company_name: "ShopGlobal",
  item_name: "Adjustable Ring Set (2 pcs)",
  original_price: 599,
  current_price: 349,
  discount_percentage: 42,
};

let item4 = {
    id:`04`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/kl2mljk0/pendant-locket/g/0/x/set-of-crystal-bottle-heart-pendant-university-trendz-original-imagya2dhh68yygq.jpeg?q=60&crop=false",
  rating: { stars: 4.2, noOfReviews: 500 },
  company_name: "University Trendz",
  item_name: "Crystal Heart Pendant",
  original_price: 799,
  current_price: 449,
  discount_percentage: 43,
};

let item5 = {id:`05`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/xif0q/shopsy-jewellery-set/3/d/f/val00066-necklace-earring-maang-tikka-set-shopglobal-original-imah4bcchfgvwyjb.jpeg?q=60&crop=false",
  rating: { stars: 4.5, noOfReviews: 900 },
  company_name: "ShopGlobal",
  item_name: "Bridal Jewellery Set",
  original_price: 1499,
  current_price: 899,
  discount_percentage: 40,
};

let item6 = {id:`06`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/keiuxzk0/jewellery-set/m/v/a/gf852-foxy-trend-original-imafv65hxxzvxbmn.jpeg?q=60&crop=false",
  rating: { stars: 4.6, noOfReviews: 1100 },
  company_name: "Foxy Trend",
  item_name: "Gold Plated Necklace Set",
  original_price: 1899,
  current_price: 1099,
  discount_percentage: 42,
};

let item7 = {id:`07`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/xif0q/shampoo/f/e/w/1000-aelovera-andf-neem-shampoo-for-anti-dandruff-shampoo-original-imah2fcphnnmyfak.jpeg?q=60&crop=false",
  rating: { stars: 4.4, noOfReviews: 860 },
  company_name: "Herbal Glow",
  item_name: "Aloe Vera & Neem Shampoo (1000ml)",
  original_price: 599,
  current_price: 349,
  discount_percentage: 41,
};

let item8 = {id:`08`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/xif0q/shopsy-t-shirt/c/f/h/m-sy-ovts-1401-camel-flect-original-imahbfuqhmupbuvq.jpeg?q=60&crop=false",
  rating: { stars: 4.6, noOfReviews: 1220 },
  company_name: "Flect Wear",
  item_name: "Casual Camel T-Shirt",
  original_price: 899,
  current_price: 499,
  discount_percentage: 45,
};

let item9 = {id:`09`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/xif0q/shopsy-bedsheet/l/t/j/purple-flower-gold-1-531-tissca-decore-original-imahbzk3gncdzhsh.jpeg?q=60&crop=false",
  rating: { stars: 4.3, noOfReviews: 430 },
  company_name: "Tissca Decore",
  item_name: "Purple Floral Bedsheet",
  original_price: 999,
  current_price: 599,
  discount_percentage: 40,
};

let item10 = {id:`10`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/xif0q/bedsheet/r/l/n/bedsheet-1-dil-bedsheet-flat-diksha-original-imahyvuyxnwtkuzf.jpeg?q=60&crop=false",
  rating: { stars: 4.4, noOfReviews: 480 },
  company_name: "Diksha Home",
  item_name: "Floral Double Bedsheet",
  original_price: 1099,
  current_price: 699,
  discount_percentage: 36,
};

let item11 = {id:`11`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/xif0q/shopsy-t-shirt/z/u/h/m-rm-polo-004-aksa-original-imahet27h3ybagxa.jpeg?q=60&crop=false",
  rating: { stars: 4.5, noOfReviews: 990 },
  company_name: "AKSA",
  item_name: "Polo Collar T-Shirt",
  original_price: 1199,
  current_price: 699,
  discount_percentage: 42,
};

let item12 = {id:`12`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/xif0q/dupatta/b/p/o/2-25-meters-1-777-nzkam-original-imaghhwqnefphfxz.jpeg?q=60&crop=false",
  rating: { stars: 4.2, noOfReviews: 370 },
  company_name: "NZ Kam",
  item_name: "Designer Dupatta (2.25m)",
  original_price: 699,
  current_price: 399,
  discount_percentage: 43,
};

let item13 = {id:`13`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/l3929ow0/shopsy-hand-messenger-bag/s/a/o/women-stylish-handbag-0072-hobo-khatushyam-collection-women-original-imageffet5cv7xeu.jpeg?q=60&crop=false",
  rating: { stars: 4.4, noOfReviews: 530 },
  company_name: "Khatushyam Collection",
  item_name: "Women’s Stylish Handbag",
  original_price: 1599,
  current_price: 899,
  discount_percentage: 44,
};

let item14 = {id:`14`,
  item_image: "https://rukminim3.flixcart.com/image/611/762/xif0q/shopsy-pendant-locket/l/i/r/na-na-contemporary-couple-locket-for-him-her-daily-wear-love-original-imahyfbamw5xgzma.jpeg?q=60&crop=false",
  rating: { stars: 4.5, noOfReviews: 650 },
  company_name: "Trendy Love",
  item_name: "Couple Pendant Locket",
  original_price: 799,
  current_price: 449,
  discount_percentage: 43,
};

function renderItem(container, product) {
  container.innerHTML = `
    <div class="item-container"> 
      <img class="image-item" src="${product.item_image}" alt="item image">
      <div class="rating">${product.rating.stars} ⭐ | ${product.rating.noOfReviews}</div>
      <div class="company-name">${product.company_name}</div>
      <div class="item-name">${product.item_name}</div>
      <div class="price">
        <span class="current-price">₹${product.current_price}</span>
        <span class="original-price"><s>₹${product.original_price}</s></span>
        <span class="discount">(${product.discount_percentage}% OFF)</span>
      </div>
      <button class="btn-add-bag" onclick="addToBag('${product.id}')">Add to Bag</button>

    </div>`;
}

renderItem(itemsContainerElement, item);
renderItem(itemsContainerElement1, item1);
renderItem(itemsContainerElement2, item2);
renderItem(itemsContainerElement3, item3);
renderItem(itemsContainerElement4, item4);
renderItem(itemsContainerElement5, item5);
renderItem(itemsContainerElement6, item6);
renderItem(itemsContainerElement7, item7);
renderItem(itemsContainerElement8, item8);
renderItem(itemsContainerElement9, item9);
renderItem(itemsContainerElement10, item10);
renderItem(itemsContainerElement11, item11);
renderItem(itemsContainerElement12, item12);
renderItem(itemsContainerElement13, item13);
renderItem(itemsContainerElement14, item14);



}
