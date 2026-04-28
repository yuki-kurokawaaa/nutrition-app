const storageKey = "nutripilot-demo-v2";
let recommendationMode = "home";
let editingMealId = null;

const presets = {
  salmon: { type: "昼食", name: "鮭定食", calories: 620, protein: 34, fat: 18, carbs: 76, vegetables: 80, fiber: 5, salt: 2.8 },
  chicken: { type: "昼食", name: "鶏むねサラダ", calories: 410, protein: 42, fat: 15, carbs: 24, vegetables: 120, fiber: 5, salt: 1.6 },
  yogurt: { type: "間食", name: "ギリシャヨーグルト", calories: 145, protein: 15, fat: 4, carbs: 11, vegetables: 0, fiber: 0, salt: 0.2 },
  egg: { type: "朝食", name: "ゆで卵 2個", calories: 150, protein: 13, fat: 10, carbs: 1, vegetables: 0, fiber: 0, salt: 0.4 },
  rice: { type: "夕食", name: "ごはん 150g", calories: 234, protein: 4, fat: 1, carbs: 55, vegetables: 0, fiber: 0.5, salt: 0 },
  tofu: { type: "夕食", name: "冷奴", calories: 120, protein: 11, fat: 7, carbs: 4, vegetables: 0, fiber: 1, salt: 0.4 },
  banana: { type: "間食", name: "バナナ", calories: 86, protein: 1, fat: 0, carbs: 23, vegetables: 0, fiber: 1.1, salt: 0 },
  soup: { type: "朝食", name: "具だくさん味噌汁", calories: 110, protein: 7, fat: 3, carbs: 14, vegetables: 90, fiber: 4, salt: 1.5 }
};

const nutritionRules = [
  { words: ["鶏むね", "鶏胸", "チキン", "サラダチキン"], calories: 165, protein: 31, fat: 4, carbs: 0, grams: 140 },
  { words: ["鶏もも", "唐揚げ", "からあげ"], calories: 260, protein: 19, fat: 18, carbs: 7, grams: 140 },
  { words: ["鮭", "サーモン"], calories: 210, protein: 22, fat: 13, carbs: 0, grams: 110 },
  { words: ["まぐろ", "マグロ", "刺身"], calories: 125, protein: 26, fat: 2, carbs: 0, grams: 100 },
  { words: ["卵", "たまご", "玉子"], calories: 151, protein: 12, fat: 10, carbs: 0, grams: 90 },
  { words: ["豆腐", "冷奴"], calories: 76, protein: 7, fat: 4, carbs: 2, grams: 150 },
  { words: ["納豆"], calories: 200, protein: 16, fat: 10, carbs: 12, grams: 45 },
  { words: ["プロテイン"], calories: 380, protein: 75, fat: 6, carbs: 10, grams: 30 },
  { words: ["ヨーグルト"], calories: 95, protein: 10, fat: 3, carbs: 7, grams: 150 },
  { words: ["ごはん", "白米", "米", "ライス"], calories: 156, protein: 3, fat: 0, carbs: 37, grams: 150 },
  { words: ["玄米"], calories: 152, protein: 3, fat: 1, carbs: 35, grams: 150 },
  { words: ["パン", "トースト"], calories: 260, protein: 9, fat: 4, carbs: 47, grams: 80 },
  { words: ["オートミール"], calories: 350, protein: 14, fat: 6, carbs: 69, grams: 50 },
  { words: ["うどん"], calories: 105, protein: 3, fat: 1, carbs: 22, grams: 230 },
  { words: ["そば"], calories: 114, protein: 5, fat: 1, carbs: 22, grams: 220 },
  { words: ["ラーメン"], calories: 180, protein: 6, fat: 6, carbs: 25, grams: 420 },
  { words: ["パスタ", "スパゲッティ"], calories: 165, protein: 6, fat: 2, carbs: 31, grams: 260 },
  { words: ["味噌汁", "みそ汁"], calories: 45, protein: 3, fat: 1, carbs: 6, grams: 180 },
  { words: ["サラダ"], calories: 45, protein: 2, fat: 2, carbs: 6, grams: 120 },
  { words: ["アボカド"], calories: 176, protein: 2, fat: 18, carbs: 8, grams: 70 },
  { words: ["バナナ"], calories: 86, protein: 1, fat: 0, carbs: 23, grams: 100 },
  { words: ["りんご", "リンゴ"], calories: 56, protein: 0, fat: 0, carbs: 16, grams: 180 },
  { words: ["カレー"], calories: 150, protein: 5, fat: 7, carbs: 18, grams: 380 },
  { words: ["牛丼"], calories: 190, protein: 7, fat: 7, carbs: 25, grams: 380 },
  { words: ["ハンバーグ"], calories: 230, protein: 14, fat: 16, carbs: 8, grams: 160 }
];

const mealFallbacks = {
  朝食: { calories: 420, protein: 20, fat: 12, carbs: 55, vegetables: 40, fiber: 4, salt: 1.2 },
  昼食: { calories: 650, protein: 28, fat: 20, carbs: 85, vegetables: 80, fiber: 6, salt: 2.6 },
  夕食: { calories: 720, protein: 34, fat: 24, carbs: 86, vegetables: 110, fiber: 7, salt: 3 },
  間食: { calories: 180, protein: 8, fat: 6, carbs: 24, vegetables: 0, fiber: 2, salt: 0.3 }
};

const recommendationFoods = [
  {
    key: "vegetables",
    title: "野菜を足す",
    home: [
      { type: "夕食", name: "鶏むね肉と温野菜、味噌汁", calories: 430, protein: 43, fat: 12, carbs: 34, vegetables: 180, fiber: 8, salt: 2 },
      { type: "昼食", name: "豆腐サラダと玄米", calories: 460, protein: 24, fat: 14, carbs: 62, vegetables: 170, fiber: 9, salt: 1.7 },
      { type: "夕食", name: "具だくさん野菜スープ", calories: 220, protein: 12, fat: 7, carbs: 28, vegetables: 220, fiber: 9, salt: 1.8 }
    ],
    convenience: [
      { type: "昼食", name: "袋サラダ、サラダチキン、味噌汁", calories: 280, protein: 30, fat: 8, carbs: 20, vegetables: 150, fiber: 6, salt: 2.4 },
      { type: "夕食", name: "野菜スープとおにぎり", calories: 360, protein: 12, fat: 6, carbs: 66, vegetables: 160, fiber: 7, salt: 2.3 },
      { type: "間食", name: "カット野菜とゆで卵", calories: 190, protein: 15, fat: 11, carbs: 9, vegetables: 130, fiber: 5, salt: 0.8 }
    ]
  },
  {
    key: "protein",
    title: "たんぱく質を足す",
    home: [
      { type: "間食", name: "ギリシャヨーグルト", calories: 145, protein: 15, fat: 4, carbs: 11 },
      { type: "夕食", name: "鶏むね肉と温野菜", calories: 360, protein: 42, fat: 10, carbs: 22 },
      { type: "朝食", name: "納豆卵ごはん", calories: 430, protein: 24, fat: 15, carbs: 50 }
    ],
    convenience: [
      { type: "間食", name: "サラダチキン", calories: 120, protein: 24, fat: 2, carbs: 1 },
      { type: "間食", name: "ゆで卵 2個", calories: 150, protein: 13, fat: 10, carbs: 1 },
      { type: "昼食", name: "豆腐バーとおにぎり", calories: 330, protein: 22, fat: 9, carbs: 42 }
    ]
  },
  {
    key: "fat",
    title: "脂質を抑える",
    home: [
      { type: "夕食", name: "まぐろ刺身とごはん", calories: 390, protein: 32, fat: 3, carbs: 58 },
      { type: "昼食", name: "そばと冷奴", calories: 420, protein: 24, fat: 8, carbs: 62 },
      { type: "間食", name: "バナナとプロテイン", calories: 210, protein: 23, fat: 2, carbs: 27 }
    ],
    convenience: [
      { type: "昼食", name: "ざるそば", calories: 350, protein: 14, fat: 3, carbs: 66 },
      { type: "夕食", name: "まぐろたたき巻き", calories: 360, protein: 19, fat: 5, carbs: 58 },
      { type: "間食", name: "プロテインドリンク", calories: 110, protein: 20, fat: 1, carbs: 6 }
    ]
  },
  {
    key: "carbs",
    title: "炭水化物を補う",
    home: [
      { type: "朝食", name: "オートミールとヨーグルト", calories: 360, protein: 22, fat: 8, carbs: 55 },
      { type: "昼食", name: "鮭おにぎりと味噌汁", calories: 430, protein: 21, fat: 9, carbs: 66 },
      { type: "間食", name: "バナナ", calories: 86, protein: 1, fat: 0, carbs: 23 }
    ],
    convenience: [
      { type: "間食", name: "鮭おにぎり", calories: 190, protein: 5, fat: 2, carbs: 38 },
      { type: "昼食", name: "おにぎり2個と味噌汁", calories: 430, protein: 12, fat: 5, carbs: 82 },
      { type: "間食", name: "バナナとヨーグルト", calories: 210, protein: 11, fat: 3, carbs: 37 }
    ]
  },
  {
    key: "calories",
    title: "軽めに整える",
    home: [
      { type: "夕食", name: "豆腐サラダと味噌汁", calories: 230, protein: 18, fat: 11, carbs: 14 },
      { type: "間食", name: "具だくさん味噌汁", calories: 110, protein: 7, fat: 3, carbs: 14 },
      { type: "夕食", name: "刺身と海藻サラダ", calories: 260, protein: 30, fat: 8, carbs: 10 }
    ],
    convenience: [
      { type: "夕食", name: "海藻サラダとサラダチキン", calories: 190, protein: 27, fat: 5, carbs: 10 },
      { type: "間食", name: "具だくさん味噌汁", calories: 110, protein: 7, fat: 3, carbs: 14 },
      { type: "夕食", name: "豆腐バーとカップ味噌汁", calories: 220, protein: 19, fat: 10, carbs: 12 }
    ]
  },
  {
    key: "balanced",
    title: "バランス維持",
    home: [
      { type: "昼食", name: "鮭定食", calories: 620, protein: 34, fat: 18, carbs: 76 },
      { type: "夕食", name: "鶏むね肉とごはん、味噌汁", calories: 520, protein: 44, fat: 10, carbs: 62 },
      { type: "朝食", name: "卵とトースト、ヨーグルト", calories: 470, protein: 28, fat: 17, carbs: 52 }
    ],
    convenience: [
      { type: "昼食", name: "鮭おにぎり、サラダチキン、味噌汁", calories: 430, protein: 33, fat: 7, carbs: 52 },
      { type: "夕食", name: "そば、ゆで卵、海藻サラダ", calories: 520, protein: 28, fat: 13, carbs: 73 },
      { type: "朝食", name: "ヨーグルト、バナナ、プロテインドリンク", calories: 320, protein: 31, fat: 4, carbs: 43 }
    ]
  }
];

const defaultState = {
  goals: {
    mode: "cut",
    calories: 2100,
    protein: 120,
    fat: 60,
    carbs: 260,
    vegetables: 350,
    fiber: 21,
    salt: 7.5
  },
  meals: [
    { id: crypto.randomUUID(), type: "朝食", name: "オートミール + プロテイン", calories: 390, protein: 32, fat: 8, carbs: 48, vegetables: 0, fiber: 6, salt: 0.5 },
    { id: crypto.randomUUID(), type: "昼食", name: "鶏むねサラダ", calories: 410, protein: 42, fat: 15, carbs: 24, vegetables: 120, fiber: 5, salt: 1.6 }
  ]
};

let state = loadState();

const el = (id) => document.getElementById(id);
const fields = {
  calories: el("calories"),
  protein: el("protein"),
  fat: el("fat"),
  carbs: el("carbs"),
  vegetables: el("vegetables"),
  fiber: el("fiber"),
  salt: el("salt"),
  goalCalories: el("goal-calories"),
  goalProtein: el("goal-protein"),
  goalFat: el("goal-fat"),
  goalCarbs: el("goal-carbs"),
  goalVegetables: el("goal-vegetables"),
  goalFiber: el("goal-fiber"),
  goalSalt: el("goal-salt")
};

function loadState() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return structuredClone(defaultState);

  try {
    const parsed = JSON.parse(saved);
    return {
      ...parsed,
      goals: { ...defaultState.goals, ...parsed.goals }
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function numberValue(id) {
  return Number(el(id).value || 0);
}

function roundMacro(value) {
  return Math.max(0, Math.round(value));
}

function estimateMeal(name, type, portion = 1) {
  const normalized = name.trim().toLowerCase();
  const matches = nutritionRules.filter((rule) =>
    rule.words.some((word) => normalized.includes(word.toLowerCase()))
  );

  if (!matches.length) {
    const fallback = mealFallbacks[type] || mealFallbacks.昼食;
    return {
      ...Object.fromEntries(Object.entries(fallback).map(([key, value]) => [key, roundMacro(value * portion)])),
      confidence: "低",
      lowConfidence: true,
      source: "食事タイプから概算"
    };
  }

  const totals = matches.reduce(
    (sum, rule) => {
      const scale = (rule.grams / 100) * portion;
      return {
        calories: sum.calories + rule.calories * scale,
        protein: sum.protein + rule.protein * scale,
        fat: sum.fat + rule.fat * scale,
        carbs: sum.carbs + rule.carbs * scale,
        vegetables: sum.vegetables + estimateVegetables(rule, normalized) * portion,
        fiber: sum.fiber + estimateFiber(rule, normalized) * scale,
        salt: sum.salt + estimateSalt(rule, normalized) * scale
      };
    },
    { calories: 0, protein: 0, fat: 0, carbs: 0, vegetables: 0, fiber: 0, salt: 0 }
  );

  return {
    calories: roundMacro(totals.calories),
    protein: roundMacro(totals.protein),
    fat: roundMacro(totals.fat),
    carbs: roundMacro(totals.carbs),
    vegetables: roundMacro(totals.vegetables),
    fiber: Math.round(totals.fiber * 10) / 10,
    salt: Math.round(totals.salt * 10) / 10,
    confidence: matches.length >= 2 ? "中" : "目安",
    lowConfidence: false,
    source: matches.map((match) => match.words[0]).join(" + ")
  };
}

function estimateVegetables(rule, text) {
  if (rule.words.some((word) => ["サラダ", "味噌汁", "みそ汁"].includes(word))) return rule.words.includes("サラダ") ? 120 : 45;
  if (["アボカド"].some((word) => rule.words.includes(word))) return 70;
  if (text.includes("野菜") || text.includes("温野菜")) return 160;
  if (text.includes("海藻")) return 60;
  return 0;
}

function estimateFiber(rule, text) {
  if (rule.words.some((word) => ["オートミール", "玄米", "そば", "サラダ", "アボカド", "バナナ", "りんご", "リンゴ", "納豆"].includes(word))) {
    const fiberByWord = {
      オートミール: 9,
      玄米: 3,
      そば: 2.7,
      サラダ: 2.5,
      アボカド: 5.3,
      バナナ: 1.1,
      りんご: 1.9,
      リンゴ: 1.9,
      納豆: 6.7
    };
    const word = rule.words.find((item) => fiberByWord[item]);
    return fiberByWord[word] || 0;
  }
  if (text.includes("野菜") || text.includes("海藻")) return 4;
  return 0;
}

function estimateSalt(rule, text) {
  if (rule.words.some((word) => ["味噌汁", "みそ汁", "ラーメン", "カレー", "牛丼"].includes(word))) {
    const saltByWord = { 味噌汁: 1.5, みそ汁: 1.5, ラーメン: 5.5, カレー: 2.5, 牛丼: 2.8 };
    const word = rule.words.find((item) => saltByWord[item]);
    return saltByWord[word] || 0;
  }
  if (text.includes("定食")) return 1.8;
  return 0.3;
}

function totalMeals() {
  return state.meals.reduce(
    (sum, meal) => ({
      calories: sum.calories + Number(meal.calories || 0),
      protein: sum.protein + Number(meal.protein || 0),
      fat: sum.fat + Number(meal.fat || 0),
      carbs: sum.carbs + Number(meal.carbs || 0),
      vegetables: sum.vegetables + Number(meal.vegetables || 0),
      fiber: sum.fiber + Number(meal.fiber || 0),
      salt: sum.salt + Number(meal.salt || 0)
    }),
    { calories: 0, protein: 0, fat: 0, carbs: 0, vegetables: 0, fiber: 0, salt: 0 }
  );
}

function percent(value, goal) {
  if (!goal) return 0;
  return Math.min(100, Math.round((value / goal) * 100));
}

function renderSummary() {
  const totals = totalMeals();
  const goals = state.goals;

  fields.calories.textContent = Math.round(totals.calories);
  fields.protein.textContent = Math.round(totals.protein);
  fields.fat.textContent = Math.round(totals.fat);
  fields.carbs.textContent = Math.round(totals.carbs);
  fields.vegetables.textContent = Math.round(totals.vegetables);
  fields.fiber.textContent = Math.round(totals.fiber * 10) / 10;
  fields.salt.textContent = Math.round(totals.salt * 10) / 10;
  fields.goalCalories.textContent = goals.calories;
  fields.goalProtein.textContent = goals.protein;
  fields.goalFat.textContent = goals.fat;
  fields.goalCarbs.textContent = goals.carbs;
  fields.goalVegetables.textContent = goals.vegetables;
  fields.goalFiber.textContent = goals.fiber;
  fields.goalSalt.textContent = goals.salt;

  updateBar("calories", totals.calories, goals.calories);
  updateBar("protein", totals.protein, goals.protein);
  updateBar("fat", totals.fat, goals.fat);
  updateBar("carbs", totals.carbs, goals.carbs);
  updateBar("vegetables", totals.vegetables, goals.vegetables);
  updateBar("fiber", totals.fiber, goals.fiber);
  updateBar("salt", totals.salt, goals.salt);

  el("meal-count").textContent = `${state.meals.length}件`;
}

function updateBar(name, value, goal) {
  el(`${name}-bar`).style.width = `${percent(value, goal)}%`;
}

function renderMeals() {
  const list = el("meal-list");
  if (!state.meals.length) {
    list.innerHTML = `<div class="empty-state">まだ記録がありません。食事を追加して今日のバランスを見てみましょう。</div>`;
    return;
  }

  list.innerHTML = state.meals
    .map(
      (meal) => `
        <article class="meal-item">
          <div>
            <strong>${escapeHtml(meal.name)}</strong>
            <span>${formatMealTime(meal)} · ${meal.type} · ${meal.calories}kcal · P${meal.protein} F${meal.fat} C${meal.carbs} · 野菜${meal.vegetables || 0}g · 繊維${meal.fiber || 0}g · 塩${meal.salt || 0}g${meal.estimated ? " · 推定" : ""}${meal.lowConfidence ? ' <em class="low-confidence">辞書外</em>' : ""}</span>
          </div>
          <div class="meal-actions">
            <button class="edit-meal" aria-label="${escapeHtml(meal.name)}を編集" title="編集" data-edit="${meal.id}">編集</button>
            <button class="delete-meal" aria-label="${escapeHtml(meal.name)}を削除" title="削除" data-delete="${meal.id}">×</button>
          </div>
        </article>
      `
    )
    .join("");
}

function formatMealTime(meal) {
  if (!meal.loggedAt) return "今日";
  return new Intl.DateTimeFormat("ja-JP", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(meal.loggedAt));
}

function renderChart() {
  const totals = totalMeals();
  const values = [1680, 1940, 2210, 1830, 2050, 1760, Math.max(200, totals.calories)];
  const max = Math.max(...values, state.goals.calories);
  const labels = ["月", "火", "水", "木", "金", "土", "今日"];
  el("chart").innerHTML = values
    .map((value, index) => {
      const height = Math.max(12, Math.round((value / max) * 100));
      return `<div class="chart-bar"><i style="height:${height}%"></i><span>${labels[index]}</span></div>`;
    })
    .join("");

  const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  el("weekly-tip").textContent = `平均は${avg}kcalです。目標との差を見ながら、まずは朝食か間食の固定メニュー化から始めると続きやすくなります。`;
}

function renderGoals() {
  el("goal-mode").value = state.goals.mode;
  el("goal-input-calories").value = state.goals.calories;
  el("goal-input-protein").value = state.goals.protein;
  el("goal-input-fat").value = state.goals.fat;
  el("goal-input-carbs").value = state.goals.carbs;
  el("goal-input-vegetables").value = state.goals.vegetables;
  el("goal-input-fiber").value = state.goals.fiber;
  el("goal-input-salt").value = state.goals.salt;
}

function renderDate() {
  const today = new Intl.DateTimeFormat("ja-JP", {
    month: "long",
    day: "numeric",
    weekday: "short"
  }).format(new Date());
  el("today-label").textContent = today;
}

function render() {
  renderDate();
  renderSummary();
  renderRecommendations();
  renderMeals();
  renderChart();
  renderGoals();
  renderEditState();
}

function addMeal(meal) {
  state.meals.unshift({ id: crypto.randomUUID(), loggedAt: new Date().toISOString(), ...meal });
  saveState();
  render();
}

function updateMeal(id, updates) {
  state.meals = state.meals.map((meal) =>
    meal.id === id ? { ...meal, ...updates, editedAt: new Date().toISOString() } : meal
  );
  editingMealId = null;
  saveState();
  render();
}

function getNutritionFocus() {
  const totals = totalMeals();
  const goals = state.goals;
  const calorieRatio = totals.calories / goals.calories;
  const ratios = {
    protein: totals.protein / goals.protein,
    fat: totals.fat / goals.fat,
    carbs: totals.carbs / goals.carbs,
    vegetables: totals.vegetables / goals.vegetables,
    fiber: totals.fiber / goals.fiber
  };

  if (ratios.vegetables < 0.45) {
    return { key: "vegetables", label: "野菜が不足気味" };
  }

  if (ratios.fiber < 0.55) {
    return { key: "vegetables", label: "食物繊維が不足気味" };
  }

  if (totals.salt > goals.salt * 0.85) {
    return { key: "calories", label: "塩分が高め" };
  }

  if (calorieRatio > 0.9 && ratios.fat > ratios.protein + 0.18) {
    return { key: "calories", label: "脂質とカロリーが高め" };
  }

  const lowest = Object.entries(ratios).sort((a, b) => a[1] - b[1])[0][0];
  const labels = {
    protein: "たんぱく質が不足気味",
    fat: "脂質が不足気味",
    carbs: "炭水化物が不足気味",
    vegetables: "野菜が不足気味",
    fiber: "食物繊維が不足気味"
  };

  if (ratios[lowest] < 0.65) {
    return { key: lowest === "fiber" ? "vegetables" : lowest, label: labels[lowest] };
  }
  return { key: "balanced", label: "大きな偏りは少なめ" };
}

function renderRecommendations() {
  const focus = getNutritionFocus();
  const group = recommendationFoods.find((item) => item.key === focus.key) || recommendationFoods.at(-1);
  const items = group[recommendationMode];
  const modeLabel = recommendationMode === "home" ? "自炊" : "コンビニ";
  el("recommendation-reason").textContent = `${focus.label} / ${modeLabel}`;
  document.querySelectorAll(".mode-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.recMode === recommendationMode);
  });
  el("recommendation-list").innerHTML = items
    .map(
      (item, index) => `
        <button class="recommendation-card" data-recommendation="${group.key}:${recommendationMode}:${index}">
          <span>${group.title}</span>
          <strong>${item.name}</strong>
          <small>${item.calories}kcal · P${item.protein} F${item.fat} C${item.carbs}</small>
        </button>
      `
    )
    .join("");
}

function fillForm(item) {
  editingMealId = null;
  el("meal-type").value = item.type;
  el("food-name").value = item.name;
  el("portion-size").value = "1";
  updateEstimatePreview();
  renderEditState();
  showTab("log");
  el("food-name").focus();
}

function startEditMeal(id) {
  const meal = state.meals.find((item) => item.id === id);
  if (!meal) return;

  editingMealId = id;
  el("meal-type").value = meal.type;
  el("food-name").value = meal.name;
  el("portion-size").value = meal.portion || "1";
  updateEstimatePreview();
  renderEditState();
  showTab("log");
  el("food-name").focus();
}

function cancelEdit() {
  editingMealId = null;
  el("meal-form").reset();
  el("portion-size").value = "1";
  updateEstimatePreview();
  renderEditState();
}

function renderEditState() {
  const isEditing = Boolean(editingMealId);
  el("meal-submit").textContent = isEditing ? "変更を保存" : "推定して追加";
  el("cancel-edit").classList.toggle("hidden", !isEditing);
}

function updateEstimatePreview() {
  const name = el("food-name").value.trim();
  if (!name) {
    el("estimate-main").textContent = "食べたものを入力すると推測します";
    el("estimate-detail").textContent = "PFCは食品名から自動推定されます。";
    el("estimate-card").classList.remove("low");
    return;
  }

  const estimate = estimateMeal(name, el("meal-type").value, Number(el("portion-size").value));
  el("estimate-main").textContent = `${estimate.calories}kcal · P${estimate.protein} F${estimate.fat} C${estimate.carbs}`;
  el("estimate-detail").textContent = estimate.lowConfidence
    ? `辞書外: ${estimate.source} / 野菜${estimate.vegetables}g・食物繊維${estimate.fiber}g・塩分${estimate.salt}g / 信頼度: ${estimate.confidence}`
    : `根拠: ${estimate.source} / 野菜${estimate.vegetables}g・食物繊維${estimate.fiber}g・塩分${estimate.salt}g / 信頼度: ${estimate.confidence}`;
  el("estimate-card").classList.toggle("low", estimate.lowConfidence);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showTab(name) {
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === name));
  document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.toggle("active", panel.id === `tab-${name}`));
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => showTab(tab.dataset.tab));
});

el("meal-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = el("food-name").value.trim();
  const type = el("meal-type").value;
  const portion = Number(el("portion-size").value);
  const estimate = estimateMeal(name, type, portion);
  const meal = {
    type,
    name,
    portion,
    calories: estimate.calories,
    protein: estimate.protein,
    fat: estimate.fat,
    carbs: estimate.carbs,
    vegetables: estimate.vegetables,
    fiber: estimate.fiber,
    salt: estimate.salt,
    estimated: true,
    estimateSource: estimate.source,
    lowConfidence: estimate.lowConfidence
  };

  if (editingMealId) {
    updateMeal(editingMealId, meal);
  } else {
    addMeal(meal);
  }

  event.currentTarget.reset();
  el("portion-size").value = "1";
  updateEstimatePreview();
  renderEditState();
});

el("cancel-edit").addEventListener("click", cancelEdit);

["food-name", "meal-type", "portion-size"].forEach((id) => {
  el(id).addEventListener("input", updateEstimatePreview);
  el(id).addEventListener("change", updateEstimatePreview);
});

el("goal-form").addEventListener("submit", (event) => {
  event.preventDefault();
  state.goals = {
    mode: el("goal-mode").value,
    calories: numberValue("goal-input-calories"),
    protein: numberValue("goal-input-protein"),
    fat: numberValue("goal-input-fat"),
    carbs: numberValue("goal-input-carbs"),
    vegetables: numberValue("goal-input-vegetables"),
    fiber: numberValue("goal-input-fiber"),
    salt: numberValue("goal-input-salt")
  };
  saveState();
  render();
  showTab("log");
});

document.addEventListener("click", (event) => {
  const deleteId = event.target.dataset.delete;
  const editId = event.target.dataset.edit;
  const presetKey = event.target.dataset.preset;
  const recMode = event.target.dataset.recMode;
  const recommendationKey = event.target.closest("[data-recommendation]")?.dataset.recommendation;

  if (deleteId) {
    state.meals = state.meals.filter((meal) => meal.id !== deleteId);
    if (editingMealId === deleteId) editingMealId = null;
    saveState();
    render();
  }

  if (editId) startEditMeal(editId);

  if (presetKey) addMeal(presets[presetKey]);
  if (recMode) {
    recommendationMode = recMode;
    renderRecommendations();
  }
  if (recommendationKey) {
    const [groupKey, mode, itemIndex] = recommendationKey.split(":");
    const group = recommendationFoods.find((item) => item.key === groupKey);
    const item = group?.[mode]?.[Number(itemIndex)];
    if (item) addMeal({ ...item, recommended: true });
  }
});

el("reset-demo").addEventListener("click", () => {
  state = structuredClone(defaultState);
  saveState();
  render();
});

render();
