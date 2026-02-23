// ### Optional 🌟

// **Optional: Palindrome Checker**

// - ให้เขียน Function ที่ชื่อว่า `isPalindrome` ซึ่งมีคุณสมบัติดังนี้
//     - รับ Parameter 1 ตัวคือ `word` มี Value Type เป็น `String`
//     - Function นี้จะ Return ค่า `true` ถ้า `word` เป็น Palindrome
//     - หากไม่ใช่ ให้ Return `false`
//     - Palindrome คือคำที่อ่านจากหน้าไปหลังหรือหลังไปหน้าก็ได้คำเดียวกัน เช่น `“madam”`, `“racecar”`
//     - เช่น

function isPalindrome(word) {
  //Start Coding Here

  if (word.length === 0) {
    return false;
  }

  let left = 0;
  let right = word.length - 1;

  while (left < right) {
    if (word[left] === word[right]) {
      left++;
      right--;
    } else if (word[left] !== word[right]) {
      return false;
    }
  }
  return true;
}

// function isPalindrome1(word) {
//   //Start Coding Here
//   if (word.length === 0) {
//     return false;
//   }
//   let reversedWord = word.split("").reverse().join("");
//   if (word === reversedWord) {
//     return true;
//   } else {
//     return false;
//   }
// }

let result1 = isPalindrome("madam");
console.log(result1); // true

let result2 = isPalindrome("hello");
console.log(result2); // false
