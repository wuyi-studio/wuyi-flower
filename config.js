/**
 * =========================================================================
 * 🌸 WUYI Flower 梧藝花藝 門市花束預訂・急單詢價 - 每週設定檔 (config.js)
 * =========================================================================
 * 
 * 💡 說明：
 * 每週更換照片、增減花束款式、修改自取時間、公休日或加購價格時，
 * 店家可直接編輯此檔案即可即時生效！
 */

const CONFIG = {
  // 1. 官方 LINE 帳號 ID (傳送訊息與加入好友專用)
  lineOaId: "@230fpemy",

  // 2. 門市資訊與取貨預訂設定
  booking: {
    minDaysNoticeGeneral: 1, // 一般花束最快預訂：1 代表「明日取貨」（急單不接當日）
    minDaysNoticeClear: 0,   // 透明包裝花束支援「當日取貨」（0 代表今日）
    maxDaysAhead: 14,        // 最遠可訂天數：14 代表「兩週內」
    closedDates: ["2026-10-27", "2026-11-24", "2026-12-01"], // 特定公休日 (格式: YYYY-MM-DD)
    weeklyClosedDay: 1,      // 每週固定公休：1 代表「週一」 (0:週日, 1:週一, 2:週二...)
    pickupAddress: "台南市中西區友愛街93號",
    pickupTimeRange: "15:00～19:00",
    pickupTimes: [
      "15:00", "15:30", "16:00", "16:30",
      "17:00", "17:30", "18:00", "18:30", "19:00"
    ]
  },

  // 3. 花束款式分類標籤（已精簡為 15 款）
  categories: [
    { id: "all", name: "全部款式", count: 15 },
    { id: "delicate", name: "精緻包裝", desc: "多層次立體包裝，大氣飽滿" },
    { id: "clear", name: "韓系透包", desc: "清爽透明感，當日可購買" },
    { id: "cone", name: "造型甜筒", desc: "可加購$50硬紙款" },
    { id: "stripe", name: "時髦條紋", desc: "含專屬提袋＋品牌小卡" }
  ],

  // 4. 花束展示照片清單（共 15 款，依指定順序 1～15 嚴格編號）
  flowerPhotos: [
    // --- 精緻包裝系列 (款式 1~4) ---
    {
      id: "f1",
      no: 1,
      category: "delicate",
      styleKey: "精緻",
      file: "./photos/fl_delicate_purple.jpg",
      title: "款式 1｜精緻包裝・浪漫粉紫",
      spec: "多層次立體法式包裝 / 當季飽滿花材",
      priceTag: "$1,280 起",
      defaultPrice: 1500,
      allowedPrices: [1280, 1500, 1800]
    },
    {
      id: "f2",
      no: 2,
      category: "delicate",
      styleKey: "精緻",
      file: "./photos/fl_delicate_blue.jpg",
      title: "款式 2｜精緻包裝・冰藍晨露",
      spec: "多層次立體法式包裝 / 當季飽滿花材",
      priceTag: "$1,280 起",
      defaultPrice: 1500,
      allowedPrices: [1280, 1500, 1800]
    },
    {
      id: "f3",
      no: 3,
      category: "delicate",
      styleKey: "精緻",
      file: "./photos/fl_delicate_pink.jpg",
      title: "款式 3｜精緻包裝・溫柔嫣粉",
      spec: "多層次立體法式包裝 / 當季飽滿花材",
      priceTag: "$1,280 起",
      defaultPrice: 1500,
      allowedPrices: [1280, 1500, 1800]
    },
    {
      id: "f4",
      no: 4,
      category: "delicate",
      styleKey: "精緻",
      file: "./photos/fl_delicate_white_green.jpg",
      title: "款式 4｜精緻包裝・清新白綠",
      spec: "多層次立體法式包裝 / 當季飽滿花材",
      priceTag: "$1,280 起",
      defaultPrice: 1500,
      allowedPrices: [1280, 1500, 1800]
    },

    // --- 透明包裝花束系列 (依指定排序重整為 款式 5~9) ---
    {
      id: "f5",
      no: 5,
      category: "clear",
      styleKey: "透包",
      file: "./photos/fl_clear_summer_main.jpg",
      title: "款式 5｜透明包裝花束・夏日繽紛",
      spec: "清爽透明包裝（當日可購買） / 簡約文青花束",
      priceTag: "$390 起",
      defaultPrice: 500,
      allowedPrices: [390, 500, 600, 800, 1000, 1200]
    },
    {
      id: "f6",
      no: 6,
      category: "clear",
      styleKey: "透包",
      file: "./photos/fl_clear_white_500.jpg",
      title: "款式 6｜透明包裝花束・純白小輕巧",
      spec: "清爽透明包裝（當日可購買） / 純白系小花束",
      priceTag: "$390 起",
      defaultPrice: 390,
      allowedPrices: [390, 500, 600, 800, 1000, 1200]
    },
    {
      id: "f7",
      no: 7,
      category: "clear",
      styleKey: "透包",
      file: "./photos/fl_clear_blue_500.jpg",
      title: "款式 7｜透明包裝花束・湛藍小輕巧",
      spec: "清爽透明包裝（當日可購買） / 藍白系小花束",
      priceTag: "$390 起",
      defaultPrice: 390,
      allowedPrices: [390, 500, 600, 800, 1000, 1200]
    },
    {
      id: "f8",
      no: 8,
      category: "clear",
      styleKey: "透包",
      file: "./photos/fl_clear_peach_1500.jpg",
      title: "款式 8｜透明包裝花束加上粉色襯紙",
      spec: "透明包裝搭配柔粉色內襯紙（當日可購買）",
      priceTag: "$490 起",
      defaultPrice: 500,
      allowedPrices: [390, 500, 600, 800, 1000, 1200],
      autoTissue: "純色襯紙 (粉色)"
    },
    {
      id: "f9",
      no: 9,
      category: "clear",
      styleKey: "透包",
      file: "./photos/fl_clear_blue_1500.jpg",
      title: "款式 9｜透明包裝花束加上藍色襯紙",
      spec: "透明包裝搭配天空藍內襯紙（當日可購買）",
      priceTag: "$490 起",
      defaultPrice: 500,
      allowedPrices: [390, 500, 600, 800, 1000, 1200],
      autoTissue: "純色襯紙 (藍色)"
    },

    // --- 造型甜筒系列 (款式 10~12，可加購 $50 硬紙款) ---
    {
      id: "f10",
      no: 10,
      category: "cone",
      styleKey: "甜筒",
      file: "./photos/fl_cone_pink_gingham.jpg",
      title: "款式 10｜造型甜筒・粉白野餐格紋",
      spec: "甜筒造型包裝紙 / 可加購 $50 硬紙款",
      priceTag: "S $500 / M $700 / L $900",
      defaultPrice: 500,
      coneSizes: [
        { name: "甜筒 S", price: 500, desc: "精緻小巧 (約 5~7 支花材)" },
        { name: "甜筒 M", price: 700, desc: "豐富適中 (約 8~10 支花材)" },
        { name: "甜筒 L", price: 900, desc: "澎湃飽滿 (約 10~12 支花材)" }
      ]
    },
    {
      id: "f11",
      no: 11,
      category: "cone",
      styleKey: "甜筒",
      file: "./photos/fl_cone_blue_gingham.jpg",
      title: "款式 11｜造型甜筒・晴空藍白格紋",
      spec: "甜筒造型包裝紙 / 可加購 $50 硬紙款",
      priceTag: "S $500 / M $700 / L $900",
      defaultPrice: 500,
      coneSizes: [
        { name: "甜筒 S", price: 500, desc: "精緻小巧 (約 5~7 支花材)" },
        { name: "甜筒 M", price: 700, desc: "豐富適中 (約 8~10 支花材)" },
        { name: "甜筒 L", price: 900, desc: "澎湃飽滿 (約 10~12 支花材)" }
      ]
    },
    {
      id: "f12",
      no: 12,
      category: "cone",
      styleKey: "甜筒",
      file: "./photos/fl_cone_pink_flower.jpg",
      title: "款式 12｜造型甜筒・俏皮粉嫩小花",
      spec: "甜筒造型包裝紙 / 可加購 $50 硬紙款",
      priceTag: "S $500 / M $700 / L $900",
      defaultPrice: 500,
      coneSizes: [
        { name: "甜筒 S", price: 500, desc: "精緻小巧 (約 5~7 支花材)" },
        { name: "甜筒 M", price: 700, desc: "豐富適中 (約 8~10 支花材)" },
        { name: "甜筒 L", price: 900, desc: "澎湃飽滿 (約 10~12 支花材)" }
      ]
    },

    // --- 特色條紋系列 (款式 13~15，已含提袋+小卡) ---
    {
      id: "f13",
      no: 13,
      category: "stripe",
      styleKey: "條紋",
      file: "./photos/fl_stripe_yellow.jpg",
      title: "款式 13｜特色條紋・陽光向日葵黃",
      spec: "特色條紋外層（已含專屬提袋＋品牌小卡）",
      priceTag: "S $680 / M $880 / L $1,200",
      defaultPrice: 680,
      stripeSizes: [
        { name: "條紋 S", price: 680, desc: "含提袋+小卡 (約 6~8 支花材)" },
        { name: "條紋 M", price: 880, desc: "含提袋+小卡 (約 8~10 支花材)" },
        { name: "條紋 L", price: 1200, desc: "含提袋+小卡 (約 10~12 支花材)" }
      ]
    },
    {
      id: "f14",
      no: 14,
      category: "stripe",
      styleKey: "條紋",
      file: "./photos/fl_stripe_pink.jpg",
      title: "款式 14｜特色條紋・櫻粉蜜桃",
      spec: "特色條紋外層（已含專屬提袋＋品牌小卡）",
      priceTag: "S $680 / M $880 / L $1,200",
      defaultPrice: 680,
      stripeSizes: [
        { name: "條紋 S", price: 680, desc: "含提袋+小卡 (約 6~8 支花材)" },
        { name: "條紋 M", price: 880, desc: "含提袋+小卡 (約 8~10 支花材)" },
        { name: "條紋 L", price: 1200, desc: "含提袋+小卡 (約 10~12 支花材)" }
      ]
    },
    {
      id: "f15",
      no: 15,
      category: "stripe",
      styleKey: "條紋",
      file: "./photos/fl_stripe_blue.jpg",
      title: "款式 15｜特色條紋・蔚藍晴空",
      spec: "特色條紋外層（已含專屬提袋＋品牌小卡）",
      priceTag: "S $680 / M $880 / L $1,200",
      defaultPrice: 680,
      stripeSizes: [
        { name: "條紋 S", price: 680, desc: "含提袋+小卡 (約 6~8 支花材)" },
        { name: "條紋 M", price: 880, desc: "含提袋+小卡 (約 8~10 支花材)" },
        { name: "條紋 L", price: 1200, desc: "含提袋+小卡 (約 10~12 支花材)" }
      ]
    }
  ],

  // 5. 花材主色系選擇（與櫃檯結帳系統相同）
  flowerColors: [
    { name: "無指定（由花藝師搭配）", code: "#888888", textColor: "#ffffff" },
    { name: "白", code: "#ffffff", border: "#222222", textColor: "#222222" },
    { name: "綠", code: "#10ac84", textColor: "#ffffff" },
    { name: "藍", code: "#2e86de", textColor: "#ffffff" },
    { name: "粉", code: "#ff6b81", textColor: "#ffffff" },
    { name: "黃", code: "#fed330", textColor: "#222222" },
    { name: "紫", code: "#8854d0", textColor: "#ffffff" },
    { name: "橘", code: "#ff9f43", textColor: "#ffffff" },
    { name: "黑", code: "#222f3e", textColor: "#ffffff" },
    { name: "其他（請在備註說明）", code: "linear-gradient(135deg,#a55eea,#45aaf2)", textColor: "#ffffff" }
  ],

  // 6. 襯紙選項（甜筒/條紋不適用）
  tissues: [
    { name: "無襯紙 ($0)", fee: 0 },
    { name: "純色襯紙 (+100)", fee: 100 },
    { name: "網格襯紙 (+100)", fee: 100 }
  ],

  // 7. 外包裝紙選項（精緻款 / 透包款可選）
  wraps: [
    "無指定（由花藝師搭配）", "白", "綠", "藍", "粉", "黃", "紫", "橘", "黑", "其他"
  ],

  // 8. 加購商品清單（依要求僅保留：花束提袋 $40）
  addons: [
    { id: "bag", name: "🛍️ 花束專屬提袋 $40/個", price: 40, desc: "高透亮厚磅手提袋（條紋款已內含）" }
  ]
};
