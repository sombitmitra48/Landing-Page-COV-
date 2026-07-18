/* ================================
        NAVBAR ACTIVE LINK
================================ */

const links=document.querySelectorAll(".navbar a");

links.forEach(link=>{

    link.addEventListener("click",()=>{

        links.forEach(l=>l.classList.remove("active"));

        link.classList.add("active");

    });

});

/* ================================
        NEWSLETTER DEMO
================================ */

const form=document.querySelector(".newsletter-form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

const input=form.querySelector("input");

if(input.value.trim()!==""){

alert("Thank you for subscribing!");

input.value="";

}

});

}
/* =====================================
        CARD SPOTLIGHT
===================================== */

document.querySelectorAll(".job-card").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        card.style.setProperty("--x",(e.clientX-rect.left)+"px");

        card.style.setProperty("--y",(e.clientY-rect.top)+"px");

    });

});
/* ============================
        SCROLL REVEAL
============================ */

const revealElements=document.querySelectorAll(".job-card,.newsletter,.footer-content");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{
threshold:.15
});

revealElements.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(40px)";

el.style.transition="all .8s ease";

observer.observe(el);

});
/* ============================
        NAVBAR SCROLL
============================ */

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>30){

header.style.background="rgba(5,10,22,.92)";

header.style.boxShadow="0 12px 35px rgba(0,0,0,.35)";

}else{

header.style.background="rgba(5,10,22,.72)";

header.style.boxShadow="none";

}

});
document.querySelectorAll(".job-card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

card.style.setProperty("--x",x+"px");
card.style.setProperty("--y",y+"px");

const rotateY=((x/rect.width)-0.5)*8;
const rotateX=((rect.height/2-y)/rect.height)*8;

card.style.transform=`
perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-8px)
`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="";

});

});
