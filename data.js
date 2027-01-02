/* ============================================
   網站內容都在這裡，平常只需要改這個檔案
   圖片放進 images 資料夾，檔名要完全一樣（大小寫也是）
   ============================================ */

// ===== 世界觀 =====
const worlds = [
  { name: "遙天", intro: "終有一日，我們將跨越雲端，觸碰那遙不可及的天空。", image: "images/world1.jpg", url: "https://kurikasuga.wixsite.com/faraway" },
  { name: "Eternal Night 永夜", intro: "永恆的寒冬降臨，斷翼之龍拔下最後一根羽毛，燃燒殆盡。", image: "images/world2.jpg", url: "https://kuri9235.github.io/eternal-night/" },
  { name: "When the Bell Tolls 喪鐘", intro: "在死亡的鐘聲響起前，扭轉命運吧！", image: "images/world3.jpg", url: "" },
  { name: "金色時光", intro: "溫暖而青澀的，我們的金色時光。", image: "images/world4.jpg", url: "https://sites.google.com/view/wnbsd/full-page-embed" },
  { name: "企劃", intro: "放置為噗浪企劃而生的角色，世界觀非我原創。", image: "images/others.jpg", url: "" },
];

// ===== OC 名冊（新增角色：複製一行，改內容；篩選按鈕會自動產生） =====
const ocs = [
  { name: "千翎", image: "images/ling.jpg", world: "遙天", gender: "女", race: "亞人" },
  { name: "燿逐", image: "images/yao.jpg", world: "遙天", gender: "男", race: "亞人" },
  { name: "千華", image: "images/hua.jpg", world: "遙天", gender: "男", race: "亞人" },
  { name: "瑤英", image: "images/ying.jpg", world: "遙天", gender: "女", race: "人類" },
  { name: "青彧", image: "images/yu.jpg", world: "遙天", gender: "男", race: "亞人" },
  { name: "蘇錦", image: "images/jin.jpg", world: "遙天", gender: "女", race: "人類" },
  { name: "伊妲莉亞", image: "images/idalia.jpg", world: "永夜", gender: "女", race: "龍人" },
  { name: "摩里西奧", image: "images/mauricio.jpg", world: "永夜", gender: "男", race: "龍人" },
  { name: "奧蘿爾", image: "images/aurore.jpg", world: "永夜", gender: "女", race: "龍人" },
  { name: "克雷格", image: "images/craig.jpg", world: "喪鐘", gender: "男", race: "人類" },
  { name: "希亞拉", image: "images/ciara.jpg", world: "喪鐘", gender: "女", race: "精靈" },
  { name: "裴洛", image: "images/luo.jpg", world: "金色時光", gender: "男", race: "人類" },
  { name: "莫莉", image: "images/li.jpg", world: "金色時光", gender: "女", race: "人類" },
  { name: "伊凡", image: "images/evan.jpg", world: "企劃", gender: "男", race: "人類" },
  { name: "菲莉西亞", image: "images/felicia.jpg", world: "企劃", gender: "女", race: "人類" },
  { name: "柯林", image: "images/colin.jpg", world: "企劃", gender: "男", race: "亞人" },
  { name: "西西莉亞", image: "images/cecilia.jpg", world: "企劃", gender: "女", race: "人類" },
  { name: "米絲蒂", image: "images/misty.jpg", world: "企劃", gender: "女", race: "人魚" },
];

// ===== 篩選分類（左邊是上面的欄位名稱，右邊是畫面顯示的文字） =====
const filterGroups = { world: "世界觀", gender: "性別", race: "種族" };
