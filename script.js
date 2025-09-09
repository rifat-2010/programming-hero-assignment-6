let leftContainer = document.getElementById("leftContainer");
let MainInformationContent = document.getElementById("MainInformationContent");
let bookMarkSection = document.getElementById('bookMarkSection');
let bookmarks = []

// left cetagory section -- js code
const leftCetagory = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => {
      const Cetagory = data.categories;
      showCetagory(Cetagory);
    })
    .catch((err) => {
      console.log(err);
    });
};
const showCetagory = (Cetagory) => {
  leftContainer.innerHTML = "";
  Cetagory.forEach((cat) => {
    leftContainer.innerHTML += `
         <li><button id='${cat.id}' class=" hover:bg-[#15803D] bg-green-200 w-full p-3 rounded">${cat.category_name}</button></li>
        `;
  });

  leftContainer.addEventListener("click", (e) => {
    const allbutton = document.querySelectorAll("button");
    allbutton.forEach((button) => {
      button.classList.remove("bg-[#15803D]");
    });

    if (e.target.localName === "button") {
      // console.log(e.target.id);
      e.target.classList.add("bg-[#15803D]");
      loadMainContentCategory(e.target.id);
    }
  });
};

const loadMainContentCategory = (cetagoryId) => {
 
  fetch(`https://openapi.programming-hero.com/api/category/${cetagoryId}`)
    .then((res) => res.json())
    .then((data) => MainInformationCategory(data.plants))
    .catch((err) => {
      console.log(err);
    });
};

// main section information of leftside section js code
const MainInformationCategory = (articles) => {
 
  MainInformationContent.innerHTML = "";
  articles.forEach((article) => {
    MainInformationContent.innerHTML += `
    <div class="card bg-base-100 w-76 h-[400px] shadow-sm">
  <figure class="card-body mt-3">
    <img
      src="${article.image}"/>
  </figure>
  <div class="card-body flex gap-2">
    <h2 class="card-title">
      ${article.name}
      
    </h2>
    <p class="text-left">${article.description}</p>
    <div class="flex justify-between">
      <button class="btn btn-sm px-2 py-4 rounded-md bg-[rgba(240,253,244,1)] text-green-700">Fruit Tree</button>
      <h2 class="card-title">$
      ${article.price}</h2>
    </div>
    <button
              class="rounded-full bg-green-700 h-[43px] w-full font-semibold cursor-pointer flex items-center justify-center text-white"
            >
              Add to Cart
            </button>
  </div>
</div>
    `;
  });
};
const ByDefultMainCategory = () => {
 
  fetch(`https://openapi.programming-hero.com/api/plants`)
    .then((res) => res.json())
    .then((data) => MainInformationCategory(data.plants))
    .catch((err) => {
      console.log(err);
    });
};

//BY Defult > main section information of leftside section js code
const ByDefultMainCategorySection = (articles) => {
 
  MainInformationContent.innerHTML = "";
  articles.forEach((article) => {
    MainInformationContent.innerHTML += `
    <div class="card bg-base-100 w-76 h-[400px] shadow-sm">
  <figure class="card-body mt-3">
    <img
      src="${article.image}"/>
  </figure>
  <div id="${article.id}" class="card-body flex gap-2">
    <h2 class="card-title">
      ${article.name}
      
    </h2>
    <p class="text-left">${article.description}</p>
    <div class="flex justify-between">
      <button class="btn btn-sm px-2 py-4 rounded-md bg-[rgba(240,253,244,1)] text-green-700">Fruit Tree</button>
      <h2 class="card-title">$
      ${article.price}</h2>
    </div>
    <button
              class="rounded-full bg-green-700 h-[43px] w-full font-semibold cursor-pointer flex items-center justify-center text-white"
            >
              Add to Cart
            </button>
  </div>
</div>
    `;
  });
};

MainInformationContent.addEventListener('click', (e) => {
  if(e.target.innerText === 'Add to Cart'){
    handleAddToCart(e);
  }
})

const handleAddToCart = (e) => {
  let title = e.target.parentNode.children[0].innerText;
    let price = e.target.parentNode.children[2].children[1].innerText;
    // let id = e.target.parentNode.id;
    // console.log(id)
    bookmarks.push({
      title: title,
      price: price
    })
    showCartInLeftSide(bookmarks)
};
const showCartInLeftSide = (e) => {
  
  bookMarkSection.innerHTML = "";
  e.forEach(bookCart => {
    bookMarkSection.innerHTML += `
        <div class="bg-[rgba(240,253,244,1)] p-2 flex justify-between items-center">
      <div class="flex flex-col w-[218px] h-[48px]">
        <h1 class="text-[16px] font-semibold text-black">${bookCart.title}</h1>
        <h3 class="text-[#1f2937]">${bookCart.price} × 1</h3>
      </div>
      <i  class="Cross cursor-pointer fa-solid fa-xmark"></i>
    </div>
    `
  })
  const crosses = document.querySelectorAll('.Cross');
    
  crosses.forEach(cross => {
    cross.addEventListener('click', function(e){
      const idx = e.target.parentNode;
      idx.innerHTML = "";
      bookmarks.splice(idx, 1); // array থেকে remove
      showCartInLeftSide(bookmarks); // নতুন UI render
    });
    
  });
}


ByDefultMainCategory()
leftCetagory();



