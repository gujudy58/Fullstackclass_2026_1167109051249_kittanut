(() => {
  const categories = ["ชุดสังฆทาน", "ชุดไทยธรรม", "ของใช้พระสงฆ์"];
  // สินค้าและราคาตัวอย่าง แก้ได้ตามต้องการ
  const samples = [
    { id: 1, name: "ชุดสังฆทานมาตรฐาน", category: categories[0], price: 299 },
    { id: 2, name: "ชุดไทยธรรมถวายพระ", category: categories[1], price: 459 },
    { id: 3, name: "ผ้าอาบน้ำฝน", category: categories[2], price: 180 },
  ];

  const load = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch { return fallback; }
  };
  const save = () => {
    try {
      localStorage.setItem("shop-products", JSON.stringify(products));
      localStorage.setItem("shop-cart", JSON.stringify(cart));
    } catch { /* บันทึกไม่ได้ ก็ยังใช้งานหน้าเว็บต่อได้ */ }
  };

  let products = load("shop-products", samples);
  let cart = load("shop-cart", {}); // { รหัสสินค้า: จำนวน }

  const $ = (id) => document.getElementById(id);
  const baht = (n) => n.toLocaleString("th-TH", { style: "currency", currency: "THB" });
  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  $("categoryFilter").add(new Option("ทั้งหมด", ""));
  categories.forEach((c) => {
    $("categoryFilter").add(new Option(c, c));
    $("categorySelect").add(new Option(c, c));
  });

  function renderProducts() {
    const selected = $("categoryFilter").value;
    const shown = products.filter((p) => !selected || p.category === selected);
    const cards = shown.map((p) => {
      const card = el("article", "", "project-card");
      const button = el("button", "Add to cart", "shop-btn");
      button.type = "button";
      button.addEventListener("click", () => changeQty(p.id, 1));
      card.append(el("h3", p.name), el("p", p.category), el("div", baht(p.price), "price"), button);
      return card;
    });
    $("productList").replaceChildren(...(cards.length ? cards : [el("p", "ยังไม่มีสินค้าในประเภทนี้")]));
  }

  function renderCart() {
    let total = 0;
    const rows = products.filter((p) => cart[p.id]).map((p) => {
      const sum = p.price * cart[p.id];
      total += sum;
      const row = el("li", "");
      const right = el("span", baht(sum));
      const remove = el("button", "ลบ 1");
      remove.type = "button";
      remove.addEventListener("click", () => changeQty(p.id, -1));
      right.append(remove);
      row.append(el("span", `${p.name} × ${cart[p.id]}`), right);
      return row;
    });
    $("cartList").replaceChildren(...(rows.length ? rows : [el("li", "ยังไม่มีสินค้าในตะกร้า")]));
    $("cartTotal").textContent = baht(total);
  }

  function changeQty(id, step) {
    cart[id] = (cart[id] || 0) + step;
    if (cart[id] <= 0) delete cart[id];
    save();
    renderCart();
  }

  $("productForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const name = data.get("name").trim();
    const price = Number(data.get("price"));
    if (!name || !(price > 0)) return;
    products.push({ id: Date.now(), name, category: data.get("category"), price });
    save();
    form.reset();
    $("categoryFilter").value = "";
    renderProducts();
  });

  $("categoryFilter").addEventListener("change", renderProducts);
  renderProducts();
  renderCart();
})();