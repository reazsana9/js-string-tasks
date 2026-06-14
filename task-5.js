// Capitalize Every first Letter of each word in a String
const fruit = 'apple, orange, banana, pineapple';

const Capitalize = fruit.replace(/\b/w/g, char => char.toUpperCase())

console.log(Capitalize);
