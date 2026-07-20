const translations = {
  fr: {
    brandTag: "Torrefaction artisanale",
    brandName: "Cafe Hakim",
    sales: "ventes",
    revenue: "chiffre d'affaires",
    profit: "benefice estime",
    featured: "Vedette",
    packs: "Packs",
    newSale: "Nouvelle vente",
    inventory: "Inventaire",
    dashboard: "Pilotage",
    register: "Cahier",
    cashApp: "Application de caisse",
    title: "Ventes Cafe Hakim",
    printReceipt: "Imprimer le recu",
    shopWindow: "Vitrine",
    featuredProducts: "Produits vedette",
    offers: "Offres",
    readyPacks: "Packs prets a vendre",
    receiptTag: "Recu",
    lastReceipt: "Derniere vente",
    catalog: "Catalogue",
    products: "Produits Cafe Hakim",
    searchPlaceholder: "Chercher un cafe...",
    order: "Commande",
    customerCart: "Panier client",
    customer: "Client",
    customerPlaceholder: "Nom du client",
    phone: "Telephone",
    phonePlaceholder: "Numero",
    discount: "Remise",
    delivery: "Livraison",
    subtotal: "Sous-total",
    total: "Total",
    saveSale: "Enregistrer la vente",
    management: "Gestion",
    quickInventory: "Inventaire rapide",
    dailyControl: "Controle",
    dailyDashboard: "Pilotage de la journee",
    tracking: "Suivi",
    salesRegister: "Cahier des ventes main a main",
    exportCsv: "Exporter CSV",
    clearSales: "Vider",
    colDate: "Date",
    colClient: "Client",
    colProducts: "Produit",
    colQty: "Qte",
    colSubtotal: "Prix unitaire",
    colDiscount: "Total ligne",
    colDelivery: "Livraison",
    colTotal: "Total vente",
    colProfit: "Benefice",
    sheetTotals: "Total de la journee",
    add: "Ajouter",
    stock: "unites disponibles",
    inStock: "en stock",
    roast: "Torrefaction",
    emptyCart: "Le panier est vide.",
    emptyRegister: "Aucune vente notee dans le cahier.",
    walkIn: "Client comptoir",
    saleAlert: "Ajoute au moins un produit avant d'enregistrer la vente.",
    exportAlert: "Aucune vente a exporter.",
    clearConfirm: "Vider toutes les ventes enregistrees ?",
    langButton: "العربية",
    noReceipt: "Aucune vente recente a imprimer.",
    receiptNumber: "Recu",
    unitPrice: "Prix unitaire",
    averageTicket: "Ticket moyen",
    bestSeller: "Produit le plus vendu",
    stockAlerts: "Alertes stock",
    noSalesToday: "Aucune vente aujourd'hui",
    lowStockLabel: "produit(s) a surveiller"
  },
  ar: {
    brandTag: "تحميص قهوة حرفي",
    brandName: "قهوة حكيم",
    sales: "مبيعات",
    revenue: "رقم الاعمال",
    profit: "الربح التقديري",
    featured: "مميزة",
    packs: "عروض",
    newSale: "بيع جديد",
    inventory: "المخزون",
    dashboard: "المتابعة",
    register: "الدفتر",
    cashApp: "تطبيق المبيعات",
    title: "مبيعات قهوة حكيم",
    printReceipt: "طباعة الوصل",
    shopWindow: "الواجهة",
    featuredProducts: "منتجات مميزة",
    offers: "عروض",
    readyPacks: "باقات جاهزة للبيع",
    receiptTag: "وصل",
    lastReceipt: "آخر عملية بيع",
    catalog: "القائمة",
    products: "منتجات قهوة حكيم",
    searchPlaceholder: "ابحث عن قهوة...",
    order: "الطلبية",
    customerCart: "سلة الزبون",
    customer: "الزبون",
    customerPlaceholder: "اسم الزبون",
    phone: "الهاتف",
    phonePlaceholder: "الرقم",
    discount: "التخفيض",
    delivery: "التوصيل",
    subtotal: "المجموع الفرعي",
    total: "المجموع",
    saveSale: "حفظ البيع",
    management: "التسيير",
    quickInventory: "المخزون السريع",
    dailyControl: "المراقبة",
    dailyDashboard: "متابعة اليوم",
    tracking: "المتابعة",
    salesRegister: "دفتر مبيعات يد بيد",
    exportCsv: "تصدير CSV",
    clearSales: "مسح",
    colDate: "التاريخ",
    colClient: "الزبون",
    colProducts: "المنتج",
    colQty: "الكمية",
    colSubtotal: "سعر الوحدة",
    colDiscount: "مجموع السطر",
    colDelivery: "التوصيل",
    colTotal: "مجموع البيع",
    colProfit: "الربح",
    sheetTotals: "مجموع اليوم",
    add: "اضافة",
    stock: "وحدة متوفرة",
    inStock: "في المخزون",
    roast: "التحميص",
    emptyCart: "السلة فارغة.",
    emptyRegister: "لا توجد مبيعات مكتوبة في الدفتر.",
    walkIn: "زبون المحل",
    saleAlert: "اضف منتجا واحدا على الاقل قبل حفظ البيع.",
    exportAlert: "لا توجد مبيعات للتصدير.",
    clearConfirm: "هل تريد مسح كل المبيعات المحفوظة؟",
    langButton: "Français",
    noReceipt: "لا توجد عملية بيع حديثة للطباعة.",
    receiptNumber: "وصل",
    unitPrice: "سعر الوحدة",
    averageTicket: "متوسط البيع",
    bestSeller: "المنتج الاكثر مبيعا",
    stockAlerts: "تنبيهات المخزون",
    noSalesToday: "لا توجد مبيعات اليوم",
    lowStockLabel: "منتج للمراقبة"
  }
};

const bundles = [
  {
    id: "decouverte",
    titleFr: "Pack Decouverte",
    titleAr: "باقة التجربة",
    descriptionFr: "Trois petits formats pour faire tester la gamme.",
    descriptionAr: "ثلاثة احجام صغيرة لتجربة الانواع.",
    productIds: ["arabica-250", "espresso-250", "signature-250"],
    price: 2650
  },
  {
    id: "famille",
    titleFr: "Pack Famille",
    titleAr: "باقة العائلة",
    descriptionFr: "Un format 500 g et un 250 g pour la semaine.",
    descriptionAr: "حجم 500غ مع 250غ للاسبوع.",
    productIds: ["arabica-500", "signature-250"],
    price: 2500
  },
  {
    id: "bureau",
    titleFr: "Pack Bureau",
    titleAr: "باقة المكتب",
    descriptionFr: "Un kilo d'espresso pour clients reguliers ou bureaux.",
    descriptionAr: "كيلوغرام اسبريسو للمكاتب والزبائن الدائمين.",
    productIds: ["espresso-1kg", "arabica-250"],
    price: 4000
  }
];

const products = [
  {
    id: "arabica-250",
    nameFr: "Arabica Maison",
    nameAr: "ارابيكا الدار",
    format: "250 g",
    roastFr: "Moyenne",
    roastAr: "متوسط",
    price: 850,
    cost: 540,
    stock: 28,
    featured: true,
    pitchFr: "Le classique facile a vendre pour les clients du quotidien.",
    pitchAr: "اختيار يومي سهل البيع للزبائن.",
    image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "arabica-500",
    nameFr: "Arabica Maison",
    nameAr: "ارابيكا الدار",
    format: "500 g",
    roastFr: "Moyenne",
    roastAr: "متوسط",
    price: 1600,
    cost: 1040,
    stock: 16,
    featured: false,
    pitchFr: "Format familial rentable pour les clients reguliers.",
    pitchAr: "حجم عائلي مناسب للزبائن الدائمين.",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "espresso-250",
    nameFr: "Espresso Intense",
    nameAr: "اسبريسو قوي",
    format: "250 g",
    roastFr: "Foncee",
    roastAr: "غامق",
    price: 950,
    cost: 610,
    stock: 22,
    featured: true,
    pitchFr: "Un gout fort pour attirer les amateurs d'espresso.",
    pitchAr: "نكهة قوية لعشاق الاسبريسو.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "espresso-1kg",
    nameFr: "Espresso Intense",
    nameAr: "اسبريسو قوي",
    format: "1 kg",
    roastFr: "Foncee",
    roastAr: "غامق",
    price: 3400,
    cost: 2250,
    stock: 10,
    featured: false,
    pitchFr: "Ideal pour bureaux, familles et gros consommateurs.",
    pitchAr: "مناسب للمكاتب والعائلات والاستهلاك الكبير.",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "signature-250",
    nameFr: "Melange Signature",
    nameAr: "خلطة حكيم",
    format: "250 g",
    roastFr: "Equilibree",
    roastAr: "متوازن",
    price: 1050,
    cost: 680,
    stock: 18,
    featured: true,
    pitchFr: "Le produit signature a mettre en avant au comptoir.",
    pitchAr: "خلطة خاصة تستحق الظهور في الواجهة.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "decaf-250",
    nameFr: "Decafeine Doux",
    nameAr: "قهوة بدون كافيين",
    format: "250 g",
    roastFr: "Claire",
    roastAr: "خفيف",
    price: 980,
    cost: 650,
    stock: 14,
    featured: false,
    pitchFr: "Une option douce pour elargir la clientele.",
    pitchAr: "اختيار خفيف لتوسيع قاعدة الزبائن.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=80"
  }
];

const state = {
  lang: localStorage.getItem("cafeHakimLang") || "fr",
  cart: [],
  sales: JSON.parse(localStorage.getItem("cafeHakimSales") || "[]"),
  lastSale: JSON.parse(localStorage.getItem("cafeHakimLastSale") || "null")
};

const productList = document.querySelector("#productList");
const featuredList = document.querySelector("#featuredList");
const bundleList = document.querySelector("#bundleList");
const inventoryList = document.querySelector("#inventoryList");
const insightList = document.querySelector("#insightList");
const cartItems = document.querySelector("#cartItems");
const registerBody = document.querySelector("#registerBody");
const receiptBox = document.querySelector("#receiptBox");
const searchInput = document.querySelector("#searchInput");
const customerName = document.querySelector("#customerName");
const customerPhone = document.querySelector("#customerPhone");
const discountInput = document.querySelector("#discountInput");
const deliveryInput = document.querySelector("#deliveryInput");

function t(key) {
  return translations[state.lang][key];
}

function productName(product) {
  return state.lang === "ar" ? product.nameAr : product.nameFr;
}

function roastName(product) {
  return state.lang === "ar" ? product.roastAr : product.roastFr;
}

function formatCurrency(value) {
  return `${Math.round(Number(value) || 0).toLocaleString(state.lang === "ar" ? "ar-DZ" : "fr-DZ")} DZD`;
}

function getProduct(productId) {
  return products.find((product) => product.id === productId);
}

function getNumber(input) {
  return Math.max(0, Number(input.value) || 0);
}

function calculateTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = getProduct(item.productId);
    return sum + product.price * item.quantity;
  }, 0);
  const cost = state.cart.reduce((sum, item) => {
    const product = getProduct(item.productId);
    return sum + product.cost * item.quantity;
  }, 0);
  const discount = Math.min(getNumber(discountInput), subtotal);
  const delivery = getNumber(deliveryInput);
  const total = subtotal - discount + delivery;
  return {
    subtotal,
    cost,
    discount,
    delivery,
    total,
    profit: total - cost
  };
}

function isToday(dateValue) {
  const saleDate = new Date(dateValue);
  const today = new Date();
  return (
    saleDate.getFullYear() === today.getFullYear() &&
    saleDate.getMonth() === today.getMonth() &&
    saleDate.getDate() === today.getDate()
  );
}

function getSaleLines(sales = state.sales) {
  return sales.flatMap((sale) =>
    sale.items.map((item) => ({
      sale,
      item,
      lineTotal: item.price * item.quantity,
      lineCost: (item.cost || 0) * item.quantity
    }))
  );
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelector("#languageButton").textContent = t("langButton");
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const filteredProducts = products.filter((product) =>
    `${product.nameFr} ${product.nameAr} ${product.format} ${product.roastFr} ${product.roastAr}`.toLowerCase().includes(query)
  );

  productList.innerHTML = filteredProducts
    .map(
      (product) => `
        <article class="product-card">
          <img class="product-photo" src="${product.image}" alt="${productName(product)}" loading="lazy" />
          <header>
            <div>
              <div class="product-name">${productName(product)}</div>
              <div class="product-meta">${product.format} · ${t("roast")} ${roastName(product)}</div>
            </div>
            <div class="price">${formatCurrency(product.price)}</div>
          </header>
          <div class="stock-note">${product.stock} ${t("stock")}</div>
          <button class="small-button" type="button" data-add-product="${product.id}">${t("add")}</button>
        </article>
      `
    )
    .join("");
}

function renderFeaturedProducts() {
  featuredList.innerHTML = products
    .filter((product) => product.featured)
    .map(
      (product) => `
        <article class="featured-card">
          <img src="${product.image}" alt="${productName(product)}" loading="lazy" />
          <div>
            <span class="featured-kicker">${product.format} · ${roastName(product)}</span>
            <h4>${productName(product)}</h4>
            <p>${state.lang === "ar" ? product.pitchAr : product.pitchFr}</p>
            <div class="featured-action">
              <strong>${formatCurrency(product.price)}</strong>
              <button class="small-button" type="button" data-add-product="${product.id}">${t("add")}</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderBundles() {
  bundleList.innerHTML = bundles
    .map((bundle) => {
      const bundleProducts = bundle.productIds.map(getProduct);
      const regularPrice = bundleProducts.reduce((sum, product) => sum + product.price, 0);
      const saving = Math.max(0, regularPrice - bundle.price);
      return `
        <article class="bundle-card">
          <div>
            <span class="featured-kicker">${saving > 0 ? `-${formatCurrency(saving)}` : formatCurrency(bundle.price)}</span>
            <h4>${state.lang === "ar" ? bundle.titleAr : bundle.titleFr}</h4>
            <p>${state.lang === "ar" ? bundle.descriptionAr : bundle.descriptionFr}</p>
            <small>${bundleProducts.map(productName).join(" + ")}</small>
          </div>
          <div class="bundle-action">
            <strong>${formatCurrency(bundle.price)}</strong>
            <button class="small-button" type="button" data-add-bundle="${bundle.id}">${t("add")}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderInventory() {
  inventoryList.innerHTML = products
    .map(
      (product) => `
        <div class="inventory-row">
          <div>
            <strong>${productName(product)}</strong>
            <div class="product-meta">${product.format} · ${roastName(product)} · ${formatCurrency(product.price)}</div>
          </div>
          <strong>${product.stock} ${t("inStock")}</strong>
        </div>
      `
    )
    .join("");
}

function getTodaySummary() {
  const todaySales = state.sales.filter((sale) => isToday(sale.date));
  const todayLines = getSaleLines(todaySales);
  const revenue = todaySales.reduce((sum, sale) => sum + sale.total, 0);
  const productQuantities = todayLines.reduce((items, line) => {
    const key = line.item.id;
    items[key] = (items[key] || 0) + line.item.quantity;
    return items;
  }, {});
  const bestProductId = Object.entries(productQuantities).sort((a, b) => b[1] - a[1])[0]?.[0];
  const bestProduct = bestProductId ? getProduct(bestProductId) : null;

  return {
    todaySales,
    revenue,
    averageTicket: todaySales.length ? revenue / todaySales.length : 0,
    bestProduct,
    bestQuantity: bestProductId ? productQuantities[bestProductId] : 0,
    lowStockProducts: products.filter((product) => product.stock <= 12)
  };
}

function renderInsights() {
  const summary = getTodaySummary();
  const bestSellerText = summary.bestProduct
    ? `${productName(summary.bestProduct)} · ${summary.bestQuantity}`
    : t("noSalesToday");
  const lowStockText = summary.lowStockProducts.length
    ? `${summary.lowStockProducts.length} ${t("lowStockLabel")}`
    : "OK";

  insightList.innerHTML = `
    <article class="insight-card">
      <span>${t("averageTicket")}</span>
      <strong>${formatCurrency(summary.averageTicket)}</strong>
    </article>
    <article class="insight-card">
      <span>${t("bestSeller")}</span>
      <strong>${bestSellerText}</strong>
    </article>
    <article class="insight-card">
      <span>${t("stockAlerts")}</span>
      <strong>${lowStockText}</strong>
      <small>${summary.lowStockProducts.map(productName).join(" · ")}</small>
    </article>
  `;
}

function renderCart() {
  if (state.cart.length === 0) {
    cartItems.innerHTML = `<div class="empty-state">${t("emptyCart")}</div>`;
  } else {
    cartItems.innerHTML = state.cart
      .map((item) => {
        const product = getProduct(item.productId);
        return `
          <div class="cart-row">
            <div>
              <strong>${productName(product)}</strong>
              <div class="product-meta">${product.format} · ${formatCurrency(product.price)}</div>
            </div>
            <div class="quantity-controls">
              <button type="button" data-decrease="${product.id}">-</button>
              <strong>${item.quantity}</strong>
              <button type="button" data-increase="${product.id}">+</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const totals = calculateTotals();
  document.querySelector("#subtotal").textContent = formatCurrency(totals.subtotal);
  document.querySelector("#discountTotal").textContent = formatCurrency(totals.discount);
  document.querySelector("#deliveryTotal").textContent = formatCurrency(totals.delivery);
  document.querySelector("#grandTotal").textContent = formatCurrency(totals.total);
}

function renderRegister() {
  const todaySales = state.sales.filter((sale) => isToday(sale.date));
  const allLines = getSaleLines();
  const totals = todaySales.reduce(
    (sum, sale) => ({
      quantity: sum.quantity + sale.quantity,
      subtotal: sum.subtotal + sale.subtotal,
      discount: sum.discount + sale.discount,
      delivery: sum.delivery + sale.delivery,
      revenue: sum.revenue + sale.total,
      profit: sum.profit + sale.profit
    }),
    { quantity: 0, subtotal: 0, discount: 0, delivery: 0, revenue: 0, profit: 0 }
  );

  document.querySelector("#salesCount").textContent = todaySales.length;
  document.querySelector("#dailyRevenue").textContent = formatCurrency(totals.revenue);
  document.querySelector("#dailyProfit").textContent = formatCurrency(totals.profit);
  document.querySelector("#totalQuantity").textContent = totals.quantity;
  document.querySelector("#sheetUnitPrice").textContent = "-";
  document.querySelector("#sheetLineTotal").textContent = formatCurrency(totals.subtotal);
  document.querySelector("#sheetDelivery").textContent = formatCurrency(totals.delivery);
  document.querySelector("#sheetRevenue").textContent = formatCurrency(totals.revenue);
  document.querySelector("#sheetProfit").textContent = formatCurrency(totals.profit);

  if (allLines.length === 0) {
    registerBody.innerHTML = `<tr><td colspan="9" class="empty-cell">${t("emptyRegister")}</td></tr>`;
    return;
  }

  registerBody.innerHTML = allLines
    .slice()
    .reverse()
    .map(
      ({ sale, item, lineTotal, lineCost }) => `
        <tr>
          <td>${new Date(sale.date).toLocaleString(state.lang === "ar" ? "ar-DZ" : "fr-DZ")}</td>
          <td>${sale.customer || t("walkIn")}</td>
          <td>${state.lang === "ar" ? item.nameAr || item.name : item.name} ${item.format}</td>
          <td>${item.quantity}</td>
          <td>${formatCurrency(item.price)}</td>
          <td>${formatCurrency(lineTotal)}</td>
          <td>${formatCurrency(sale.delivery)}</td>
          <td>${formatCurrency(sale.total)}</td>
          <td>${formatCurrency(lineTotal - lineCost)}</td>
        </tr>
      `
    )
    .join("");
}

function renderReceipt() {
  const sale = state.lastSale;
  if (!sale) {
    receiptBox.innerHTML = `<div class="empty-state">${t("noReceipt")}</div>`;
    return;
  }

  receiptBox.innerHTML = `
    <div class="receipt-head">
      <div>
        <strong>Cafe Hakim</strong>
        <span>${t("brandTag")}</span>
      </div>
      <div>
        <strong>${t("receiptNumber")} ${sale.id}</strong>
        <span>${new Date(sale.date).toLocaleString(state.lang === "ar" ? "ar-DZ" : "fr-DZ")}</span>
      </div>
    </div>
    <div class="receipt-customer">
      <span>${t("customer")}: ${sale.customer || t("walkIn")}</span>
      <span>${t("phone")}: ${sale.phone || "-"}</span>
    </div>
    <table class="receipt-table">
      <thead>
        <tr>
          <th>${t("colProducts")}</th>
          <th>${t("colQty")}</th>
          <th>${t("unitPrice")}</th>
          <th>${t("total")}</th>
        </tr>
      </thead>
      <tbody>
        ${sale.items
          .map(
            (item) => `
              <tr>
                <td>${state.lang === "ar" ? item.nameAr || item.name : item.name} ${item.format}</td>
                <td>${item.quantity}</td>
                <td>${formatCurrency(item.price)}</td>
                <td>${formatCurrency(item.price * item.quantity)}</td>
              </tr>
            `
          )
          .join("")}
      </tbody>
    </table>
    <div class="receipt-total">
      <span>${t("discount")}: ${formatCurrency(sale.discount)}</span>
      <span>${t("delivery")}: ${formatCurrency(sale.delivery)}</span>
      <strong>${t("total")}: ${formatCurrency(sale.total)}</strong>
    </div>
  `;
}

function addToCart(productId) {
  const product = getProduct(productId);
  const existingItem = state.cart.find((item) => item.productId === productId);

  if (existingItem) {
    existingItem.quantity = Math.min(existingItem.quantity + 1, product.stock);
  } else {
    state.cart.push({ productId, quantity: 1 });
  }

  renderCart();
}

function addBundleToCart(bundleId) {
  const bundle = bundles.find((item) => item.id === bundleId);
  if (!bundle) return;

  const regularPrice = bundle.productIds.reduce((sum, productId) => sum + getProduct(productId).price, 0);
  bundle.productIds.forEach(addToCart);
  const currentDiscount = getNumber(discountInput);
  discountInput.value = String(currentDiscount + Math.max(0, regularPrice - bundle.price));
  renderCart();
}

function changeQuantity(productId, direction) {
  const item = state.cart.find((cartItem) => cartItem.productId === productId);
  const product = getProduct(productId);
  if (!item) return;

  item.quantity += direction;
  if (item.quantity > product.stock) item.quantity = product.stock;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((cartItem) => cartItem.productId !== productId);
  }

  renderCart();
}

function saveSale() {
  if (state.cart.length === 0) {
    alert(t("saleAlert"));
    return;
  }

  const totals = calculateTotals();
  const saleItems = state.cart.map((item) => {
    const product = getProduct(item.productId);
    return {
      id: product.id,
      name: product.nameFr,
      nameAr: product.nameAr,
      format: product.format,
      price: product.price,
      cost: product.cost,
      quantity: item.quantity
    };
  });

  const sale = {
    id: `CH-${Date.now()}`,
    date: new Date().toISOString(),
    customer: customerName.value.trim(),
    phone: customerPhone.value.trim(),
    items: saleItems,
    quantity: saleItems.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: totals.subtotal,
    discount: totals.discount,
    delivery: totals.delivery,
    total: totals.total,
    profit: totals.profit
  };

  state.sales.push(sale);
  state.lastSale = sale;
  localStorage.setItem("cafeHakimSales", JSON.stringify(state.sales));
  localStorage.setItem("cafeHakimLastSale", JSON.stringify(state.lastSale));
  state.cart = [];
  customerName.value = "";
  customerPhone.value = "";
  discountInput.value = "0";
  deliveryInput.value = "0";
  renderCart();
  renderRegister();
  renderReceipt();
  renderInsights();
}

function exportSales() {
  if (state.sales.length === 0) {
    alert(t("exportAlert"));
    return;
  }

  const separator = ";";
  const rows = [
    ["Date", "Client", "Telephone", "Produit", "Quantite", "Prix unitaire (DZD)", "Total ligne (DZD)", "Livraison vente (DZD)", "Total vente (DZD)", "Benefice ligne (DZD)"],
    ...getSaleLines().map(({ sale, item, lineTotal, lineCost }) => [
      new Date(sale.date).toLocaleString("fr-DZ"),
      sale.customer || "Client comptoir",
      sale.phone,
      `${item.name} ${item.format}`,
      item.quantity,
      item.price,
      lineTotal,
      sale.delivery,
      sale.total,
      lineTotal - lineCost
    ])
  ];

  const csv = `sep=${separator}\n${rows
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(separator))
    .join("\n")}`;
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `registre-cafe-hakim-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function clearSales() {
  if (!confirm(t("clearConfirm"))) return;
  state.sales = [];
  localStorage.setItem("cafeHakimSales", JSON.stringify(state.sales));
  renderRegister();
  renderInsights();
}

function renderAll() {
  applyLanguage();
  renderFeaturedProducts();
  renderBundles();
  renderProducts();
  renderInventory();
  renderCart();
  renderRegister();
  renderReceipt();
  renderInsights();
}

productList.addEventListener("click", (event) => {
  const productId = event.target.dataset.addProduct;
  if (productId) addToCart(productId);
});

featuredList.addEventListener("click", (event) => {
  const productId = event.target.dataset.addProduct;
  if (productId) addToCart(productId);
});

bundleList.addEventListener("click", (event) => {
  const bundleId = event.target.dataset.addBundle;
  if (bundleId) addBundleToCart(bundleId);
});

cartItems.addEventListener("click", (event) => {
  if (event.target.dataset.increase) changeQuantity(event.target.dataset.increase, 1);
  if (event.target.dataset.decrease) changeQuantity(event.target.dataset.decrease, -1);
});

searchInput.addEventListener("input", renderProducts);
discountInput.addEventListener("input", renderCart);
deliveryInput.addEventListener("input", renderCart);
document.querySelector("#clearCartButton").addEventListener("click", () => {
  state.cart = [];
  renderCart();
});
document.querySelector("#languageButton").addEventListener("click", () => {
  state.lang = state.lang === "fr" ? "ar" : "fr";
  localStorage.setItem("cafeHakimLang", state.lang);
  renderAll();
});
document.querySelector("#saveSaleButton").addEventListener("click", saveSale);
document.querySelector("#exportButton").addEventListener("click", exportSales);
document.querySelector("#clearSalesButton").addEventListener("click", clearSales);
document.querySelector("#printButton").addEventListener("click", () => window.print());

renderAll();
