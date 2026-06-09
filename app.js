const products = [
  {
    image: "assets/products/camera.jpg",
    title: "索尼 ZV-1 vlog 套装",
    price: 2680,
    originalPrice: 3199,
    budget: "mid",
    match: 96,
    trust: 92,
    deal: 84,
    seller: "数码达人小李",
    location: "杭州",
    time: "2 小时前",
    wanted: 23,
    flag: "急售",
    tags: ["带镜头", "轻便", "同城可验"],
    reason: "命中 vlog、新手、轻便和预算要求，配件完整，适合快速成交。",
  },
  {
    image: "assets/products/earbuds.jpg",
    title: "AirPods Pro 二代",
    price: 899,
    originalPrice: 1099,
    budget: "low",
    match: 82,
    trust: 78,
    deal: 91,
    seller: "耳机收纳控",
    location: "上海",
    time: "18 分钟前",
    wanted: 41,
    flag: "降价",
    tags: ["序列号可查", "耳机", "急出"],
    reason: "价格低、成交快，但耳机品类存在翻新风险，建议验序列号。",
  },
  {
    image: "assets/products/phone.jpg",
    title: "iPhone 14 256G",
    price: 3180,
    originalPrice: 3599,
    budget: "high",
    match: 76,
    trust: 88,
    deal: 79,
    seller: "阿橙闲置",
    location: "南京",
    time: "昨天",
    wanted: 32,
    flag: "验机",
    tags: ["电池 88%", "无拆修", "平台验机"],
    reason: "可信度较高，适合重视验机报告的买家。",
  },
  {
    image: "assets/products/sneakers.jpg",
    title: "New Balance 2002R",
    price: 520,
    originalPrice: 699,
    budget: "low",
    match: 69,
    trust: 74,
    deal: 86,
    seller: "球鞋小周",
    location: "成都",
    time: "5 小时前",
    wanted: 16,
    flag: "可小刀",
    tags: ["鞋标清晰", "轻微磨损", "可小刀"],
    reason: "价格友好，适合快速成交，但需补充鞋标细节图。",
  },
  {
    image: "assets/products/bag.jpg",
    title: "中古托特包",
    price: 2380,
    originalPrice: 2880,
    budget: "mid",
    match: 72,
    trust: 66,
    deal: 70,
    seller: "中古买手 Mia",
    location: "广州",
    time: "3 小时前",
    wanted: 28,
    flag: "需复核",
    tags: ["需复核", "五金细节", "带防尘袋"],
    reason: "高价值非标品，AI 建议先进入专家复核再交易。",
  },
  {
    image: "assets/products/laptop.jpg",
    title: "MacBook Air M1",
    price: 2999,
    originalPrice: 3499,
    budget: "mid",
    match: 87,
    trust: 90,
    deal: 82,
    seller: "考研上岸出闲置",
    location: "武汉",
    time: "1 小时前",
    wanted: 37,
    flag: "保值",
    tags: ["电池健康 91%", "原装充电器", "学习办公"],
    reason: "预算边缘但保值率高，适合学习办公场景。",
  },
];

function fallbackImage(title) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 520">
      <rect width="720" height="520" fill="#ecfdf3"/>
      <circle cx="590" cy="90" r="88" fill="#bbf7d0"/>
      <rect x="120" y="150" width="480" height="220" rx="32" fill="#ffffff" stroke="#86efac" stroke-width="4"/>
      <text x="360" y="285" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="700" fill="#166534">${title}</text>
    </svg>
  `)}`;
}

const basePrices = {
  camera: 3150,
  phone: 3500,
  luxury: 4200,
  sneaker: 1200,
};

const categoryNames = {
  camera: "相机 / 摄影",
  phone: "手机 / 数码",
  luxury: "包袋 / 奢侈品",
  sneaker: "潮鞋 / 潮玩",
};

const productGrid = document.getElementById("product-grid");
const budgetFilter = document.getElementById("budget-filter");
const intentFilter = document.getElementById("intent-filter");
const intentCard = document.getElementById("intent-card");
const refreshFeed = document.getElementById("refresh-feed");
const topSearch = document.getElementById("top-search");

function sortProducts(items, intent) {
  return [...items].sort((a, b) => b[intent] - a[intent]);
}

function renderProducts() {
  const budget = budgetFilter.value;
  const intent = intentFilter.value;
  const filtered = products.filter((item) => budget === "all" || item.budget === budget);
  const sorted = sortProducts(filtered, intent);
  const label = {
    match: "匹配",
    trust: "可信",
    deal: "成交",
  }[intent];

  if (!sorted.length) {
    productGrid.innerHTML = `
      <article class="empty-state">
        <b>这个预算范围暂无匹配商品</b>
        <p>可以放宽预算，或改用“匹配度优先”看看相近商品。</p>
      </article>
    `;
    return;
  }

  productGrid.innerHTML = sorted.map((item) => {
    const discount = Math.round((1 - item.price / item.originalPrice) * 100);
    return `
      <article class="product-card">
        <div class="product-visual">
          <img src="${item.image}" alt="${item.title}" loading="lazy" onload="this.closest('.product-visual').classList.add('loaded')" onerror="this.src='${fallbackImage(item.title)}'; this.closest('.product-visual').classList.add('loaded')">
          <span class="corner-flag">${item.flag}</span>
          <button class="wishlist-btn" type="button" aria-label="收藏 ${item.title}">♥</button>
        </div>
        <div class="product-body">
          <div class="price-row">
            <strong class="price">¥${item.price.toLocaleString("zh-CN")}</strong>
            <span class="origin">¥${item.originalPrice.toLocaleString("zh-CN")}</span>
            <span class="discount">-${discount}%</span>
          </div>
          <h3>${item.title}</h3>
          <p class="ai-line">AI 推荐：${item.match}% 匹配 · ${item.trust}% 可信</p>
          <p>${item.reason}</p>
          <div class="badge-row">
            ${item.tags.map((tag, index) => `<span class="badge ${index === 0 ? "trust" : ""}">${tag}</span>`).join("")}
          </div>
          <div class="seller-row">
            <span>${item.seller}</span>
            <span>${item.location}</span>
            <span>${item.time}</span>
            <span>想要 ${item.wanted}</span>
          </div>
          <small>${label}优先排序 · ${item[intent]}%</small>
        </div>
      </article>
    `;
  }).join("");

  intentCard.innerHTML = `
    <b>AI 理解</b>
    <span>排序目标 = ${label}优先；预算 = ${budgetFilter.options[budgetFilter.selectedIndex].text}</span>
  `;

  document.querySelectorAll(".wishlist-btn").forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
    });
  });
}

function runSearch(event) {
  event.preventDefault();
  document.getElementById("feed").scrollIntoView({ behavior: "smooth", block: "start" });
  intentFilter.value = "match";
  renderProducts();
}

budgetFilter.addEventListener("input", renderProducts);
intentFilter.addEventListener("input", renderProducts);
refreshFeed.addEventListener("click", renderProducts);
topSearch.addEventListener("submit", runSearch);

const listingForm = document.getElementById("listing-form");
const aiOutput = document.getElementById("ai-output");
const conditionLabel = document.getElementById("condition-label");
const uploadInput = document.getElementById("upload-input");
const uploadZone = document.querySelector(".upload-zone");
const uploadMain = document.getElementById("upload-main");
const uploadPreviews = document.getElementById("upload-previews");
let uploadedPreviewCount = 2;

function updateUploadState() {
  uploadMain.querySelector("b").textContent = uploadedPreviewCount > 0
    ? `已上传 ${uploadedPreviewCount} 张图片，AI 正在识别细节`
    : "拖拽或点击上传商品图片";
  document.querySelector(".steps span:first-child")?.classList.toggle("done", uploadedPreviewCount > 0);
}

function appendAddMoreButton() {
  const addMore = document.createElement("label");
  addMore.setAttribute("for", "upload-input");
  addMore.textContent = "+";
  uploadPreviews.appendChild(addMore);
}

function renderUploadedFiles(files) {
  const images = [...files].filter((file) => file.type.startsWith("image/")).slice(0, 9);
  if (!images.length) return;

  uploadPreviews.innerHTML = "";
  images.forEach((file, index) => {
    const wrapper = document.createElement("span");
    wrapper.className = "preview-item";
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    img.alt = `上传预览 ${index + 1}`;
    img.onload = () => URL.revokeObjectURL(img.src);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `删除上传预览 ${index + 1}`);
    remove.addEventListener("click", () => {
      wrapper.remove();
      uploadedPreviewCount = Math.max(0, uploadPreviews.querySelectorAll(".preview-item").length);
      updateUploadState();
      if (!uploadPreviews.querySelector("label")) appendAddMoreButton();
      updateSellerStudio();
    });
    wrapper.append(img, remove);
    uploadPreviews.appendChild(wrapper);
  });

  appendAddMoreButton();
  uploadedPreviewCount = images.length;
  updateUploadState();

  const detailCheckbox = listingForm.querySelector('input[name="detail"]');
  if (detailCheckbox) detailCheckbox.checked = true;
  updateSellerStudio();
}

uploadInput.addEventListener("change", () => {
  renderUploadedFiles(uploadInput.files);
});

["dragenter", "dragover"].forEach((eventName) => {
  uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.add("dragging");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.remove("dragging");
  });
});

uploadZone.addEventListener("drop", (event) => {
  renderUploadedFiles(event.dataTransfer.files);
});

function updateSellerStudio() {
  const form = new FormData(listingForm);
  const category = form.get("category");
  const condition = Number(form.get("condition"));
  const accessory = Number(form.get("accessory"));
  const urgent = form.get("urgent");
  const proof = form.get("proof");
  const detail = form.get("detail");
  const desc = String(form.get("desc") || "");

  const base = basePrices[category];
  const conditionFactor = 0.56 + condition / 210;
  const urgencyFactor = urgent ? 0.94 : 1;
  const center = Math.round(base * conditionFactor * accessory * urgencyFactor / 10) * 10;
  const fast = Math.round(center * 0.92 / 10) * 10;
  const balanced = Math.round(center / 10) * 10;
  const high = Math.round(center * 1.08 / 10) * 10;

  let riskScore = category === "luxury" ? 52 : category === "phone" ? 36 : category === "sneaker" ? 42 : 24;
  if (!proof) riskScore += 18;
  if (!detail) riskScore += 14;
  if (urgent) riskScore += 6;

  const riskClass = riskScore >= 68 ? "risk-high" : riskScore >= 48 ? "risk-mid" : "risk-low";
  const riskText = riskScore >= 68 ? "高风险，建议专家复核" : riskScore >= 48 ? "中风险，需补充材料" : "低风险，可普通发布";
  const descHint = desc.includes("划痕") ? "文案应主动说明轻微划痕，并补充近距离细节图。" : "文案可突出成色、配件和使用频率。";
  const buyerCount = category === "camera" ? 12 : category === "phone" ? 28 : category === "luxury" ? 9 : 16;

  conditionLabel.textContent = `${condition} 新`;
  const filled = desc.trim().length > 10;
  document.querySelector(".steps span:nth-child(2)")?.classList.toggle("done", filled);
  document.querySelector(".steps span:last-child")?.classList.remove("done");

  aiOutput.innerHTML = `
    <div class="output-card price-output">
      <span>AI 建议售价</span>
      <div class="price-range">¥${fast.toLocaleString("zh-CN")} - ${high.toLocaleString("zh-CN")}</div>
      <div class="price-tabs">
        <b>快出 ¥${fast.toLocaleString("zh-CN")}</b>
        <b class="recommended">均衡 ¥${balanced.toLocaleString("zh-CN")}</b>
        <b>保守 ¥${high.toLocaleString("zh-CN")}</b>
      </div>
      <p>${categoryNames[category]}估价已结合成色、配件完整度和是否急售。</p>
    </div>
    <div class="output-card ${riskClass}">
      <strong>验真/风控结论</strong>
      <p>${riskText}。${proof ? "凭证信息完整，" : "缺少凭证，"}${detail ? "关键图已上传。" : "需要补充细节图。"}</p>
    </div>
    <div class="output-card">
      <strong>AI 生成发布文案</strong>
      <p>个人闲置 ${categoryNames[category]}，${condition} 新，主要配件齐全。${descHint} 支持平台担保交易，欢迎理性沟通。</p>
      <button class="copy-button" type="button" data-copy="个人闲置 ${categoryNames[category]}，${condition} 新，主要配件齐全。${descHint} 支持平台担保交易，欢迎理性沟通。">复制文案</button>
    </div>
    <div class="output-card">
      <strong>预计匹配 ${buyerCount} 位潜在买家</strong>
      <div class="mini-bars" aria-label="买家匹配构成">
        <span style="--w: 88%">预算匹配</span>
        <span style="--w: 72%">品类兴趣</span>
        <span style="--w: 64%">接受验货</span>
      </div>
      <p>优先推荐给预算相近、最近浏览同类商品、接受平台验货的买家。</p>
    </div>
    <button class="publish-button" type="button">一键发布到市集</button>
  `;

  const copyButton = aiOutput.querySelector(".copy-button");
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      copyButton.textContent = "已复制";
      setTimeout(() => {
        copyButton.textContent = "复制文案";
      }, 1500);
    } catch {
      copyButton.textContent = "已选中文案";
    }
  });

  const publishButton = aiOutput.querySelector(".publish-button");
  publishButton.addEventListener("click", () => {
    publishButton.textContent = "发布中...";
    publishButton.disabled = true;
    setTimeout(() => {
      publishButton.textContent = "已发布到市集";
      document.querySelector(".steps span:last-child")?.classList.add("done");
      setTimeout(() => {
        document.getElementById("feed").scrollIntoView({ behavior: "smooth", block: "start" });
        document.querySelector(".product-card")?.classList.add("just-posted");
      }, 1000);
    }, 1400);
  });
}

listingForm.addEventListener("input", updateSellerStudio);

const mobileTabs = document.querySelectorAll(".mobile-tab-bar a");
const tabSections = [...mobileTabs]
  .map((tab) => document.getElementById(tab.dataset.target))
  .filter(Boolean);

const tabObserver = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  mobileTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.target === visible.target.id);
  });
}, {
  rootMargin: "-35% 0px -50% 0px",
  threshold: [0.1, 0.25, 0.5],
});

tabSections.forEach((section) => tabObserver.observe(section));

renderProducts();
updateUploadState();
updateSellerStudio();
