'use strict';
/*
console.log(document.querySelector('.message').textContent);

document.querySelector(".message").textContent = "correct";

document.querySelector(".number").textContent = 13;
document.querySelector('.score').textContent = 10;

numero = document.querySelector('.guess').value = 23
*/




/*
const secretNumber = Math.trunc(Math.random() *20) + 1; 
document.querySelector('.number').textContent = secretNumber;


document.querySelector(".check").addEventListener
("click", function(){

    const guess = Number(document.querySelector(".guess").value);
    console.log(guess, typeof guess);

    if (!guess) {
        document.querySelector(".message").textContent = "No number";

    }else if(guess === secretNumber){
        document.querySelector(".message").textContent = "correct";
    }
}) 
*/

//musica
    
/*
    document.body.addEventListener('click', function() {
    const musicaDeFundo = document.querySelector('#musica');
    musicaDeFundo.play();
}, { once: true });
*/





const numberRandom = Math.trunc(Math.random() * 20);


let score = 20;
let highscore = 0;

document.querySelector(".check").addEventListener("click", function() {

    const guess = Number(document.querySelector(".guess").value);
    console.log(guess, typeof guess);

    if (!guess) {
        document.querySelector(".message").textContent = 'Sem numero';

    }
    else if (guess === numberRandom) {
        document.querySelector(".message").textContent = 'Uau, Voce acertou o numero';
        document.querySelector(".number").textContent = numberRandom;

        //OPCIONAL EFEITOS VISUAIS
        document.querySelector("body").style.backgroundColor = '#60b347'; //mudando a cor de fundo
        document.querySelector('.number').style.width = '30rem' //aumentando o input do numero
        document.querySelector('.check').style.display = 'none' //faz botao check desaparecer
        


        if (score > highscore) {
            highscore = score;
            document.querySelector(".highscore").textContent = highscore;
        }
    } 

    //quando esta errado
    else if(guess !== numberRandom) {
        if (score > 1) {
            document.querySelector('.message').textContent= guess > numberRandom ? 'Alto'
            : 'baixo'; // se guess maior que numberRandom imprime ALTO se nao BAIXO
            score--;
            document.querySelector(".score").textContent = score ;
        
        }else{
            document.querySelector(".message").textContent="Voce perdeu";
            document.querySelector('.check').style.display = 'none'
        }



    }





    /*
    }else if(guess > numberRandom){
        if (score > 1) {
            document.querySelector('.message').textContent="Alto";
            score--;
            document.querySelector(".score").textContent = score ;
        
        }
        

    }else if (guess < numberRandom){
        if (score > 1) {
            document.querySelector('.message').textContent="baixo";
            score--;
            document.querySelector(".score").textContent = score ;
        
        }else{
            document.querySelector(".message").textContent="Voce perdeu";
            document.querySelector('.check').style.display = 'none'
        }
        
    }
*/
    document.querySelector(".again").addEventListener('click', function() {
        location.reload();
        
    });





})