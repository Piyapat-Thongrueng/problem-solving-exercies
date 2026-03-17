// **Optional: Find Longest Word**

// - ให้เขียน Function ที่ชื่อว่า `findLongestWord` ซึ่งมีคุณสมบัติดังนี้
//     - รับ Parameter 1 ตัวคือ `text` มี Value Type เป็น String
//     - Function นี้จะ Return ค่าเป็นคำที่มีความยาวมากที่สุดในประโยค วัดจากจำนวนตัวอักษรในแต่ละคำ
//         - ถ้ามีคำที่ยาวที่สุดมากกว่า 1 คำ ให้ return คำแรกที่เจอก่อน
//     - เช่น

function findLongestWord(text) {
  // Start Coding Here
  let splitText = text.split(" ");
  console.log(splitText);
  let maxCount = splitText[0].length;
  let maxCountText = splitText[0];

  for (let i = 1; i < splitText.length; i++) {
    if (splitText[i].length > maxCount) {
      maxCount = splitText[i].length;
      maxCountText = splitText[i];
    }
  }
  return maxCountText;
}

let result1 = findLongestWord("I love programming very much");
console.log(result1); // "programming"

let result2 = findLongestWord("TechUp helps people switch careers");
console.log(result2); // "careers"

let result3 = findLongestWord("TechUp tech hellow");
console.log(result3);
