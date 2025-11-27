
const categories = ["Chair","Beds","Sofa","Lamp"];
const  products = [
    // Chair items (1-4)
    { id: 1, name: "Sakarias Armchair", category: "Chair", price: 392, currency: "$" ,image:
        "Group3742.png" , rate:5
     }, 
    { id: 2, name: "Baltsar Chair", category: "Chair", price: 299, currency: "$" ,image:"sakarias-armchair-black-sporda-dark-gray__0729767_pe737131_s5_adobespark (1).png",
        rate:3
    },
    { id: 3, name: "Anjay Chair", category: "Chair", price: 519, currency: "$",
        image:"sakarias-armchair-black-sporda-dark-gray__0729767_pe737131_s5_adobespark (2).png",
        rate:4
     },
    { id: 4, name: "Nyantuy Chair", category: "Chair", price: 921, currency: "$",image:"sakarias-armchair-black-sporda-dark-gray__0729767_pe737131_s5_adobespark.png",
        rate:5
     },

    
    { id: 5, name: "Sakarias Armchair", category: "Chair", price: 392, currency: "$" ,image:
        "Group3742.png",
        rate:3
     },
    { id: 6, name: "Baltsar Chair", category: "Chair", price: 299, currency: "$" ,image:"sakarias-armchair-black-sporda-dark-gray__0729767_pe737131_s5_adobespark (1).png",
        rate:4
    },
    { id: 7, name: "Anjay Chair", category: "Chair", price: 519, currency: "$",
        image:"sakarias-armchair-black-sporda-dark-gray__0729767_pe737131_s5_adobespark (2).png"
    , rate:3},
    { id: 8, name: "Nyantuy Chair", category: "Chair", price: 921, currency: "$",image:"sakarias-armchair-black-sporda-dark-gray__0729767_pe737131_s5_adobespark.png", rate:4},

    
   
  ];



  let categ_list = document.querySelector(".categ .categ-list")  ;
let slides = document.querySelector(".slides");



let list =  "";
  categories.forEach((categ  )=>{
    let li = document.createElement("li");
    
    li.textContent=categ;
    categ_list.appendChild(li);
  })




  
products.forEach((product) => {
    
    let slide = `
        <div class="slide w-65  [&>*]:capitalize swiper-slide">
            <div class="image bg-[#FAFAFA] w-full h-70">
                <img class="object-contain w-full h-full" src="assets/images/${product.image}" alt="${product.name}" />
            </div>
            <div class="description bg-white p-4 [&>*]:mb-1">
                <p class="categ-name text-[#8D8D8D]">${product.category}</p>
                <h3 class="product-name font-bold">${product.name}</h3>
                <p class="rate">
                    ${Array.from({length: product.rating}, (_, i) => 
                        `<i class="fa-solid fa-star text-[#F6B76F]"></i>`
                    ).join('')}
                </p>
                <div class="container flex justify-between items-center w-full">
                    <div class="price font-bold">
                        <sup><i class="fa-solid fa-dollar-sign"></i></sup>
                        ${product.price}
                    </div>
                    <div class="plus w-10 h-10">
                        <img class="object-contain w-full h-full" src="assets/images/plus.png" alt="Add to cart" />
                    </div>
                </div>
            </div>
        </div>
    `;
    
    slides.innerHTML += slide;
});