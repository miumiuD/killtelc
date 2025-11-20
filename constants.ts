import { Theme, CardStatus, Flashcard } from './types';

// Helper to generate IDs if needed (though we use IDs from JSON)
const generateId = () => Math.random().toString(36).substring(2, 9);

// Raw Data from flashcards.json
const RAW_FLASHCARDS_DATA = [
  {
    "id":1,
    "front":"der Schlüssel",
    "front_desc":"Ich habe meinen Schlüssel zu Hause vergessen.",
    "back":"钥匙",
    "back_desc":"表示开门、开锁的小物件。",
    "topic":"Alltag"
  },
  {
    "id":2,
    "front":"die Rechnung",
    "front_desc":"Kann ich bitte die Rechnung bekommen?",
    "back":"账单",
    "back_desc":"用于餐厅、商店付款时。",
    "topic":"Alltag"
  },
  {
    "id":3,
    "front":"der Termin",
    "front_desc":"Ich habe morgen einen wichtigen Termin.",
    "back":"预约/会议",
    "back_desc":"常用于医生、工作相关的安排。",
    "topic":"Alltag"
  },
  {
    "id":4,
    "front":"die Tasche",
    "front_desc":"Meine Tasche ist sehr schwer.",
    "back":"包",
    "back_desc":"可以指手提包、背包等。",
    "topic":"Alltag"
  },
  {
    "id":5,
    "front":"der Stau",
    "front_desc":"Wir stehen seit einer Stunde im Stau.",
    "back":"堵车",
    "back_desc":"用于交通情境。",
    "topic":"Alltag"
  },
  {
    "id":6,
    "front":"der Bahnhof",
    "front_desc":"Wir treffen uns am Bahnhof.",
    "back":"火车站",
    "back_desc":"旅行时常见地点。",
    "topic":"Reisen"
  },
  {
    "id":7,
    "front":"das Gepäck",
    "front_desc":"Mein Gepäck ist sehr schwer.",
    "back":"行李",
    "back_desc":"旅行携带物品统称。",
    "topic":"Reisen"
  },
  {
    "id":8,
    "front":"die Reservierung",
    "front_desc":"Ich habe eine Reservierung auf den Namen Müller.",
    "back":"预订",
    "back_desc":"酒店或餐馆常用。",
    "topic":"Reisen"
  },
  {
    "id":9,
    "front":"der Pass",
    "front_desc":"Ich habe meinen Pass im Hotel gelassen.",
    "back":"护照",
    "back_desc":"出入境必需证件。",
    "topic":"Reisen"
  },
  {
    "id":10,
    "front":"das Ticket",
    "front_desc":"Wo kann ich das Ticket kaufen?",
    "back":"票",
    "back_desc":"交通票、活动票等。",
    "topic":"Reisen"
  },
  {
    "id":11,
    "front":"die Besprechung",
    "front_desc":"Die Besprechung beginnt um 10 Uhr.",
    "back":"会议",
    "back_desc":"工作场景中常用。",
    "topic":"Arbeit"
  },
  {
    "id":12,
    "front":"die Deadline",
    "front_desc":"Die Deadline ist nächste Woche.",
    "back":"截止日期",
    "back_desc":"项目管理常用词。",
    "topic":"Arbeit"
  },
  {
    "id":13,
    "front":"das Büro",
    "front_desc":"Ich arbeite in einem großen Büro.",
    "back":"办公室",
    "back_desc":"公司工作的地点。",
    "topic":"Arbeit"
  },
  {
    "id":14,
    "front":"der Kollege",
    "front_desc":"Mein Kollege hilft mir immer.",
    "back":"同事",
    "back_desc":"与自己一起工作的人。",
    "topic":"Arbeit"
  },
  {
    "id":15,
    "front":"die Bewerbung",
    "front_desc":"Ich schreibe eine Bewerbung für die neue Stelle.",
    "back":"申请（职位）",
    "back_desc":"求职时使用。",
    "topic":"Arbeit"
  },
  {
    "id":16,
    "front":"der Schmerz",
    "front_desc":"Ich habe starke Rückenschmerzen.",
    "back":"疼痛",
    "back_desc":"医学、身体不适相关词。",
    "topic":"Gesundheit"
  },
  {
    "id":17,
    "front":"das Medikament",
    "front_desc":"Ich muss das Medikament dreimal täglich nehmen.",
    "back":"药物",
    "back_desc":"生病时服用的药品。",
    "topic":"Gesundheit"
  },
  {
    "id":18,
    "front":"die Untersuchung",
    "front_desc":"Der Arzt macht eine Untersuchung.",
    "back":"检查",
    "back_desc":"医院常用词。",
    "topic":"Gesundheit"
  },
  {
    "id":19,
    "front":"die Apotheke",
    "front_desc":"Ich gehe zur Apotheke.",
    "back":"药店",
    "back_desc":"买药的地方。",
    "topic":"Gesundheit"
  },
  {
    "id":20,
    "front":"die Erkältung",
    "front_desc":"Ich habe eine leichte Erkältung.",
    "back":"感冒",
    "back_desc":"轻微疾病。",
    "topic":"Gesundheit"
  },
  {
    "id":21,
    "front":"das Frühstück",
    "front_desc":"Das Frühstück ist sehr lecker.",
    "back":"早餐",
    "back_desc":"一天中第一餐。",
    "topic":"Essen"
  },
  {
    "id":22,
    "front":"das Gemüse",
    "front_desc":"Gemüse ist sehr gesund.",
    "back":"蔬菜",
    "back_desc":"健康饮食的重要组成部分。",
    "topic":"Essen"
  },
  {
    "id":23,
    "front":"der Geschmack",
    "front_desc":"Der Geschmack ist süß und frisch.",
    "back":"味道",
    "back_desc":"描述食物风味。",
    "topic":"Essen"
  },
  {
    "id":24,
    "front":"das Menü",
    "front_desc":"Das Menü kostet 15 Euro.",
    "back":"套餐/菜单",
    "back_desc":"餐厅常见用语。",
    "topic":"Essen"
  },
  {
    "id":25,
    "front":"die Zutat",
    "front_desc":"Welche Zutaten braucht man?",
    "back":"食材",
    "back_desc":"烹饪所需原材料。",
    "topic":"Essen"
  }
];

// Mappings for Topic Metadata
const TOPIC_METADATA: Record<string, { color: string; icon: string; description: string }> = {
  'Alltag': { color: 'indigo', icon: '☕️', description: 'Essential words for daily life.' },
  'Reisen': { color: 'blue', icon: '✈️', description: 'Words for your next adventure.' },
  'Arbeit': { color: 'slate', icon: '💼', description: 'Professional vocabulary.' },
  'Gesundheit': { color: 'emerald', icon: '🏥', description: 'Medical and health terms.' },
  'Essen': { color: 'orange', icon: '🍔', description: 'Delicious food vocabulary.' }
};

// Transform function
const getInitialThemes = (): Theme[] => {
  const themesMap = new Map<string, Theme>();

  RAW_FLASHCARDS_DATA.forEach((item) => {
    const topic = item.topic;
    
    if (!themesMap.has(topic)) {
      const meta = TOPIC_METADATA[topic] || { color: 'gray', icon: '📝', description: 'General vocabulary' };
      themesMap.set(topic, {
        id: topic.toLowerCase(), // Simple ID based on topic name
        title: topic,
        description: meta.description,
        color: meta.color,
        icon: meta.icon,
        cards: []
      });
    }

    const theme = themesMap.get(topic)!;
    
    const card: Flashcard = {
      id: `card-${item.id}`,
      front: item.front,
      frontDesc: item.front_desc,
      back: item.back,
      backDesc: item.back_desc,
      status: CardStatus.New, // Default status
      isStarred: false,
      lastReviewDate: undefined
    };

    theme.cards.push(card);
  });

  return Array.from(themesMap.values());
};

export const INITIAL_THEMES: Theme[] = getInitialThemes();

export const COLORS = {
  primary: 'indigo',
  secondary: 'rose',
  accent: 'amber',
  background: 'slate',
};