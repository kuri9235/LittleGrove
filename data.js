/* ============================================
   網站內容都在這裡，平常只需要改這個檔案
   圖片放進 images 資料夾，檔名要完全一樣（大小寫也是）
   ============================================ */

// ===== 世界觀 =====
const worlds = [
  { name: "世界觀一", intro: "一句話介紹這個世界。", image: "images/world1.jpg", url: "https://example.com/world-1" },
  { name: "世界觀二", intro: "一句話介紹這個世界。", image: "images/world2.jpg", url: "https://example.com/world-2" },
  { name: "世界觀三", intro: "一句話介紹這個世界。", image: "images/world3.jpg", url: "https://example.com/world-3" },
];

// ===== OC 名冊（新增角色：複製一行，改內容；篩選按鈕會自動產生） =====
const ocs = [
  { name: "角色 A", image: "images/oc-a.jpg", world: "世界觀一", gender: "女", race: "人類" },
  { name: "角色 B", image: "images/oc-b.jpg", world: "世界觀一", gender: "男", race: "精靈" },
  { name: "角色 C", image: "images/oc-c.jpg", world: "世界觀二", gender: "無性別", race: "獸人" },
  { name: "角色 D", image: "images/oc-d.jpg", world: "世界觀三", gender: "女", race: "人類" },
];

// ===== 篩選分類（左邊是上面的欄位名稱，右邊是畫面顯示的文字） =====
const filterGroups = { world: "世界觀", gender: "性別", race: "種族" };
