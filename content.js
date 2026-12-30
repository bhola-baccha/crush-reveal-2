// Everything on the phone. Messages under `sent` and `reply`, the call list and the kept quotes are real.
const DRAFT = false; // true shows a "draft content" label on the lock screen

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
  { time: '1:40 am', q: 'she is way above my league what do i do', a: 'Nothing. Just be grateful she replies.' },
  { time: '3:10 pm', q: 'how many countries can two people see in one lifetime', a: 'All 195, if you start soon and she says yes to the window seat.' },
  { time: '9:30 pm', q: 'what will my parents say if i tell them she is my choice', a: '“Beta, aukat mein.”' },
  { time: '4:05 pm', q: 'why does she like red bull', a: 'Science has no answer.' },
  { time: '2:20 am', q: 'how to tell a friend you like her without losing her', a: 'Be honest. Be kind. Let her say anything.' },
];
const ALARMS = [
  { time: '11:00', half: 'pm', label: '2 September. Wish her before anyone else does.', on: true },
  { time: '10:00', half: 'pm', label: 'She’s usually online now. Act normal.', on: true },
  { time: '12:30', half: 'am', label: 'Say good night before she says “ohk byee” first.', on: true },
  { time: '6:30', half: 'am', label: 'Exercise. She’s way above my league and I have work to do.', on: true },
  { time: '7:15', half: 'am', label: 'Chemistry. Snoozed 9 times.', on: false },
];
const REMINDERS = [
  { text: 'Buy her momos. A full plate, just to test her.' },
  { text: 'Let her win the Red Bull argument.' },
  { text: 'Don’t text her first today.', refuses: 'Failed on 171 days.' },
  { text: 'Get into her league.', refuses: 'Not possible. She’s way above it.' },
  { text: 'See the whole world. Take her with me.' },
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
  { week: 'Every day', mood: '🫠', title: 'Way above my league', lines: ['She is. Anyone can see it, and I see it best.', 'If she ever became M-I-N-E, it would literally be a dream come true.'] },
  { week: 'In my head', mood: '💀', title: 'I told my parents', lines: ['I practised it. “Mummy, Papa, she’s my choice.”', 'They looked at your photo. Then they looked at me.', '“Beta, aukat mein.”', 'No further questions.'] },
  { week: 'Someday', mood: '🌍', title: 'The whole world', lines: ['I’m the adventurous type. I want to explore the whole world, and I really want to do it with you.', 'New places all the time, and the prettiest face in the world every single day. Her nickname would be M-I-N-E.', 'Why not live life the absolute BEST DAMN WAY?'] },
  { week: 'Most nights', mood: '🤩', title: 'She logged in', lines: ['Saw your login on my account today. Did nothing. Smiled for an hour.'] },
];
// Photos she sent him herself. All photos are encrypted (photos/*.bin) and open with the lock screen passcode. Order: GALLERY, FAVES, STORIES.
const GALLERY = [
  { text: 'Holi. Paint everywhere and still smiling like that.', date: '4 March', c: '#e8536f' }, { text: 'I had to look twice to find you.', date: '4 March', c: '#ffb35c' },
  { text: 'You sent six. I kept six.', date: '4 March', c: '#3156d3' }, { text: 'Next Holi, I want to be in this one.', date: '4 March', c: '#1f8a70' },
  { text: 'The wigs deserve their own album.', date: '4 March', c: '#8f5bd6' }, { text: 'Everyone’s serious except the paint.', date: '4 March', c: '#e8536f' },
  { text: 'Patna Sahib. You sent it so I could have darshan too.', date: '27 June', c: '#2b3a55' }, { text: 'You thought of me there. I noticed.', date: '27 June', c: '#ffb35c' },
];
// [caption, small line, width/height of the photo]
const FAVES = [
  ['The cutest mirror selfie, by the cutest girl I ever saw.', 'No competition. I checked.', '3/4'],
  ['CUTE AF. In normal clothes. On a normal day.', 'How is that fair to anyone else?', '509/579'],
  ['CUTE AF, part two.', 'There are many parts.', '229/300'],
  ['Diwali. Extremely gorgeous.', 'That whole city had its lights on and I only saw you.', '1000/844'],
  ['No makeup, no filter, no effort.', 'Still the prettiest face in the world.', '4/5'],
  ['Really cute outfit.', 'Even cuter is the one wearing it.', '4/5'],
  ['REALLY FIRE mirror selfie.', 'Way above my league, exhibit A.', '300/353'],
  ['Cutie.', 'That’s it. That’s the caption.', '254/320'],
  ['Too cute to be true. Be honest, are you a spy?', 'Nobody real is this perfect. And that wink is clearly a signal. I’ll tell you everything, you don’t even have to ask.', '4/5'],
  ['Tiny Rishika, in school dress.', 'Five or six years old, and already smiling like that.', '1'],
];
const STORIES = 48;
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
  ['November', 'Rishika is way above my league.'],
  ['15 December, 2:41 am', 'I like Rishika.'],
];
// The last page. The quote is hers, word for word.
const FLOWER = { quote: '“agar mere liye koi ek phool bhi bana de toh mai toh wahi melt ho jau”', said: 'You, 31 July. I didn’t forget.', last: ['So I made you one. Every petal is you.', 'Boards first. Then we still owe each other momos.'] };
const AFTER = ['This one is real. April was a stupid joke, and I’m sorry for it.', 'You’re way above my league, and I know it. If you ever became M-I-N-E, it would be a dream come true.', 'Whatever your answer is, you’ll still be the cutest girl in the world to me, the one I could happily spend my whole life with.', 'You don’t have to answer. Not now, and not before your boards. Yes, no and “I don’t know” are all fine, and I’m your friend after any of them.'];
