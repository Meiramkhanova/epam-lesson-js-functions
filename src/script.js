function sumSequence(n) {

  if (n === 0) {
    return "0.00";
  }

  let sum = 0;

  for(let i = 1; i <= n; i++){
    sum += 1/Math.pow(2,i)
  }

  return sum.toFixed(2);
}


function mergeArrays(...arrays) {
  const result = [];

  for (let i = 0; i < arrays.length; i++) {
    result.push(...arrays[i]);
  }

  return result;
}

function isPalindrome(str) {
  const map = new Map();

  for(const char of str){
    map.set(char, (map.get(char) || 0) + 1);
  }

  let oddCount = 0;

  for(let value of map.values()){
    if(value % 2 !== 0){
      oddCount++
    }

    if(oddCount > 1){
      return false
    }
  }

  return true;
}


function countLetters(str) {

  if(!str) return {}

  const res = {};
  
  for(const char of str){
    if(char === " ") continue;

    res[char] = (res[char] || 0) + 1;
  }

  return res;
}

function divideArrays(arr, size) {

  if(size <= 0){
    return [];
  }

  let tempArr = [];
  const answer = [];

  for(let i = 0; i < arr.length; i++){
    
    tempArr.push(arr[i])

    if(tempArr.length === size){
      answer.push(tempArr);
      tempArr = [];
    }
  }

  if(tempArr.length > 0){
    answer.push(tempArr);
  }

  return answer;
}

