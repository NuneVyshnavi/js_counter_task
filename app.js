let counnt=document.getElementById("count");
let inc=document.getElementById("btn1");
let reset=document.getElementById("btn1");
let dec=document.getElementById("btn1");
let count=Number(counnt.innerHTML);
btn1.onclick=function(){
    count=count+1;
    counnt.innerHTML=count;
};


btn2.onclick=function(){
    count=0;
    counnt.innerHTML=count;
}


btn3.onclick=function(){
    count=count-1;
    counnt.innerHTML=count;
}