// Writes samples/arabic-numbers.flipcards.json and samples/arabic-letters.flipcards.json.
// Run: node samples/tools/arabic-stacks.cjs
//
// The answers are in Latin letters, so they can be typed without an Arabic keyboard. Dots under
// letters (ḥ, ṣ, ḍ, ṭ, ẓ) tell apart letters whose names would otherwise read the same; the app
// ignores them when it compares, so "ha" is accepted for "ḥa".
const fs = require('fs');
const path = require('path');
const LANGUAGES = ['en', 'de', 'fr', 'es'];

// Value, word in Arabic, word in Latin letters (Modern Standard Arabic).
const numbers = [
  [0, 'صفر', 'sifr'], [1, 'واحد', 'wahid'], [2, 'اثنان', 'ithnan'], [3, 'ثلاثة', 'thalatha'],
  [4, 'أربعة', "arba'a"], [5, 'خمسة', 'khamsa'], [6, 'ستة', 'sitta'], [7, 'سبعة', "sab'a"],
  [8, 'ثمانية', 'thamaniya'], [9, 'تسعة', "tis'a"], [10, 'عشرة', 'ashara'],
  [11, 'أحد عشر', 'ahada ashar'], [12, 'اثنا عشر', 'ithna ashar'], [13, 'ثلاثة عشر', 'thalathata ashar'],
  [14, 'أربعة عشر', "arba'ata ashar"], [15, 'خمسة عشر', 'khamsata ashar'], [16, 'ستة عشر', 'sittata ashar'],
  [17, 'سبعة عشر', "sab'ata ashar"], [18, 'ثمانية عشر', 'thamaniyata ashar'], [19, 'تسعة عشر', "tis'ata ashar"],
  [20, 'عشرون', 'ishrun'], [30, 'ثلاثون', 'thalathun'], [40, 'أربعون', "arba'un"], [50, 'خمسون', 'khamsun'],
  [60, 'ستون', 'sittun'], [70, 'سبعون', "sab'un"], [80, 'ثمانون', 'thamanun'], [90, 'تسعون', "tis'un"],
  [100, 'مئة', "mi'a"], [1000, 'ألف', 'alf'],
];

// The 28 letters in alphabet order, with their names.
const letters = [
  ['ا', 'alif'], ['ب', 'ba'], ['ت', 'ta'], ['ث', 'tha'], ['ج', 'jim'], ['ح', 'ḥa'], ['خ', 'kha'],
  ['د', 'dal'], ['ذ', 'dhal'], ['ر', 'ra'], ['ز', 'zay'], ['س', 'sin'], ['ش', 'shin'], ['ص', 'ṣad'],
  ['ض', 'ḍad'], ['ط', 'ṭa'], ['ظ', 'ẓa'], ['ع', 'ayn'], ['غ', 'ghayn'], ['ف', 'fa'], ['ق', 'qaf'],
  ['ك', 'kaf'], ['ل', 'lam'], ['م', 'mim'], ['ن', 'nun'], ['ه', 'ha'], ['و', 'waw'], ['ي', 'ya'],
];

// 15 becomes ١٥.
const arabicDigits = n => String(n).replace(/\d/g, d => String.fromCharCode(0x0660 + Number(d)));
const same = value => ({ text: { type: 'same', value } });

function write(slug, name, cards) {
  const out = path.join(__dirname, '..', slug + '.flipcards.json');
  const file = {
    format: 'flipcards-stack', version: 1,
    stack: { id: 'sample-' + slug, name, languages: LANGUAGES, cards },
    images: {},
  };
  fs.writeFileSync(out, JSON.stringify(file, null, 2) + '\n');
  console.log(slug + ':', cards.length, 'cards');
}

write('arabic-numbers', 'Arabic numbers', numbers.map(([value, word, latin]) => ({
  id: 'number-' + value,
  front: same(arabicDigits(value) + ' – ' + word),
  back: same(value + ' – ' + latin),
})));

write('arabic-letters', 'Arabic letters', letters.map(([letter, name], i) => ({
  id: 'letter-' + String(i + 1).padStart(2, '0'),
  front: same(letter),
  back: same(name),
})));
