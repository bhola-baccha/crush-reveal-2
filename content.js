// Everything on the phone. Messages under `sent` and `reply`, the call list and the kept quotes are real.
// Everything else is a DRAFT for Shashwat to replace with what is true.
const DRAFT = true; // shows a small "draft content" label on the lock screen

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
  { time: '6:30', half: 'am', label: 'Exercise. Yes, this is because of her.', on: true },
  { time: '7:15', half: 'am', label: 'Chemistry. Snoozed 9 times.', on: false },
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
// [her real words, date, what he thinks when he reads it again (draft)]
const KEPT = [
  ['“Even I remember each & everything 😉😁”', '3 January', 'I thought I was the only one who remembered the day we met.'],
  ['“over thses many years I never had a gud male frnddd”', '20 March', 'I read this one slowly. I wanted to deserve it.'],
  ['“mai 2 din se hasi nhi jitna I felt emotional after seeing thiss🥹🥹😍”', '20 March', 'You’d had a bad two days and hadn’t told me. I’m glad I built it that night.'],
  ['“Mai tumhare sath poora lko ka chakkar kaat lu”', '13 March', 'It was almost 3 am. I still haven’t taken you on that drive.'],
  ['“Daant nahi rahi , just advising u , chill”', '31 December', 'You were fully scolding me. Nobody had taken my side like that.'],
  ['“Arre always 😎😁😁”', '12 June', 'I had thanked you for listening. You made it sound like nothing. It wasn’t.'],
  ['“I never forget my frnds”', '12 June', 'I believed you. I still do.'],
];
// 25 January: both of them listed what they want in a partner. `want` is taken from those messages.
const IDEALS = {
  mine: { title: 'What I wanted', note: 'I sent you this list on 25 January. Then I slowly realised who I was describing.', items: [
    ['Alive', 'So far, so good.'], ['Gets my jokes', '765 laughing emojis say yes.'], ['Has skills and hobbies', 'More than you admit.'], ['Talks', 'Till 2 am, usually.'],
  ] },
  yours: { title: 'What you wanted', note: 'You sent yours the same night. I may have gone back to check.', items: [
    ['Understands you and your harkatein', 'I wrote a whole dictionary of them in my head.'], ['Funny', 'You said I’d find someone because of my sense of humour.'], ['Never tells you who you can talk to', 'Never have. Never will.'], ['Has skills', 'You’re holding one.'], ['Loyalty and trust, above everything', 'This one I’d rather prove than say.'],
  ] },
};
const CUTEST = 'You’re the cutest girl I’ve ever seen. I don’t think I’ll ever see anyone cuter, and I’ve stopped looking.';

// The first entry is his real journal, word for word. The others are drafts.
const JOURNAL = [
  { day: '15', week: 'Tuesday', month: 'December 2026', mood: '❤️', title: 'First love', lines: ['I am in love/crush, unable to sleeepppp', 'So this is what it feels like to have a crush, okayyy', 'Yayyyy though, I am luckyyyyyy'], foot: 'Edited 15 Dec, 02:41' },
  { week: 'Another night', mood: '😄', title: 'I exercise now', lines: ['Nobody told me to. I just started, because of you.', 'My family thinks it’s about health.'] },
  { week: 'Most nights', mood: '🤩', title: 'She logged in', lines: ['Saw your login on my account today. Did nothing. Smiled for an hour.'] },
];
// Photos she sent him herself. They are encrypted (photos/*.bin) and open only from the private link, the one ending in #k=...
const GALLERY = [
  { text: 'Holi. Paint everywhere and still smiling like that.', date: '4 March', c: '#e8536f' }, { text: 'I had to look twice to find you.', date: '4 March', c: '#ffb35c' },
  { text: 'You sent six. I kept six.', date: '4 March', c: '#3156d3' }, { text: 'Next Holi, I want to be in this one.', date: '4 March', c: '#1f8a70' },
  { text: 'The wigs deserve their own album.', date: '4 March', c: '#8f5bd6' }, { text: 'Everyone’s serious except the paint.', date: '4 March', c: '#e8536f' },
  { text: 'Patna Sahib. You sent it so I could have darshan too.', date: '27 June', c: '#2b3a55' }, { text: 'You thought of me there. I noticed.', date: '27 June', c: '#ffb35c' },
];
const STORIES = 54; // photos/9.bin onwards
const LOGINS = [
  ['This phone', 'Active now', 'Me. Checking this page again.'], ['Half Plate’s phone', 'Last seen a while ago', 'My favourite line on this whole phone.'],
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
  ['15 December, 2:41 am', 'I like Rishika.'],
];
const AFTER = ['This one is real. April was a stupid joke, and I’m sorry for it.', 'You don’t have to answer. Not now, and not before your boards. Yes, no and “I don’t know” are all fine, and I’m your friend after any of them.', 'I’d rather say the rest myself, so I’ll call you.'];
