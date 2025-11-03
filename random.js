let max=prompt('please enter a maximum number');
// let random=Math.random();
let result=Math.floor(Math.random()*max)+1;
console.log(result);
let guess=prompt('guess the number');
while(true){
    if(guess=='quit'){
        console.log('quitting the game');
        break;
    }
    if(guess==result){
        console.log('Congratulation!your random number is',result);
        break;
    }else if(guess<result){
        guess=prompt('hint:your guess was too small!.please try again.')
    }else{
        guess=prompt('hint:your guess was too large!.please try again.')
    }
}