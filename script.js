let array=[4,8,2,11,6,7,10]

function findmax(arr){
   let max = arr[0];
   for(let i = 1; i < arr.length; i++){
      if(arr[i] > max){
         maxv= arr[i];
      }
   }
   return max;
}

//function to calculate sum
let findsum = function(arr){
   let sum = 0;
   for(let i = 0; i < arr.length; i++){
      sum = sum + arr[i];
   }
   return sum;
};

//function to count odd numbers
let countodd = (arr) => {
   let count = 0;
   for(let i = 0; i < arr.length; i++){
      if(arr[i] % 2 != 0){
         count++;
      }
   }
   return count;
};

console.log("Array = [" + array + "]");
console.log("Maximum number = " + findmax(array));
console.log("Sum of all elements = " + findsum(array));
console.log("Count of odd numbers = " + countodd(array));
