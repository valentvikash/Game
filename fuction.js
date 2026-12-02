function name(){
    console.log("hello");

}
name();
name();
name();
name();
name();
name();
name();
name();

function sum(){
    console.log(5+2);
}
sum();

// waht is parameters?

function para( name){
    console.log("welcome" + name);
}

para("vikash");
para("virat");
para("rohit");

function addsum( a,b ){
    console.log(a+b);
}
addsum(5,2);
addsum(2,2);
addsum(6,2);
addsum(7,2);

function user( name, age){
    console.log(name, age);
}
user("vikash", 26);

function Addition(c,d){
    // console.log();
    let result = c + d;
    return result;
}
Addition();
let answer = Addition(4,6);
console.log(answer);

function df( name = "sorry"){
    console.log(name);
}
df("vikash");
df();
