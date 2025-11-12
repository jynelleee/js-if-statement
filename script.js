"use strict";
 
const okButtin = document.getElementById('btn');
const resultParagraph = document.getElementById('result');

okButtton.addEventListener('click', function(){
    let isUserReady = confirm("Are you ready?");
    console.log(isUserReady);
    resultParagraph.textContent = 'User confirmation status: $(isUserReady)'
    
    if (isUserReady) {
        alert("User ready");
    } else  {
        alert("User is NOT ready.");
    }
} );