// Menu data (structure commentée) - ajouter `image` plus tard dans `assets/images/...`
export const MENU_DATA = [
  {
    id: 'fried-rice',
    category: 'indian',
    name: { fr: 'Fried Rice', en: 'Fried Rice' },
    description: { fr: 'Riz sauté aux légumes et œufs, ananas, poulet, sauce maison', en: 'Stir-fried rice with vegetables, eggs, pineapple, chicken, house sauce' },
    price: 12.00,
    image: 'images/fried_rice.png',
    gallery: ['images/fried_rice.png', 'images/fried_rice_v2.png', 'images/fried_rice_v3.png', 'images/fried_rice_v4.png'],
    largeOptions: []
  },
  {
    id: 'kottu-rotti',
    category: 'indian',
    name: { fr: 'Kottu Rotti', en: 'Kottu Rotti' },
    description: { fr: 'Pain kottu mixé avec légumes, œufs, bœuf et sauce', en: 'Kottu rotti mixed with vegetables, eggs, beef and sauce' },
    price: 12.00,
    image: 'images/kottu_rotti.png',
    largeOptions: []
  },
  {
    id: 'rouleaux-printemps',
    category: 'aperitifs',
    name: { fr: 'Rouleaux de printemps (poulet & pommes de terre)', en: 'Spring rolls (chicken & potato)' },
    description: { fr: '', en: '' },
    price: 3.00,
    image: 'images/rouleau_de_printemps.png'
  },
  {
    id: 'samosa',
    category: 'aperitifs',
    name: { fr: 'Samosa (bœuf & légumes)', en: 'Samosa (beef & vegetables)' },
    description: { fr: '', en: '' },
    price: 3.00,
    image: 'images/samosa.png'
  },
  {
    id: 'boulettes',
    category: 'aperitifs',
    name: { fr: 'Boulettes (thon & pommes de terre)', en: 'Meatballs (tuna & potato)' },
    description: { fr: '', en: '' },
    price: 1.00,
    image: 'images/boulette_de_thon.png'
  },
  {
    id: 'galettes',
    category: 'aperitifs',
    name: { fr: 'Galettes (poulet, légumes, fromage)', en: 'Patties (chicken, veggies, cheese)' },
    description: { fr: '', en: '' },
    price: 3.00,
    image: 'https://via.placeholder.com/800x600?text=Galettes'
  },
  {
    id: 'menu-burger',
    category: 'burger',
    name: { fr: 'Menu Burger', en: 'Burger Menu' },
    description: { 
      fr: 'Steak fait maison\nPain maison\nSalade\nTomates\nSauce tartare maison\nSauce cocktail maison\nFrites et boisson', 
      en: 'Homemade steak\nHomemade bun\nLettuce\nTomatoes\nHomemade tartar sauce\nHomemade cocktail sauce\nFries and drink' 
    },
    price: 12.00,
    image: 'images/hamburger.png',
    gallery: ['images/hamburger.png', 'images/hamburger_v2.png', 'images/hamburger_v3.png', 'images/hamburger_v4.png'],
    largeOptions: [
      { label: 'Supplément œuf', price: 2.00 }
    ]
  },
  {
    id: 'chicken-burger',
    category: 'burger',
    name: { fr: 'Menu Chicken Burger', en: 'Chicken Burger Menu' },
    description: { 
      fr: 'Poulet fait maison\nPain maison\nSalade\nTomates\nSauce tartare maison\nSauce cocktail maison\nFrites et boisson', 
      en: 'Homemade chicken\nHomemade bun\nLettuce\nTomatoes\nHomemade tartar sauce\nHomemade cocktail sauce\nFries and drink' 
    },
    price: 12.00,
    image: 'https://via.placeholder.com/800x600?text=Chicken+Burger',
    largeOptions: [
      { label: 'Supplément œuf', price: 2.00 }
    ]
  },
  {
    id: 'menu-kebab',
    category: 'burger',
    name: { fr: 'Menu Kebab', en: 'Kebab Menu' },
    description: { 
      fr: 'Poulet tandoori mixé avec oignon et poivron et tomates\nSauce cocktail maison\nPain maison\nFrites ou boisson', 
      en: 'Tandoori chicken mixed with onion, pepper and tomatoes\nHomemade cocktail sauce\nHomemade bread\nFries or drink' 
    },
    price: 12.00,
    image: 'https://via.placeholder.com/800x600?text=Kebab',
    largeOptions: []
  },
  {
    id: 'menu-durum',
    category: 'burger',
    name: { fr: 'Menu Durum', en: 'Durum Menu' },
    description: { 
      fr: 'Poulet tandoori mixé avec oignon et poivron et tomates\nSauce cocktail maison\nTortilla\nFrites ou boisson', 
      en: 'Tandoori chicken mixed with onion, pepper and tomatoes\nHomemade cocktail sauce\nTortilla\nFries or drink' 
    },
    price: 12.00,
    image: 'https://via.placeholder.com/800x600?text=Durum',
    largeOptions: []
  },
  {
    id: 'fried-rice-grand-plat',
    category: 'grand-plat',
    name: { fr: 'Fried Rice (7 personnes)', en: 'Fried Rice (7 people)' },
    description: { fr: 'Riz sauté aux légumes et œufs, ananas, poulet, sauce maison\nPour 7 personnes', en: 'Stir-fried rice with vegetables, eggs, pineapple, chicken, house sauce\nFor 7 people' },
    price: 100.00,
    image: 'images/fried_rice_grand_plate.jfif',
    gallery: ['images/fried_rice_grand_plate.jfif', 'images/Fried_rice_grand_plate (2).jfif'],
    largeOptions: []
  },
  {
    id: 'biriyani-grand-plat',
    category: 'grand-plat',
    name: { fr: 'Biriyani (7 personnes)', en: 'Biriyani (7 people)' },
    description: { fr: 'Riz biriyani épicé avec poulet et légumes\nPour 7 personnes', en: 'Spiced biriyani rice with chicken and vegetables\nFor 7 people' },
    price: 100.00,
    image: 'https://via.placeholder.com/800x600?text=Biriyani',
    largeOptions: []
  }
];
