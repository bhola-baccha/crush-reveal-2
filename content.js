// Everything on the phone. Messages under `sent` and `reply`, the call list and the kept quotes are real.
// Everything else is a DRAFT for Shashwat to replace with what is true.
const DRAFT = true; // shows a small "draft content" label on the lock screen
const PASSCODE = '0309';

const DRAFTS = [
  { date: '16 July, 3:27 am', typed: ['I miss talking to you.', 'Did I do something wrong?'], sent: 'Kya yawr, aaj kal aap message nhi karte🥺', reply: 'Arre wo test chal rahe thae yr' },
  { date: '4 August', typed: ['I had a really good day and you were the first person I wanted to tell'], sent: 'Batao aapka haal kya h?', reply: 'Abhi tak toh sahi hai 😌' },
  { date: '17 August', typed: ['Okay so I have been thinking about this for a while and', 'Can I tell you something?', 'Actually never mind'], sent: 'hi', reply: 'Hi' },
  { date: '18 August', typed: ['Yesterday I wanted to say something and all I managed was hi'], sent: 'hello', reply: 'hello' },
];
const SEARCHES = [
  { time: '1:12 am', q: 'is it normal to build a website because someone forgot to call', a: 'No. Nobody has ever asked this before.' },
  { time: '1:15 am', q: 'how to stop calling a girl behen after one year', a: 'You should have thought about this earlier.' },
  { time: '11:48 pm', q: 'do girls remember who wished them first', a: 'Yes. Set an alarm.' },
  { time: '12:30 am', q: 'can you like someone without noticing for months', a: 'Yes. About eleven, usually.' },
  { time: '4:05 pm', q: 'why does she like red bull', a: 'Science has no answer.' },
  { time: '2:20 am', q: 'how to tell a friend you like her without losing her', a: 'Be honest. Be kind. Let her say anything.' },
];
const ALARMS = [
  { time: '11:00', half: 'pm', label: '2 September. Wish her before anyone else does.', on: true },
  { time: '10:00', half: 'pm', label: 'She’s usually online now. Act normal.', on: true },
  { time: '12:30', half: 'am', label: 'Say good night before she says “ohk byee” first.', on: true },
  { time: '6:00', half: 'am', label: 'Chemistry. Snoozed 9 times.', on: false },
];
const REMINDERS = [
  { text: 'Buy her momos. A full plate, just to test her.' },
  { text: 'Let her win the Red Bull argument.' },
  { text: 'Don’t text her first today.', refuses: 'Failed on 171 days.' },
  { text: 'Never say “didi ji” again.', refuses: 'You said it eight times in one week.' },
];
const CALLS = [
  ['22 March', '71 min', 1], ['23 March', '51 min', .72], ['11 December', '38 min', .54], ['22 March', '28 min', .39], ['21 March', '27 min', .38],
];
const KEPT = [
  ['“Even I remember each & everything 😉😁”', '3 January'],
  ['“neeche milne toh zaroor aati”', '13 March'],
  ['“I am gladdd I mettt u !!”', '20 March'],
  ['“I never forget my frnds”', '12 June'],
];
// One note about her, edited for eleven months. She drags through the versions.
const NOTE = [
  ['November 2025', 'Rishika is my friend’s dance partner.'],
  ['December', 'Rishika is my friend from LMUN.'],
  ['January 2026', 'Rishika is my friend from LMUN who replies at 1 am.'],
  ['March', 'Rishika is my friend who cried at a website I made.'],
  ['April', 'Rishika is my friend and I hurt her with a stupid joke.'],
  ['June', 'Rishika is my friend who listens to everything.'],
  ['July', 'Half Plate is my friend who listens to everything.'],
  ['August', 'Half Plate is the friend I want to tell everything.'],
  ['September', 'Half Plate is the first person I want to tell everything.'],
  ['October', 'Rishika is not just my friend.'],
  ['Now', 'I like Rishika.'],
];
const AFTER = ['This one is real. April was a stupid joke, and I’m sorry for it.', 'You don’t have to answer. Not now, and not before your boards. Yes, no and “I don’t know” are all fine, and I’m your friend after any of them.', 'I’d rather say the rest myself, so I’ll call you.'];
