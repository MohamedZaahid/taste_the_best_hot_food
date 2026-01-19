import { MENU_DATA } from '../data/menu-data.js';

const CATEGORY_LABELS = {
  indian: 'Plat Indian',
  aperitifs: 'Apéritifs',
  populaire: 'Populaire',
  boissons: 'Boissons'
};

const categoriesEl = document.getElementById('categories');
const listEl = document.getElementById('menu-list');

function uniqCategories(data){
  const set = new Set();
  data.forEach(i=>set.add(i.category));
  return Array.from(set);
}

function createCategoryButtons(){
  const cats = uniqCategories(MENU_DATA);
  cats.forEach(cat =>{
    // skip boissons if present
    if(cat === 'boissons') return;
    const btn = document.createElement('button');
    btn.className = 'cat-btn';
    btn.textContent = CATEGORY_LABELS[cat] || cat;
    btn.dataset.cat = cat;
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('#categories .cat-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      renderItems(cat);
    });
    categoriesEl.appendChild(btn);
  });
}

function renderItems(category){
  listEl.innerHTML = '';
  const items = MENU_DATA.filter(i=>i.category===category);
  if(!items.length){
    listEl.innerHTML = '<p>Aucun élément dans cette catégorie.</p>';
    return;
  }
  items.forEach(item=>{
    const a = document.createElement('a');
    a.className = 'card-link';
    a.href = `dish.html?id=${encodeURIComponent(item.id)}`;

    const card = document.createElement('article');
    card.className = 'card';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'card-image';
    const img = document.createElement('img');
    img.alt = item.name.fr || item.name.en || '';
    img.src = item.image || 'https://via.placeholder.com/400x300?text=Image';
    imgWrap.appendChild(img);

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = item.name.fr || item.name.en;

    card.appendChild(imgWrap);
    card.appendChild(title);
    a.appendChild(card);
    listEl.appendChild(a);
  });
}

// init
createCategoryButtons();
// activate default: indian if exists
const defaultCat = MENU_DATA.some(i=>i.category==='indian') ? 'indian' : (uniqCategories(MENU_DATA)[0] || '');
const defaultBtn = document.querySelector(`#categories .cat-btn[data-cat="${defaultCat}"]`);
if(defaultBtn){ defaultBtn.click(); }
