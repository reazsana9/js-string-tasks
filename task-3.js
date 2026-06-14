// Check whether a string contains all the vowels a, e, i, o, u
const word = 'education';
const word = 'avocado';
const vowels = ('a', 'e', 'i', 'o', 'u');
if (
    word.includes('a') &&
    word.includes('e') &&
    word.includes('i') &&
    word.includes('o') &&
    word.includes('u')
) {
    console.log('word:', word, '[yes. the string contains all the vowels.]');

}
else {
    console.log('word:', word, '[some vowel are missing.]');

}