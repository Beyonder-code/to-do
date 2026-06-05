export const translations = {
  en: {
    title: "KamKaj",
    subtitle: "Your Ultimate Indian Task Planner",
    addTask: "Add Task",
    updateTask: "Update Task",
    taskTitle: "Task Title",
    taskDesc: "Description (optional)",
    category: "Category",
    priority: "Priority",
    dueDate: "Due Date",
    budget: "Budget (₹)",
    spent: "Spent (₹)",
    actions: "Actions",
    noTasks: "No tasks found. Add one to get started!",
    filterAll: "All Tasks",
    filterCompleted: "Completed",
    filterActive: "Active",
    budgetTracker: "Expense Tracker",
    totalBudget: "Total Budget",
    totalSpent: "Total Spent",
    savings: "Total Savings",
    overspent: "Overspent",
    timerTitle: "Chai & Charcha",
    timerStateWork: "Kam (Work)",
    timerStateShortBreak: "Chai Break",
    timerStateLongBreak: "Lambi Chutti",
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    festivalsTitle: "Festival Calendar",
    daysAway: "days away",
    today: "Today!",
    yesterday: "Passed",
    addFestivalTask: "Add as Task",
    motivationTitle: "Daily Vichar (Inspiration)",
    categories: {
      Ghar: "Home",
      Daftar: "Work",
      Kirana: "Groceries",
      Pooja: "Pooja/Festival",
      Rishtedar: "Social",
      "Chai Break": "Chai Break",
      General: "General"
    },
    priorities: {
      High: "Bohot Zaroori (High)",
      Medium: "Thik Thak (Medium)",
      Low: "Aaram Se (Low)"
    }
  },
  hi: {
    title: "कामकाज",
    subtitle: "आपका अपना भारतीय कार्य प्रबंधक",
    addTask: "कार्य जोड़ें",
    updateTask: "कार्य बदलें",
    taskTitle: "कार्य का नाम",
    taskDesc: "विवरण (वैकल्पिक)",
    category: "श्रेणी",
    priority: "प्राथमिकता",
    dueDate: "अंतिम तिथि",
    budget: "बजट (₹)",
    spent: "खर्च (₹)",
    actions: "कार्रवाई",
    noTasks: "कोई कार्य नहीं मिला। शुरू करने के लिए एक जोड़ें!",
    filterAll: "सभी कार्य",
    filterCompleted: "पूरे हुए",
    filterActive: "बाकी कार्य",
    budgetTracker: "बजट और खर्च",
    totalBudget: "कुल बजट",
    totalSpent: "कुल खर्च",
    savings: "कुल बचत",
    overspent: "बजट से बाहर",
    timerTitle: "चाय और चर्चा",
    timerStateWork: "काम (कार्य)",
    timerStateShortBreak: "चाय ब्रेक",
    timerStateLongBreak: "लंबी छुट्टी",
    start: "शुरू करें",
    pause: "रोकें",
    reset: "रीसेट",
    festivalsTitle: "त्योहार कैलेंडर",
    daysAway: "दिन बचे हैं",
    today: "आज है!",
    yesterday: "बीत गया",
    addFestivalTask: "कार्य में जोड़ें",
    motivationTitle: "आज का विचार",
    categories: {
      Ghar: "घर का काम",
      Daftar: "दफ़्तर",
      Kirana: "किराना",
      Pooja: "पूजा/त्योहार",
      Rishtedar: "रिश्तेदार",
      "Chai Break": "चाय ब्रेक",
      General: "सामान्य"
    },
    priorities: {
      High: "बहुत ज़रूरी (उच्च)",
      Medium: "ठीक ठाक (मध्यम)",
      Low: "आराम से (निम्न)"
    }
  },
  hinglish: {
    title: "KamKaj",
    subtitle: "Aapka Apna Indian Task Manager",
    addTask: "Task Add Karo",
    updateTask: "Task Update Karo",
    taskTitle: "Task ka Naam",
    taskDesc: "Extra details (optional)",
    category: "Category",
    priority: "Priority",
    dueDate: "Due Date",
    budget: "Budget (₹)",
    spent: "Kharcha (₹)",
    actions: "Actions",
    noTasks: "Koi task nahi mila. Ek add karke shuru karo!",
    filterAll: "Sare Tasks",
    filterCompleted: "Khatam",
    filterActive: "Baki Hai",
    budgetTracker: "Kharcha Tracker",
    totalBudget: "Total Budget",
    totalSpent: "Total Kharcha",
    savings: "Bachat",
    overspent: "Budget se zyada",
    timerTitle: "Chai & Charcha",
    timerStateWork: "Kaam Chalu",
    timerStateShortBreak: "Chai Break",
    timerStateLongBreak: "Lambi Chutti",
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    festivalsTitle: "Festival Calendar",
    daysAway: "din baki",
    today: "Aaj hai!",
    yesterday: "Nikal gaya",
    addFestivalTask: "Task me dalo",
    motivationTitle: "Aaj ka Vichar",
    categories: {
      Ghar: "Ghar ka Kaam",
      Daftar: "Daftar/Office",
      Kirana: "Kirana/Grocery",
      Pooja: "Pooja/Festival",
      Rishtedar: "Rishtedar/Social",
      "Chai Break": "Chai Break",
      General: "General"
    },
    priorities: {
      High: "Bohot Zaroori (High)",
      Medium: "Thik Thak (Medium)",
      Low: "Aaram Se (Low)"
    }
  }
};

// Formatter for Indian Rupees (e.g. 1,50,000.00 or 1,500.00)
export function formatRupee(amount) {
  if (amount === undefined || amount === null || isNaN(amount)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

// Formatter for Indian Date Time (IST standard)
export function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(date);
}

// Get relative days to standard string
export function getRelativeDays(dateString, lang) {
  const t = translations[lang];
  const targetDate = new Date(dateString);
  targetDate.setHours(0, 0, 0, 0);
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffTime = targetDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return t.today;
  if (diffDays < 0) return t.yesterday;
  return `${diffDays} ${t.daysAway}`;
}
