/* =====================================================================
   DARCSPORT FULL COLLECTION CATALOG (Synced from darcsportvietnam.vercel.app)
   100% absolute CDN & asset URLs — zero broken images on GitHub Pages
   ===================================================================== */
window.DARCSPORT_DATA = (() => {
  const CDN = "https://cdn.shopify.com/s/files/1/0866/5968/files/";
  const PROD = "https://cdn.shopify.com/s/files/1/0866/5968/products/";
  const SH = "https://cdn.shopify.com/s/files/1/0866/5968/";
  const DARC_ORIGIN = "https://darcsportvietnam.vercel.app/";

  const imgUrl = (f, w) => {
    if (!f) return "";
    if (f.startsWith("img/")) return DARC_ORIGIN + f;
    if (f.startsWith("http")) return f + (w && !f.includes("?") ? "?width=" + w : "");
    return CDN + f + (w ? "?width=" + w : "");
  };

  const shopUrl = (f, w) => SH + f + (w ? "?width=" + w : "");

  const RATE = 26300; // 1 USD ≈ 26,300₫
  const SZ_MEN = ["S", "M", "L", "XL", "2XL"];
  const SZ_SHE = ["XS", "S", "M", "L"];

  const HERO = [
    {
      img: imgUrl("CV1_448c76b8-414c-4b71-b7dc-30a4960b74e8.jpg", 1200),
      kick: "IN STOCK & PRE-ORDER · DROP 01",
      title: "Man vs. Machine",
      desc: "Chrome thorns, cyber skulls and raw-hem heavyweight cuts. Bộ sưu tập mới nhất đã cập bến Việt Nam."
    },
    {
      img: imgUrl("SZ11.jpg", 1200),
      kick: "LIMITED COLLAB · DROP 02",
      title: "Attack on Titan",
      desc: "Darc Sport × Attack on Titan. Thiết kế giới hạn chính hãng nhập Mỹ — Freeship toàn quốc."
    },
    {
      img: imgUrl("DF22.jpg", 1200),
      kick: "HOLIDAY SHOP · DROP 03",
      title: "A Darc Christmas",
      desc: "Quà tặng dành riêng cho The Pack. Wolves Forever — Never Ever Give Up."
    }
  ];

  const TEES_RAW = [
    ["Graphic Tee No. 01 | Black", "tee"],
    ["Graphic Tee No. 02 | White", "tee-white"],
    ["Graphic Tee No. 03 | Black", "tee"],
    ["Graphic Tee No. 04 | Black", "tee"],
    ["Graphic Tee No. 05 | Black", "tee"],
    ["Graphic Tee No. 06 | White", "tee-white"],
    ["Graphic Tee No. 07 | Black", "tee"],
    ["Graphic Tee No. 08 | Sand", "tee-sand"],
    ["Graphic Tee No. 09 | Black", "tee"],
    ["Graphic Tee No. 10 | Purple Wash", "tee"],
    ["Graphic Tee No. 11 | Black", "tee"],
    ["Graphic Tee No. 12 | White", "tee-white"],
    ["Graphic Tee No. 13 | Black", "tee"],
    ["Graphic Tee No. 14 | Black", "tee"],
    ["Graphic Tee No. 15 | Black", "tee"],
    ["Graphic Tee No. 16 | Black", "tee"],
    ["Graphic Tee No. 17 | Black", "tee"],
    ["Graphic Tee No. 18 | Black", "tee"],
    ["Graphic Tee No. 19 | Black", "tee"],
    ["Graphic Tee No. 20 | Black", "tee"],
    ["Graphic Tee No. 21 | Black", "tee"],
    ["Graphic Tee No. 22 | Black", "tee"],
    ["Graphic Tee No. 23 | Black", "tee"],
    ["Graphic Tee No. 24 | Black", "tee"],
    ["Graphic Tee No. 25 | Black", "tee"],
    ["Graphic Tee No. 26 | Black", "tee"],
    ["Graphic Tee No. 27 | Black", "tee"],
    ["Graphic Tee No. 28 | Black", "tee"],
    ["Graphic Tee No. 29 | Black", "tee"],
    ["Graphic Tee No. 30 | Black", "tee"]
  ];

  const TEES = TEES_RAW.map((r, i) => {
    const parts = r[0].split(" | ");
    return {
      id: "tee-" + (i + 1),
      name: parts[0],
      color: parts[1] || "Black",
      fullName: r[0],
      priceUsd: null,
      category: "Men",
      subcat: "Tee",
      sizes: SZ_MEN,
      img: imgUrl("img/tees/p" + i + ".jpg"),
      imgAlt: imgUrl("img/tees/p" + i + ".jpg"),
      tag: "MEN",
      index: String(i + 1).padStart(2, "0")
    };
  });

  const SHE_RAW = [
    ["Big Wolf She Cycling Jersey | White", 75, ["A42I4770.jpg", "JERSEYS-OHANA2_15of16.jpg"], "Jersey"],
    ["She Mori MMXV (Cropped) Racing Jersey | Vintage Plum/White", 75, ["wYLGfsNQ.jpg", "Mfglh9s7.jpg"], "Jersey"],
    ["Eternal Flame (LS) Energy Top | Mojave Brown", 40, ["0Xv3Zql.jpg", "mYjQMFiA.jpg"], "Tee"],
    ["A Woman Scorned \"Vintage Wyoming\" (Cropped) Hoodie | Black/Orange Lightning", 60, ["IG0knt_w.jpg", "HOODIESCROP-OHANA2_1of8.jpg"], "Hoodie"],
    ["She Dual Wolf Nikita Triangle Top | Black/Plum Serpent", 50, ["ULFlj6xA.jpg", "BIKINIS-OHANA2_1of12.jpg"], "Bra"],
    ["Run Free \"Premium Vintage\" (Cropped) Tee | Off White", 40, ["civIWwRx.jpg", "JHPodp-A.jpg"], "Tee"],
    ["Her Darcness \"Gwen\" (Cropped) Crewneck | Roman Red Tonal Sun Fade", 55, ["1G1A2703_1.jpg", "AAA09736_c941a2c5-ffc4-45ac-9ab5-12bfc8b5bab2.jpg"], "Crewneck"],
    ["Dual Everson Seamless Sports Bra | Black", 50, ["DUAL_EVERSON_SEAMLESS_SPORTS_BRA_blck4.jpg", "DUAL_EVERSON_SEAMLESS_SPORTS_BRA_blck.jpg"], "Bra"],
    ["Eternal Flame Raglan (Cropped) Crewneck | Black", 55, ["8wEnoQo3.jpg", "8UWEg0Q4.jpg"], "Crewneck"],
    ["Eternal Flame Energy Pump Shorts | Blue Crane", 55, ["AAA06934.jpg", "Screenshot_2025-03-05_171840.png"], "Shorts"],
    ["She Loyalty Armor Cycling Jersey | White", 75, [PROD + "image_c83054ae-8855-4bf9-b605-795964af0bb9.jpg", PROD + "image_f0eee564-012a-42d6-97d7-bff54d07cec3.jpg"], "Jersey"],
    ["She MMXV NFGU Muscle London (Cropped) Crewneck | Vintage Black", 50, [PROD + "image_ec231a5f-ef2f-47c7-92a8-bd6cf87d9657.jpg", PROD + "image_874cc322-7787-4ac4-8a2f-89b6aac3b7ef.jpg"], "Crewneck"]
  ];

  const SHE = SHE_RAW.map((s, i) => {
    const parts = s[0].split(" | ");
    return {
      id: "she-" + (i + 1),
      name: parts[0],
      color: parts[1] || "",
      fullName: s[0],
      priceUsd: s[1],
      category: "She",
      subcat: s[3],
      sizes: SZ_SHE,
      img: imgUrl(s[2][0], 720),
      imgAlt: imgUrl(s[2][1], 720),
      tag: "SHE",
      index: String(i + 1).padStart(2, "0")
    };
  });

  const ORBIT_RAW = [
    ["Wolves Forever Sueded Walk 1-DIOS High Top Shoe | Black", 110, "3RUN-1-BUSHIDOcopy.jpg", ["4M/5W", "5M/6W", "6M/7W", "7M/8W", "8M/9W", "9M/10W"], "Footwear"],
    ["Wolves Cursive Nylon 5 Panel Hat | Black", 36, "13ACCESSORIES-CMcopy.jpg", ["O/S"], "Headwear"],
    ["Venice High Top Shoe | Black/Cream", 300, "1SHOES-HARLEYcopy_6b9eaabc-daa7-412a-8b1b-3398dad61d25.jpg", ["4M/5W", "5M/6W", "6M/7W", "7M/8W", "8M/9W", "9M/10W"], "Footwear"],
    ["Wolves Forever Sueded Walk 1-DIOS High Top Shoe | White", 110, "5RUN-1-BUSHIDOcopy.jpg", ["4M/5W", "5M/6W", "6M/7W", "7M/8W", "8M/9W", "9M/10W"], "Footwear"],
    ["Loyalty Trucker Hat | Black", 36, "3ACCESSORIES-CMcopy.jpg", ["O/S"], "Headwear"],
    ["Von Wolf Boots | Brown/Tan", 200, "1BOOTS-HHTWcopy.jpg", ["5M", "6M", "7M", "8M", "9M", "10M"], "Footwear"],
    ["Forged From Iron Dad Hat V2 | Cloud Pink", 36, "7ACCESSORIES-FTNcopy.jpg", ["O/S"], "Headwear"]
  ];

  const ORBIT = ORBIT_RAW.map((o, i) => {
    const parts = o[0].split(" | ");
    return {
      id: "orbit-" + (i + 1),
      name: parts[0],
      color: parts[1] || "",
      fullName: o[0],
      priceUsd: o[1],
      category: o[4],
      subcat: o[4],
      sizes: o[3],
      img: imgUrl(o[2], 720),
      imgAlt: imgUrl(o[2], 720),
      tag: o[4].toUpperCase(),
      index: String(i + 1).padStart(2, "0")
    };
  });

  const LOOKS = [
    {
      id: "look-1",
      name: "Lauren",
      modelImg: imgUrl("img/looks/0.webp"),
      runwayVideo: "./assets/runway/look_1_lauren.mp4",
      runwayPoster: "./assets/runway/look_1_lauren_poster.jpg",
      items: [
        { id: "lk-1a", name: "Wolf Lauren Side Lace Cami", color: "Black", priceUsd: 55, img: shopUrl("files/9TEESSHE-HxBcopy.jpg", 360), subcat: "Cami", sizes: SZ_SHE, pin: [54.2, 36.1] },
        { id: "lk-1b", name: "Wolves Chopper Wide Leg Carpenter Pant", color: "Warrior In Cream", priceUsd: 100, img: shopUrl("files/11BOTTOMSSHE-HxBcopy.jpg", 360), subcat: "Pants", sizes: SZ_SHE, pin: [51.7, 70.6] }
      ]
    },
    {
      id: "look-2",
      name: "Darc Koi",
      modelImg: imgUrl("img/looks/1.webp"),
      runwayVideo: "./assets/runway/cat_outerwear.mp4",
      runwayPoster: "./assets/runway/cat_outerwear_poster.jpg",
      items: [
        { id: "lk-2a", name: "Sakura Forever Denim Bomber", color: "Light Wash", priceUsd: 150, img: shopUrl("files/9OUTERWEAR-BUSHIDOcopy_8c9177db-b9c1-4648-8f6a-240d7e267854.jpg", 360), subcat: "Jacket", sizes: SZ_SHE, pin: [51.3, 32.5] },
        { id: "lk-2b", name: "Darc Koi Wide Leg Carpenter Denim", color: "Light Wash", priceUsd: 125, img: shopUrl("files/19BOTTOMSSHE-BUSHIDOcopy_25e0f805-0b72-429c-9a18-b3ea39093755.jpg", 360), subcat: "Denim", sizes: SZ_SHE, pin: [45.0, 70.7] }
      ]
    },
    {
      id: "look-3",
      name: "Everson",
      modelImg: imgUrl("img/looks/2.webp"),
      runwayVideo: "./assets/runway/look_3_everson.mp4",
      runwayPoster: "./assets/runway/look_3_everson_poster.jpg",
      items: [
        { id: "lk-3a", name: "Hannah Everson Seamless Tank", color: "Cool Shadow", priceUsd: 40, img: shopUrl("files/1G1A4266.jpg", 360), subcat: "Tank", sizes: SZ_SHE, pin: [53.7, 33.4] },
        { id: "lk-3b", name: "\"Everson Seamless\" Leggings", color: "Cool Shadow", priceUsd: 55, img: shopUrl("files/1G1A4240.jpg", 360), subcat: "Leggings", sizes: SZ_SHE, pin: [61.2, 69.3] }
      ]
    },
    {
      id: "look-4",
      name: "Forever",
      modelImg: imgUrl("img/looks/3.webp"),
      runwayVideo: "./assets/runway/look_4_forever.mp4",
      runwayPoster: "./assets/runway/look_4_forever_poster.jpg",
      items: [
        { id: "lk-4a", name: "Now and Forever \"Baby\" Tee", color: "Black", priceUsd: 38, img: shopUrl("files/AAA02256.jpg", 360), subcat: "Tee", sizes: SZ_SHE, pin: [45.3, 32.4] }
      ]
    },
    {
      id: "look-5",
      name: "Sakura",
      modelImg: imgUrl("img/looks/4.webp"),
      runwayVideo: "./assets/runway/look_5_sakura.mp4",
      runwayPoster: "./assets/runway/look_5_sakura_poster.jpg",
      items: [
        { id: "lk-5a", name: "Sakura Forever She Oversized Soccer Jersey", color: "Cherry Blossom", priceUsd: 60, img: shopUrl("files/9JERSEYS-SAKURAcopy.jpg", 360), subcat: "Jersey", sizes: SZ_SHE, pin: [51.7, 29.8] },
        { id: "lk-5b", name: "She Pearls Yara Pleated Sweat Pants", color: "Black", priceUsd: 65, img: shopUrl("files/13BOTTOMSSHE-SAKURAcopy.jpg", 360), subcat: "Pants", sizes: SZ_SHE, pin: [53.2, 71.1] }
      ]
    },
    {
      id: "look-6",
      name: "All of Us",
      modelImg: imgUrl("img/looks/5.webp"),
      runwayVideo: "./assets/runway/look_6_allofus.mp4",
      runwayPoster: "./assets/runway/look_6_allofus_poster.jpg",
      items: [
        { id: "lk-6a", name: "Stud Pyramid She Everson Mockneck Sweater", color: "Blush Pink", priceUsd: 60, img: shopUrl("files/7OUTERWEAR-ALLOFUScopy.jpg", 360), subcat: "Sweater", sizes: SZ_SHE, pin: [47.8, 31.2] },
        { id: "lk-6b", name: "Wolves Heritage Lightweight Lounger Sweat Pants", color: "All Of Us Camo", priceUsd: 65, img: shopUrl("files/7BOTTOMSSHE-ALLOFUScopy.jpg", 360), subcat: "Pants", sizes: SZ_SHE, pin: [53.7, 70.5] }
      ]
    }
  ];

  const STORIES = [
    { label: "Live Runway", img: "./assets/runway/cat_she_poster.jpg", target: "#live-runway", filter: null },
    { label: "Tees", img: imgUrl("img/tees/p0.jpg"), target: "#rail", filter: null },
    { label: "Anime", img: imgUrl("img/tees/p1.jpg"), target: "#rail", filter: null },
    { label: "She", img: SHE[0].img, target: "#she", filter: "She" },
    { label: "Jerseys", img: SHE[1].img, target: "#she", filter: "She" },
    { label: "Footwear", img: ORBIT[0].img, target: "#orbit", filter: null },
    { label: "Headwear", img: ORBIT[1].img, target: "#orbit", filter: null },
    { label: "Shop All", img: SHE[3].img, target: "#she", filter: "All" }
  ];

  const SHOP_ALL = [...SHE, ...TEES.slice(0, 12), ...ORBIT];

  const wrapLookItems = (lk) =>
    lk.items.map((it) => ({
      ...it,
      fullName: `${it.name} | ${it.color}`,
      category: "She",
      tag: "SHE",
      imgAlt: it.img
    }));

  const RUNWAY_SHOWCASE = [
    // --- MEN ---
    {
      id: "rw-men-08",
      code: "01",
      catKey: "Men",
      catLabel: "Men Tees",
      badge: "MEN · HEAVYWEIGHT TEE",
      title: "Graphic Tee No. 08 — Sand",
      subtitle: "Darc Sport × Civilregime Wolves Rose · Back Print Showcase",
      productId: "tee-8",
      lookId: null,
      fabricNote: "Heavyweight Combed Cotton · Boxy Drop Shoulder",
      fitNote: "Oversized Fit · Khóa chuẩn chữ lưng Civilregime / WOLVES / Rose",
      modelSpec: "Nam 1m86 · Mặc size L · Góc thẳng lưng chuẩn nét",
      videoUrl: "./assets/runway/cat_men.mp4",
      posterUrl: "./assets/runway/cat_men_poster.jpg",
      refImg: TEES[7].img,
      items: [TEES[7]]
    },
    // --- SHE ---
    {
      id: "rw-she-02",
      code: "02",
      catKey: "She",
      catLabel: "She Jersey",
      badge: "SHE · RACING JERSEY",
      title: "She Mori MMXV Cropped Jersey",
      subtitle: "Vintage Plum / White · Perforated Mesh & Raglan Stripes",
      productId: "she-2",
      lookId: null,
      fabricNote: "Perforated Breathable Mesh · Ribbed Crew Collar",
      fitNote: "Cropped Athletic Fit · Chính xác logo sói & MMXV NFGU",
      modelSpec: "Nữ 1m77 · Mặc size S · Sàn Obsidian Runway",
      videoUrl: "./assets/runway/cat_she.mp4",
      posterUrl: "./assets/runway/cat_she_poster.jpg",
      refImg: SHE[1].img,
      items: [SHE[1]]
    },
    {
      id: "rw-she-04",
      code: "03",
      catKey: "She",
      catLabel: "She Hoodie",
      badge: "SHE · CROPPED HOODIE",
      title: "Vintage Wyoming Cropped Hoodie",
      subtitle: "Black / Orange Lightning · WOLVES FOREVER Gothic Graphic",
      productId: "she-4",
      lookId: null,
      fabricNote: "Heavyweight Brushed Fleece · In tia chớp cam & badge Wolves Club",
      fitNote: "Cropped Boxy Hoodie · Đúng bố cục hình in ngực gốc",
      modelSpec: "Nữ 1m77 · Mặc size S · Sàn Obsidian Runway",
      videoUrl: "./assets/runway/she_hoodie.mp4",
      posterUrl: "./assets/runway/she_hoodie_poster.jpg",
      refImg: SHE[3].img,
      items: [SHE[3]]
    },
    // --- ALL 6 SHE LOOKS ---
    {
      id: "rw-look-01",
      code: "04",
      catKey: "Looks",
      catLabel: "Look 01 Lauren",
      badge: "SHE LOOK 01 · LAUREN",
      title: "Lauren Cami & Cream Carpenter",
      subtitle: "Wolf Lauren Side Lace Cami + Wide Leg Carpenter Pant",
      productId: null,
      lookId: "look-1",
      fabricNote: "Thin-Strap Cotton Cami · Quần Cream thêu WOLVES túi sau",
      fitNote: "Rear Runway View · Chuẩn phom dây mảnh & quai búa carpenter",
      modelSpec: "Nữ 1m77 · Góc lưng catwalk · Sàn Obsidian",
      videoUrl: "./assets/runway/look_1_lauren.mp4",
      posterUrl: "./assets/runway/look_1_lauren_poster.jpg",
      refImg: LOOKS[0].modelImg,
      items: wrapLookItems(LOOKS[0])
    },
    {
      id: "rw-look-02",
      code: "05",
      catKey: "Looks",
      catLabel: "Look 02 Darc Koi",
      badge: "SHE LOOK 02 · DARC KOI",
      title: "Darc Koi Zip Bomber & Denim Set",
      subtitle: "Sakura Forever Zip-Up Denim Bomber + Koi Carpenter Denim",
      productId: null,
      lookId: "look-2",
      fabricNote: "Light Wash Denim · Khóa kéo bạc (0 nút), thêu Sói & WOLVES ngực",
      fitNote: "Khóa chuẩn flatlay áo bomber + in cá Koi Nhật & dây xích bạc",
      modelSpec: "Nữ 1m78 · Mặc size S · Sàn Obsidian Runway",
      videoUrl: "./assets/runway/cat_outerwear.mp4",
      posterUrl: "./assets/runway/cat_outerwear_poster.jpg",
      refImg: LOOKS[1].modelImg,
      items: wrapLookItems(LOOKS[1])
    },
    {
      id: "rw-look-03",
      code: "06",
      catKey: "Looks",
      catLabel: "Look 03 Everson",
      badge: "SHE LOOK 03 · EVERSON",
      title: "Everson Seamless Cool Shadow Set",
      subtitle: "Hannah Everson Seamless Tank + High-Waisted Leggings",
      productId: null,
      lookId: "look-3",
      fabricNote: "Seamless Stretch Knit · Tông xanh khói Cool Shadow & logo Sói",
      fitNote: "Body Sculpt Fit · Tất cổ cao trắng & sneaker cổ cao",
      modelSpec: "Nữ 1m76 · Mặc size S · Sàn Obsidian Runway",
      videoUrl: "./assets/runway/look_3_everson.mp4",
      posterUrl: "./assets/runway/look_3_everson_poster.jpg",
      refImg: LOOKS[2].modelImg,
      items: wrapLookItems(LOOKS[2])
    },
    {
      id: "rw-look-04",
      code: "07",
      catKey: "Looks",
      catLabel: "Look 04 Forever",
      badge: "SHE LOOK 04 · FOREVER",
      title: "Now & Forever Baby Tee Fit",
      subtitle: "Black Baby Tee (Back Wolf Emblem) + Woodland Camo Cargo",
      productId: null,
      lookId: "look-4",
      fabricNote: "Fitted Soft Cotton · Thêu đầu Sói trắng sau gáy",
      fitNote: "Rear Runway View · Phối quần cargo camo rừng & dây bi bạc",
      modelSpec: "Nữ 1m77 · Góc lưng catwalk · Sàn Obsidian",
      videoUrl: "./assets/runway/look_4_forever.mp4",
      posterUrl: "./assets/runway/look_4_forever_poster.jpg",
      refImg: LOOKS[3].modelImg,
      items: wrapLookItems(LOOKS[3])
    },
    {
      id: "rw-look-05",
      code: "08",
      catKey: "Looks",
      catLabel: "Look 05 Sakura",
      badge: "SHE LOOK 05 · SAKURA",
      title: "Sakura Soccer Jersey & Pearl Pants",
      subtitle: "Cherry Blossom Oversized Jersey + Pearls Pleated Sweat Pants",
      productId: null,
      lookId: "look-5",
      fabricNote: "Satin Mesh Cherry Blossom · Quần đen đính hạt ngọc trai dọc hông",
      fitNote: "Oversized Streetwear · Đúng cổ V đỏ trắng & ấn triện Nhật",
      modelSpec: "Nữ 1m78 · Kính mát chữ nhật · Sàn Obsidian",
      videoUrl: "./assets/runway/look_5_sakura.mp4",
      posterUrl: "./assets/runway/look_5_sakura_poster.jpg",
      refImg: LOOKS[4].modelImg,
      items: wrapLookItems(LOOKS[4])
    },
    {
      id: "rw-look-06",
      code: "09",
      catKey: "Looks",
      catLabel: "Look 06 All of Us",
      badge: "SHE LOOK 06 · ALL OF US",
      title: "Stud Pyramid Mockneck & Floral Set",
      subtitle: "Blush Pink Quarter-Zip Sweater + All Of Us Camo Sweat Pants",
      productId: null,
      lookId: "look-6",
      fabricNote: "Heavyweight Fleece · Cổ kéo bạc, đinh tán chữ gothic & quần hoa",
      fitNote: "Relaxed Lounge Fit · Chuẩn màu hồng phấn & họa tiết quần gốc",
      modelSpec: "Nữ 1m76 · Tóc búi đôi · Sàn Obsidian Runway",
      videoUrl: "./assets/runway/look_6_allofus.mp4",
      posterUrl: "./assets/runway/look_6_allofus_poster.jpg",
      refImg: LOOKS[5].modelImg,
      items: wrapLookItems(LOOKS[5])
    },
    // --- ALL 4 FOOTWEAR ---
    {
      id: "rw-foot-01",
      code: "10",
      catKey: "Footwear",
      catLabel: "1-DIOS Black",
      badge: "FOOTWEAR 01 · HIGH TOP",
      title: "Sueded Walk 1-DIOS — Black",
      subtitle: "Black Suede / Single Gold Top Eyelet / White Wolf Ankle Logo",
      productId: "orbit-1",
      lookId: null,
      fabricNote: "Matte Black Suede Canvas · Mũi & đế cao su trắng Vulcanized",
      fitNote: "Góc thấp chéo 35° thấy rõ khuy vàng & logo đầu sói hông mắt cá",
      modelSpec: "Nam 1m85 · Cận hông giày 3/4 · Sàn Obsidian",
      videoUrl: "./assets/runway/cat_footwear.mp4",
      posterUrl: "./assets/runway/cat_footwear_poster.jpg",
      refImg: ORBIT[0].img,
      items: [ORBIT[0]]
    },
    {
      id: "rw-foot-02",
      code: "11",
      catKey: "Footwear",
      catLabel: "Venice High Top",
      badge: "FOOTWEAR 02 · LUXURY",
      title: "Venice High Top — Black/Cream",
      subtitle: "Tall Nubuck Shaft / Sawtooth Shark Sole / Tonal Wolf Deboss",
      productId: "orbit-3",
      lookId: null,
      fabricNote: "Black Nubuck Leather-Suede · Đế răng cưa Cream Sawtooth",
      fitNote: "Lưỡi gà cao đặc trưng & logo đầu sói dập chìm hông gót",
      modelSpec: "Nam 1m86 · Cận hông giày 3/4 · Sàn Obsidian",
      videoUrl: "./assets/runway/foot_venice.mp4",
      posterUrl: "./assets/runway/foot_venice_poster.jpg",
      refImg: ORBIT[2].img,
      items: [ORBIT[2]]
    },
    {
      id: "rw-foot-03",
      code: "12",
      catKey: "Footwear",
      catLabel: "1-DIOS White",
      badge: "FOOTWEAR 03 · HIGH TOP",
      title: "Sueded Walk 1-DIOS — White",
      subtitle: "Optical White / Single Gold Top Eyelet / Black Wolf Ankle Logo",
      productId: "orbit-4",
      lookId: null,
      fabricNote: "White Suede Canvas · Đế cao su Vulcanized trắng & khuy vàng",
      fitNote: "Góc thấp chéo 35° lộ rõ logo đầu sói đen thêu hông mắt cá",
      modelSpec: "Nam 1m85 · Cận hông giày 3/4 · Sàn Obsidian",
      videoUrl: "./assets/runway/foot_1dios_white.mp4",
      posterUrl: "./assets/runway/foot_1dios_white_poster.jpg",
      refImg: ORBIT[3].img,
      items: [ORBIT[3]]
    },
    {
      id: "rw-foot-04",
      code: "13",
      catKey: "Footwear",
      catLabel: "Von Wolf Boots",
      badge: "FOOTWEAR 04 · BOOTS",
      title: "Von Wolf Boots — Brown/Tan",
      subtitle: "Espresso Suede / Tan Leather Collar / Crimson Red Hiking Laces",
      productId: "orbit-6",
      lookId: null,
      fabricNote: "Brown Roughout Suede + Gót da bò + Cổ đệm da kem 2 tầng",
      fitNote: "Dây tròn đỏ thẫm qua khoen D kim loại & đế gai đen",
      modelSpec: "Nam 1m86 · Cận hông boots 3/4 · Sàn Obsidian",
      videoUrl: "./assets/runway/foot_vonwolf.mp4",
      posterUrl: "./assets/runway/foot_vonwolf_poster.jpg",
      refImg: ORBIT[5].img,
      items: [ORBIT[5]]
    },
    // --- ALL 3 HEADWEAR ---
    {
      id: "rw-head-01",
      code: "14",
      catKey: "Headwear",
      catLabel: "Nylon 5 Panel",
      badge: "HEADWEAR 01 · 5-PANEL",
      title: "Wolves Cursive Nylon 5 Panel",
      subtitle: "Matte Black Nylon · White Cursive Embroidery · Streetwear Styling",
      productId: "orbit-2",
      lookId: null,
      fabricNote: "Matte Black Nylon · Thêu chữ ký Wolves trắng nổi trước mặt",
      fitNote: "Phối áo thun Oversized + zip hoodie (chuẩn chất Wolves)",
      modelSpec: "Nam 1m84 · Khung trung cảnh tĩnh tôn form nón",
      videoUrl: "./assets/runway/cat_headwear.mp4",
      posterUrl: "./assets/runway/cat_headwear_poster.jpg",
      refImg: ORBIT[1].img,
      items: [ORBIT[1]]
    },
    {
      id: "rw-head-02",
      code: "15",
      catKey: "Headwear",
      catLabel: "Loyalty Trucker",
      badge: "HEADWEAR 02 · TRUCKER",
      title: "Loyalty Trucker Hat — Black",
      subtitle: "Foam Crown · Braided Rope Trim · White Arched WOLVES Embroidery",
      productId: "orbit-5",
      lookId: null,
      fabricNote: "Black Foam + Lưới thoáng khí · Dây thừng mảnh viền lưỡi trai",
      fitNote: "Thêu chữ vòm trắng WOLVES sắc nét đúng ảnh gốc shop",
      modelSpec: "Nam 1m85 · Streetwear hoodie mở khóa · Sàn Obsidian",
      videoUrl: "./assets/runway/head_trucker.mp4",
      posterUrl: "./assets/runway/head_trucker_poster.jpg",
      refImg: ORBIT[4].img,
      items: [ORBIT[4]]
    },
    {
      id: "rw-head-03",
      code: "16",
      catKey: "Headwear",
      catLabel: "Dad Hat Pink",
      badge: "HEADWEAR 03 · DAD HAT",
      title: "Forged From Iron Dad Hat V2",
      subtitle: "Cloud Pink Cotton · Tone-on-Tone Gothic 'Wolves Forever' Stitch",
      productId: "orbit-7",
      lookId: null,
      fabricNote: "Unstructured Cloud Pink Cotton · Thêu gothic nổi trắng phấn",
      fitNote: "One Size (O/S) · Dáng nón mềm ôm tự nhiên",
      modelSpec: "Nữ 1m76 · Áo thun đen washed · Sàn Obsidian",
      videoUrl: "./assets/runway/head_dadhat.mp4",
      posterUrl: "./assets/runway/head_dadhat_poster.jpg",
      refImg: ORBIT[6].img,
      items: [ORBIT[6]]
    }
  ];

  // Fast productId -> runway media lookup for cards, Orbit, Looks & Focus Modal
  const RUNWAY_BY_PRODUCT = {};
  RUNWAY_SHOWCASE.forEach((s) => {
    const info = { showId: s.id, videoUrl: s.videoUrl, posterUrl: s.posterUrl, title: s.title };
    if (s.productId) RUNWAY_BY_PRODUCT[s.productId] = info;
    if (Array.isArray(s.items)) {
      s.items.forEach((it) => {
        if (it && it.id) RUNWAY_BY_PRODUCT[it.id] = info;
      });
    }
  });

  return {
    RATE,
    HERO,
    STORIES,
    TEES,
    SHE,
    ORBIT,
    LOOKS,
    SHOP_ALL,
    RUNWAY_SHOWCASE,
    RUNWAY_BY_PRODUCT
  };
})();
