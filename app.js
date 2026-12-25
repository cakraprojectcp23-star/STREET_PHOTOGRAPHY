const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
const fmt = (d) => new Date(d + "T00:00:00").toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"});
const waNumber = "628XXXXXXXXXX"; // GANTI dengan nomor WhatsApp kamu, format internasional tanpa + atau spasi.
const waText = "Halo CAKRA HIKARI, saya ingin menebus foto Full HD dari album ";
function card(a){
 return `<a class="album-card" href="album.html?id=${encodeURIComponent(a.id)}">
   <div class="cover-wrap"><img src="${a.cover}" alt="${a.title}" loading="lazy"><span class="view-tag">LIHAT ALBUM ↗</span></div>
   <div class="card-meta"><span>${fmt(a.date)}</span><span>${a.photos.length} FOTO</span></div>
   <h3>${a.title}</h3><p>${a.location}</p></a>`;
}
if($("#album-grid")){
 const grid=$("#album-grid"), search=$("#search");
 function render(){
  const q=search.value.toLowerCase();
  const found=albums.filter(a=>(a.title+" "+a.location+" "+a.date).toLowerCase().includes(q));
  grid.innerHTML=found.length?found.map(card).join(""):'<p class="empty">Album tidak ditemukan.</p>';
  $("#album-count").textContent=`${found.length} ALBUM`;
 }
 search.addEventListener("input",render);render();
}
if($("#album-detail")){
 const a=albums.find(x=>x.id===params.get("id")), el=$("#album-detail");
 if(!a){el.innerHTML='<h1>Album tidak ditemukan</h1><p>Periksa kembali tautan album.</p>';}
 else{
  document.title=a.title+" — CAKRA HIKARI";
  const photos=a.photos.map((src,i)=>`<figure class="photo"><img src="${src}" alt="Foto ${i+1} ${a.title}" loading="lazy"><figcaption>PREVIEW • CAKRA HIKARI <span>${String(i+1).padStart(2,"0")}</span></figcaption></figure>`).join("");
  const msg=encodeURIComponent(waText+a.title+" ("+a.location+"). Mohon info penebusan foto Full HD.");
  el.innerHTML=`<p class="eyebrow">PHOTO ALBUM / ${fmt(a.date)}</p><h1 class="album-title">${a.title}</h1><p class="album-location">${a.location}</p><p class="album-description">${a.description}</p><div class="notice"><b>INFORMASI FOTO</b><span>Foto di halaman ini merupakan preview. Untuk mendapatkan file Full HD tanpa watermark, silakan hubungi CAKRA HIKARI melalui WhatsApp.</span><a class="primary" target="_blank" rel="noopener" href="https://wa.me/${waNumber}?text=${msg}">TEBUS FOTO FULL HD ↗</a></div><div class="photo-grid">${photos}</div>`;
 }
}
document.querySelectorAll("#year").forEach(x=>x.textContent=new Date().getFullYear());