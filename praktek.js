var beranda=document.getElementById("beranda");
var brd=document.getElementById("brd");
var prf=document.getElementById("profil");
var profil=document.getElementById("prf1");
var artikel=document.getElementById("art");
var art=document.getElementById("artikel");
var galery=document.getElementById("glr");
var glr=document.getElementById("galery");
var video=document.getElementById("vd");
var vd=document.getElementById("video");
var mnu=document.getElementById("one");
var propil=document.getElementById("two");
var artikeel=document.getElementById("there");
var galeri=document.getElementById("four");
var vidio=document.getElementById("five");

function updateJam(){
    const sekarang = new Date();

    let jam = sekarang.getHours();
    let menit = sekarang.getMinutes();
    let detik = sekarang.getSeconds();

    if(jam < 10) jam = "0" + jam;
    if(menit < 10) menit = "0" + menit;
    if(detik < 10) detik = "0" + detik;

    document.getElementById("jam").innerHTML = 
    "SMA MANIAMAS NGABANG KALIMANTAN BARAT 📍 | " + jam + ":" + menit + ":" + detik;
}

setInterval(updateJam,1000);

mnu.addEventListener("click", function(){
    beranda.style.display="block";
    prf.style.display="none";
    art.style.display="none";
    vd.style.display="none";
    glr.style.display="none";
})
propil.addEventListener("click",function(){
    beranda.style.display="none";
    prf.style.display="block";
    art.style.display="none";
    vd.style.display="none";
    glr.style.display="none";
})
artikeel.addEventListener("click", function(){
    art.style.display="block";
    beranda.style.display="none";
    prf.style.display="none";
    vd.style.display="none";
    glr.style.display="none";
})
galeri.addEventListener("click", function(){
    glr.style.display="block";
    beranda.style.display="none";
    prf.style.display="none";
    art.style.display="none";
    vd.style.display="none";
})
vidio.addEventListener("click", function(){
    vd.style.display="block";
    beranda.style.display="none";
    prf.style.display="none";
    art.style.display="none";
    glr.style.display="none";

})
mnu.addEventListener("click", function(){
    mnu.style.backgroundColor="white";
    mnu.style.color="black";
    propil.style.backgroundColor="#1E293B";
    propil.style.color="white";
    vidio.style.backgroundColor="#1E293B";
    vidio.style.color="white";
    galeri.style.backgroundColor="#1E293B";
    galeri.style.color="white";
    artikeel.style.backgroundColor="#1E293B";
    artikeel.style.color="white";
})
propil.addEventListener("click", function(){
    mnu.style.backgroundColor="#1E293B";
    mnu.style.color="white";
    propil.style.backgroundColor="white";
    propil.style.color="black";
    artikeel.style.backgroundColor="#1E293B";
    artikeel.style.color="white";
    vidio.style.backgroundColor="#1E293B";
    vidio.style.color="white";
    galeri.style.backgroundColor="#1E293B";
    galeri.style.color="white";
    
})
artikeel.addEventListener("click", function(){
    artikeel.style.backgroundColor="white";
    artikeel.style.color="black";
    propil.style.backgroundColor="#1E293B";
    propil.style.color="white";
    mnu.style.backgroundColor="#1E293B";
    mnu.style.color="white";
    galeri.style.backgroundColor="#1E293B";
    galeri.style.color="white";
    vidio.style.backgroundColor="#1E293B";
    vidio.style.color="white";
})
galeri.addEventListener("click", function(){
    galeri.style.backgroundColor="white";
    galeri.style.color="black";
    propil.style.backgroundColor="#1E293B";
    propil.style.color="white";
    mnu.style.backgroundColor="#1E293B";
    mnu.style.color="white";
    artikeel.style.backgroundColor="#1E293B";
    artikeel.style.color="white";
    vidio.style.backgroundColor="#1E293B";
    vidio.style.color="white";
})
vidio.addEventListener("click", function(){
    vidio.style.backgroundColor="white";
    vidio.style.color="black";
    propil.style.backgroundColor="#1E293B";
    propil.style.color="white";
    mnu.style.backgroundColor="#1E293B";
    mnu.style.color="white";
    artikeel.style.backgroundColor="#1E293B";
    artikeel.style.color="white";
    galeri.style.backgroundColor="#1E293B";
    galeri.style.color="white";
})
const element = document.querySelector('.typing');
const text = element.innerText;
element.innerText = '';

// Memecah teks jadi huruf agar bisa dikontrol satu-satu
text.split('').forEach((char, i) => {
  const span = document.createElement('span');
  span.className = 'char';
  span.innerText = char === ' ' ? '\u00A0' : char;
  element.appendChild(span);

  // Munculkan setiap huruf dengan delay bertahap
  setTimeout(() => {
    span.classList.add('active');
  }, i * 100); // 100ms adalah kecepatan ketik
});