const world = document.getElementById("world");

const colors = [
"c1","c2","c3","c4",
"c5","c6","c7","c8"
];

const texts = [];

const TOTAL = 100;

function rand(min,max){
    return Math.random()*(max-min)+min;
}

for(let i=0;i<TOTAL;i++){

    const t=document.createElement("div");

    t.className="love "+colors[
        Math.floor(Math.random()*colors.length)
    ];

    t.innerHTML="I Love You 💕";

    t.x=rand(0,window.innerWidth-150);
    t.y=rand(0,window.innerHeight-40);

    t.dx=rand(-2,2);
    t.dy=rand(-2,2);

    if(Math.abs(t.dx)<0.5)t.dx=1.2;
    if(Math.abs(t.dy)<0.5)t.dy=1.2;

    world.appendChild(t);

    texts.push(t);
}

function animate(){

    texts.forEach(t=>{

        t.x+=t.dx;
        t.y+=t.dy;

        if(t.x<0 || t.x>window.innerWidth-140)
            t.dx*=-1;

        if(t.y<0 ||/* ========= Heart Burst ========= */

function burst(target){

    const color =
        colors[Math.floor(Math.random()*colors.length)];

    for(let i=0;i<40;i++){

        const h=document.createElement("div");

        h.className="heart "+color;

        h.innerHTML="❤";

        h.style.left=(target.x+70)+"px";
        h.style.top=(target.y+15)+"px";

        const angle=(Math.PI*2/40)*i;

        const distance=80+Math.random()*120;

        const x=Math.cos(angle)*distance;
        const y=Math.sin(angle)*distance;

        h.style.setProperty("--x",x+"px");
        h.style.setProperty("--y",y+"px");

        world.appendChild(h);

        setTimeout(()=>{

            h.remove();

        },1200);

    }

    /* Change text color after burst */

    target.className="love "+colors[
        Math.floor(Math.random()*colors.length)
    ];

}

/* ========= Click Event ========= */

texts.forEach(item=>{

    item.addEventListener("click",()=>{

        burst(item);

    });

});

/* ========= Mobile Touch ========= */

texts.forEach(item=>{

    item.addEventListener("touchstart",()=>{

        burst(item);

    });

});/* ========= Rainbow Sparkles ========= */

function sparkle(x, y){

    for(let i=0;i<25;i++){

        const s=document.createElement("div");

        s.innerHTML="✨";

        s.style.position="absolute";
        s.style.left=x+"px";
        s.style.top=y+"px";

        s.style.pointerEvents="none";
        s.style.fontSize=(10+Math.random()*18)+"px";

        s.style.color=[
            "#ff0080",
            "#00ffff",
            "#39ff14",
            "#ffff00",
            "#ff6600",
            "#bb00ff",
            "#ffffff"
        ][Math.floor(Math.random()*7)];

        world.appendChild(s);

        let dx=(Math.random()-0.5)*220;
        let dy=(Math.random()-0.5)*220;

        s.animate([
            {
                transform:"translate(0,0) scale(1)",
                opacity:1
            },
            {
                transform:`translate(${dx}px,${dy}px) scale(0)`,
                opacity:0
            }
        ],{
            duration:900,
            easing:"ease-out"
        });

        setTimeout(()=>s.remove(),900);
    }

}

/* ========= Upgrade Burst ========= */

const oldBurst = burst;

burst = function(target){

    oldBurst(target);

    sparkle(target.x+70,target.y+20);

    /* Random