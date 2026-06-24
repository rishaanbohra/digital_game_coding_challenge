let level = 1;
let score = 0;
let lives = 3;

const challengeText =
[
"Enter a multiple of 5",
"Enter an even number",
"Enter an odd number",
"Enter a number divisible by 3",
"Enter a number divisible by 9",
"Enter a factor of 24",
"Enter a factor of 36",
"Enter a number with digital root 7",
"Enter a number with digital root 9",
"Enter a number leaving remainder 2 when divided by 5",
"Enter a number leaving remainder 3 when divided by 4",
"Next pattern: 2,4,8,16, ?",
"Next pattern: 5,10,15,20, ?",
"Enter a multiple of 12",
"Enter a number divisible by both 2 and 3",
"Enter a prime number",
"Enter a multiple of 25",
"Enter a factor of 100",
"Enter a number with digital root 5",
"Enter a number divisible by 10"
];

document.getElementById("challenge").innerText =
challengeText[0];

function digitalRoot(num){

    while(num > 9){

        num =
        num.toString()
        .split("")
        .reduce((a,b)=>a+parseInt(b),0);
    }

    return num;
}

function isPrime(n){

    if(n < 2) return false;

    for(let i=2;i<=Math.sqrt(n);i++){

        if(n%i===0)
            return false;
    }

    return true;
}

function loseLife(){

    lives--;

    document.getElementById("lives").innerText =
    lives;

    if(lives === 0){

        document.body.innerHTML = `
        <div class="container">
            <h1 class="gameover">
            ❌ Better Luck Next Time!
            </h1>

            <h2>Final Score: ${score}</h2>
        </div>`;
    }
}

function nextLevel(){

    score += 100;

    document.getElementById("score").innerText =
    score;

    level++;

    if(level > 20){

        document.body.innerHTML = `
        <div class="container">
            <h1 class="victory">
            🏆 VICTORY!
            </h1>

            <h2>You completed all 20 levels!</h2>

            <h2>Final Score: ${score}</h2>
        </div>`;

        return;
    }

    document.getElementById("levelTitle").innerText =
    "Level " + level;

    document.getElementById("challenge").innerText =
    challengeText[level-1];

    document.getElementById("answer").value = "";
}

function submitAnswer(){

    let num =
    parseInt(
        document.getElementById("answer").value
    );

    let correct = false;

    switch(level){

        case 1:
            correct = num % 5 === 0;
        break;

        case 2:
            correct = num % 2 === 0;
        break;

        case 3:
            correct = num % 2 !== 0;
        break;

        case 4:
            correct = num % 3 === 0;
        break;

        case 5:
            correct = num % 9 === 0;
        break;

        case 6:
            correct = 24 % num === 0;
        break;

        case 7:
            correct = 36 % num === 0;
        break;

        case 8:
            correct = digitalRoot(num) === 7;
        break;

        case 9:
            correct = digitalRoot(num) === 9;
        break;

        case 10:
            correct = num % 5 === 2;
        break;

        case 11:
            correct = num % 4 === 3;
        break;

        case 12:
            correct = num === 32;
        break;

        case 13:
            correct = num === 25;
        break;

        case 14:
            correct = num % 12 === 0;
        break;

        case 15:
            correct = num % 6 === 0;
        break;

        case 16:
            correct = isPrime(num);
        break;

        case 17:
            correct = num % 25 === 0;
        break;

        case 18:
            correct = 100 % num === 0;
        break;

        case 19:
            correct = digitalRoot(num) === 5;
        break;

        case 20:
            correct = num % 10 === 0;
        break;
    }

    if(correct){

        document.getElementById("message").innerText =
        "✅ Correct!";

        nextLevel();
    }
    else{

        document.getElementById("message").innerText =
        "❌ Wrong Answer!";

        loseLife();
    }
}