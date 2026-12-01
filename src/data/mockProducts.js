export const MOCK_PRODUCTS = [
  {
    id: 'dog-salmon-1',
    sku: 'PT-DOG-001',
    name: 'Holistic Salmon & Sweet Potato',
    category: 'dog',
    categoryLabel: 'อาหารสุนัข',
    age: 'adult',
    ageLabel: 'สุนัขโตเต็มวัย',
    image: '/images/products/dog-salmon.jpg',
    shortDesc: 'สูตรปลาแซลมอนนอร์เวย์แท้ผสมมันหวาน ช่วยบำรุงผิวหนังและเส้นขน ลดอาการแพ้ธัญพืช',
    ingredients: [
      'เนื้อปลาแซลมอนนอร์เวย์ 38%',
      'มันหวานอบแห้ง',
      'ถั่วลันเตา',
      'น้ำมันปลาแซลมอน (Omega 3 & 6)',
      'โพรไบโอติกส์และพรีไบโอติกส์'
    ],
    nutrition: {
      protein: '28%',
      fat: '15%',
      fiber: '4%',
      moisture: '10%'
    },
    feedingGuide: 'สุนัขน้ำหนัก 5-10 กก. ให้ 110-180 กรัม/วัน แบ่งเป็น 2 มื้อ',
    popularRank: 1,
    isBestSeller: true,
    packs: [
      {
        packId: 'dog-salmon-1-1.5kg',
        label: '1.5 กก.',
        weightGrams: 1500,
        price: 590,
        stock: 25
      },
      {
        packId: 'dog-salmon-1-3kg',
        label: '3 กก.',
        weightGrams: 3000,
        price: 1090,
        stock: 18
      },
      {
        packId: 'dog-salmon-1-6kg',
        label: '6 กก.',
        weightGrams: 6000,
        price: 1990,
        stock: 10
      }
    ]
  },
  {
    id: 'cat-indoor-1',
    sku: 'PT-CAT-001',
    name: 'Indoor Hairball Control Chicken & Tuna',
    category: 'cat',
    categoryLabel: 'อาหารแมว',
    age: 'adult',
    ageLabel: 'แมวเลี้ยงในบ้าน',
    image: '/images/products/cat-indoor.jpg',
    shortDesc: 'สูตรสำหรับแมวเลี้ยงในบ้าน ช่วยลดกลิ่นมูล ควบคุมก้อนขนด้วยไฟเบอร์ธรรมชาติ และสมดุลแร่ธาตุ',
    ingredients: [
      'เนื้อไก่สดไม่ติดกระดูก 35%',
      'เนื้อปลาทูน่าอบแห้ง 15%',
      'เยื่อใยธรรมชาติ (Cellulose)',
      'สารสกัดยัคคาช่วยลดกลิ่นมูล',
      'ทอรีนและแอล-คาร์นิทีน'
    ],
    nutrition: {
      protein: '34%',
      fat: '14%',
      fiber: '5.5%',
      moisture: '10%'
    },
    feedingGuide: 'แมวน้ำหนัก 3-5 กก. ให้ 55-80 กรัม/วัน พร้อมน้ำสะอาดตลอดวัน',
    popularRank: 2,
    isBestSeller: true,
    packs: [
      {
        packId: 'cat-indoor-1-1.2kg',
        label: '1.2 กก.',
        weightGrams: 1200,
        price: 490,
        stock: 32
      },
      {
        packId: 'cat-indoor-1-3kg',
        label: '3 กก.',
        weightGrams: 3000,
        price: 1120,
        stock: 20
      },
      {
        packId: 'cat-indoor-1-5kg',
        label: '5 กก.',
        weightGrams: 5000,
        price: 1750,
        stock: 12
      }
    ]
  },
  {
    id: 'treat-freeze-1',
    sku: 'PT-TRT-001',
    name: 'Freeze-Dried Pure Salmon Cubes',
    category: 'treat',
    categoryLabel: 'ขนมฟรีซดราย',
    age: 'all',
    ageLabel: 'ทุกช่วงวัย (สุนัข/แมว)',
    image: '/images/products/treat-salmon.jpg',
    shortDesc: 'เนื้อปลาแซลมอนแท้ 100% ผ่านการฟรีซดรายคงคุณค่าสารอาหาร ไม่ปรุงรส ไม่ใส่วัตถุกันเสีย',
    ingredients: [
      'เนื้อปลาแซลมอนแท้เกรด Human-Grade 100%'
    ],
    nutrition: {
      protein: '72%',
      fat: '12%',
      fiber: '0.5%',
      moisture: '5%'
    },
    feedingGuide: 'ให้เป็นรางวัลหรือโรยบนอาหารหลัก วันละ 3-6 ชิ้นตามขนาดตัว',
    popularRank: 3,
    isBestSeller: true,
    packs: [
      {
        packId: 'treat-freeze-1-80g',
        label: '80 กรัม',
        weightGrams: 80,
        price: 240,
        stock: 45
      },
      {
        packId: 'treat-freeze-1-180g',
        label: '180 กรัม',
        weightGrams: 180,
        price: 460,
        stock: 24
      }
    ]
  },
  {
    id: 'dog-puppy-1',
    sku: 'PT-DOG-002',
    name: 'Puppy Growth Lamb & DHA+',
    category: 'dog',
    categoryLabel: 'อาหารสุนัข',
    age: 'junior',
    ageLabel: 'ลูกสุนัข 2-12 เดือน',
    image: '/images/products/dog-puppy.jpg',
    shortDesc: 'เม็ดเล็กเคี้ยวง่าย เสริม DHA และแคลเซียมเพื่อพัฒนาการสมองและโครงสร้างกระดูกที่แข็งแรง',
    ingredients: [
      'เนื้อแกะนิวซีแลนด์ 36%',
      'ข้าวโอ๊ตและฟักทอง',
      'น้ำมันปลาทะเลลึก (DHA)',
      'โคลอสตรัมเสริมภูมิคุ้มกัน'
    ],
    nutrition: {
      protein: '32%',
      fat: '18%',
      fiber: '3.5%',
      moisture: '10%'
    },
    feedingGuide: 'ลูกสุนัขอายุ 2-6 เดือน แบ่งให้วันละ 3-4 มื้อตามน้ำหนักตัว',
    popularRank: 4,
    isBestSeller: false,
    packs: [
      {
        packId: 'dog-puppy-1-1.5kg',
        label: '1.5 กก.',
        weightGrams: 1500,
        price: 620,
        stock: 22
      },
      {
        packId: 'dog-puppy-1-3kg',
        label: '3 กก.',
        weightGrams: 3000,
        price: 1150,
        stock: 14
      }
    ]
  },
  {
    id: 'cat-kitten-1',
    sku: 'PT-CAT-002',
    name: 'Kitten First Bite Salmon & Chicken',
    category: 'cat',
    categoryLabel: 'อาหารแมว',
    age: 'junior',
    ageLabel: 'ลูกแมว 1-12 เดือน',
    image: '/images/products/cat-kitten.jpg',
    shortDesc: 'โปรตีนย่อยง่าย เสริมทอรีนและโคลอสตรัมช่วยสร้างภูมิคุ้มกันในช่วงวัยกำลังโต',
    ingredients: [
      'เนื้อปลาแซลมอนและเนื้อไก่ 42%',
      'ไข่แดงผง',
      'โคลอสตรัม',
      'ทอรีนและวิตามินรวม'
    ],
    nutrition: {
      protein: '38%',
      fat: '19%',
      fiber: '3%',
      moisture: '10%'
    },
    feedingGuide: 'ลูกแมว 1-4 เดือน ให้ 30-55 กรัม/วัน แช่น้ำอุ่นเล็กน้อยให้นิ่มลงได้',
    popularRank: 5,
    isBestSeller: false,
    packs: [
      {
        packId: 'cat-kitten-1-1.2kg',
        label: '1.2 กก.',
        weightGrams: 1200,
        price: 540,
        stock: 28
      },
      {
        packId: 'cat-kitten-1-2.5kg',
        label: '2.5 กก.',
        weightGrams: 2500,
        price: 990,
        stock: 16
      }
    ]
  },
  {
    id: 'dog-senior-1',
    sku: 'PT-DOG-003',
    name: 'Senior Joint Care Duck & Glucosamine',
    category: 'dog',
    categoryLabel: 'อาหารสุนัข',
    age: 'senior',
    ageLabel: 'สุนัขสูงวัย 7 ปี+',
    image: '/images/products/dog-senior.jpg',
    shortDesc: 'พลังงานพอเหมาะ เสริมกลูโคซามีนและคอนดรอยตินดูแลข้อต่อสำหรับสุนัขสูงวัย',
    ingredients: [
      'เนื้อเป็ดอบแห้ง 32%',
      'มันฝรั่งหวานและบีทพัลพ์',
      'กลูโคซามีนและคอนดรอยติน',
      'สารสกัดขมิ้นชัน'
    ],
    nutrition: {
      protein: '24%',
      fat: '11%',
      fiber: '6%',
      moisture: '10%'
    },
    feedingGuide: 'สุนัขสูงวัย 10-15 กก. ให้ 150-210 กรัม/วัน แบ่งเป็น 2 มื้อ',
    popularRank: 6,
    isBestSeller: false,
    packs: [
      {
        packId: 'dog-senior-1-1.5kg',
        label: '1.5 กก.',
        weightGrams: 1500,
        price: 640,
        stock: 19
      },
      {
        packId: 'dog-senior-1-3kg',
        label: '3 กก.',
        weightGrams: 3000,
        price: 1190,
        stock: 11
      }
    ]
  },
  {
    id: 'cat-senior-1',
    sku: 'PT-CAT-003',
    name: 'Senior Urinary & Kidney Care Turkey',
    category: 'cat',
    categoryLabel: 'อาหารแมว',
    age: 'senior',
    ageLabel: 'แมวสูงวัย 7 ปี+',
    image: '/images/products/cat-senior.jpg',
    shortDesc: 'ควบคุมปริมาณฟอสฟอรัสและโซเดียม ช่วยถนอมไตและดูแลระบบทางเดินปัสสาวะในแมวสูงวัย',
    ingredients: [
      'เนื้อไก่งวงย่อยง่าย 34%',
      'แครนเบอร์รีสกัด',
      'น้ำมันปลาโอเมก้า 3',
      'ฟรุกโตโอลิโกแซ็กคาไรด์'
    ],
    nutrition: {
      protein: '30%',
      fat: '12%',
      fiber: '4.5%',
      moisture: '10%'
    },
    feedingGuide: 'แมวสูงวัย 3-5 กก. ให้ 50-70 กรัม/วัน',
    popularRank: 7,
    isBestSeller: false,
    packs: [
      {
        packId: 'cat-senior-1-1.2kg',
        label: '1.2 กก.',
        weightGrams: 1200,
        price: 560,
        stock: 15
      },
      {
        packId: 'cat-senior-1-2.5kg',
        label: '2.5 กก.',
        weightGrams: 2500,
        price: 1050,
        stock: 9
      }
    ]
  },
  {
    id: 'treat-freeze-2',
    sku: 'PT-TRT-002',
    name: 'Freeze-Dried Chicken Breast & Pumpkin',
    category: 'treat',
    categoryLabel: 'ขนมฟรีซดราย',
    age: 'all',
    ageLabel: 'ทุกช่วงวัย (สุนัข/แมว)',
    image: '/images/products/treat-chicken.jpg',
    shortDesc: 'อกไก่ล้วนผสมฟักทองช่วยระบบขับถ่าย โปรตีนสูง ไขมันต่ำ เหมาะกับน้องที่คุมน้ำหนัก',
    ingredients: [
      'เนื้ออกไก่แท้ 90%',
      'ฟักทองญี่ปุ่นบด 10%'
    ],
    nutrition: {
      protein: '76%',
      fat: '6%',
      fiber: '2%',
      moisture: '5%'
    },
    feedingGuide: 'ให้เป็นรางวัลหรือแช่น้ำอุ่นให้นิ่มสำหรับสัตว์เลี้ยงสูงวัย',
    popularRank: 8,
    isBestSeller: false,
    packs: [
      {
        packId: 'treat-freeze-2-80g',
        label: '80 กรัม',
        weightGrams: 80,
        price: 210,
        stock: 40
      },
      {
        packId: 'treat-freeze-2-180g',
        label: '180 กรัม',
        weightGrams: 180,
        price: 390,
        stock: 22
      }
    ]
  }
]
