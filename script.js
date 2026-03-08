function showLove(){

document.getElementById("loveMessage").classList.add("showMessage");

document.getElementById("bgm").play();

createSparkles();

}

function createSparkles(){

for(let i=0;i<40;i++){

let sparkle=document.createElement("div");

sparkle.className="sparkle";

sparkle.innerHTML="❤️";

sparkle.style.left=Math.random()*100+"vw";

sparkle.style.animationDuration=(Math.random()*3+2)+"s";

document.body.appendChild(sparkle);

setTimeout(()=>sparkle.remove(),4000);

}

}