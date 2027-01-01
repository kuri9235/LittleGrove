// ===== 小工具：建立元素 =====
function make(tag, props = {}, ...children) {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children);
  return el;
}

// ===== 1. 產生世界觀卡片（有網址：點圖片開新分頁；沒網址：只顯示圖片） =====
worlds.forEach(w => {
  const img = make("img", { src: w.image, alt: w.url ? `前往${w.name}網站` : w.name });
  const picture = w.url
    ? make("a", { href: w.url, target: "_blank", rel: "noopener" }, img)
    : img;
  document.querySelector("#world-list").append(
    make("article", { className: "card" }, picture, make("h3", { textContent: w.name }), make("p", { textContent: w.intro })));
});

// ===== 2. 產生 OC 卡片 =====
const cards = ocs.map(oc => {
  const tags = make("div", { className: "tags" },
    ...Object.keys(filterGroups).map(key => make("span", { textContent: oc[key] })));
  const card = make("article", { className: "card" },
    make("img", { src: oc.image, alt: oc.name, loading: "lazy" }), tags);
  document.querySelector("#oc-list").append(card);
  return { oc, card };
});

// ===== 3. 篩選：每個分類選一個，不同分類要同時符合 =====
const selected = {};   // 例如 { race: "人類" }

function applyFilters() {
  let shown = 0;
  cards.forEach(({ oc, card }) => {
    const match = Object.entries(selected).every(([key, value]) => !value || oc[key] === value);
    card.hidden = !match;
    if (match) shown++;
  });
  document.querySelector("#count").textContent =
    shown ? `顯示 ${shown} 位角色` : "沒有符合的角色，請改選「全部」。";
}

// ===== 4. 依資料自動產生篩選按鈕 =====
Object.entries(filterGroups).forEach(([key, label]) => {
  const row = make("div", { className: "filter-row" }, make("strong", { textContent: label }));
  const values = [...new Set(ocs.map(oc => oc[key]))];
  ["", ...values].forEach(value => {
    const button = make("button", { type: "button", textContent: value || "全部" });
    button.setAttribute("aria-pressed", value === "");
    button.onclick = () => {
      selected[key] = value;
      row.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === button));
      applyFilters();
    };
    row.append(button);
  });
  document.querySelector("#filters").append(row);
});

applyFilters();

// ===== 5. 時間軸：依日期算出每段間距（事件要由早到晚排列） =====
const events = [...document.querySelectorAll(".timeline li")];
const toMonths = li => {
  const [year, month] = li.querySelector("time").dateTime.split("-").map(Number);
  return year * 12 + month;
};
events.forEach((li, i) => {
  const next = events[i + 1];
  li.style.setProperty("--gap", next ? toMonths(next) - toMonths(li) : 0);
});
