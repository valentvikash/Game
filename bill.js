let p1 = 100;
let p2 = 230;
let p3 = 276;
let p4 = 120;
let p5 = 132;
let discount = 0;

let total = p1+p2+p3+p4+p5;


if(total > 1000 ){
    discount = total * 10/100;
    
}
let bill = total - discount;

console.log("product 1",p1);
console.log("product 2",p2);
console.log("product 3",p3);
console.log("product 4",p4);
console.log("product 5",p5);

console.log("Total",total);
console.log("Discount",discount);
console.log("bill",bill);

