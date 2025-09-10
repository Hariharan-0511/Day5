
//1.map()
let value = [1,2,3,4,5];
console.log(value);
let newvalue = value.map(function(num){
    return num *2;
});
console.log(newvalue);

//2.Filter()

let price = [5,6,7,10,14,17,13]
console.log(price);
let evenprice = price.filter(rupees => rupees %2===0)
console.log("Even number",evenprice);

//3.Reduce()

let points = [5,20,15,10,70]
console.log(points);
let totalpoints = points.reduce(function(result,item){
return result+item;
});
console.log(totalpoints);