let rock=document.querySelector(".rock");
let paper=document.querySelector(".paper");
let scissor=document.querySelector(".scissor");
let choice=document.querySelector(".choice");
let your=document.querySelector(".your");
let comp=document.querySelector(".comp");
let center=document.querySelector(".center");
let resetBtn=document.querySelector("#resetBtn");



function random(){
let arr=[rock.innerText,paper.innerText,scissor.innerText];

    return arr[Math.floor(Math.random()*3)];
}

rock.addEventListener("click",function(){
    your.innerText=this.innerText;
   comp.innerText=random();
    if(comp.innerText==paper.innerText){
        center.innerText="YOU LOST";
        lost();
    }
else if(comp.innerText==scissor.innerText)
        center.innerText="YOU WON";
    else
        center.innerText="MATCH IS TIE"

})
paper.addEventListener("click",function(){
    your.innerText=this.innerText
    comp.innerText=random();
        if(comp.innerText==rock.innerText)
        center.innerText="YOU WON";
else if(comp.innerText==scissor.innerText)
        center.innerText="YOU LOST";
    else
        center.innerText="MATCH IS TIE"

})
scissor.addEventListener("click",function(){
    your.innerText=this.innerText
    comp.innerText=random();
        if(comp.innerText==rock.innerText)
        center.innerText="YOU LOST";
else if(comp.innerText==paper.innerText)
        center.innerText="YOU WON";
    else
        center.innerText="MATCH IS TIE"
})

function lost(){
    document.body.classList.add("lostBack");

}
resetBtn.addEventListener("click",function(){
    your.innerText="Your Input"
    comp.innerText="Computer Input"
    center.innerText="Result"


})


// function result(){
//     if(your.innerText==comp.innerText){
//         center.innerText="MATCH IS TIE...PLAY AGAIN"
//     }
//     else if((a==rock.innerText)&&(b==paper.innerText))
// }



