// ▼ Step 3で控えた値に書き換えてください
const SUPABASE_URL = "https://xdnjpcotgcuvkhlkftlm.supabase.co";
const SUPABASE_KEY = "sb_publishable_KaHYLzn6NyFRYTTRp0cs-A_n8QqRT09";

// ▼ タグ定義（後から追加・削除・名称変更できます）
const TAG_CONFIG = [
  { id: "seitei", label: "制定", children: ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"] },
  { id: "koryu_seiza", label: "古流正座", children: ["前", "右", "左", "後", "八重垣", "受流", "介錯", "附込", "月影", "追風", "抜打"] },
  { id: "koryu_tatehiza", label: "古流立膝", children: ["横雲", "虎一足", "稲妻", "浮雲", "颪", "岩波", "鱗返", "浪返", "滝落", "真向"] },
  { id: "other", label: "その他", children: ["礼法", "刀法", "身体操法", "小ネタ", "人/大学/組織", "総合"] }
];

// Supabaseクライアント初期化（全ページ共通）
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// 確度の色計算（ライト・ダーク対応）
function getAccColor(n) {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const hue = Math.round(210 - (n - 1) * 0.7);
  return `hsl(${hue}, ${n < 25 ? 18 : 55}%, ${isDark ? 62 : 36}%)`;
}

// 日時フォーマット
function formatDate(isoStr) {
  if (!isoStr) return "";
  const d = new Date(isoStr);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}