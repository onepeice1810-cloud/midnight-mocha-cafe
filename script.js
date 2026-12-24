const menuItems = [
  // Bowls & combos
  ["Bowls","Cheese Corn Bowl",299,"Sweet corn tossed with melted cheese and seasoning."],
  ["Combos","Veg Fried Rice With Manchurian Gravy",279,"Veg fried rice served with Manchurian gravy."],
  ["Combos","Hakka Noodles With Paneer Chilli Gravy",299,"Stir-fried noodles with paneer chilli gravy."],
  ["Combos","Chilli Garlic Noodles With Manchurian Gravy",299,"Chilli garlic noodles paired with Manchurian gravy."],
  ["Thali","Punjabi Thali",249,"Paneer sabji, two tandoori rotis, dal rice, gulab jamun and papad."],
  // Soups & salads
  ["Soups","Popcorn Soup",180,"Corn, peri-peri, beans and oriental sauce."],
  ["Soups","Manchow Soup",170,"Mixed vegetables, garlic, ginger and pepper."],
  ["Soups","Lemon Coriander Soup",170,"A tangy clear vegetable soup with coriander."],
  ["Soups","Cream Of Mushroom Soup",180,"Mushroom in a creamy velouté-style soup."],
  ["Soups","Hot And Sour Soup",199,"A spicy and tangy soup."],
  ["Soups","Sweet Corn Veg Soup",170,"A delicate broth with corn and vegetables."],
  ["Soups","Cream Of Tomato Soup",170,"Tomato puree, cream and herbs."],
  ["Soups","Mexican Chilli Beans Soup",189,"Tomato and black bean soup with a spicy kick."],
  ["Soups","Minestrone Soup",170,"Tomato-based soup with vegetables, beans and pasta."],
  ["Soups","Broccoli Almond Soup",199,"Creamy broccoli soup with almonds."],
  ["Salads","Table Salad",129,"Cucumber, tomato, carrot and beetroot."],
  ["Salads","Greek Salad",140,"Olives, onion, lettuce, cucumber and lemon-oregano dressing."],
  ["Salads","Qurutub Salad",229,"Peppers, cucumber, tomato, cottage cheese, sour cream and herbs."],
  ["Salads","Russian Salad",170,"Fruit and mayonnaise salad."],
  ["Salads","Taco Salad",199,"Tortilla chips, beans, vegetables, cheese and sour cream."],
  ["Salads","Kachumber Salad",129,"Cucumber, tomato, capsicum and cabbage."],
  // Starters
  ["Starters","Paneer 65",280,"Crispy paneer with curd marinade, spices and curry leaves."],
  ["Starters","Paneer Chilli Dry",280,"Paneer tossed with peppers, onion and oriental sauce."],
  ["Starters","Schezwan Paneer Chilli",280,"Paneer tossed in Schezwan sauce."],
  ["Starters","Mushroom Chilli Dry",249,"Mushrooms tossed with peppers, onion and oriental sauce."],
  ["Starters","Veg Manchurian Dry",220,"Vegetable dumplings tossed in oriental sauce."],
  ["Starters","Veg Crispy",180,"Crispy vegetables tossed in chilli-soya seasoning."],
  ["Starters","Veg 65",220,"Crispy vegetable bites with spiced curd marinade."],
  ["Starters","Veg Lollipop",199,"Fried vegetable and cornflour bites."],
  ["Starters","Honey Potato Chilli Dry",189,"Crispy potato in sweet and spicy honey-chilli sauce."],
  // Tandoori
  ["Tandoori","Paneer Tikka",249,"Creamy, spiced grilled paneer."],
  ["Tandoori","Paneer Malai Tikka",249,"Paneer in a soft malai marinade."],
  ["Tandoori","Hariyali Paneer Tikka",249,"Paneer flavoured with mint and coriander."],
  ["Tandoori","Stuffed Mushroom Tikka",220,"Marinated mushrooms stuffed and grilled."],
  ["Tandoori","Afghani Paneer Tikka",249,"Creamy, mildly spiced Afghani-style paneer."],
  ["Tandoori","Hara Bhara Kebab",220,"A kebab made with mashed vegetables and spices."],
  ["Tandoori","Multani Paneer Tikka",249,"Paneer stuffed with a mushroom mixture."],
  // Mexican & main course
  ["Mexican","Totopas De Tortilla",179,"Nachos with cheddar, house salsa and sour cream."],
  ["Mexican","Totopas Cargada",249,"Nachos topped with beans, sour cream, guacamole and cheese."],
  ["Mexican","Tex Mex Tacos",249,"Crunchy corn tortillas with vegetables, beans and salsa."],
  ["Mexican","Mexican Casserole",280,"Vegetables in chipotle sauce, cheese and nachos, baked."],
  ["Main Course","Paneer Kurchan",280,"Paneer with bell peppers in a spicy house gravy."],
  ["Main Course","Paneer Tikka Masala",280,"Paneer in a classic masala gravy."],
  ["Main Course","Paneer Butter Masala",280,"Paneer in a creamy tomato and butter gravy."],
  ["Main Course","Paneer Lababdar",250,"Cottage cheese, capsicum and spiced gravy."],
  ["Main Course","Paneer Kofta",280,"Paneer balls served in a yellow curry."],
  ["Main Course","Paneer Kadai",270,"Paneer and bell peppers in kadai gravy."],
  ["Main Course","Lasuni Paneer",280,"Paneer in a roasted garlic-flavoured gravy."],
  ["Main Course","Palak Paneer",260,"Paneer in fresh spinach gravy."],
  ["Main Course","Lahori Kadai Subz",270,"Seasonal vegetables in kadai masala gravy."],
  ["Main Course","Kaju Curry",299,"Cashews in a rich, creamy onion gravy."],
  ["Main Course","Kaju Butter Masala",299,"Cashews in makhani gravy."],
  ["Main Course","Khoya Kaju",310,"Cashews in a creamy, mildly sweet gravy."],
  ["Main Course","Cheese Butter Masala",280,"Cheese chunks in tomato gravy."],
  ["Main Course","Dal Tadka",220,"Yellow dal with chilli, cumin and garlic."],
  ["Main Course","Dal Fry",199,"Yellow lentils cooked with onions, tomatoes and spices."],
  ["Main Course","Double Dal Tadka",249,"Lentils cooked with aromatic spices and garlic."],
  ["Main Course","Dal Hariyali",259,"Arhar dal with spinach and ghee."],
  ["Main Course","Malai Kofta",299,"Kofta in a creamy, rich gravy."],
  // Breads
  ["Breads","Plain Roti",39,"Traditional soft wheat roti."],
  ["Breads","Butter Roti",49,"Soft roti brushed with butter."],
  ["Breads","Plain Naan",59,"Classic tandoori naan."],
  ["Breads","Butter Naan",69,"Buttery and fluffy naan."],
  ["Breads","Garlic Naan",79,"Naan infused with garlic."],
  ["Breads","Cheese Naan",149,"Naan stuffed with melted cheese."],
  ["Breads","Cheese Garlic Naan",179,"Naan with cheese and garlic."],
  ["Breads","Plain Kulcha",79,"Soft and slightly crisp kulcha."],
  ["Breads","Butter Kulcha",99,"Kulcha with a buttery glaze."],
  ["Breads","Laccha Paratha",79,"Flaky, layered whole-wheat paratha."],
  ["Breads","Aloo Paratha",99,"Paratha filled with spiced potato."],
  ["Breads","Paneer Paratha",149,"Paratha stuffed with paneer and spices."],
  ["Breads","Plain Chapati",39,"Soft whole-wheat chapati."],
  // Rice
  ["Rice & Biryani","Steamed Rice",159,"Long-grain basmati rice."],
  ["Rice & Biryani","Jeera Rice",199,"Basmati rice with cumin."],
  ["Rice & Biryani","Veg Pulao",249,"Basmati rice cooked with vegetables."],
  ["Rice & Biryani","Green Peas Pulao",180,"Basmati rice and green peas."],
  ["Rice & Biryani","Kashmiri Pulao",280,"Fragrant rice with nuts, dry fruits and fruit."],
  ["Rice & Biryani","Subz Dum Biryani",299,"Basmati rice with Lucknowi spices, saffron and kewra."],
  ["Rice & Biryani","Veg Hyderabadi Biryani",299,"Basmati rice with Hyderabadi spices and vegetables."],
  // Chinese
  ["Chinese","Manchurian Fried Rice",230,"Fried rice tossed with vegetable Manchurian."],
  ["Chinese","Veg Fried Rice",220,"Classic vegetable fried rice."],
  ["Chinese","Schezwan Fried Rice",230,"Spicy fried rice with Schezwan sauce."],
  ["Chinese","Triple Fried Rice",299,"Rice tossed with a combination of sauces and vegetables."],
  ["Chinese","Singapuri Fried Rice",220,"Fragrant vegetable fried rice with Singapuri spices."],
  ["Chinese","Hakka Noodles",220,"Stir-fried noodles with vegetables."],
  ["Chinese","Schezwan Noodles",230,"Spicy noodles tossed with Schezwan sauce."],
  ["Chinese","Chilli Garlic Noodles",249,"Noodles stir-fried with garlic and chilli."],
  ["Chinese","Manchurian Noodles",249,"Noodles tossed with vegetable Manchurian."],
  ["Chinese","Singapuri Noodles",220,"Stir-fried noodles with Singapuri-style spices."],
  ["Chinese","American Chopsuey",249,"Noodles with a tomato-based sauce and vegetables."],
  // Pizza & pasta
  ["Pizza & Pasta","Margherita Pizza (10 inch)",229,"Cheese and basil."],
  ["Pizza & Pasta","Veg Garden Pizza (10 inch)",279,"Mixed vegetables and cheese sauce."],
  ["Pizza & Pasta","Verdure Pizza (10 inch)",299,"Vegetables, Italian seasoning and house-blend cheese."],
  ["Pizza & Pasta","Mexican Pizza (10 inch)",299,"Mexican beans and spicy rajma sauce."],
  ["Pizza & Pasta","Paneer Lover Pizza (10 inch)",299,"Grilled paneer, cheese, peppers, jalapeño and olives."],
  ["Pizza & Pasta","Barbeque Pizza (10 inch)",299,"Paneer, vegetables, olives, mozzarella and BBQ sauce."],
  ["Pizza & Pasta","Picante Pizza (10 inch)",299,"Spicy sauces, cheese and vegetables."],
  ["Pizza & Pasta","Lasagna Pasta",349,"Pasta sheets, spinach, ricotta and vegetables."],
  ["Pizza & Pasta","Alfredo Pasta",280,"Penne in creamy Alfredo sauce."],
  ["Pizza & Pasta","Arrabbiata Pasta",230,"Penne with spicy tomato, pepper and garlic sauce."],
  ["Pizza & Pasta","Rossa Pasta",280,"Penne in pink sauce with herbs and parmesan."],
  ["Pizza & Pasta","Spaghetti Aglio E Olio",299,"Spaghetti with garlic, olive oil and herbs."],
  ["Pizza & Pasta","Pesto Pasta",299,"Pasta tossed in basil pesto."],
  // Burgers & sandwiches
  ["Burgers & Sandwiches","Crunchy Veg Burger",139,"Veg tikki with sauces."],
  ["Burgers & Sandwiches","Veg Cheese Burger",159,"Vegetables and cheese."],
  ["Burgers & Sandwiches","Tandoori Paneer Burger",159,"Grilled tandoori paneer and cheese."],
  ["Burgers & Sandwiches","Barbeque Paneer Burger",169,"Paneer with barbecue sauce."],
  ["Burgers & Sandwiches","Mexican Burger",189,"Mexican tikki with cheese."],
  ["Burgers & Sandwiches","Veg Classic Sandwich",149,"Fresh vegetables and green chutney."],
  ["Burgers & Sandwiches","Veg Cheese Sandwich",179,"Fresh vegetables and cheese."],
  ["Burgers & Sandwiches","Chef Special Veg Grilled Sandwich",279,"Chef's special grilled sandwich."],
  ["Burgers & Sandwiches","Barbeque Paneer Sandwich",189,"Paneer with barbecue sauce and cheese."],
  ["Burgers & Sandwiches","Cheese Grilled Sandwich",149,"Crispy, savoury toasted bread."],
  // Accompaniments
  ["Accompaniments","Roasted Papad",39,"Crunchy roasted lentil wafer."],
  ["Accompaniments","Fried Papad",60,"Crispy fried papad."],
  ["Accompaniments","Masala Papad",80,"Papad topped with spiced vegetables."],
  ["Accompaniments","Cheese Masala Papad",99,"Masala papad with cheese."],
  ["Accompaniments","Veg Raita",79,"Yoghurt with fresh vegetables and spices."],
  ["Accompaniments","Pineapple Raita",79,"Sweet and tangy pineapple yoghurt."],
  ["Accompaniments","Boondi Raita",79,"Yoghurt with crispy boondi."],
  // Desserts
  ["Desserts","Vanilla Ice Cream",89,"Classic smooth vanilla ice cream."],
  ["Desserts","Chocolate Ice Cream",89,"Rich chocolate ice cream."],
  ["Desserts","Dry Fruits Ice Cream",89,"Ice cream with assorted dry fruits."],
  ["Desserts","Butterscotch Ice Cream",89,"Creamy butterscotch ice cream."],
  // Drinks
  ["Drinks","Cranberry Mojito",179,"Refreshing non-alcoholic cranberry mojito."],
  ["Drinks","Classic Mojito",130,"Lime and mint cooler."],
  ["Drinks","Lemon Mint Mojito",179,"Citrusy mint cooler."],
  ["Drinks","Sweet Chilli Mango Mojito",130,"Mango cooler with a hint of spice."],
  ["Drinks","Blueberry Mojito",179,"Fruity blueberry cooler."],
  ["Drinks","Green Apple Mojito",179,"Tangy green apple cooler."],
  ["Drinks","Orange Mojito",179,"Citrus-packed orange cooler."],
  ["Drinks","Pina Colada",179,"Pineapple, cream and coconut milk."],
  ["Drinks","Classic Cold Coffee",149,"Smooth and refreshing iced coffee."],
  ["Drinks","Irish Cold Coffee",159,"Cold coffee with a creamy twist."],
  ["Drinks","Hazelnut Cold Coffee",159,"Rich hazelnut-flavoured cold coffee."],
  ["Drinks","Nutella Cold Coffee",159,"Coffee blended with chocolate hazelnut spread."],
  ["Drinks","Caffe Mocha",179,"Chocolate-infused coffee."],
  ["Drinks","Sweet Fresh Lime Soda",110,"Refreshing fizzy lime soda."],
  ["Drinks","Salted Fresh Lime Soda",110,"Fizzy lime soda with salt."],
  ["Drinks","Masala Buttermilk",49,"Spiced and refreshing buttermilk."],
  ["Drinks","Sweet Lassi",129,"Traditional sweet yoghurt drink."],
  ["Drinks","Salted Lassi",129,"Lightly seasoned savoury lassi."],
  ["Drinks","Peach Iced Tea",159,"Iced tea with peach flavour."],
  ["Drinks","Mint Iced Tea",159,"Chilled iced tea with mint."],
  // Shakes
  ["Shakes","Chocolate Shake",129,"Thick and creamy chocolate milkshake."],
  ["Shakes","Choco Moko Shake",149,"Chocolate shake with a twist."],
  ["Shakes","Lotus Biscoff Shake",199,"Chef's special Biscoff shake."],
  ["Shakes","Ferrero Rocher Shake Blast",189,"Chocolate and hazelnut-inspired shake."],
  ["Shakes","Brownie Shake",169,"Creamy shake blended with brownie."],
  ["Shakes","Oreo Shake",169,"Cookies-and-cream shake."],
  ["Shakes","KitKat Shake",179,"Shake infused with KitKat."],
  ["Shakes","Dry Fruits Shake",199,"Creamy shake with assorted dry fruits."],
  ["Shakes","Vanilla Thickshake",129,"Classic vanilla thickshake."],
  ["Shakes","Chocolate Thickshake",129,"Rich chocolate thickshake."],
  ["Shakes","Biscoff Thickshake",199,"Thickshake infused with Biscoff."],
  // Snacks
  ["Snacks","Veg Frankie",139,"Wrap stuffed with spiced vegetables."],
  ["Snacks","Cheese Frankie",170,"Cheesy take on the classic veg frankie."],
  ["Snacks","Bombay Veg Frankie",199,"Mumbai-style spicy and tangy frankie."],
  ["Snacks","Plain Garlic Bread",159,"Crispy garlic-infused bread."],
  ["Snacks","Cheese Garlic Bread",199,"Garlic bread topped with melted cheese."],
  ["Snacks","Salt And Pepper Fries",150,"Crispy fries seasoned with salt and pepper."],
  ["Snacks","Peri Peri French Fries",170,"Fries coated in peri-peri seasoning."],
  ["Snacks","Garlic Butter French Fries",199,"Fries tossed in garlic butter."],
  ["Snacks","Bruschetta Al Pomodoro",219,"Toasted bread topped with tomato and basil."],
  ["Snacks","Vegetable Cheese Quesadilla",199,"Grilled tortilla with cheese and vegetables."],
  ["Snacks","Mushroom Quesadilla",199,"Grilled tortilla with cheese and seasoned mushroom."],
  ["Snacks","Veg Spring Roll",199,"Crispy pastry rolls filled with vegetables."],
  ["Snacks","French Fries",160,"Golden, lightly salted fries."],
  ["Snacks","Pesto Fries",249,"Crispy fries with basil pesto seasoning."],
  ["Snacks","Chinese Bhel",220,"Crispy noodles, vegetables and savoury sauces."],
  ["Snacks","Mexican Hotch Potch",299,"Vegetables in a spicy, tangy Mexican-style sauce."],
  ["Snacks","Spinach Cheese Cigar",249,"Spinach, corn and cheese in a crispy roll."]
];

const categories = ["All", ...new Set(menuItems.map(item => item[0]))];
let activeCategory = "All";
const categoryList = document.getElementById("categoryList");
const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("menuSearch");

function renderCategories(){
  categoryList.innerHTML = categories.map(category =>
    `<button class="category-btn ${category===activeCategory?"active":""}" data-category="${category}">${category}</button>`
  ).join("");
  categoryList.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderCategories();
      renderMenu();
    });
  });
}

function renderMenu(){
  const query = searchInput.value.trim().toLowerCase();
  const filtered = menuItems.filter(([category,name,price,description]) =>
    (activeCategory==="All" || category===activeCategory) &&
    `${category} ${name} ${description} ${price}`.toLowerCase().includes(query)
  );
  if(!filtered.length){
    menuGrid.innerHTML = `<div class="empty-state">No menu items found. Try another search.</div>`;
    return;
  }
  menuGrid.innerHTML = filtered.map(([category,name,price,description]) => `
    <article class="menu-card">
      <div class="menu-card-top"><div><h3>${name}</h3><p>${description}</p></div><span class="price">₹${price}</span></div>
      <div class="menu-card-bottom"><span class="veg-label">▣ VEG</span><button class="add-button" data-item="${name}" data-price="${price}">Add to order +</button></div>
    </article>`).join("");
  menuGrid.querySelectorAll(".add-button").forEach(button => button.addEventListener("click", () => {
    const item = button.dataset.item;
    const price = button.dataset.price;
    const message = `Hello Mid Night Mocha! I would like to enquire about ordering: ${item} (₹${price}). Please confirm availability and ordering options.`;
    window.open(`https://wa.me/918799026879?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  }));
}
searchInput.addEventListener("input", renderMenu);
renderCategories();
renderMenu();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
  menuToggle.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();
