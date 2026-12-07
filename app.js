const menuItems = {
    wraps: [
        {
            id: 'wrap-chicken-shish',
            name: 'Chicken shish wrap',
            price: 7.00,
            description: 'Chargrilled marinated chicken skewers wrapped warm with fresh salad and homemade sauces.',
            image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'wrap-chicken-shawarma',
            name: 'Chicken shawarma wrap',
            price: 7.00,
            description: 'Tender spiced rotisserie chicken shawarma served with fresh salad and homemade sauces.',
            image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'wrap-lamb-kofta',
            name: 'Lamb kofta wrap',
            price: 7.00,
            description: 'Seasoned grilled lamb kofta served with fresh salad and homemade sauces.',
            image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'wrap-halloumi',
            name: 'Halloumi wrap',
            price: 5.00,
            description: 'Golden griddled halloumi cheese wrapped with fresh salad and homemade sauces.',
            image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'wrap-mix',
            name: 'Mix wrap',
            price: 8.00,
            description: 'Combination of grilled meats & halloumi served with fresh salad and homemade sauces.',
            image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80'
        }
    ],
    boxes: [
        {
            id: 'box-chicken-shish',
            name: 'Chicken shish box',
            price: 8.00,
            description: 'Grilled chicken shish served with your choice of rice or couscous, fresh salad and homemade sauces.',
            image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'box-chicken-shawarma',
            name: 'Chicken shawarma box',
            price: 8.00,
            description: 'Sliced chicken shawarma served with your choice of rice or couscous, fresh salad and homemade sauces.',
            image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'box-lamb-kofta',
            name: 'Lamb kofta box',
            price: 8.00,
            description: 'Spiced lamb kofta served with your choice of rice or couscous, fresh salad and homemade sauces.',
            image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'box-halloumi',
            name: 'Halloumi box',
            price: 7.00,
            description: 'Chargrilled halloumi served with your choice of rice or couscous, fresh salad and homemade sauces.',
            image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'box-mix',
            name: 'Mix box',
            price: 9.00,
            description: 'Generous mix box served with your choice of rice or couscous, fresh salad and homemade sauces.',
            image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'box-moroccan-veg-tajine',
            name: 'Moroccan vegetable Tajine box',
            price: 6.50,
            description: 'Slow-cooked Moroccan vegetable tajine served with your choice of rice or couscous, fresh salad and homemade sauces.',
            image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80'
        }
    ],
    extras: [
        {
            id: 'extra-halloumi',
            name: 'Extras Halloumi',
            price: 1.00,
            description: 'Extra portion of grilled halloumi.',
            image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'drink-coca-cola',
            name: 'Soft drink — Coca-Cola',
            price: 1.00,
            description: 'Chilled can of Coca-Cola.',
            image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'drink-fanta',
            name: 'Soft drink — Fanta',
            price: 1.00,
            description: 'Chilled can of Fanta.',
            image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 'drink-sprite',
            name: 'Soft drink — Sprite',
            price: 1.00,
            description: 'Chilled can of Sprite.',
            image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=600&q=80'
        }
    ]
};

let cart = JSON.parse(localStorage.getItem('lm_streetfood_cart') || '[]');

function saveCart() {
    localStorage.setItem('lm_streetfood_cart', JSON.stringify(cart));
}

function renderWraps(targetId = 'wrapsGrid') {
    const wrapsEl = document.getElementById(targetId);
    if (!wrapsEl) return;
    wrapsEl.innerHTML = menuItems.wraps.map(item => `
        <article class="bg-white rounded-2xl border border-stone-200 shadow-xs hover:shadow-md transition overflow-hidden flex flex-col justify-between">
            <div>
                <div class="h-48 bg-stone-100 overflow-hidden relative">
                    <img src="${item.image}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition duration-300">
                    <span class="absolute top-3 right-3 bg-med-950/90 text-spice-400 font-extrabold text-sm px-3 py-1 rounded-full shadow">
                        £${item.price.toFixed(2)}
                    </span>
                </div>
                <div class="p-5">
                    <h3 class="font-bold text-lg text-stone-900">${item.name}</h3>
                    <p class="text-xs text-stone-600 mt-1.5 leading-relaxed">${item.description}</p>
                    <div class="mt-3.5">
                        <label for="sauce-${item.id}" class="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">Homemade Sauce</label>
                        <select id="sauce-${item.id}" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-med-600">
                            <option value="Garlic & Chilli">Garlic &amp; Chilli</option>
                            <option value="Tahini & Lemon">Tahini &amp; Lemon</option>
                            <option value="House Mixed Sauce">House Mixed Sauce</option>
                        </select>
                    </div>
                </div>
            </div>
            <div class="px-5 pb-5">
                <button type="button" onclick="addWrapToCart('${item.id}')" class="w-full bg-med-700 hover:bg-med-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer">
                    <i class="fa-solid fa-plus"></i>
                    <span>Add to Order — £${item.price.toFixed(2)}</span>
                </button>
            </div>
        </article>
    `).join('');
}

function renderBoxes(targetId = 'boxesGrid') {
    const boxesEl = document.getElementById(targetId);
    if (!boxesEl) return;
    boxesEl.innerHTML = menuItems.boxes.map(item => `
        <article class="bg-white rounded-2xl border border-stone-200 shadow-xs hover:shadow-md transition overflow-hidden flex flex-col justify-between">
            <div>
                <div class="h-48 bg-stone-100 overflow-hidden relative">
                    <img src="${item.image}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition duration-300">
                    <span class="absolute top-3 right-3 bg-med-950/90 text-spice-400 font-extrabold text-sm px-3 py-1 rounded-full shadow">
                        £${item.price.toFixed(2)}
                    </span>
                </div>
                <div class="p-5">
                    <h3 class="font-bold text-lg text-stone-900">${item.name}</h3>
                    <p class="text-xs text-stone-600 mt-1.5 leading-relaxed">${item.description}</p>
                    <div class="grid grid-cols-2 gap-2.5 mt-3.5">
                        <div>
                            <label for="base-${item.id}" class="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">Base</label>
                            <select id="base-${item.id}" class="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-med-600">
                                <option value="Rice">Rice</option>
                                <option value="Couscous">Couscous</option>
                            </select>
                        </div>
                        <div>
                            <label for="sauce-${item.id}" class="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">Sauce</label>
                            <select id="sauce-${item.id}" class="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-med-600">
                                <option value="Garlic & Chilli">Garlic &amp; Chilli</option>
                                <option value="Tahini & Lemon">Tahini &amp; Lemon</option>
                                <option value="House Mixed Sauce">House Mixed Sauce</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
            <div class="px-5 pb-5">
                <button type="button" onclick="addBoxToCart('${item.id}')" class="w-full bg-med-700 hover:bg-med-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer">
                    <i class="fa-solid fa-plus"></i>
                    <span>Add to Order — £${item.price.toFixed(2)}</span>
                </button>
            </div>
        </article>
    `).join('');
}

function renderExtras(targetId = 'extrasGrid') {
    const extrasEl = document.getElementById(targetId);
    if (!extrasEl) return;
    extrasEl.innerHTML = menuItems.extras.map(item => `
        <article class="bg-white rounded-2xl border border-stone-200 shadow-xs hover:shadow-md transition overflow-hidden flex flex-col justify-between">
            <div>
                <div class="h-36 bg-stone-100 overflow-hidden relative">
                    <img src="${item.image}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition duration-300">
                    <span class="absolute top-3 right-3 bg-spice-400 text-med-950 font-extrabold text-xs px-2.5 py-1 rounded-full shadow">
                        £${item.price.toFixed(2)}
                    </span>
                </div>
                <div class="p-4">
                    <h3 class="font-bold text-base text-stone-900">${item.name}</h3>
                    <p class="text-xs text-stone-600 mt-1">${item.description}</p>
                </div>
            </div>
            <div class="px-4 pb-4">
                <button type="button" onclick="addExtraToCart('${item.id}')" class="w-full bg-med-800 hover:bg-med-900 text-white font-bold py-2 px-3 rounded-xl text-xs transition flex items-center justify-center gap-1.5 cursor-pointer">
                    <i class="fa-solid fa-plus"></i>
                    <span>Add (£${item.price.toFixed(2)})</span>
                </button>
            </div>
        </article>
    `).join('');
}

function addWrapToCart(id) {
    const item = menuItems.wraps.find(w => w.id === id);
    const sauce = document.getElementById(`sauce-${id}`).value;
    addToCart(`${item.id}-${sauce}`, item.name, item.price, `Fresh salad & ${sauce}`);
}

function addBoxToCart(id) {
    const item = menuItems.boxes.find(b => b.id === id);
    const base = document.getElementById(`base-${id}`).value;
    const sauce = document.getElementById(`sauce-${id}`).value;
    addToCart(`${item.id}-${base}-${sauce}`, item.name, item.price, `${base}, fresh salad & ${sauce}`);
}

function addExtraToCart(id) {
    const item = menuItems.extras.find(e => e.id === id);
    addToCart(item.id, item.name, item.price, item.description);
}

function addToCart(key, name, price, optionText) {
    const existing = cart.find(c => c.key === key);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ key, name, price, optionText, qty: 1 });
    }
    saveCart();
    updateCartUI();
    document.getElementById('cartDrawer')?.classList.remove('hidden');
}

function changeQty(key, delta) {
    const item = cart.find(c => c.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(c => c.key !== key);
    }
    saveCart();
    updateCartUI();
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

    const countEl = document.getElementById('headerCartCount');
    const totalHeaderEl = document.getElementById('headerCartTotal');
    const totalDrawerEl = document.getElementById('cartTotalAmount');
    const modalTotalEl = document.getElementById('modalOrderTotal');
    const checkoutBtn = document.getElementById('checkoutOpenBtn');

    if (countEl) countEl.innerText = totalCount;
    if (totalHeaderEl) totalHeaderEl.innerText = `£${totalPrice.toFixed(2)}`;
    if (totalDrawerEl) totalDrawerEl.innerText = `£${totalPrice.toFixed(2)}`;
    if (modalTotalEl) modalTotalEl.innerText = `£${totalPrice.toFixed(2)}`;
    if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;

    const container = document.getElementById('cartItems');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-14 text-stone-400">
                <i class="fa-solid fa-bag-shopping text-4xl mb-3"></i>
                <p class="text-sm font-semibold text-stone-600">Your order bag is empty</p>
                <p class="text-xs mt-1">Select a wrap, box, extra halloumi, or soft drink to begin.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="p-3.5 bg-stone-50 border border-stone-200 rounded-2xl flex items-center justify-between gap-3">
            <div class="min-w-0">
                <h4 class="font-bold text-sm text-stone-900 truncate">${item.name}</h4>
                <p class="text-[11px] text-med-700 font-medium">${item.optionText}</p>
                <p class="text-xs font-bold text-stone-700 mt-1">£${(item.price * item.qty).toFixed(2)}</p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
                <button type="button" onclick="changeQty('${item.key}', -1)" aria-label="Decrease quantity" class="w-7 h-7 rounded-lg bg-white border border-stone-300 text-xs font-bold hover:bg-stone-100 cursor-pointer">-</button>
                <span class="text-xs font-extrabold w-4 text-center">${item.qty}</span>
                <button type="button" onclick="changeQty('${item.key}', 1)" aria-label="Increase quantity" class="w-7 h-7 rounded-lg bg-white border border-stone-300 text-xs font-bold hover:bg-stone-100 cursor-pointer">+</button>
            </div>
        </div>
    `).join('');
}

function toggleCart() {
    document.getElementById('cartDrawer')?.classList.toggle('hidden');
}

function openOrderModal() {
    if (cart.length === 0) return;
    document.getElementById('cartDrawer')?.classList.add('hidden');
    document.getElementById('orderConfirmation')?.classList.add('hidden');
    document.getElementById('orderModal')?.classList.remove('hidden');
}

function toggleOrderModal() {
    document.getElementById('orderModal')?.classList.toggle('hidden');
}

function submitOrder(e) {
    e.preventDefault();
    const name = document.getElementById('customerName').value.trim();
    const time = document.getElementById('pickupTime').value.trim();
    const summary = cart.map(i => `${i.qty}x ${i.name} (${i.optionText})`).join(', ');
    const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0).toFixed(2);

    document.getElementById('confirmationDetails').innerText =
        `Thank you, ${name}. Your request (${summary} — Total £${total}) has been recorded for collection around ${time} at Plot 4, Sclater Street Market, E1 6GY.`;
    document.getElementById('orderConfirmation').classList.remove('hidden');

    cart = [];
    saveCart();
    updateCartUI();
}

window.addEventListener('DOMContentLoaded', () => {
    renderWraps();
    renderBoxes();
    renderExtras();
    updateCartUI();
});