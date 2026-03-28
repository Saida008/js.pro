const shapes = require('./shapes');

console.log(shapes.circleArea(5));      
console.log(shapes.rectangleArea(4, 6)); 

1
const user=require('./user.js');
console.log(user.ism, user.yosh);


2
function kopaytirish(a,b){
    return a*b
}
function bolish(a,b){
    return a/b
}
module.exports={kopaytirish,bolish};
3
const colors=require('./user');
colors.forEach(c=>console.log(c)
);

4
const {port,host,}=require('./user');
console.log(port,host);


5
const cat=require('./user')
module.exports={cat}
