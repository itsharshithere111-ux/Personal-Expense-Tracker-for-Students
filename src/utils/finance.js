export const CATEGORIES = [
  "Food",
  "Transportation",
  "Shopping",
  "Education",
  "Entertainment",
  "Hostel and Rent",
  "Mobile Recharge",
  "Healthcare",
  "Other",
];

export const CATEGORY_COLORS = {
  Food: "#5f8c72",
  Transportation: "#7793a4",
  Shopping: "#b28c65",
  Education: "#6d83a2",
  Entertainment: "#a17e8e",
  "Hostel and Rent": "#a87670",
  "Mobile Recharge": "#6b9194",
  Healthcare: "#849267",
  Other: "#9da39f",
};

export const formatMoney = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

export const todayISO = () => {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
};

export const monthKey = (date = todayISO()) => date.slice(0, 7);

export const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export function getMonthSummary(transactions, month = monthKey()) {
  const inMonth = transactions.filter((item) => item.date.startsWith(month));
  const income = inMonth
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);
  const expenses = inMonth
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);
  return { income, expenses, balance: income - expenses };
}

export function createDemoData() {
  const today = new Date();
  const dateAt = (offset) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  };
  const yearMonth = monthKey();
  return {
    transactions: [
      { id: "demo-1", title: "Monthly pocket money", amount: 12000, category: "Other", type: "income", date: dateAt(2), description: "Allowance from home" },
      { id: "demo-2", title: "Groceries & snacks", amount: 680, category: "Food", type: "expense", date: dateAt(0), description: "Weekly essentials" },
      { id: "demo-3", title: "Metro card recharge", amount: 450, category: "Transportation", type: "expense", date: dateAt(1), description: "Campus commute" },
      { id: "demo-4", title: "Data structures textbook", amount: 820, category: "Education", type: "expense", date: dateAt(3), description: "Second-hand copy" },
      { id: "demo-5", title: "Freelance poster design", amount: 2500, category: "Other", type: "income", date: dateAt(5), description: "Club event poster" },
      { id: "demo-6", title: "Movie night", amount: 390, category: "Entertainment", type: "expense", date: dateAt(6), description: "Weekend with friends" },
      { id: "demo-7", title: "Hostel electricity", amount: 1100, category: "Hostel and Rent", type: "expense", date: dateAt(8), description: "Monthly share" },
      { id: "demo-8", title: "Notebook set", amount: 275, category: "Education", type: "expense", date: dateAt(10), description: "Semester supplies" },
      { id: "demo-9", title: "Part-time campus shift", amount: 1800, category: "Other", type: "income", date: dateAt(13), description: "Library assistant" },
      { id: "demo-10", title: "Lunch at canteen", amount: 240, category: "Food", type: "expense", date: dateAt(15), description: "Campus lunch" },
    ],
    budgets: {
      month: yearMonth,
      monthly: 10000,
      categories: {
        Food: 2500,
        Transportation: 1200,
        Shopping: 1200,
        Education: 1800,
        Entertainment: 900,
        "Hostel and Rent": 2500,
        "Mobile Recharge": 500,
        Healthcare: 700,
        Other: 900,
      },
    },
    goals: [
      { id: "goal-1", name: "New laptop fund", target: 45000, saved: 12500, deadline: "" },
      { id: "goal-2", name: "Emergency savings", target: 10000, saved: 3800, deadline: "" },
    ],
  };
}
