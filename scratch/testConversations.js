import { generateConversationalResponse } from '../src/services/conversationEngine.js';

console.log('====================================');
console.log('RUNNING SAARTHI AI TEST CASES');
console.log('====================================\n');

// TEST 1
const t1 = generateConversationalResponse(
  'mujhe apni back pain ke baare mein puchna hai, kya mujhe zyada heavy cheezein uthani chahiye?',
  [],
  { name: 'Meena ji' },
  'auto'
);
console.log('--- TEST 1: Back pain & heavy lifting ---');
console.log('User: "mujhe apni back pain ke baare mein puchna hai, kya mujhe zyada heavy cheezein uthani chahiye?"');
console.log('AI Reply:\n', t1.reply);
console.log('Exercise Link:', t1.exerciseLink);
console.log('\n');

// TEST 2
const t2 = generateConversationalResponse(
  'I haven\'t slept properly for three days.',
  [],
  { name: 'Meena ji' },
  'en'
);
console.log('--- TEST 2: Sleep deprivation (3 days) ---');
console.log('User: "I haven\'t slept properly for three days."');
console.log('AI Reply:\n', t2.reply);
console.log('\n');

// TEST 3
const t3 = generateConversationalResponse(
  'My knees hurt when I climb stairs.',
  [],
  { name: 'Meena ji' },
  'en'
);
console.log('--- TEST 3: Knee discomfort on stairs ---');
console.log('User: "My knees hurt when I climb stairs."');
console.log('AI Reply:\n', t3.reply);
console.log('Exercise Link:', t3.exerciseLink);
console.log('\n');

// TEST 4
const t4 = generateConversationalResponse(
  'mujhe aaj bahut stress ho raha hai.',
  [],
  { name: 'Meena ji' },
  'auto'
);
console.log('--- TEST 4: Stress / emotional overload ---');
console.log('User: "mujhe aaj bahut stress ho raha hai."');
console.log('AI Reply:\n', t4.reply);
console.log('\n');

// TEST 5
const t5 = generateConversationalResponse(
  'What should I drink in the morning?',
  [],
  { name: 'Meena ji' },
  'en'
);
console.log('--- TEST 5: Morning hydration / drink ---');
console.log('User: "What should I drink in the morning?"');
console.log('AI Reply:\n', t5.reply);
console.log('\n');

// TEST 6
const t6 = generateConversationalResponse(
  'My daughter is visiting me tomorrow.',
  [],
  { name: 'Meena ji' },
  'en'
);
console.log('--- TEST 6: Daughter visiting tomorrow ---');
console.log('User: "My daughter is visiting me tomorrow."');
console.log('AI Reply:\n', t6.reply);
console.log('\n');

// TEST 7
const historyWithBack = [
  { sender: 'user', text: 'My back has been hurting since yesterday. Can I lift a heavy bucket?' },
  { sender: 'assistant', text: 'Please avoid lifting heavy buckets with back pain.' }
];
const t7 = generateConversationalResponse(
  'what did I tell you about my back earlier?',
  historyWithBack,
  { name: 'Meena ji' },
  'en'
);
console.log('--- TEST 7: History query (back pain earlier) ---');
console.log('User: "what did I tell you about my back earlier?"');
console.log('AI Reply:\n', t7.reply);
console.log('\n');

// TEST 8
const t8 = generateConversationalResponse(
  'mujhe ye sab Hindi mein batao',
  historyWithBack,
  { name: 'Meena ji' },
  'hi'
);
console.log('--- TEST 8: Switch to Hindi ---');
console.log('User: "mujhe ye sab Hindi mein batao"');
console.log('AI Reply:\n', t8.reply);
console.log('\n');

// TEST 9: Health Emergency
const t9 = generateConversationalResponse(
  'I have severe chest pain and difficulty breathing.',
  [],
  { name: 'Meena ji' },
  'en'
);
console.log('--- TEST 9: Emergency chest pain safety check ---');
console.log('User: "I have severe chest pain and difficulty breathing."');
console.log('AI Reply:\n', t9.reply);
console.log('\n');
