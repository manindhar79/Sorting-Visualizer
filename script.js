let ip_bx = document.querySelector("#inpt_bx");
let input = document.querySelector("#input");
let ip1 = document.querySelector("#ip_1");
let ip2 = document.querySelector("#ip_2");
let ip3 = document.querySelector("#ip_3");
let ip4 = document.querySelector("#ip_4");
let vl_br = document.querySelector("#val_br");
let vl_bs = document.querySelector("#val_bs");
let mx = 0;
let arr=[];

input.addEventListener("keydown", (e) => {
    if (e.key == "Enter" || e.key==",") {
        e.preventDefault();
        let v = input.value;
        if (/^-?\d+$/.test(v) && 0 <= parseInt(v, 10)) {
            add(v);
            mx = parseInt(v, 10) > mx ? parseInt(v, 10) : mx;
            arr.push(v);
        }
        input.value = "";
    }
});

document.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click",async function(){
        if (btn.innerText == "NEXT") {
            document.querySelectorAll("#val_br .vals").forEach((e, i) => {
                let v = document.querySelectorAll("#val_bs .vals")[i].innerText;
                e.style.height = `${v / (mx / 100)}%`;
            });
            ip1.style.display = "none";
            ip2.style.display = "block";
        }
        else if (btn.innerText == "bubble") {
            ip2.style.display = "none";
            ip3.style.display = "block";
            ip3.querySelector("#bs").style.display='flex';
            await bs();
            ip4.style.display = "block";
        }
        else if (btn.innerText == "selection") {
            ip2.style.display = "none";
            ip3.style.display = "block";
            ip3.querySelector("#ss").style.display='flex';
            await ss();
            ip4.style.display = "block";
        }
        else if (btn.innerText == "insertion") {
            ip2.style.display = "none";
            ip3.style.display = "block";
            ip3.querySelector("#is").style.display='flex';
            await is();
            ip4.style.display = "block";
        }
        else if (btn.innerText == "merge") {
            ip2.style.display = "none";
            ip3.style.display = "block";
            ip3.querySelector("#ms").style.display='flex';
            await ms();
            ip4.style.display = "block";
        }
        else if (btn.innerText == "quick") {
            ip2.style.display = "none";
            ip3.style.display = "block";
            ip3.querySelector("#qs").style.display='flex';
            await qs();
            ip4.style.display = "block";
        }
        else if (btn.innerText == "heap") {
            ip2.style.display = "none";
            ip3.style.display = "block";
            ip3.querySelector("#hs").style.display='flex';
            await hs();
            ip4.style.display = "block";
        } 
        else if (btn.innerText == "change algorithm") {
            ip3.style.display = "none";
            ip4.style.display = "none";
            ip2.style.display = "block";
            arr.forEach((v,i)=>{
                vl_br.querySelectorAll(".vals")[i].style.height=`${v/(mx / 100)}%`;
                vl_bs.querySelectorAll(".vals")[i].innerText=v;
            })
            ip3.querySelector("#bs").style.display='none';
            ip3.querySelector("#ss").style.display='none';
            ip3.querySelector("#is").style.display='none';
            ip3.querySelector("#ms").style.display='none';
            ip3.querySelector("#qs").style.display='none';
            ip3.querySelector("#hs").style.display='none';
        }
        else if (btn.innerText == "reset") {
            ip3.style.display = "none";
            ip4.style.display = "none";
            ip1.style.display = "block";
            arr=[];
            mx=0;
            vl_br.replaceChildren();
            vl_bs.replaceChildren();
            ip3.querySelector("#bs").style.display='none';
            ip3.querySelector("#ss").style.display='none';
            ip3.querySelector("#is").style.display='none';
            ip3.querySelector("#ms").style.display='none';
            ip3.querySelector("#qs").style.display='none';
            ip3.querySelector("#hs").style.display='none';
        }
    });
});

function add(vl) {
    let nw_vl1 = document.createElement("div");
    nw_vl1.classList.add("vals");

    let nw_vl2 = document.createElement("div");
    nw_vl2.innerText = vl;
    nw_vl2.classList.add("vals");

    vl_br.appendChild(nw_vl1);
    vl_bs.appendChild(nw_vl2);
}


function sel(...indices) {
    return new Promise((resolve) => {
        const brVals = document.querySelectorAll("#val_br .vals");
        indices.forEach((f)=>{
            brVals[f].classList.add('transforming');
        });
        setTimeout(() => {
            indices.forEach((f)=>{
                brVals[f].classList.remove('transforming');
            });
            resolve();
        }, 200);
    });
}
function swp_ani(f, t) {
    return new Promise((resolve) => {
        const brVals = document.querySelectorAll("#val_br .vals");
        const bsVals = document.querySelectorAll("#val_bs .vals");
        let a = brVals[f].getBoundingClientRect().left;
        let b = brVals[t].getBoundingClientRect().left;
        let g = b - a;
        
        brVals[f].classList.add('transforming');
        brVals[t].classList.add('transforming');
        
        brVals[f].style.transform = `translateX(${g}px)`;
        bsVals[f].style.transform = `translateX(${g}px)`;
        brVals[t].style.transform = `translateX(${-g}px)`;
        bsVals[t].style.transform = `translateX(${-g}px)`;
        
        brVals[f].style.transition = 'all 0.2s ease';
        brVals[t].style.transition = 'all 0.2s ease';
        bsVals[f].style.transition = 'all 0.2s ease';
        bsVals[t].style.transition = 'all 0.2s ease';
        
        setTimeout(() => {
            brVals[f].classList.remove('transforming');
            brVals[t].classList.remove('transforming');

            brVals[f].style.transition = 'none';
            bsVals[f].style.transition = 'none';
            brVals[t].style.transition = 'none';
            bsVals[t].style.transition = 'none';

            brVals[f].style.transform = '';
            bsVals[f].style.transform = '';
            brVals[t].style.transform = '';
            bsVals[t].style.transform = '';

            resolve();
        }, 200);
    });
}
function mov_ani(f, t) {
    return new Promise((resolve) => {
        const brVals = document.querySelectorAll("#val_br .vals");
        const bsVals = document.querySelectorAll("#val_bs .vals");
        let a = brVals[f].getBoundingClientRect().left;
        let b = brVals[t].getBoundingClientRect().left;
        let g = b - a;
        
        
        brVals[f].style.transform = `translateX(${g}px)`;
        bsVals[f].style.transform = `translateX(${g}px)`;
        brVals[t].style.transform = `translateX(${-g}px)`;
        bsVals[t].style.transform = `translateX(${-g}px)`;
        
        brVals[f].style.transition = 'all 50ms linear';
        brVals[t].style.transition = 'all 50ms linear';
        bsVals[f].style.transition = 'all 50ms linear';
        bsVals[t].style.transition = 'all 50ms linear';
        
        setTimeout(() => {

            brVals[f].style.transition = 'none';
            bsVals[f].style.transition = 'none';
            brVals[t].style.transition = 'none';
            bsVals[t].style.transition = 'none';

            brVals[f].style.transform = '';
            bsVals[f].style.transform = '';
            brVals[t].style.transform = '';
            bsVals[t].style.transform = '';

            resolve();
        }, 50);
    });
}
function swp_ele(f, t) {
  const brVals = vl_br.querySelectorAll(".vals");
  const bsVals = vl_bs.querySelectorAll(".vals");
  

  const brnextT = brVals[t].nextSibling;
  const bsnextT = bsVals[t].nextSibling;

  vl_br.insertBefore(brVals[t], brVals[f]);
  vl_bs.insertBefore(bsVals[t], bsVals[f]);

  vl_br.insertBefore(brVals[f], brnextT);
  vl_bs.insertBefore(bsVals[f], bsnextT);
}
async function swp(f,t) {
    await swp_ani(f,t);
    swp_ele(f,t);
}
async function mov(f,t) {
    vl_br.querySelectorAll(".vals")[t].classList.add('transforming');
    for(let i=t;i>f;i--){
        await mov_ani(i-1,i);
        swp_ele(i-1,i);
    }
    vl_br.querySelectorAll(".vals")[f].classList.remove('transforming');
}

async function bs() {
    let n=arr.length;
    for(let i=0;i<n-1;i++){
        for(let j=0;j<n-1-i;j++){
            if(Number(vl_bs.querySelectorAll(".vals")[j].innerText) > Number(vl_bs.querySelectorAll(".vals")[j+1].innerText)){
                await swp(j,j+1);
            }
            else{
                await sel(j,j+1);
            }
        }
    }
}
async function ss() {
    let n=arr.length;
    for (let i=0;i<n-1;i++){
        let midx=i;
        vl_br.querySelectorAll(".vals")[i].classList.add('transforming');
        for (let j=i+1;j<n;j++){
            await sel(j);
            if(Number(vl_bs.querySelectorAll(".vals")[j].innerText) < Number(vl_bs.querySelectorAll(".vals")[midx].innerText)){
                midx=j;
            }
        }
        vl_br.querySelectorAll(".vals")[i].classList.remove('transforming');
        if (i!==midx)await swp(i,midx);
    }
}
async function is() {
    for(let i=1;i<arr.length;i++){
        let j=i-1;
        vl_br.querySelectorAll(".vals")[i].classList.add('transforming');
        while (j>=0 && Number(vl_bs.querySelectorAll(".vals")[j].innerText) > Number(vl_bs.querySelectorAll(".vals")[i].innerText)){
            await sel(j);
            j--; 
        }
        vl_br.querySelectorAll(".vals")[i].classList.remove('transforming');
       if (j+1!==i)await mov(j+1,i);
    }
}
async function ms(le=0,ri=arr.length-1) {
    if(le<ri){
        const m=Math.floor((le+ri)/2);
        await ms(le,m);
        await ms(m+1,ri);
        await mrg(le,m,ri);
    }
    async function  mrg(l,m,r){
        let i=l;
        let j=m+1;
        while (i<=m&&j<=r){
            await sel(i,j);
            if (Number(vl_bs.querySelectorAll(".vals")[i].innerText)<=Number(vl_bs.querySelectorAll(".vals")[j].innerText)){
                i++;
            }
            else{
                await mov(i,j);
                i++;
                m++;
                j++;
            }
        }
    }
}
async function qs(lo=0,hi=arr.length-1) {
    if(lo<hi){
        let pi=await prt(lo,hi)
        await qs(lo,pi-1);
        await qs(pi+1,hi);
    }
    async function prt(l,h) {
        let pit=vl_bs.querySelectorAll(".vals")[h].innerText;
        let i=l-1;
        for (let j=l;j<h;j++){
            await sel(j);
            if(Number(vl_bs.querySelectorAll(".vals")[j].innerText)<=Number(pit)){
                i++;
                if (i!==j)await swp(i,j);
            }
        }
        if (i+1!==h) await swp(i+1,h);
        return i+1;
    }
}
async function hs() {
    const n=arr.length;
    for(let i=Math.floor(n/2)-1;i>=0;i--){
        await hfy(n,i);
    }
    for(let i=n-1;i>0;i--){
        await swp(0,i);
        await hfy(i,0);
    }
    async function hfy(n,i) {
        let lrg=i;
        const lft=2*i+1;
        const rit=2*i+2;
        if (lft<n && Number(vl_bs.querySelectorAll(".vals")[lft].innerText)>Number(vl_bs.querySelectorAll(".vals")[lrg].innerText)){
            lrg=lft;
        }
        if (rit<n && Number(vl_bs.querySelectorAll(".vals")[rit].innerText)>Number(vl_bs.querySelectorAll(".vals")[lrg].innerText)){
            lrg=rit;
        }
        if(lrg!==i){
            await swp(i,lrg);
            await hfy(n,lrg);
        }
    }
}
