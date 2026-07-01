let array=[4,8,2,11,6,7,10]

function findmax(arr){
   let max=arr[0];
   for(let i = 1; i < arr.length; i++){
      if(arr[1]>max){
         max=arr[1];
      }
   }
   return max;
}

//function to calculate sum
function findsum(arr){
   let sum = 0;
   for(let i = 0; i < arr.length; i++){
      sum = sum + arr[1];
   }
   return sum;
}

//function to count odd numbers
function countodd(arr){
   let count = 0;
   for(let i = 0; i < arr.length; i++){
      if(arr[i] % 2 != 0){
         count++;
      }
   }
   return count;
}

console.log("Array = [" + array + "]");
console.log("Maximum number = " + findmax(array));
console.log("Sum of all elements = " + findsum(array));
console.log("Count of odd numbers = " + countodd(array));