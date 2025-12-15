// Anagram Checker
// Given two strings, determine if they are anagrams of each other (contain the same characters in any order).

// Ignore casing and white space.

function areAnagrams(str1, str2) {
  console.log(str1, str2);
  // sort
  const trim1 = regex(str1);
  const trim2 = regex(str2);
  if (trim1.length === trim2.length) {
    const sort1 = trim1.split('').sort();
    const sort2 = trim2.split('').sort();
    const result1 = sort1.toString();
    const result2 = sort2.toString();

    return result1 === result2;
  } else return false;
  console.log(sort1);
  console.log(sort2);
}

function regex(str) {
  return str.replace(/\s/g, '').toLowerCase();
}
