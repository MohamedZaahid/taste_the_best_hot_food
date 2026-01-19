// Vue 3 app (CDN) — One page app without build tools
(function(){
  const { createApp, ref, computed } = Vue;

  const I18N = {
    fr: {
      'nav.menu': 'Menu',
      'nav.chef': 'À propos',
      'nav.contact': 'Contact',
      'home.tagline': 'Street food artisanale — Cuisine indienne & sri-lankaise, 100% fait maison',
      'home.ctaMenu': 'Voir le menu',
      'home.popular': 'Nos menus et apéritifs',
      'menu.title': 'Notre menu',
      'menu.largeTitle': 'Grands plats à partager',
      'chef.title': 'À propos du chef',
      'chef.role': 'Chef',
      'chef.description': "Chef passionné de cuisine indienne et sri-lankaise, il propose depuis plus de 10 ans des plats inspirés de recettes traditionnelles et préparés avec soin, à base d’épices qui font voyager les papilles en Asie du Sud.",
      'contact.title': 'Contact',
      'contact.orderNote': 'Commandes possibles à l’avance',
      'price.tbc': 'prix à prévoir'
    },
    en: {
      'nav.menu': 'Menu',
      'nav.chef': 'About',
      'nav.contact': 'Contact',
      'home.tagline': 'Artisanal street food — Indian & Sri Lankan cuisine, 100% homemade',
      'home.ctaMenu': 'See menu',
      'home.popular': 'Our menus & appetizers',
      'menu.title': 'Our menu',
      'menu.largeTitle': 'Large dishes to share',
      'chef.title': 'About the chef',
      'chef.role': 'Chef',
      'chef.description': "Passionate chef of Indian and Sri Lankan cuisine, offering traditional-inspired dishes prepared with care for over 10 years.",
      'contact.title': 'Contact',
      'contact.orderNote': 'Pre-orders possible',
      'price.tbc': 'price TBC'
    }
  };

  // Menu data (kept simple)
  const MENU = [
    {
      id: 'fried-rice',
      category: 'indian',
      name: { fr: 'Fried Rice', en: 'Fried Rice' },
      description: { fr: 'Riz sauté aux légumes et œufs, ananas, poulet, sauce maison', en: 'Stir-fried rice with vegetables, eggs, pineapple, chicken, house sauce' },
      price: 12.00,
      image: 'https://via.placeholder.com/800x600?text=Fried+Rice',
      largeOptions: [
        { label: '7 personnes', price: 100 },
        { label: '8 personnes', price: null },
        { label: '10 personnes', price: null }
      ]
    },
    {
      id: 'kottu-rotti',
      category: 'indian',
      name: { fr: 'Kottu Rotti', en: 'Kottu Rotti' },
      description: { fr: 'Pain kottu mixé avec légumes, œufs, bœuf et sauce', en: 'Kottu rotti mixed with vegetables, eggs, beef and sauce' },
      price: 12.00,
      image: 'https://via.placeholder.com/800x600?text=Kottu+Rotti',
      largeOptions: []
    },
    { id: 'rouleaux', category: 'aperitifs', name: { fr: 'Rouleaux de printemps (poulet & pommes de terre)', en: 'Spring rolls (chicken & potato)' }, description: {fr:'', en:''}, price:3.00, image:'https://via.placeholder.com/800x600?text=Rouleaux' },
    { id: 'samosa', category: 'aperitifs', name:{fr:'Samosa (bœuf & légumes)', en:'Samosa (beef & vegetables)'}, description:{fr:'',en:''}, price:3.00, image:'https://via.placeholder.com/800x600?text=Samosa' },
    { id: 'boulettes', category: 'aperitifs', name:{fr:'Boulettes (thon & pommes de terre)', en:'Meatballs (tuna & potato)'}, description:{fr:'',en:''}, price:1.00, image:'https://via.placeholder.com/800x600?text=Boulettes' },
    { id: 'galettes', category: 'aperitifs', name:{fr:'Galettes (poulet, légumes, fromage)', en:'Patties (chicken, veggies, cheese)'}, description:{fr:'',en:''}, price:3.00, image:'https://via.placeholder.com/800x600?text=Galettes' }
  ];

  createApp({
    setup(){
      const lang = ref(localStorage.getItem('ttbhf-lang') || 'fr');
      const mobileOpen = ref(false);
      const phone = ref('078 712 07 38');
      const year = new Date().getFullYear();
      const modalOpen = ref(false);
      const activeDish = ref({});

      function t(key){ return I18N[lang.value][key] || key; }
      function setLang(l){ lang.value = l; localStorage.setItem('ttbhf-lang', l); document.documentElement.lang = l; }

      const menu = ref(MENU);
      const popular = computed(()=>menu.value.filter(i=>i.category==='populaire'));
      const largePlates = computed(()=>menu.value.filter(i=>i.largeOptions && i.largeOptions.length));

      function openDish(item){ activeDish.value = item; modalOpen.value = true; }
      function closeModal(){ modalOpen.value = false; activeDish.value = {}; }

      return { lang, mobileOpen, phone, year, t, setLang, menu, popular, largePlates, modalOpen, activeDish, openDish, closeModal };
    }
  }).mount('#app');
})();
