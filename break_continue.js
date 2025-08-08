//nums without 7
for(let i = 0; i<=15; i++){
    if(i>=7){
        break;
    }
    console.log(i);
}

//nums with 7
for(let i = 0; i<=15; i++){
    console.log(i);
    if(i>=7){
        break;
    }
}


//odd nums by continue
for(let i = 0; i<=15; i++){
    if(i%2 === 0){
        continue
    }
    console.log("Odd number: ", i);
}

//even nums by continue
for(let i = 0; i<=15; i++){
    if(i%2 !== 0){
        continue;
    }
    console.log("Even number: ", i)
}