let leftContainer = document.getElementById("leftContainer");
let MainInformationContent = document.getElementById("MainInformationContent");
let bookMarkSection = document.getElementById("bookMarkSection");
let modalContainer = document.getElementById("modal-container");
let newsDetailsModal = document.getElementById("news-details-modal");

let bookmarks = [];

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
         <li><button id='${cat.id}' class="button hover:bg-[#15803D] bg-green-200 w-full p-3 rounded">${cat.category_name}</button></li>
        `;
  });

  // main section information of leftside section js code
  leftContainer.addEventListener("click", (e) => {
    const allbutton = document.querySelectorAll(".button");
    allbutton.forEach((button) => {
      button.classList.remove("bg-[#15803D]");
      button.classList.add('bg-green-200');
    });

    if (e.target.localName === "button") {
      showLoading();
      console.log(e.target);
            e.target.classList.remove("bg-green-200");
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
      showLoading();
    });
};
const MainInformationCategory = (articles) => {
  MainInformationContent.innerHTML = "";
  articles.forEach((article) => {
    MainInformationContent.innerHTML += `
    <div class="card bg-base-100 w-76 h-[400px] shadow-sm">
  <figure class="card-body mt-3">
    <img
      src="${article.image}"/>
  </figure>
  <div id="${article.id}" class="card-body flex gap-2">
    <h2 onclick="handleViewDetails('${article.id}')" class="card-title">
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

//BY Defult > main section information of leftside section js code
const ByDefultMainCategory = () => {
  fetch(`https://openapi.programming-hero.com/api/plants`)
    .then((res) => res.json())
    .then((data) => ByDefultMainCategorySection(data.plants))
    .catch((err) => {
      console.log(err);
    });
};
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
    <h2 onclick="handleViewDetails('${article.id}')" class="card-title">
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

// right side code

MainInformationContent.addEventListener("click", (e) => {
  if (e.target.innerText === "Add to Cart") {
    handleAddToCart(e);
  }
});

const handleAddToCart = (e) => {
  let title = e.target.parentNode.children[0].innerText;
  let priceText = e.target.parentNode.children[2].children[1].innerText;
  let price = parseInt(priceText.replace("$", "").trim());

  const id = e.target.parentNode.id;

  // let id = e.target.parentNode.id;
  // console.log(id)
  bookmarks.push({
    title: title,
    price: price,
    id: id,
  });
  alert(`${title} has been added to the cart`);
  showCartInLeftSide(bookmarks);
  let total = 0;
  bookmarks.forEach((bookCart) => {
    total += bookCart.price;
  });
  document.getElementById("total-price").innerText = total;

  if (e.target.parentNode.children[0].innerText === "h2") {
    handleDelet(e);
  }
};

const showCartInLeftSide = (e) => {
  bookMarkSection.innerHTML = "";
  let total = 0;

  e.forEach((bookCart) => {
    total += bookCart.price;

    bookMarkSection.innerHTML += `
      <div class="bg-[rgba(240,253,244,1)] p-2 flex justify-between items-center">
        <div class="flex flex-col w-[218px] h-[48px]">
          <h1 id="title" class="text-[16px] font-semibold text-black">${bookCart.title}</h1>
          <h3 class="text-[#1f2937]">$ ${bookCart.price} × 1</h3>
        </div>
        <i onclick="handleDelet('${bookCart.id}')" class="Cross cursor-pointer fa-solid fa-xmark"></i>
      </div>
    `;
  });

  document.getElementById("total-price").innerText = total;
};

const handleDelet = (bookmarkId) => {
  const filterDeletmark = bookmarks.filter(
    (bookCart) => bookCart.id !== bookmarkId
  );
  bookmarks = filterDeletmark;
  showCartInLeftSide(bookmarks);
};

handleViewDetails = (e) => {
  fetch(`https://openapi.programming-hero.com/api/plant/${e}`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      showDetailsNews(data.plants);
    })
    .catch((err) => console.log(err));
  
  document.getElementById("my_modal_1").showModal();
};

const showDetailsNews = (plants) => {
  modalContainer.innerHTML = `
  <h1>${plants.name}</h1>
   <figure class="card-body mt-3">
    <img
      src="${plants.image}"/>
  </figure>
  <h2>Cetagory : ${plants.category}</h1>
  <h2>Price : ${plants.price}</h1><br>
  <p>${plants.description}</p>
  `;
};

const showLoading = () => {
  console;
  MainInformationContent.innerHTML = `
    <div class="min-h-screen flex justify-center">
  <span class="loading loading-dots loading-xl"></span>
</div>
  `;
};

ByDefultMainCategory();
leftCetagory();
