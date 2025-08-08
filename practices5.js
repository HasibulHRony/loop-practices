// problem1
for (let i = 20; i <= 50; i++) {
    if (i % 5 === 0 && i % 7 === 0) {
        console.log(i, " is divided by 5 & 7")
    }
}

//problem 2
for (let i = 40; i <= 80; i++) {
    if (i % 5 === 0 && i % 7 === 0) {
        console.log(i, " is divided by 5 & 7")
    }
}

//problem 3
let sum = 0;
for (let i = 1; i <= 40; i++) {
    if (i % 13 === 0) {
        sum = sum + i;
    }
}
console.log(sum)


//problem 4
for(let i = 1; i<=50; i+= 4){
    console.log(i, " is a multiplier of 4")
}


// problem 5
for(let i = 0; i<=100; i++){
    if(i%9 === 0 && i%6 === 0){
        console.log(i, " is divided by 9 & 6")
    }
}


//problem 6
for(let i = 0; i<=50; i+=3){
    if(i%4 === 0){
        console.log("common multiple is: ", i);
    }
}