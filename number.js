let num = 20;
let even = 0;
let odd = 0;
let divisable = 0;
let sum = 0;

for( i =1; i <= num; i++){
    console.log(i);
    sum = sum + i;
    if(i%2 == 0){
        even++;
    }else{
        odd++;
    }
    if( i%5 == 0){
        divisable++
    }
}

console.log("even Numbers",even);
console.log("odd number",odd);
console.log("divisable Number",divisable);
console.log("sum Number",sum);

