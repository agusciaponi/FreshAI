(() => {
  const category = (id, name, aliases, offTags, recommendedPlace, pantry, fridge, freezer, notes = "") => ({
    id,
    name,
    aliases,
    openFoodFactsTags: offTags,
    recommendedPlace,
    shelfLifeDays: { pantry, fridge, freezer },
    notes
  });

  window.FRESH_AI_EXPIRY_CATEGORIES = [
    category("leafy-greens", "Hojas verdes y ensaladas", ["espinaca", "lechuga", "rucula", "rúcula", "canonigos", "canónigos", "ensalada", "brotes", "acelga"], ["leafy-vegetables", "salads", "lettuces"], "Fridge", 1, 5, 180),
    category("fresh-herbs", "Hierbas frescas", ["albahaca", "basil", "perejil", "cilantro", "menta", "hierbabuena", "cebollino"], ["aromatic-herbs", "fresh-herbs"], "Fridge", 1, 4, 180),
    category("fresh-vegetables", "Verduras frescas", ["brocoli", "brócoli", "coliflor", "calabacin", "calabacín", "berenjena", "pepino", "pimiento", "tomate", "setas", "champiñones", "judias verdes", "puerro", "apio"], ["vegetables", "fresh-vegetables", "mushrooms"], "Fridge", 3, 7, 240),
    category("root-vegetables", "Tuberculos y verduras duras", ["patata", "patatas", "cebolla", "ajo", "boniato", "zanahoria", "remolacha", "calabaza"], ["root-vegetables", "potatoes", "onions"], "Pantry", 28, 45, 300),
    category("soft-fruit", "Fruta delicada", ["fresa", "fresas", "frambuesa", "arandanos", "arándanos", "moras", "uvas", "melocoton", "melocotón", "nectarina", "ciruela"], ["berries", "fresh-fruits"], "Fridge", 2, 6, 240),
    category("durable-fruit", "Fruta resistente", ["platano", "plátano", "banana", "manzana", "pera", "naranja", "mandarina", "limon", "limón", "kiwi", "aguacate", "mango", "melon", "melón", "sandia", "sandía"], ["fruits", "fresh-fruits", "citrus"], "Pantry", 7, 21, 240),
    category("fresh-dairy", "Lacteos frescos", ["leche fresca", "yogur", "yogurt", "kefir", "kéfir", "nata", "queso fresco", "mozzarella", "burrata", "ricotta"], ["dairies", "yogurts", "cheeses", "fresh-cheeses", "mozzarella"], "Fridge", 0, 7, 60),
    category("shelf-stable-dairy", "Lacteos UHT y bebidas vegetales", ["leche", "leche uht", "bebida avena", "bebida soja", "bebida almendra", "oat milk", "soy milk"], ["uht-milks", "plant-based-milks", "plant-based-beverages"], "Pantry", 120, 7, 90, "Despensa si esta sin abrir; nevera tras abrir."),
    category("hard-cheese-butter", "Quesos curados y mantequilla", ["queso curado", "queso manchego", "parmesano", "cheddar", "gouda", "mantequilla"], ["hard-cheeses", "cheeses", "butters"], "Fridge", 7, 45, 180),
    category("eggs", "Huevos", ["huevo", "huevos", "egg", "eggs"], ["eggs"], "Fridge", 14, 28, 365),
    category("fresh-poultry", "Pollo y pavo fresco", ["pollo", "pechuga pollo", "muslo pollo", "pavo", "turkey", "chicken"], ["poultries", "chicken", "turkey"], "Fridge", 0, 2, 270),
    category("fresh-red-meat", "Carne fresca", ["ternera", "cerdo", "cordero", "filete", "entrecot", "lomo", "chuleta", "secreto"], ["meats", "beef", "pork", "lamb"], "Fridge", 0, 4, 240),
    category("minced-meat-sausage", "Carne picada y salchichas frescas", ["carne picada", "hamburguesa fresca", "salchicha fresca", "butifarra", "longaniza", "chistorra"], ["ground-meats", "sausages"], "Fridge", 0, 2, 90),
    category("cured-deli-meat", "Charcuteria y fiambre", ["jamon cocido", "jamón cocido", "jamon serrano", "jamón serrano", "chorizo", "salchichon", "fuet", "pavo lonchas", "bacon"], ["deli-meats", "sausages", "hams", "cured-sausages"], "Fridge", 7, 21, 90),
    category("fresh-fish-seafood", "Pescado y marisco fresco", ["pescado", "merluza", "salmon", "salmón", "atun fresco", "atún fresco", "dorada", "lubina", "gambas", "langostinos", "mejillones", "calamares"], ["fishes", "seafood", "fresh-fish"], "Fridge", 0, 2, 120),
    category("smoked-fish", "Pescado ahumado", ["salmon ahumado", "salmón ahumado", "bacalao ahumado"], ["smoked-fishes", "smoked-salmons"], "Fridge", 0, 7, 60),
    category("bread-bakery", "Pan y bolleria", ["pan", "barra", "baguette", "chapata", "pan molde", "croissant", "magdalenas", "bolleria", "bollería", "tortillas trigo", "wraps"], ["breads", "bakery-products", "pastries"], "Pantry", 5, 10, 90),
    category("fresh-dough", "Masas frescas", ["masa pizza", "base pizza", "masa quebrada", "hojaldre", "pasta fresca"], ["fresh-pasta", "pizza-dough", "puff-pastry"], "Fridge", 1, 7, 90),
    category("refrigerated-ready-meals", "Platos preparados refrigerados", ["tortilla patata", "gazpacho", "salmorejo", "hummus", "ensaladilla", "croquetas refrigeradas", "lasana", "lasaña", "canelones", "sushi", "poke", "arroz cocido", "pasta cocida"], ["prepared-meals", "refrigerated-foods", "fresh-meals", "sushi"], "Fridge", 0, 4, 90),
    category("dry-grains-pasta-rice", "Pasta, arroz y cereales secos", ["pasta", "macarrones", "espaguetis", "spaghetti", "fideos", "arroz", "rice", "quinoa", "cous cous", "cuscus", "avena", "cereales"], ["pastas", "rices", "cereals-and-potatoes", "breakfast-cereals"], "Pantry", 730, 730, 730),
    category("dry-legumes-flour", "Legumbres secas y harinas", ["lentejas", "lentils", "garbanzos", "chickpeas", "alubias", "judias secas", "harina", "maicena"], ["legumes", "flours", "pulses"], "Pantry", 730, 730, 730),
    category("canned-jarred-food", "Conservas y tarros", ["tomate frito", "tomate triturado", "garbanzos cocidos", "lentejas cocidas", "atun lata", "atún lata", "bonito lata", "sardinas", "maiz", "maíz", "aceitunas", "pepinillos", "mermelada"], ["canned-foods", "canned-plant-based-foods", "canned-fishes", "jams"], "Pantry", 730, 4, 90, "Nevera tras abrir."),
    category("sauces-condiments-oils", "Aceites, salsas y condimentos", ["aceite", "aove", "olive oil", "ketchup", "mayonesa", "mahonesa", "mostaza", "salsa soja", "vinagre", "sal", "azucar", "azúcar", "especias"], ["sauces", "condiments", "vegetable-oils", "spices"], "Pantry", 365, 180, 365),
    category("frozen-food", "Congelados", ["congelado", "congelada", "pizza congelada", "verduras congeladas", "croquetas congeladas", "helado", "frutos rojos congelados", "nuggets"], ["frozen-foods", "frozen-ready-made-meals", "ice-creams-and-sorbets"], "Freezer", 0, 2, 240),
    category("snacks-sweets", "Snacks, galletas y chocolate", ["patatas fritas", "chips", "nachos", "galletas", "cookies", "chocolate", "turron", "turrón", "barritas"], ["snacks", "biscuits-and-cakes", "chocolates"], "Pantry", 180, 180, 240),
    category("beverages", "Bebidas", ["zumo", "juice", "refresco", "cola", "agua", "cerveza", "vino", "bebida energetica", "bebida energética"], ["beverages", "fruit-juices", "sodas", "waters"], "Pantry", 180, 7, 90, "Despensa si esta sin abrir; nevera tras abrir cuando aplica.")
  ];

  window.FRESH_AI_LOCAL_PRODUCT_CATEGORY_HINTS = window.FRESH_AI_EXPIRY_CATEGORIES.flatMap((entry) =>
    entry.aliases.map((term) => ({ term, categoryId: entry.id }))
  );

  window.FRESH_AI_EXPIRY_META = {
    version: "2026-05-06-category-rules",
    model: "Category-level shelf-life rules + product-to-category matching",
    dataset: "Open Food Facts API/data for product categories in Spain, with local fallback terms for common Spanish supermarket products",
    storageUnits: "days",
    openFoodFacts: {
      license: "ODbL",
      api: "https://world.openfoodfacts.org/api/v2/search"
    }
  };
})();
