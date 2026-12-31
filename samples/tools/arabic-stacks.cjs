// Writes samples/arabic-numbers.flipcards.json and samples/arabic-letters.flipcards.json.
// Run: node samples/tools/arabic-stacks.cjs
//
// Every card is one character on each side (the number 10 is two), and the answers can be typed without an Arabic
// keyboard. The marks on letters (ṯ, ḥ, ḫ, ḏ, š, ṣ, ḍ, ṭ, ẓ, ġ) tell apart letters that would
// otherwise share an answer; the app ignores them when it compares, so "h" is accepted for "ḥ".
const fs = require('fs');
const path = require('path');
const LANGUAGES = ['en', 'de', 'fr', 'es'];

// The 28 letters in alphabet order, each with one Latin character: DIN 31635, except j for ج
// and 3 for ع (as in chat Arabic), which can be typed.
const letters = [
  ['ا', 'ā'], ['ب', 'b'], ['ت', 't'], ['ث', 'ṯ'], ['ج', 'j'], ['ح', 'ḥ'], ['خ', 'ḫ'],
  ['د', 'd'], ['ذ', 'ḏ'], ['ر', 'r'], ['ز', 'z'], ['س', 's'], ['ش', 'š'], ['ص', 'ṣ'],
  ['ض', 'ḍ'], ['ط', 'ṭ'], ['ظ', 'ẓ'], ['ع', '3'], ['غ', 'ġ'], ['ف', 'f'], ['ق', 'q'],
  ['ك', 'k'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['ه', 'h'], ['و', 'w'], ['ي', 'y'],
];

// 10 becomes ١٠.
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

write('arabic-numbers', 'Arabic numbers', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(value => ({
  id: 'number-' + value,
  front: same(arabicDigits(value)),
  back: same(String(value)),
})));

write('arabic-letters', 'Arabic letters', letters.map(([letter, latin], i) => ({
  id: 'letter-' + String(i + 1).padStart(2, '0'),
  front: same(letter),
  back: same(latin),
})));
