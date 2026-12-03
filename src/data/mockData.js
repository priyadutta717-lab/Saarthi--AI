// Mock data tailored to the Meena ji caregiver persona

export const initialUserProfile = {
  name: "Meena ji",
  role: "Caregiver",
  age: 62,
  height: '5\'2" (157 cm)',
  weight: "58 kg",
  gender: "Female",
  bloodGroup: "B+",
  guardianName: "Priya",
  guardianRelationship: "Daughter (Guardian)",
  guardianPhone: "+91 98765 43210",
  email: "meena.ji@saarthi.care",
  phone: "+91 98234 56789",
  conditions: "Mild knee and lower back stiffness, past irregular sleep",
  medicationsCount: 3,
};

export const initialReminders = [
  {
    id: 1,
    name: "Vitamin D3",
    instruction: "1 tablet • After breakfast",
    time: "08:00 AM",
    frequency: "Daily",
    type: "Medications",
    enabled: true,
    color: "pink",
    taken: true,
    takenAt: "08:02 AM",
  },
  {
    id: 2,
    name: "Calcium",
    instruction: "1 tablet • After dinner",
    time: "08:00 PM",
    frequency: "Daily",
    type: "Medications",
    enabled: true,
    color: "coral",
    taken: false,
    takenAt: null,
  },
  {
    id: 3,
    name: "Pain Relief (if needed)",
    instruction: "1 tablet • For knee/back pain",
    time: "Only when needed",
    frequency: "As needed",
    type: "Medications",
    enabled: true,
    color: "rose",
    taken: false,
    takenAt: null,
  },
  {
    id: 4,
    name: "Water Reminder",
    instruction: "Drink 8 glasses of water",
    time: "Every 2 hours",
    frequency: "Daily interval",
    type: "Water",
    enabled: true,
    color: "blue",
    taken: true,
    takenAt: "10:15 AM",
  },
];

export const initialMetrics = {
  steps: {
    today: 3850,
    goal: 6000,
    status: "Good",
    history: [
      { day: "Mon", value: 3200 },
      { day: "Tue", value: 4100 },
      { day: "Wed", value: 3600 },
      { day: "Thu", value: 4900 },
      { day: "Fri", value: 3400 },
      { day: "Sat", value: 5200 },
      { day: "Sun", value: 3850 },
    ]
  },
  sleep: {
    duration: "6h 45m",
    status: "Good",
    history: [
      { day: "Mon", value: 6.2 },
      { day: "Tue", value: 6.5 },
      { day: "Wed", value: 5.8 },
      { day: "Thu", value: 7.0 },
      { day: "Fri", value: 6.8 },
      { day: "Sat", value: 7.5 },
      { day: "Sun", value: 6.75 },
    ]
  },
  stress: {
    level: "Low",
    note: "Keep it up! 💗",
  },
  mood: {
    current: "Good",
    note: "You're doing great!",
  }
};

export const initialGuardianActivity = [
  { id: 1, text: "Medication taken (Vitamin D3)", time: "08:02 AM", type: "med" },
  { id: 2, text: "Water intake logged", time: "10:15 AM", type: "water" },
  { id: 3, text: "Mood updated (Good)", time: "11:32 AM", type: "mood" },
  { id: 4, text: "Health data updated", time: "12:10 PM", type: "health" },
];

export const initialAIChatHistory = [
  {
    id: 1,
    sender: "user",
    text: "I have been feeling tired and my knees hurt. What can I do?",
    time: "10:24 AM"
  },
  {
    id: 2,
    sender: "assistant",
    text: "That's understandable, Meena ji. 💗\n\nHere are a few suggestions:\n• Take short rests during the day\n• Try gentle stretching (not walking if steps are high)\n• Keep yourself hydrated\n• You can also use a warm compress for knee pain\n\nWould you like me to suggest a simple exercise routine or a meal plan for better energy?",
    time: "10:25 AM"
  }
];

export const initialChatSupportHistory = [
  {
    id: 1,
    sender: "user",
    text: "I'm feeling a bit anxious today...",
    time: "10:24 AM"
  },
  {
    id: 2,
    sender: "assistant",
    text: "I'm really sorry you're feeling this way, Meena ji. 💗\nIt's completely okay to feel this way sometimes.\n\nWould you like to try a breathing exercise, or would you like some positive affirmations instead?",
    time: "10:25 AM"
  }
];

export const wellnessTip = {
  title: "Wellness Tip",
  text: "Try a 5-minute stretch break every 2 hours. It helps with back pain and improves circulation.",
};
