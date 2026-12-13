const managedAccounts = {
  hyogo: { label: "WRO兵庫", url: "https://script.google.com/macros/s/AKfycbw0wWKqqar4adDt9SXKmQdO82twKvUjomcrfYGvb7_2mi1cP5rVW7QR62Ijuc5uNpJRgQ/exec", sheet: "1pxTMvdcpTMFeSfroOeTyh2hziLgfAvLxe0Nh79sMk_0" },
  mie: { label: "WRO三重", url: "https://script.google.com/macros/s/AKfycbx6OkFR799hYZ3DaYWxfluCTuDKf6sE34HtVuzMHTfJQd5Hs0YcQujZiVxtEOxzvN5-/exec", sheet: "185jPLjc-nBri49aOr-CVw1baUI1qaxqjgcWLRS2-oxo" },
  mie_judge: { label: "WRO三重", url: "https://script.google.com/macros/s/AKfycbx6OkFR799hYZ3DaYWxfluCTuDKf6sE34HtVuzMHTfJQd5Hs0YcQujZiVxtEOxzvN5-/exec", sheet: "185jPLjc-nBri49aOr-CVw1baUI1qaxqjgcWLRS2-oxo" },
  nara: { label: "WRO奈良", url: "https://script.google.com/macros/s/AKfycbya7EhTdbZzvZIPR2HKMBha7ciFLpG-iFr1T5PZitsLgsWTXE-5lNbACIN9Bkgf_ZdE4g/exec", sheet: "1qaT1lLCqUjw__0jkR51KIqLXur3jO7EBoc8R0gWgnZ8" },
  judge: { label: "WRO共有確認用", url: "https://script.google.com/macros/s/AKfycbyniW9kgzwtMI0i5X5ZtDlnqGz1yaeuHnXZZ7s67fIS54tdzg1U__sZUzLDoLqUY8lt/exec", sheet: "1BTByUtO5IAdwdTYCMNhFUtqeRy2yIWpAnCZRQw_b0HU" },
  train: { label: "審判練習", url: "https://script.google.com/macros/s/AKfycbxd1h_jzSECSjtQIxKvoX-joGUEy2yHcJYc2nQ14-YHze9OpqXrfy9JsEg_6gi03KpA/exec", sheet: "1Bh5FpSOjkTRRV9feZ90dLXl86v3UNsG896DfhSPHst0" },
  practice: { label: "審判練習", url: "https://script.google.com/macros/s/AKfycbxd1h_jzSECSjtQIxKvoX-joGUEy2yHcJYc2nQ14-YHze9OpqXrfy9JsEg_6gi03KpA/exec", sheet: "1Bh5FpSOjkTRRV9feZ90dLXl86v3UNsG896DfhSPHst0" },
  rsam: { label: "自分", url: "https://script.google.com/macros/s/AKfycbwbs-mgIJNX-DkgtoLzpkQaTQNa75tWwijAfyudWbi4LvKJGkWSrC6y0PC_EY4kFUsa/exec", sheet: "1PKAZgb8HZFww-P9CZTkzVqleAtIOFgkl8Ngk6lZwcTA" },
  gas: { label: "自分", url: "https://script.google.com/macros/s/AKfycbwbs-mgIJNX-DkgtoLzpkQaTQNa75tWwijAfyudWbi4LvKJGkWSrC6y0PC_EY4kFUsa/exec", sheet: "1PKAZgb8HZFww-P9CZTkzVqleAtIOFgkl8Ngk6lZwcTA" },
  wrorsam: { label: "自分", url: "https://script.google.com/macros/s/AKfycbwbs-mgIJNX-DkgtoLzpkQaTQNa75tWwijAfyudWbi4LvKJGkWSrC6y0PC_EY4kFUsa/exec", sheet: "1PKAZgb8HZFww-P9CZTkzVqleAtIOFgkl8Ngk6lZwcTA" },
  shukugawa: { label: "夙川", url: "https://script.google.com/macros/s/AKfycbwZjAa77dzxEWivtFkZIWGzDdhynAFBjmn3zjdte_KO1eDbhLR0xidIv1mNTvCwwLfIzQ/exec", sheet: "1tOyTdp7DD1lFZr5XsYnB3Zc4JEM9rGeMoH_6B43Yeg4" },
};
const season2027 = location.pathname.split("/").includes("2027");
const seasonKey = key => season2027 ? key + "-2027" : key;
let session = null;
let rows = [];
const loginStorageKey = seasonKey("tennis-assist-history-login-v1");
const historyCacheStorageKey = seasonKey("tennis-assist-history-cache-v1");
const publicLinkGroups = [
  { title: "WROホームページ", links: [["WRO Japan", "https://www.wroj.org/action/2026", "WRO Japan 公式サイト"], ["WRO 国際", "https://wro-association.org/", "WRO International"]] },
  { title: "WRO公認予選会", links: [["WRO兵庫", "https://wro-hyogo.jp/", "公認予選会"]] },
  { title: season2027 ? "ルール関連（2026年版・参考）" : "ルール関連", links: [["Japan決勝大会ルールPDF", "https://drive.google.com/file/d/1JMmggxMfSWABUcA5sbM9U3qffb-ZMb2U/view?usp=sharing", "公式ルール原文"], ["決勝大会 通知事項", "../assets/robosports-finals-notice.pdf", "ROBO SPORTS 決勝大会資料"], ["世界大会公式ルール", "https://wro-association.org/wp-content/uploads/WRO-2026-RoboSports-Double-Tennis-General-Rules.pdf", "WRO International"], ["Google翻訳ルール", "https://drive.google.com/file/d/16zFJ_bD8sfLZZF6QkRCWQ6azN_Dj3eUG/view", "翻訳版"], ["DeepL翻訳ルール", "https://drive.google.com/file/d/1z_Q7M7lP2Q55Zo3qZgzH-bN_QqhCx-wJ/view", "翻訳版"], ["公式Q&A", "https://wro-association.org/competition/questions-answers/", "ルール質問と回答"]] },
  { title: "その他", links: [["GitHubリポジトリ", "https://github.com/ecleaire/Tennis-Assist-Web", "アプリのソースコード"]] },
  { title: "公開URL QRコード", qr: true, links: [["generalを開く", `https://ecleaire.github.io/Tennis-Assist-Web/${season2027 ? "2027/" : ""}general/`, "選手・練習用 general", "../assets/qr-general.png"], ["historyを開く", `https://ecleaire.github.io/Tennis-Assist-Web/${season2027 ? "2027/" : ""}history/`, "対戦履歴・統計", "../assets/qr-history.png"]] },
];
const $ = (id) => document.getElementById(id);
const text = (value) => String(value ?? "").trim();
const number = (value) => Number(text(value).replace(/[^\d.-]/g, "")) || 0;
const escapeHtml = (value) => text(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const animationSettingsStorageKey = seasonKey("tennis-assist-history-animation-v1");
const glitchPatterns = ["horizontal", "diagonal", "blocks", "grid", "digital", "scanline"];
const defaultAnimationSettings = { enabled: true, intervalMinutes: 3, durationSeconds: 0.76, noiseStrength: 88, noisePattern: "random", lineGap: 110 };
function clamp(value, min, max) { return Math.min(max, Math.max(min, Number(value) || min)); }
function loadAnimationSettings() { try { const saved = JSON.parse(localStorage.getItem(animationSettingsStorageKey) || "null"); return saved ? { enabled: saved.enabled !== false, intervalMinutes: clamp(saved.intervalMinutes ?? defaultAnimationSettings.intervalMinutes, 0.5, 60), durationSeconds: clamp(saved.durationSeconds ?? defaultAnimationSettings.durationSeconds, 0.2, 3), noiseStrength: clamp(saved.noiseStrength ?? defaultAnimationSettings.noiseStrength, 0, 100), noisePattern: saved.noisePattern === "random" || glitchPatterns.includes(saved.noisePattern) ? saved.noisePattern : "random", lineGap: clamp(saved.lineGap ?? defaultAnimationSettings.lineGap, 0, 500) } : { ...defaultAnimationSettings }; } catch { return { ...defaultAnimationSettings }; } }
let animationSettings = loadAnimationSettings();
let dataGlitchTimer = 0;
let periodicGlitchTimer = 0;
let rulePdfLoadTimer = 0;
let rulePdfStartTimer = 0;
let rulePdfRequestId = 0;
let currentRulePdfExternalUrl = "https://drive.google.com/file/d/1JMmggxMfSWABUcA5sbM9U3qffb-ZMb2U/view?usp=sharing";
function dataModeActive() { return Boolean(session) && !$("viewer").classList.contains("hidden"); }
function chooseGlitchPattern() { return animationSettings.noisePattern === "random" ? glitchPatterns[Math.floor(Math.random() * glitchPatterns.length)] : animationSettings.noisePattern; }
function configureGlitchText(element, index) { const strength = animationSettings.noiseStrength / 100; const width = Math.max(1, element.scrollWidth || element.getBoundingClientRect().width); const bandWidth = 50 + strength * 125 + Math.random() * 55; const duration = animationSettings.durationSeconds * 1000; const shift = 0.8 + strength * 6.2; const verticalShift = Math.random() * 2.4 - 1.2; element.classList.add("history-glitch"); element.dataset.pattern = chooseGlitchPattern(); element.style.setProperty("--delay", `${index * animationSettings.lineGap}ms`); element.style.setProperty("--dur", `${duration}ms`); element.style.setProperty("--jitter", `${Math.round(index * animationSettings.lineGap + duration * 0.56)}ms`); element.style.setProperty("--width", `${Math.round(bandWidth)}px`); element.style.setProperty("--alpha", String(0.28 + strength * 0.72)); element.style.setProperty("--gx", `${shift.toFixed(1)}px`); element.style.setProperty("--gxn", `${(-shift).toFixed(1)}px`); element.style.setProperty("--gy", `${verticalShift.toFixed(1)}px`); element.style.setProperty("--gyn", `${(-verticalShift).toFixed(1)}px`); element.style.setProperty("--start", `${Math.round(-bandWidth - 18)}px`); element.style.setProperty("--end", `${Math.round(width + bandWidth + 20)}px`); }
function playTextGlitch(target, force = false) { if (!target || (!force && !animationSettings.enabled) || !animationSettings.noiseStrength || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; window.clearTimeout(dataGlitchTimer); document.querySelectorAll(".is-glitch-revealing").forEach((element) => element.classList.remove("is-glitch-revealing")); document.querySelectorAll(".history-glitch").forEach((element) => element.classList.remove("history-glitch")); const textElements = [...target.querySelectorAll("h1, h2, h3, .eyebrow, .stat-card span, .stat-card strong, .toolbar strong, .toolbar p, .history-card p, .history-card h3, #history-status, .public-link-card strong, .public-link-card span, .public-qr-card strong, .public-qr-card small")].filter((element) => { const rect = element.getBoundingClientRect(); return !element.closest(".hidden") && element.textContent.trim() && rect.bottom >= 0 && rect.top <= window.innerHeight; }); textElements.forEach((element, index) => configureGlitchText(element, index % 6)); void target.offsetWidth; target.classList.add("is-glitch-revealing"); const totalDuration = animationSettings.durationSeconds * 1000 + Math.min(5, Math.max(0, textElements.length - 1)) * animationSettings.lineGap + 350; dataGlitchTimer = window.setTimeout(() => { target.classList.remove("is-glitch-revealing"); textElements.forEach((element) => element.classList.remove("history-glitch")); }, totalDuration); }
function schedulePeriodicGlitch() { window.clearInterval(periodicGlitchTimer); periodicGlitchTimer = 0; if (!animationSettings.enabled || !dataModeActive()) return; periodicGlitchTimer = window.setInterval(() => { if (dataModeActive() && document.visibilityState === "visible") playTextGlitch($("viewer")); }, animationSettings.intervalMinutes * 60000); }
function showPublicPane(name, animate = false) { const loggedInHome = name === "login-panel" && Boolean(session?.ready); document.querySelectorAll(".public-pane").forEach((pane) => pane.classList.toggle("hidden", loggedInHome || pane.id !== name)); $("viewer").classList.toggle("hidden", !loggedInHome); document.querySelectorAll(".public-nav button").forEach((button) => button.classList.toggle("active", button.id === `public-${name.replace("public-", "")}-tab`)); if (name === "public-rules") ensureRulePdfLoaded(); const animationTarget = loggedInHome ? $("viewer") : name === "public-links" ? $("public-links") : name === "public-rules" ? document.querySelector("#public-rules .section-heading") : null; if (animate && animationTarget) playTextGlitch(animationTarget); schedulePeriodicGlitch(); }
function setRulePdfState(state, loadingText, note) { const viewer = $("rule-pdf-viewer"); viewer.classList.remove("is-idle", "is-loading", "is-ready", "is-slow", "is-offline"); viewer.classList.add(state); $("rule-pdf-loading-text").textContent = loadingText; $("rule-pdf-note").textContent = note; }
function loadRulePdf(source, force = false) { const frame = $("rule-pdf-frame"); if (!source || (!force && frame.dataset.loadedSrc === source)) return; const requestId = ++rulePdfRequestId; window.clearTimeout(rulePdfLoadTimer); window.clearTimeout(rulePdfStartTimer); frame.dataset.loadedSrc = source; const isLocalSource = new URL(source, window.location.href).origin === window.location.origin; if (!navigator.onLine && !isLocalSource) { setRulePdfState("is-offline", "インターネット接続がありません", "接続が戻ると自動的に再読み込みします。"); return; } setRulePdfState("is-loading", "PDFを読み込んでいます", "PDFを読み込んでいます..."); const startLoad = () => { if (requestId !== rulePdfRequestId) return; frame.onload = () => { if (requestId !== rulePdfRequestId || frame.src === "about:blank") return; window.clearTimeout(rulePdfLoadTimer); setRulePdfState("is-ready", "PDFを読み込んでいます", "PDFを表示しています。表示できない場合は別タブで開いてください。"); }; frame.onerror = () => { if (requestId !== rulePdfRequestId) return; window.clearTimeout(rulePdfLoadTimer); setRulePdfState("is-slow", "PDFを表示できません", "再読み込みするか、別タブで開いてください。"); }; frame.src = source; rulePdfLoadTimer = window.setTimeout(() => { if (requestId !== rulePdfRequestId) return; setRulePdfState("is-slow", "PDFの接続を待っています", "読み込みに時間がかかっています。再読み込みするか、別タブで開いてください。"); }, 15000); }; if (force && frame.src !== "about:blank") { frame.src = "about:blank"; rulePdfStartTimer = window.setTimeout(startLoad, 80); } else startLoad(); }
function ensureRulePdfLoaded() { const frame = $("rule-pdf-frame"); loadRulePdf(frame.dataset.loadedSrc || frame.dataset.src); }
function renderPublicLinks() { $("public-links-list").innerHTML = publicLinkGroups.map((group) => `<section class="public-link-group"><h3>${escapeHtml(group.title)}</h3>${group.qr ? `<div class="public-qr-grid">${group.links.map(([label, url, description, image]) => `<a class="public-qr-card" href="${url}" target="_blank" rel="noopener"><img src="${image}" alt="${escapeHtml(label)} 公開URL QRコード" loading="lazy"><span><strong>${escapeHtml(label)}</strong><small>${escapeHtml(description)}</small><small>${escapeHtml(url)}</small></span></a>`).join("")}</div>` : `<div class="public-link-grid">${group.links.map(([label, url, description]) => `<a class="public-link-card" href="${url}" target="_blank" rel="noopener"><strong>${escapeHtml(label)}</strong><span>${escapeHtml(description)}</span><span>${escapeHtml(url)}</span></a>`).join("")}</div>`}</section>`).join(""); }
function rowValue(row, name) { return row[session.columns.indexOf(name)] ?? ""; }
function normalizedPassword(value) { return text(value).toLowerCase().replace(/\s+/g, ""); }
function dateValue(value) { const parsed = new Date(text(value).replace(" ", "T")); return Number.isNaN(parsed.getTime()) ? 0 : parsed.getTime(); }
function dateBounds() { const value = $("period").value; const now = new Date(); const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime(); let from = 0; let to = Number.POSITIVE_INFINITY; if (value === "today") { from = today; to = today + 86400000 - 1; } else if (value === "yesterday") { from = today - 86400000; to = today - 1; } else if (value === "day-before-yesterday") { from = today - 2 * 86400000; to = today - 86400000 - 1; } else if (value === "week" || value === "month") { from = Date.now() - (value === "week" ? 7 : 31) * 86400000; } if ($("date-from").value) from = Math.max(from, new Date(`${$("date-from").value}T00:00:00`).getTime()); if ($("date-to").value) to = Math.min(to, new Date(`${$("date-to").value}T23:59:59.999`).getTime()); return { from, to }; }
function isUnsent(row) { const status = rowValue(row, "送信状態") || rowValue(row, "sendStatus"); return status === "pending" || status === "failed" || rowValue(row, "未送信") === "TRUE"; }
function historyCacheKey(account) { return `${historyCacheStorageKey}:${account.sheet || account.url}`; }
function restoreHistoryCache(account) { try { const cached = JSON.parse(localStorage.getItem(historyCacheKey(account)) || "null"); if (!cached || !Array.isArray(cached.columns) || !Array.isArray(cached.rows)) return false; session.columns = cached.columns; rows = cached.rows; render(); const savedAt = Number(cached.savedAt); $("loaded-at").textContent = Number.isFinite(savedAt) ? `保存データを表示中（${new Date(savedAt).toLocaleString("ja-JP")}）` : "保存データを表示中"; return true; } catch { return false; } }
function saveHistoryCache() { if (!session?.remember) return; try { localStorage.setItem(historyCacheKey(session.account), JSON.stringify({ columns: session.columns, rows, savedAt: Date.now() })); } catch { /* 容量不足時は通常表示を継続 */ } }
function showLoggedInView(account, animate = true) { $("account-label").textContent = account.label; $("account-label").classList.remove("hidden"); $("logout").classList.remove("hidden"); $("login-status").textContent = ""; showPublicPane("login-panel"); if (animate) playTextGlitch($("viewer")); }
function readSaved(key) {
  try { return JSON.parse(localStorage.getItem(key)) || {}; }
  catch { return {}; }
}

function clearSavedLogin(account) {
  try {
    localStorage.removeItem(loginStorageKey);
    if (account) localStorage.removeItem(historyCacheKey(account));
    return true;
  } catch { return false; }
}

function stopRequest() {
  clearTimeout(session?.retryTimer);
  session?.controller?.abort();
  session = null;
  rows = [];
}

function logout(clear = true) {
  const account = session?.account;
  stopRequest();
  const cleared = !clear || clearSavedLogin(account);
  $("login-form").reset();
  $("password").value = $("api-key").value = "";
  visibilityButtons.forEach(button => setCredentialVisibility(button, false));
  $("account-label").textContent = "";
  $("account-label").classList.add("hidden");
  $("logout").classList.add("hidden");
  $("loaded-at").textContent = "";
  $("login-status").textContent = cleared ? "" : "端末の保存情報を削除できませんでした。ブラウザのサイトデータを確認してください。";
  render();
  showPublicPane("login-panel");
}

function rememberSession(active) {
  if (!active.remember) return;
  const { password, apiKey, account } = active;
  try {
    localStorage.setItem(loginStorageKey, JSON.stringify({
      remember: true, password, apiKey, destination: account.url, sheet: account.sheet || ""
    }));
    active.persisted = true;
    saveHistoryCache();
  } catch {
    $("loaded-at").textContent += "（自動ログイン情報を保存できませんでした）";
  }
}

async function loadHistory() {
  const active = session;
  if (!active || active.controller) return;
  clearTimeout(active.retryTimer);
  const { account, apiKey } = active;
  const status = active.ready ? $("history-status") : $("login-status");
  const controller = new AbortController();
  active.controller = controller;
  const timeout = setTimeout(() => controller.abort(), 20000);
  const params = new URLSearchParams({ action: "history", api_key: apiKey, sheet: "対戦履歴archive" });
  if (account.sheet) params.set("spreadsheet_id", account.sheet);
  status.textContent = active.ready ? "最新の履歴を確認中…" : active.auto ? "自動ログイン中…" : "履歴を読み込んでいます…";
  try {
    if (!navigator.onLine) throw new Error();
    const response = await fetch(`${account.url}?${params}`, { signal: controller.signal, cache: "no-store" });
    const data = await response.json().catch(() => null);
    if (session !== active || !sessionStillValid()) return;
    if ([401, 403].includes(response.status) || data?.error === "invalid_api_key") {
      logout();
      $("login-status").textContent = "認証できませんでした。管理者パスワードとAPIキーを再入力してください。";
      return;
    }
    if (data?.ok === false && response.ok && data.error !== "lock_busy") {
      status.textContent = data.error || "履歴を読み込めませんでした。接続設定を確認してください。";
      if (!active.ready) stopRequest();
      return;
    }
    if (!response.ok || data?.ok !== true || !Array.isArray(data.csv_columns) || !Array.isArray(data.csv_rows)) throw new Error();
    active.columns = data.csv_columns;
    rows = data.csv_rows.filter(row => ["試合結果", "マッチ"].includes(rowValue(row, "記録種別")));
    render();
    $("loaded-at").textContent = `更新 ${new Date().toLocaleString("ja-JP")}`;
    active.failures = 0;
    if (!active.ready) {
      active.ready = true;
      showLoggedInView(account);
      $("password").value = $("api-key").value = "";
    }
    rememberSession(active);
  } catch {
    if (session !== active) return;
    const wait = [3, 10, 30][active.failures++];
    const message = active.ready ? "保存済みの履歴を表示中。" : "";
    if (!navigator.onLine) {
      status.textContent = message + "オフラインです。接続が戻ると自動で再試行します。";
    } else if (wait) {
      status.textContent = message + `通信できませんでした。${wait}秒後に再試行します。`;
      active.retryTimer = setTimeout(() => { if (session === active) loadHistory(); }, wait * 1000);
    } else {
      status.textContent = message + "通信できませんでした。接続を確認して再試行してください。";
    }
  } finally {
    clearTimeout(timeout);
    active.controller = null;
  }
}
function render() {
  const bounds = dateBounds();
  const filtered = rows.filter((row) => { const stamp = dateValue(rowValue(row, "日時")); return stamp >= bounds.from && stamp <= bounds.to; });
  const series = filtered.filter((row) => rowValue(row, "記録種別") === "試合結果");
  const matches = filtered.filter((row) => rowValue(row, "記録種別") === "マッチ");
  const allSeries = rows.filter((row) => rowValue(row, "記録種別") === "試合結果");
  const allMatches = rows.filter((row) => rowValue(row, "記録種別") === "マッチ");
  const allTeams = [...new Set(rows.flatMap((row) => [rowValue(row, "チームA"), rowValue(row, "チームB")]).filter(Boolean))].sort((a, b) => a.localeCompare(b, "ja"));
  $("stat-series").textContent = allSeries.length; $("stat-matches").textContent = allMatches.length; $("stat-teams").textContent = allTeams.length;
  $("stat-latest").textContent = rows.length ? text(rows.map((row) => rowValue(row, "日時")).sort().at(-1)).slice(0, 10) : "--";
  const selected = $("team-filter").value;
  const statsTeam = $("stats-team").value;
  const optionsKey = allTeams.join("\u0000");
  const optionsMarkup = `<option value="">すべてのチーム</option>${allTeams.map((team) => `<option value="${escapeHtml(team)}">${escapeHtml(team)}</option>`).join("")}`;
  if ($("team-filter").dataset.options !== optionsKey) { $("team-filter").innerHTML = optionsMarkup; $("team-filter").value = selected; $("team-filter").dataset.options = optionsKey; }
  if ($("stats-team").dataset.options !== optionsKey) { $("stats-team").innerHTML = `<option value="">チームを選択</option>${allTeams.map((team) => `<option value="${escapeHtml(team)}">${escapeHtml(team)}</option>`).join("")}`; $("stats-team").value = statsTeam; $("stats-team").dataset.options = optionsKey; }
  renderStats(matches, $("stats-team").value); renderHistory(filtered);
}
const metrics = [
  ["count", "マッチ数"], ["results", "勝敗"], ["rate", "勝率"],
  ["purpleRate", "紫取得率"], ["free", "紫が自陣にない試合数"],
  ["freeRate", "紫が自陣にない確率"], ["violations", "違反数"]
];
let activeMetric = "results";

function summarize(matches, team) {
  let wins = 0, draws = 0, purple = 0, totalPurple = 0, free = 0, violations = 0;
  for (const row of matches) {
    const side = rowValue(row, "チームA") === team ? "チームA" : "チームB";
    const winner = rowValue(row, "マッチ勝者") || rowValue(row, "総合勝者");
    if (winner === team) wins++;
    else if (winner === "引き分け") draws++;
    const ownPurple = number(rowValue(row, side + "紫"));
    purple += ownPurple;
    totalPurple += number(rowValue(row, "チームA紫")) + number(rowValue(row, "チームB紫"));
    if (!ownPurple) free++;
    violations += number(rowValue(row, side + "違反数"));
  }
  const count = matches.length;
  const percent = (value, total) => total ? value / total * 100 : 0;
  return { count, results: [wins, count - wins - draws, draws], rate: percent(wins, count),
    purpleRate: percent(purple, totalPurple), free, freeRate: percent(free, count), violations };
}

function metricValue(key, value) {
  if (key === "results") return `${value[0]}勝 ${value[1]}敗 ${value[2]}分`;
  return /rate$/i.test(key) ? value.toFixed(1) + "%" : value;
}

function renderStats(matches, team) {
  const cards = $("selected-team-stats");
  const chart = $("team-chart");
  cards.replaceChildren();
  chart.classList.toggle("hidden", !team);
  $("chart-bars").replaceChildren();
  $("chart-group").onchange = null;
  if (!team) return;
  const related = matches.filter(row => rowValue(row, "チームA") === team || rowValue(row, "チームB") === team);
  const totals = summarize(related, team);
  function draw() {
    const byDay = $("chart-group").value === "day";
    const groups = new Map();
    for (const row of related) {
      const time = dateValue(rowValue(row, "日時"));
      const opponent = rowValue(row, "チームA") === team ? "チームB" : "チームA";
      const label = byDay ? (time ? new Date(time).toLocaleDateString("sv-SE") : "日付不明")
        : text(rowValue(row, opponent)) || "相手不明";
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(row);
    }
    const entries = [...groups].sort(([a], [b]) => a.localeCompare(b, "ja", { numeric: true }))
      .map(([label, group]) => [label, summarize(group, team)]);
    const stacked = activeMetric === "results";
    const max = /rate$/i.test(activeMetric) ? 100 : entries.reduce((n, [, stats]) =>
      Math.max(n, stacked ? stats.count : stats[activeMetric]), 1);
    $("chart-title").textContent = metrics.find(([key]) => key === activeMetric)[1];
    $("chart-legend").classList.toggle("hidden", !stacked || !entries.length);
    $("chart-bars").innerHTML = entries.map(([label, stats]) => {
      const value = stats[activeMetric];
      const segments = (stacked ? value : [value]).map(n => `<i style="width:${n / max * 100}%"></i>`).join("");
      return `<div class="chart-row"><span>${escapeHtml(label)}</span>
        <div class="chart-track" aria-hidden="true">${segments}</div>
        <b>${metricValue(activeMetric, value)}</b></div>`;
    }).join("") || '<p class="muted">この期間にマッチはありません。</p>';
    $("chart-bars").scrollTop = 0;
    for (const card of cards.children) card.setAttribute("aria-pressed", card.dataset.key === activeMetric);
  }
  for (const [key, label] of metrics) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "stat-card";
    card.dataset.key = key;
    card.setAttribute("aria-controls", "team-chart");
    card.innerHTML = `<span>${label}</span><strong>${metricValue(key, totals[key])}</strong>`;
    card.onclick = () => { activeMetric = key; draw(); };
    cards.append(card);
  }
  $("chart-group").onchange = draw;
  draw();
}
function renderHistory(filtered) {
  const team = $("team-filter").value; const result = $("result-filter").value; const kind = $("kind-filter").value;
  const visible = filtered.filter((row) => { if (team && rowValue(row, "チームA") !== team && rowValue(row, "チームB") !== team) return false; const recordKind = rowValue(row, "記録種別"); if (kind === "match" && recordKind !== "マッチ") return false; if (kind === "series" && recordKind !== "試合結果") return false; if (kind === "unsent" && !isUnsent(row)) return false; if (result !== "all") { const winner = recordKind === "試合結果" ? rowValue(row, "総合勝者") : rowValue(row, "マッチ勝者"); if (result === "draw" && winner !== "引き分け") return false; if (team && result === "win" && winner !== team) return false; if (team && result === "loss" && (winner === team || winner === "引き分け")) return false; } return true; });
  const ordered = [...visible].sort((a, b) => dateValue(rowValue(b, "日時")) - dateValue(rowValue(a, "日時"))); if ($("sort-filter").value === "old") ordered.reverse(); const latest = ordered.slice(0, 100); const list = $("history-list");
  $("history-status").textContent = `保存済み ${rows.length}件 / 確認用 0件 / 表示 ${visible.length}件`;
  list.innerHTML = latest.map((row) => { const a = rowValue(row, "チームA"); const b = rowValue(row, "チームB"); const winner = rowValue(row, "記録種別") === "試合結果" ? rowValue(row, "総合勝者") : rowValue(row, "マッチ勝者"); return `<article class="history-card"><h3>${escapeHtml(a)} <span class="muted">vs</span> ${escapeHtml(b)}</h3><p>${escapeHtml(rowValue(row, "日時"))} / ${escapeHtml(rowValue(row, "コート"))} / ${escapeHtml(rowValue(row, "種別"))} / 第${escapeHtml(rowValue(row, "マッチ番号") || "-")}マッチ</p><p class="winner">勝者: ${escapeHtml(winner || "未確定")}　得点 ${escapeHtml(rowValue(row, "チームA得点"))} - ${escapeHtml(rowValue(row, "チームB得点"))}　紫 ${escapeHtml(rowValue(row, "チームA紫"))} - ${escapeHtml(rowValue(row, "チームB紫"))}</p></article>`; }).join("") || `<p class="muted">履歴がありません。</p>`;
}
function animationSettingsFromForm() { return { enabled: $("glitch-enabled").checked, intervalMinutes: clamp($("glitch-interval-minutes").value, 0.5, 60), durationSeconds: clamp($("glitch-duration-seconds").value, 0.2, 3), noiseStrength: clamp($("glitch-noise-strength").value, 0, 100), noisePattern: $("glitch-noise-pattern").value, lineGap: clamp($("glitch-line-gap").value, 0, 500) }; }
function setAnimationControlsDisabled(disabled) { ["glitch-interval-minutes", "glitch-duration-seconds", "glitch-noise-strength", "glitch-noise-pattern", "glitch-line-gap"].forEach((id) => { $(id).disabled = disabled; }); }
function syncAnimationSettingsForm() { $("glitch-enabled").checked = animationSettings.enabled; $("glitch-interval-minutes").value = animationSettings.intervalMinutes; $("glitch-duration-seconds").value = animationSettings.durationSeconds; $("glitch-noise-strength").value = animationSettings.noiseStrength; $("glitch-noise-pattern").value = animationSettings.noisePattern; $("glitch-line-gap").value = animationSettings.lineGap; setAnimationControlsDisabled(!animationSettings.enabled); $("animation-settings-status").textContent = ""; }
function openAnimationSettings() { syncAnimationSettingsForm(); $("animation-settings-dialog").showModal(); }
function saveAnimationSettings(event) { event.preventDefault(); animationSettings = animationSettingsFromForm(); localStorage.setItem(animationSettingsStorageKey, JSON.stringify(animationSettings)); schedulePeriodicGlitch(); $("animation-settings-status").textContent = animationSettings.enabled ? `${animationSettings.intervalMinutes}分間隔で保存しました。` : "グリッチ演出を無効にしました。"; window.setTimeout(() => $("animation-settings-dialog").close(), 450); }
function startLogin(savedLogin = null) {
  stopRequest();
  const password = normalizedPassword(savedLogin?.password ?? $("password").value);
  let account = Object.hasOwn(managedAccounts, password) ? managedAccounts[password] : null;
  if (!account) {
    $("login-status").textContent = "管理者パスワードを確認してください。";
    return;
  }
  const saved = readSaved(seasonKey("tennis-assist-admin-v1"));
  if (season2027) {
    const admin = readSaved(seasonKey("tennis-assist-admin-session-v1"));
    const url = text(saved.gasUrl);
    if (!admin.active || admin.adminKey !== password || !saved.gasConnectedAt || saved.gasConnectedUrl !== url ||
        !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url) ||
        Object.values(managedAccounts).some(item => item.url === url)) {
      $("login-status").textContent = "2027版のメインアプリで同じ管理者としてログインし、2027年用のGASに接続してください。";
      return;
    }
    account = { label: account.label + "（2027）", url };
  }
  const verified = savedLogin?.destination === account.url && savedLogin.sheet === (account.sheet || "");
  if (savedLogin && !verified && (season2027 || savedLogin.destination)) {
    clearSavedLogin();
    $("login-status").textContent = "接続先を確認するため、もう一度ログインしてください。";
    return;
  }
  const apiKey = text(savedLogin?.apiKey ?? $("api-key").value) || text(saved.apiKey) || (password === "shukugawa" ? "GAS" : password);
  if (!savedLogin) clearSavedLogin(account);
  session = { account, password, apiKey, columns: [], ready: false, auto: !!savedLogin,
    remember: $("remember-login").checked, persisted: !!savedLogin, failures: 0 };
  if (verified && restoreHistoryCache(account)) {
    session.ready = true;
    showLoggedInView(account, false);
  }
  return loadHistory();
}

function sessionStillValid() {
  if (!session) return false;
  if (session.persisted) {
    const stored = readSaved(loginStorageKey);
    if (!stored.remember || stored.password !== session.password || stored.apiKey !== session.apiKey ||
        (stored.destination && stored.destination !== session.account.url)) {
      logout(false);
      return false;
    }
  }
  if (season2027) {
    const admin = readSaved(seasonKey("tennis-assist-admin-session-v1"));
    const settings = readSaved(seasonKey("tennis-assist-admin-v1"));
    if (!admin.active || admin.adminKey !== session.password || !settings.gasConnectedAt ||
        settings.gasUrl !== session.account.url || settings.gasConnectedUrl !== session.account.url) {
      logout();
      return false;
    }
  }
  return true;
}

function resumeLogin() {
  if (sessionStillValid() && session.failures && !session.controller && navigator.onLine) loadHistory();
}

window.addEventListener("online", resumeLogin);
window.addEventListener("pageshow", event => {
  if (event.persisted) resumeLogin();
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) resumeLogin();
});
window.addEventListener("storage", sessionStillValid);
$("remember-login").addEventListener("change", () => {
  if (!$("remember-login").checked) clearSavedLogin();
});
$("login-form").addEventListener("input", () => {
  if (session && !session.ready) {
    stopRequest();
    $("login-status").textContent = "";
  }
});
function setCredentialVisibility(button, visible) {
  const field = button.parentElement.querySelector("input");
  field.type = visible ? "text" : "password";
  button.setAttribute("aria-pressed", String(visible));
}

const visibilityButtons = document.querySelectorAll(".visibility-toggle");
for (const button of visibilityButtons) {
  button.addEventListener("click", () => {
    setCredentialVisibility(button, button.parentElement.querySelector("input").type === "password");
  });
}
$("login-form").addEventListener("submit", () => {
  for (const button of visibilityButtons) setCredentialVisibility(button, false);
});

$("login-form").addEventListener("submit", event => { event.preventDefault(); startLogin(); }); $("login-form").addEventListener("keydown", (event) => { if (event.key !== "Enter" || event.isComposing || event.target.tagName !== "INPUT") return; event.preventDefault(); $("login-form").requestSubmit(); }); $("logout").addEventListener("click", () => logout());
$("refresh").addEventListener("click", loadHistory);
["period", "date-from", "date-to", "stats-team", "team-filter", "result-filter", "kind-filter", "sort-filter"].forEach((id) => $(id).addEventListener("change", () => { render(); if (id === "kind-filter") playTextGlitch($("viewer")); }));
$("public-login-tab").addEventListener("click", () => showPublicPane("login-panel", true)); $("public-links-tab").addEventListener("click", () => showPublicPane("public-links")); $("public-rules-tab").addEventListener("click", () => showPublicPane("public-rules")); $("animation-settings-open").addEventListener("click", openAnimationSettings); $("animation-settings-close").addEventListener("click", () => $("animation-settings-dialog").close()); $("animation-settings-form").addEventListener("submit", saveAnimationSettings); $("glitch-enabled").addEventListener("change", () => setAnimationControlsDisabled(!$("glitch-enabled").checked)); $("glitch-preview").addEventListener("click", () => { const savedSettings = animationSettings; animationSettings = { ...animationSettingsFromForm(), enabled: true }; playTextGlitch($("animation-settings-dialog"), true); animationSettings = savedSettings; }); document.querySelectorAll("[data-rule-pdf-src]").forEach((link) => link.addEventListener("click", (event) => { const source = link.dataset.rulePdfSrc; if (!source) return; event.preventDefault(); currentRulePdfExternalUrl = link.href; loadRulePdf(source); })); $("rule-pdf-reload").addEventListener("click", () => loadRulePdf($("rule-pdf-frame").dataset.loadedSrc || $("rule-pdf-frame").dataset.src, true)); $("rule-pdf-open").addEventListener("click", () => window.open(currentRulePdfExternalUrl, "_blank", "noopener")); $("rule-pdf-fullscreen").addEventListener("click", async () => { try { await $("rule-pdf-viewer").requestFullscreen(); } catch { window.open(currentRulePdfExternalUrl, "_blank", "noopener"); } }); $("rule-search-button").addEventListener("click", () => { const query = $("rule-search").value.trim(); if (query) { currentRulePdfExternalUrl = "https://drive.google.com/file/d/1JMmggxMfSWABUcA5sbM9U3qffb-ZMb2U/view?usp=sharing"; loadRulePdf(`https://drive.google.com/file/d/1JMmggxMfSWABUcA5sbM9U3qffb-ZMb2U/preview#search=${encodeURIComponent(query)}`, true); } }); window.addEventListener("offline", () => { if (!$("rule-pdf-viewer").classList.contains("is-loading")) return; ++rulePdfRequestId; window.clearTimeout(rulePdfLoadTimer); window.clearTimeout(rulePdfStartTimer); setRulePdfState("is-offline", "インターネット接続がありません", "接続が戻ると自動的に再読み込みします。"); }); window.addEventListener("online", () => { if (!$("public-rules").classList.contains("hidden") && $("rule-pdf-viewer").classList.contains("is-offline")) loadRulePdf($("rule-pdf-frame").dataset.loadedSrc || $("rule-pdf-frame").dataset.src, true); }); renderPublicLinks();
$("public-links-tab").addEventListener("click", () => playTextGlitch($("public-links")));
$("public-rules-tab").addEventListener("click", () => playTextGlitch(document.querySelector("#public-rules .section-heading")));
function restoreLogin() {
  const saved = readSaved(loginStorageKey);
  if (saved.remember === true && typeof saved.password === "string" && typeof saved.apiKey === "string") {
    $("remember-login").checked = true;
    startLogin(saved);
  }
}
restoreLogin();
