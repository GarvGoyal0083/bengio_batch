// function add(a,b) {
//     return a+b;
// }
// function calculate(a,b) {
//     const ans = add(a,b);
//     return ans;
// }
// console.log(calculate(10,20));


function multiply(a,b) {
    return a * b;
}

function calculate(a,b,cb) {
    if(a<0||b<0) {
        alert("Invalid input");
        return 0;
    }
    const ans=cb(a,b);
    return ans;
}

const x = 20;
const y =30;
const ans = calculate(x,y,multiply);
console.log("ans:",ans)