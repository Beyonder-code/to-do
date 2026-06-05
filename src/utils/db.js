import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import crypto from "node:crypto";

const dbPath = path.resolve(process.cwd(), "db.sqlite");
let dbInstance = null;

function getDB() {
  if (dbInstance) return dbInstance;

  // Initialize SQLite database connection
  dbInstance = new DatabaseSync(dbPath);

  // Initialize schema
  dbInstance.exec(`
    CREATE TABLE IF NOT EXISTS Task (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      completed INTEGER DEFAULT 0,
      category TEXT DEFAULT 'General',
      priority TEXT DEFAULT 'Medium',
      dueDate TEXT,
      budget REAL DEFAULT 0,
      spent REAL DEFAULT 0,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS Quote (
      id TEXT PRIMARY KEY,
      text TEXT NOT NULL,
      textHindi TEXT NOT NULL,
      author TEXT NOT NULL,
      authorHindi TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS Festival (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      nameHindi TEXT NOT NULL,
      date TEXT NOT NULL,
      description TEXT
    );
  `);

  // Auto-seed if empty
  seedIfEmpty(dbInstance);

  return dbInstance;
}

function seedIfEmpty(db) {
  // Check if Quote table is empty
  const quotesCount = db.prepare("SELECT COUNT(*) as count FROM Quote").get().count;
  if (quotesCount === 0) {
    console.log("Seeding initial Indian quotes...");
    const quotes = [
      {
        text: "Arise, awake, and stop not until the goal is reached.",
        textHindi: "उठो, जागो और तब तक मत रुको जब तक लक्ष्य प्राप्त न हो जाए।",
        author: "Swami Vivekananda",
        authorHindi: "स्वामी विवेकानंद"
      },
      {
        text: "Dream is not that which you see while sleeping it is something that does not let you sleep.",
        textHindi: "सपना वह नहीं है जो आप सोते हुए देखते हैं, यह कुछ ऐसा है जो आपको सोने नहीं देता।",
        author: "APJ Abdul Kalam",
        authorHindi: "ए.पी.जे. अब्दुल कलाम"
      },
      {
        text: "You can't cross the sea merely by standing and staring at the water.",
        textHindi: "आप केवल खड़े होकर और पानी को घूरकर समुद्र पार नहीं कर सकते।",
        author: "Rabindranath Tagore",
        authorHindi: "रवींद्रनाथ टैगोर"
      },
      {
        text: "Be the change that you wish to see in the world.",
        textHindi: "वह बदलाव बनिए जो आप दुनिया में देखना चाहते हैं।",
        author: "Mahatma Gandhi",
        authorHindi: "महात्मा गांधी"
      },
      {
        text: "Before you start some work, always ask yourself three questions - Why am I doing it, What the results might be and Will I be successful.",
        textHindi: "किसी काम को शुरू करने से पहले खुद से तीन सवाल पूछें - मैं यह क्यों कर रहा हूँ, इसके क्या परिणाम हो सकते हैं और क्या मैं सफल होऊँगा।",
        author: "Chanakya",
        authorHindi: "चाणक्य"
      },
      {
        text: "The best way to find yourself is to lose yourself in the service of others.",
        textHindi: "स्वयं को खोजने का सबसे अच्छा तरीका यह है कि आप दूसरों की सेवा में खुद को खो दें।",
        author: "Mahatma Gandhi",
        authorHindi: "महात्मा गांधी"
      },
      {
        text: "If you want to shine like a sun, first burn like a sun.",
        textHindi: "यदि आप सूर्य की तरह चमकना चाहते हैं, तो पहले सूर्य की तरह जलना सीखें।",
        author: "APJ Abdul Kalam",
        authorHindi: "ए.पी.जे. अब्दुल कलाम"
      }
    ];

    const insertQuote = db.prepare(`
      INSERT INTO Quote (id, text, textHindi, author, authorHindi)
      VALUES (?, ?, ?, ?, ?)
    `);

    for (const q of quotes) {
      insertQuote.run(crypto.randomUUID(), q.text, q.textHindi, q.author, q.authorHindi);
    }
  }

  // Check if Festival table is empty
  const festivalsCount = db.prepare("SELECT COUNT(*) as count FROM Festival").get().count;
  if (festivalsCount === 0) {
    console.log("Seeding initial Indian festivals...");
    const festivals = [
      {
        name: "Independence Day",
        nameHindi: "स्वतंत्रता दिवस",
        date: "2026-08-15",
        description: "Celebrating India's independence with flag hoisting and national pride."
      },
      {
        name: "Raksha Bandhan",
        nameHindi: "रक्षा बंधन",
        date: "2026-08-28",
        description: "Celebrating the bond of love between brothers and sisters."
      },
      {
        name: "Ganesh Chaturthi",
        nameHindi: "गणेश चतुर्थी",
        date: "2026-09-15",
        description: "Vibrant ten-day festival honoring Lord Ganesha."
      },
      {
        name: "Gandhi Jayanti",
        nameHindi: "गांधी जयंती",
        date: "2026-10-02",
        description: "Honoring the birth anniversary of Mahatma Gandhi."
      },
      {
        name: "Dussehra",
        nameHindi: "दशहरा",
        date: "2026-10-20",
        description: "Celebrating the victory of good over evil (Lord Rama over Ravana)."
      },
      {
        name: "Diwali",
        nameHindi: "दिवाली / दीपावली",
        date: "2026-11-08",
        description: "The festival of lights, celebrating joy, prosperity, and the return of Lord Rama."
      },
      {
        name: "Republic Day",
        nameHindi: "गणतंत्र दिवस",
        date: "2027-01-26",
        description: "Commemorating the adoption of the Constitution of India."
      },
      {
        name: "Holi",
        nameHindi: "होली",
        date: "2027-03-22",
        description: "The vibrant festival of colors, marking the arrival of spring."
      }
    ];

    const insertFestival = db.prepare(`
      INSERT INTO Festival (id, name, nameHindi, date, description)
      VALUES (?, ?, ?, ?, ?)
    `);

    for (const f of festivals) {
      insertFestival.run(crypto.randomUUID(), f.name, f.nameHindi, f.date, f.description);
    }
  }

  // Check if Task table is empty
  const tasksCount = db.prepare("SELECT COUNT(*) as count FROM Task").get().count;
  if (tasksCount === 0) {
    console.log("Seeding initial tasks...");
    const tasks = [
      {
        title: "Buy Kirana: Aata, Dal & Masala",
        description: "Get Ashirvaad Aata (5kg), Moong Dal, and Everest Garam Masala from local Kirana store.",
        category: "Kirana",
        priority: "Medium",
        completed: 0,
        budget: 650,
        spent: 0
      },
      {
        title: "Pay Torrent Power Electricity Bill",
        description: "Pay bill online before due date to avoid fine.",
        category: "Ghar",
        priority: "High",
        completed: 0,
        budget: 2400,
        spent: 0
      },
      {
        title: "Order sweets and flowers for Puja",
        description: "Order Kaju Katli and Marigold garlands from the local halwai.",
        category: "Pooja",
        priority: "High",
        completed: 1,
        budget: 450,
        spent: 470
      },
      {
        title: "Call Sharma Uncle for family function",
        description: "Confirm invitation details and RSVP for the family.",
        category: "Rishtedar",
        priority: "Medium",
        completed: 0,
        budget: 0,
        spent: 0
      },
      {
        title: "Chai break with Team members",
        description: "Discuss office project updates over Cutting Chai.",
        category: "Chai Break",
        priority: "Low",
        completed: 1,
        budget: 120,
        spent: 110
      },
      {
        title: "Submit tax files to CA",
        description: "Send financial statements for income tax filing.",
        category: "Daftar",
        priority: "High",
        completed: 0,
        budget: 1500,
        spent: 0
      }
    ];

    const insertTask = db.prepare(`
      INSERT INTO Task (id, title, description, completed, category, priority, budget, spent)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const t of tasks) {
      insertTask.run(
        crypto.randomUUID(),
        t.title,
        t.description || "",
        t.completed,
        t.category,
        t.priority,
        t.budget,
        t.spent
      );
    }
  }
}

// Database Export Actions
export const dbActions = {
  // Task CRUD Actions
  getTasks() {
    const db = getDB();
    return db.prepare("SELECT * FROM Task ORDER BY createdAt DESC").all();
  },

  getTaskById(id) {
    const db = getDB();
    return db.prepare("SELECT * FROM Task WHERE id = ?").get(id);
  },

  createTask({ title, description, category, priority, dueDate, budget, spent }) {
    const db = getDB();
    const id = crypto.randomUUID();
    const insert = db.prepare(`
      INSERT INTO Task (id, title, description, category, priority, dueDate, budget, spent)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insert.run(
      id,
      title,
      description || "",
      category || "General",
      priority || "Medium",
      dueDate || null,
      budget !== undefined ? parseFloat(budget) : 0,
      spent !== undefined ? parseFloat(spent) : 0
    );
    return this.getTaskById(id);
  },

  updateTask(id, updates) {
    const db = getDB();
    const existing = this.getTaskById(id);
    if (!existing) return null;

    const merged = { ...existing, ...updates, updatedAt: new Date().toISOString() };

    const update = db.prepare(`
      UPDATE Task
      SET title = ?, description = ?, completed = ?, category = ?, priority = ?, dueDate = ?, budget = ?, spent = ?, updatedAt = ?
      WHERE id = ?
    `);

    // convert boolean to 0/1 for sqlite
    const completedVal = merged.completed === true || merged.completed === 1 ? 1 : 0;

    update.run(
      merged.title,
      merged.description,
      completedVal,
      merged.category,
      merged.priority,
      merged.dueDate,
      parseFloat(merged.budget),
      parseFloat(merged.spent),
      merged.updatedAt,
      id
    );

    return this.getTaskById(id);
  },

  deleteTask(id) {
    const db = getDB();
    const existing = this.getTaskById(id);
    if (!existing) return false;

    db.prepare("DELETE FROM Task WHERE id = ?").run(id);
    return true;
  },

  // Quotes Actions
  getQuotes() {
    const db = getDB();
    return db.prepare("SELECT * FROM Quote").all();
  },

  // Festivals Actions
  getFestivals() {
    const db = getDB();
    return db.prepare("SELECT * FROM Festival ORDER BY date ASC").all();
  }
};
