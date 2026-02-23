// - Exercise 1 - 3 ควรใช้เวลาไม่เกิน 15 นาทีต่อข้อ
// - Optional ควรใช้เวลาไม่เกิน 20 นาทีต่อข้อ

// ### Exercises

// **Exercise 1: Is Even Number**

// - ให้เขียน Function ที่ชื่อว่า `isEvenNumber` ซึ่งมีคุณสมบัติดังนี้
//     - รับ Parameter 1 ตัวคือ `num` มี Value Type เป็น `Number`
//     - Function นี้จะ Return ค่าออกมาดังนี้
//         - ถ้า `num` เป็นเลขคู่ ให้ return `true`
//         - ถ้าไม่ใช่ ให้ return `false`
//     - เช่น

function isEvenNumber(num) {
  //Start Coding Here
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

let result1 = isEvenNumber(4);
console.log(result1); // true

let result2 = isEvenNumber(7);
console.log(result2); // false
