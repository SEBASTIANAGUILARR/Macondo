// Carta de Macondo (transcrita de los PDF de menus/). Precios en PLN.
// d = descripción {es, en, pl}; p = precio (número o texto); img = foto real del plato.
window.MACONDO_MENU = {
  food: [
    {
      id: 'entradas',
      t: { es: 'Entradas', en: 'Starters', pl: 'Przystawki' },
      groups: [
        {
          name: 'Mini arepas',
          d: {
            es: 'Tortillas de harina de maíz rellenas. Comida callejera clásica de Colombia y Venezuela.',
            en: 'Stuffed corn-flour patties. Classic street food from Colombia and Venezuela.',
            pl: 'Nadziewane placki z mąki kukurydzianej. Klasyka ulicznego jedzenia Kolumbii i Wenezueli.'
          },
          img: 'img/plato-arepas.jpg',
          items: [
            { n: 'Arepas con queso', p: 36, d: { es: 'Queso a la parrilla, verduras y salsas de la casa', en: 'Grilled cheese, vegetables and house sauces', pl: 'Grillowany ser, warzywa i domowe sosy' } },
            { n: 'Arepas con carne', p: 36, d: { es: 'Carne desmechada, guacamole, verduras y salsa casera', en: 'Shredded beef, guacamole, vegetables and house sauce', pl: 'Szarpana wołowina, guacamole, warzywa i domowy sos' } }
          ]
        },
        {
          name: 'Empanadas',
          d: {
            es: 'Empanaditas fritas de harina de maíz con carne de res desmechada y nuestras salsas caseras.',
            en: 'Fried corn-flour empanadas with shredded beef and our house sauces.',
            pl: 'Smażone pierożki z mąki kukurydzianej z szarpaną wołowiną i domowymi sosami.'
          },
          img: 'img/plato-empanadas.jpg',
          items: [
            { n: 'Empanadas con carne', p: 31, d: { es: 'Dos empanadas con carne y verduras', en: 'Two empanadas with beef and vegetables', pl: 'Dwie empanady z wołowiną i warzywami' } }
          ]
        },
        {
          name: 'Patacones',
          d: {
            es: 'Tres plátanos verdes aplastados y fritos, bien crujientes.',
            en: 'Three crispy smashed and fried green plantains.',
            pl: 'Trzy chrupiące, rozgniecione i smażone zielone banany.'
          },
          img: 'img/plato-patacones.jpg',
          items: [
            { n: 'Patacones con carne', p: 39, d: { es: 'Carne desmechada, ají colombiano, hogao y cilantro', en: 'Shredded beef, Colombian ají, hogao sauce and coriander', pl: 'Szarpana wołowina, kolumbijskie ají, sos hogao i kolendra' } },
            { n: 'Patacones vegetarianos', p: 33, d: { es: 'Guacamole, hogao, ají colombiano y cilantro', en: 'Guacamole, hogao sauce, Colombian ají and coriander', pl: 'Guacamole, sos hogao, kolumbijskie ají i kolendra' } }
          ]
        },
        {
          name: 'Cachapa',
          d: {
            es: 'Arepa de choclo: masa de maíz tierno, dulce y salada, típica de Venezuela y Colombia.',
            en: 'Sweet-and-savoury fresh corn pancake, typical of Venezuela and Colombia.',
            pl: 'Słodko-słony placek ze świeżej kukurydzy, typowy dla Wenezueli i Kolumbii.'
          },
          img: 'img/plato-cachapa.jpg',
          items: [
            { n: 'Cachapa con queso', p: 33, d: { es: 'Queso a la parrilla, verduras y salsas', en: 'Grilled cheese, vegetables and sauces', pl: 'Grillowany ser, warzywa i sosy' } },
            { n: 'Cachapa con chicharrón', p: 39, d: { es: 'Chicharrón crujiente, queso a la parrilla, guacamole y salsas', en: 'Crispy pork belly, grilled cheese, guacamole and sauces', pl: 'Chrupiący boczek, grillowany ser, guacamole i sosy' } }
          ]
        },
        {
          name: 'Ceviches',
          d: {
            es: 'Marinados en zumo de lima con cebolla, pimiento, tomate y cilantro.',
            en: 'Cured in lime juice with onion, pepper, tomato and coriander.',
            pl: 'Marynowane w soku z limonki z cebulą, papryką, pomidorem i kolendrą.'
          },
          img: 'img/plato-ceviche.jpg',
          items: [
            { n: 'Ceviche de camarón', p: 43, d: { es: 'Camarones, cilantro, tomate, cebolla roja y limón', en: 'Prawns, coriander, tomato, red onion and lime', pl: 'Krewetki, kolendra, pomidor, czerwona cebula i limonka' } },
            { n: 'Ceviche de chicharrón', p: 41, d: { es: 'Chicharrón crujiente, cilantro, tomate, cebolla roja y limón', en: 'Crispy pork belly, coriander, tomato, red onion and lime', pl: 'Chrupiący boczek, kolendra, pomidor, czerwona cebula i limonka' } }
          ]
        }
      ]
    },
    {
      id: 'principales',
      t: { es: 'Platos principales', en: 'Main courses', pl: 'Dania główne' },
      groups: [
        {
          items: [
            { n: 'Bandeja paisa', p: 69, img: 'img/plato-bandeja.jpg', d: { es: 'El plato colombiano para buen apetito: frijoles rojos, chicharrón al horno, carne, chorizo casero, huevo frito, arroz, aguacate, arepa y plátano maduro', en: 'The Colombian feast: red beans, oven-crisped pork belly, beef, homemade chorizo, fried egg, rice, avocado, arepa and sweet plantain', pl: 'Kolumbijska uczta: czerwona fasola, pieczony boczek, wołowina, domowe chorizo, jajko sadzone, ryż, awokado, arepa i smażony banan' } },
            { n: 'Arroz con mariscos', p: 59, img: 'img/plato-mariscos.jpg', d: { es: 'Arroz salteado con camarones, mejillones, verduras y parmesano', en: 'Seafood rice with prawns, mussels, vegetables and parmesan', pl: 'Ryż z owocami morza: krewetki, mule, warzywa i parmezan' } },
            { n: 'Lechona', p: 49, img: 'img/plato-lechona.jpg', d: { es: 'Cerdo asado y marinado con arroz, guisantes y verduras, con su piel crujiente y arepas', en: 'Marinated roast pork with rice, peas and vegetables, served with crackling and arepas', pl: 'Marynowana pieczona wieprzowina z ryżem, groszkiem i warzywami, z chrupiącą skórką i arepami' } },
            { n: 'Pescado encocado', p: 63, img: 'img/plato-encocado.jpg', d: { es: 'Filete de tilapia en salsa de coco con verduras y caldo de pescado; con patacones o arroz con coco', en: 'Tilapia fillet in coconut sauce with vegetables and fish broth; with patacones or coconut rice', pl: 'Filet z tilapii w sosie kokosowym z warzywami i bulionem rybnym; z patacones lub ryżem kokosowym' } },
            { n: 'Pescado frito', p: 79, img: 'img/plato-frito.jpg', d: { es: 'Pescado entero frito al estilo caribeño, marinado en coco, con plátano frito, ensalada y arroz con coco', en: 'Whole Caribbean-style fried fish marinated in coconut, with fried plantain, salad and coconut rice', pl: 'Cała ryba smażona po karaibsku, marynowana w kokosie, ze smażonym bananem, sałatką i ryżem kokosowym' } },
            { n: 'Posta cartagenera', p: 57, img: 'img/plato-posta.jpg', d: { es: 'Res cocinada a fuego lento en salsa oscura agridulce y picante, con arroz con coco, puré y verduras. Receta de la costa caribe', en: 'Slow-cooked beef in a dark sweet, sour and spicy sauce, with coconut rice, mash and vegetables. A Caribbean-coast recipe', pl: 'Wolno gotowana wołowina w ciemnym, słodko-kwaśnym i pikantnym sosie, z ryżem kokosowym, puree i warzywami. Przepis z karaibskiego wybrzeża' } }
          ]
        }
      ]
    },
    {
      id: 'arepa',
      t: { es: 'Arepa', en: 'Arepa', pl: 'Arepa' },
      groups: [
        {
          d: {
            es: 'Arepa grande y gruesa de maíz, abierta y rellena. Clásico de la calle en Colombia y Venezuela.',
            en: 'A big, thick corn arepa, split and stuffed. A street classic in Colombia and Venezuela.',
            pl: 'Duża, gruba arepa z kukurydzy, przecięta i nadziewana. Uliczny klasyk Kolumbii i Wenezueli.'
          },
          img: 'img/plato-arepa.jpg',
          items: [
            { n: 'Arepa con queso', p: 47, d: { es: 'Queso a la parrilla, guacamole, verduras y salsa de la casa', en: 'Grilled cheese, guacamole, vegetables and house sauce', pl: 'Grillowany ser, guacamole, warzywa i sos domowy' } },
            { n: 'Arepa con carne', p: 49, d: { es: 'Carne desmechada, queso, guacamole, verduras y salsa de la casa', en: 'Shredded beef, cheese, guacamole, vegetables and house sauce', pl: 'Szarpana wołowina, ser, guacamole, warzywa i sos domowy' } }
          ]
        }
      ]
    },
    {
      id: 'sopas',
      t: { es: 'Sopas', en: 'Soups', pl: 'Zupy' },
      groups: [
        {
          img: 'img/plato-sancocho.jpg',
          items: [
            { n: 'Sancocho', p: 33, d: { es: 'La sopa colombiana de siempre, con res, plátano, yuca y verduras', en: 'The classic Colombian soup with beef, plantain, cassava and vegetables', pl: 'Klasyczna zupa kolumbijska z wołowiną, bananem, maniokiem i warzywami' } },
            { n: 'Caldo de pescado', p: 29, d: { es: 'Sopa de pescado casera con mariscos y yuca frita', en: 'Homemade fish soup with seafood and fried cassava', pl: 'Domowa zupa rybna z owocami morza i smażonym maniokiem' } },
            { n: 'Mondongo', p: 33, d: { es: 'Sopa de callos al estilo colombiano', en: 'Colombian-style tripe soup', pl: 'Zupa z flaków po kolumbijsku' } }
          ]
        }
      ]
    },
    {
      id: 'postres',
      t: { es: 'Postres', en: 'Desserts', pl: 'Desery' },
      groups: [
        {
          items: [
            { n: 'Churros', p: 23 },
            { n: 'Tres leches con maracuyá', p: 24, d: { es: 'Bizcocho empapado en tres leches con maracuyá', en: 'Three-milk sponge cake with passion fruit', pl: 'Biszkopt nasączony trzema rodzajami mleka, z marakują' } }
          ]
        }
      ]
    }
  ],
  drinks: [
    {
      id: 'cocteles',
      t: { es: 'Cócteles', en: 'Cocktails', pl: 'Koktajle' },
      groups: [
        {
          items: [
            { n: 'Spritz colombiano', p: 35, d: { es: 'Kraken Black especiado, maracuyá o caramelo salado, limón, prosecco', en: 'Spiced Kraken Black, passion fruit or salted caramel, lemon, prosecco', pl: 'Korzenny Kraken Black, marakuja lub słony karmel, cytryna, prosecco' } },
            { n: 'Bésame mucho', p: 35, d: { es: 'Tequila José Cuervo, fresas, prosecco, limón, azúcar', en: 'José Cuervo tequila, strawberries, prosecco, lemon, sugar', pl: 'Tequila José Cuervo, truskawki, prosecco, cytryna, cukier' } },
            { n: 'Beber conmigo', p: 35, d: { es: 'Tequila José Cuervo, Aperol, Licor 43, maracuyá, limón, agave', en: 'José Cuervo tequila, Aperol, Licor 43, passion fruit, lemon, agave', pl: 'Tequila José Cuervo, Aperol, Licor 43, marakuja, cytryna, agawa' } },
            { n: 'La Violetta', p: 35, d: { es: 'London Dry Gin Gibson, limón, licor de violeta, triple sec, clara', en: 'Gibson London Dry Gin, lemon, violet liqueur, triple sec, egg white', pl: 'Gin Gibson London Dry, cytryna, likier fiołkowy, triple sec, białko' } },
            { n: 'Passion fruit caipirinha', p: 35, d: { es: 'Cachaça Ipanema, maracuyá fresca, lima, azúcar de caña', en: 'Ipanema cachaça, fresh passion fruit, lime, cane sugar', pl: 'Cachaça Ipanema, świeża marakuja, limonka, cukier trzcinowy' } },
            { n: 'El cine colombiano', p: 35, d: { es: 'Kraken picante, sirope de palomitas, limón, Angostura, espuma, palomitas', en: 'Spiced Kraken, popcorn syrup, lemon, Angostura, foam, popcorn', pl: 'Pikantny Kraken, syrop popcornowy, cytryna, Angostura, piana, popcorn' } },
            { n: 'Piña colada', p: 35, d: { es: 'Ron blanco, leche y agua de coco, leche condensada, zumo de piña', en: 'White rum, coconut milk and water, condensed milk, pineapple juice', pl: 'Biały rum, mleko i woda kokosowa, mleko skondensowane, sok ananasowy' } },
            { n: 'Mojito coco fresa', p: 35, d: { es: 'Ron de coco, lima, menta, fresas, azúcar de caña', en: 'Coconut rum, lime, mint, strawberries, cane sugar', pl: 'Rum kokosowy, limonka, mięta, truskawki, cukier trzcinowy' } },
            { n: 'Pisco tropical', p: 35, d: { es: 'Pisco, maracuyá, limón, azúcar, espuma', en: 'Pisco, passion fruit, lemon, sugar, foam', pl: 'Pisco, marakuja, cytryna, cukier, piana' } },
            { n: 'Playa cubana', p: 39, d: { es: 'Ron Planteray oscuro y blanco, maracuyá, piña, vainilla', en: 'Planteray dark and white rum, passion fruit, pineapple, vanilla', pl: 'Rum Planteray ciemny i biały, marakuja, ananas, wanilia' } },
            { n: 'Macondo Passion', p: 50, d: { es: '4 chupitos de 40 ml: ron blanco, Passoa, maracuyá fresca, lima, azúcar', en: '4 × 40 ml shots: white rum, Passoa, fresh passion fruit, lime, sugar', pl: '4 shoty po 40 ml: biały rum, Passoa, świeża marakuja, limonka, cukier' } }
          ]
        }
      ]
    },
    {
      id: 'micheladas',
      t: { es: 'Micheladas', en: 'Micheladas', pl: 'Michelady' },
      groups: [
        {
          items: [
            { n: 'Michelada clásica', p: 22, d: { es: 'Cerveza lager, limón, sal', en: 'Lager, lime, salt', pl: 'Lager, limonka, sól' } },
            { n: 'Michelada mexicana', p: 27, d: { es: 'Lager, salsa Worcestershire, limón, lima, tomate, tajín', en: 'Lager, Worcestershire sauce, lemon, lime, tomato, Tajín', pl: 'Lager, sos Worcestershire, cytryna, limonka, pomidor, Tajín' } },
            { n: 'Michelada de maracuyá', p: 27, d: { es: 'Lager, maracuyá fresca, lima, sirope de maracuyá', en: 'Lager, fresh passion fruit, lime, passion fruit syrup', pl: 'Lager, świeża marakuja, limonka, syrop z marakui' } }
          ]
        }
      ]
    },
    {
      id: 'vinos',
      t: { es: 'Vinos', en: 'Wine', pl: 'Wino' },
      note: 'glassBottle',
      groups: [
        {
          items: [
            { n: 'Los Flavores Sauvignon Blanc', p: '21 / 90', d: { es: 'Blanco, Chile', en: 'White, Chile', pl: 'Białe, Chile' } },
            { n: 'Canto Nono Vinho Verde', p: '22 / 95', d: { es: 'Blanco, Portugal', en: 'White, Portugal', pl: 'Białe, Portugalia' } },
            { n: 'Los Flavores Merlot', p: '21 / 90', d: { es: 'Tinto, Chile', en: 'Red, Chile', pl: 'Czerwone, Chile' } },
            { n: 'Castillo de Eneriz', p: '22 / 95', d: { es: 'Tinto, España. Tempranillo, cabernet sauvignon, merlot', en: 'Red, Spain. Tempranillo, cabernet sauvignon, merlot', pl: 'Czerwone, Hiszpania. Tempranillo, cabernet sauvignon, merlot' } },
            { n: 'Prosecco', p: '19 / 90', d: { es: 'Espumoso', en: 'Sparkling', pl: 'Musujące' } },
            { n: 'Cava', p: '23 / 110', d: { es: 'Espumoso', en: 'Sparkling', pl: 'Musujące' } }
          ]
        }
      ]
    },
    {
      id: 'cervezas',
      t: { es: 'Cervezas', en: 'Beer', pl: 'Piwo' },
      groups: [
        {
          items: [
            { n: 'Złote Lwy, barril 0,5 l', p: 19 },
            { n: "Beck's, barril 0,5 l", p: 21 },
            { n: 'Hoegaarden, barril 0,5 l', p: 26 },
            { n: 'Corona 0,33 l', p: 18 },
            { n: 'Corona Cero 0,33 l', p: 18 },
            { n: 'Stella Artois 0,33 l', p: 21 }
          ]
        }
      ]
    },
    {
      id: 'sin-alcohol',
      t: { es: 'Sin alcohol', en: 'Alcohol-free', pl: 'Bezalkoholowe' },
      groups: [
        {
          name: { es: 'Limonadas', en: 'Lemonades', pl: 'Lemoniady' },
          note: 'smallLarge',
          items: [
            { n: { es: 'Clásica', en: 'Classic', pl: 'Klasyczna' }, p: '16 / 33' },
            { n: { es: 'Jamaica (hibisco)', en: 'Hibiscus', pl: 'Hibiskus' }, p: '18 / 37' },
            { n: { es: 'Fresa', en: 'Strawberry', pl: 'Truskawka' }, p: '19 / 39' },
            { n: { es: 'Coco', en: 'Coconut', pl: 'Kokos' }, p: '21 / 43' }
          ]
        },
        {
          name: { es: 'Jugos naturales', en: 'Fresh juices', pl: 'Świeże soki' },
          items: [
            { n: { es: 'Naranja', en: 'Orange', pl: 'Pomarańcza' }, p: 19 },
            { n: { es: 'Maracuyá', en: 'Passion fruit', pl: 'Marakuja' }, p: 19 },
            { n: { es: 'Piña', en: 'Pineapple', pl: 'Ananas' }, p: 19 },
            { n: { es: 'Tamarindo', en: 'Tamarind', pl: 'Tamaryndowiec' }, p: 19 }
          ]
        },
        {
          name: 'Mocktails',
          items: [
            { n: 'Piña colada 0%', p: 29, d: { es: 'Leche y agua de coco, leche condensada, zumo de piña', en: 'Coconut milk and water, condensed milk, pineapple juice', pl: 'Mleko i woda kokosowa, mleko skondensowane, sok ananasowy' } },
            { n: 'Hugo spritz 0%', p: 29, d: { es: 'Espumoso sin alcohol, sirope de flor de saúco, limón, lima', en: 'Alcohol-free sparkling wine, elderflower syrup, lemon, lime', pl: 'Bezalkoholowe wino musujące, syrop z kwiatu bzu, cytryna, limonka' } },
            { n: 'Passion spritz', p: 29, d: { es: 'Espumoso sin alcohol, limón, maracuyá fresca, vainilla', en: 'Alcohol-free sparkling wine, lemon, fresh passion fruit, vanilla', pl: 'Bezalkoholowe wino musujące, cytryna, świeża marakuja, wanilia' } },
            { n: 'El pepino 0%', p: 29, d: { es: 'Gin 0%, sirope de pepino, limón, bebida de aloe vera', en: '0% gin, cucumber syrup, lemon, aloe vera drink', pl: 'Gin 0%, syrop ogórkowy, cytryna, napój aloesowy' } }
          ]
        },
        {
          name: { es: 'Refrescos', en: 'Soft drinks', pl: 'Napoje' },
          items: [
            { n: { es: 'Agua 0,33 l, con o sin gas', en: 'Water 0.33 l, still or sparkling', pl: 'Woda 0,33 l, gazowana lub niegazowana' }, p: 9 },
            { n: { es: 'Coca-Cola, Coca-Cola Zero, Sprite o tónica 0,25 l', en: 'Coca-Cola, Coca-Cola Zero, Sprite or tonic 0.25 l', pl: 'Coca-Cola, Coca-Cola Zero, Sprite lub tonik 0,25 l' }, p: 12 },
            { n: 'Fever-Tree Ginger Beer', p: 16 },
            { n: 'Fever-Tree Pink Grapefruit', p: 16 },
            { n: 'Red Bull', p: 17 }
          ]
        },
        {
          name: { es: 'Café y té', en: 'Coffee and tea', pl: 'Kawa i herbata' },
          items: [
            { n: { es: 'Espresso, simple o doble', en: 'Espresso, single or double', pl: 'Espresso, pojedyncze lub podwójne' }, p: '9 / 11' },
            { n: 'Tinto colombiano', p: 10 },
            { n: 'Cappuccino', p: 12 },
            { n: 'Caffè latte', p: 13 },
            { n: { es: 'Té negro, verde o frutal', en: 'Black, green or fruit tea', pl: 'Herbata czarna, zielona lub owocowa' }, p: 9 },
            { n: { es: 'Té de temporada', en: 'Seasonal tea', pl: 'Herbata sezonowa' }, p: 17 }
          ]
        }
      ]
    }
  ]
};
