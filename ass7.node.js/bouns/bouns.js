function removeElement(nums, val) {
    let i = 0; 
    for (let j = 0; j < nums.length; j++) {
        if (nums[j] !== val) {
            nums[i] = nums[j]; 
            i++;
        }
    }
    return i; 
}

let nums = [0,1,2,2,3,0,4,2];
let val = 2;
let k = removeElement(nums, val);

console.log("k =", k); 
console.log("nums =", nums.slice(0, k)); 
