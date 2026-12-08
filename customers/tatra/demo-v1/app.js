(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const asset=n=>'assets/images/'+n+'.webp';
const icons={thermo:'<path d="M14 14.7V5a3 3 0 0 0-6 0v9.7a5 5 0 1 0 6 0Z"/><path d="M11 11v9"/>',heart:'<path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"/><path d="M4 12h4l2-3 3 6 2-3h5"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',leaf:'<path d="M20 3C10 3 4 8 4 16a5 5 0 0 0 5 5c8 0 12-7 11-18Z"/><path d="M3 21c4-7 8-10 14-13"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',package:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="m3 7 9 5 9-5M12 12v10"/>',spark:'<path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2Z"/>',flask:'<path d="M9 3h6m-5 0v6l-6 9a2 2 0 0 0 1.7 3h12.6a2 2 0 0 0 1.7-3l-6-9V3M7 15h10"/>'};
const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||icons.leaf)+'</svg>';
const cats=[{id:'duoc-pham',name:'Dược phẩm',short:'Giảm đau, chăm sóc',icon:'heart',qty:3},{id:'thiet-bi-y-te',name:'Thiết bị y tế',short:'Hỗ trợ chăm sóc',icon:'thermo',qty:5},{id:'my-pham',name:'Mỹ phẩm',short:'Vệ sinh, chăm sóc',icon:'leaf',qty:8},{id:'thuc-pham-bvsk',name:'Thực phẩm bảo vệ sức khỏe',short:'Thông tin danh mục',icon:'shield',qty:0},{id:'san-pham-khac',name:'Sản phẩm khác',short:'Giải pháp đa dạng',icon:'package',qty:6}];
const raw=[
 ['ecosip-plaster','Cao dán thảo dược giảm đau ECOSIP Plaster','duoc-pham','ecosip-plaster'],
 ['ecosip','Kem giảm đau ECOSIP','duoc-pham','ecosip'],
 ['ecosip-cool','Miếng dán lạnh thảo dược giảm đau ECOSIP COOL','duoc-pham','ecosip-cool'],
 ['fever-kids','Miếng dán chườm lạnh FEVER KIDs','thiet-bi-y-te','fever-kids'],
 ['cool-patch','Miếng dán lạnh Cool Patch','thiet-bi-y-te','cool-patch'],
 ['cool-kid','Miếng dán chườm lạnh Cool-Kid Extra','thiet-bi-y-te','cool-kid'],
 ['double-safe','Khẩu trang y tế Double Safe','thiet-bi-y-te','double-safe'],
 ['aikido','Miếng dán hạ sốt Aikido','thiet-bi-y-te','aikido'],
 ['santis-lavender','Sữa rửa tay SANTIS CLEAN (Hương Lavender)','my-pham','santis-lavender'],
 ['santis-orange','Sữa rửa tay SANTIS CLEAN (Hương Cam)','my-pham','santis-orange'],
 ['catherines','Nước Súc Miệng CATHERINES','my-pham','catherines'],
 ['santis-hoa','Nước rửa tay Santis hương hoa Lavender','my-pham','santis-hoa'],
 ['santis-co','Nước rửa tay Santis hương cỏ','my-pham','santis-co'],
 ['santis-lady','Dung dịch vệ sinh phụ nữ Santis Lady','my-pham','santis-lady'],
 ['larose','Dung dịch vệ sinh phụ nữ La’Rose','my-pham','larose'],
 ['santis-peach','Nước rửa tay Santis hương đào','my-pham','santis-peach'],
 ['sure-ex','Bao cao su Sure EX','san-pham-khac','sure-ex'],
 ['sure','Bao cao su Sure','san-pham-khac','sure'],
 ['simplex-stallion','Bao cao su Simplex Stallion','san-pham-khac','simplex-stallion'],
 ['simplex-panther','Bao cao su Simplex Black Panther','san-pham-khac','simplex-panther'],
 ['simplex','Bao cao su Simplex','san-pham-khac','simplex'],
 ['doublesafe-seahorse','Bao cao su DoubleSafe Long Shock Sea Horse','san-pham-khac','doublesafe-seahorse']
];
const products=raw.map(([id,title,category,image])=>({id,title,category,image}));
const articles=[
 {id:'tuyen-dung',title:'Tuyển dụng vị trí Trình dược viên khu vực',date:'26/09/2024',image:'news-recruitment',topic:'activity',summary:'Thông tin tuyển dụng được đăng tải trên website TATRA.'},
 {id:'kich-ban-covid',title:'Ba kịch bản Covid-19 giai đoạn mới',date:'04/03/2020',image:'news-covid',topic:'health',summary:'Bài viết lưu trữ về các kịch bản diễn biến của Covid-19.'},
 {id:'thu-ngo',title:'Thư ngỏ và Giấy Đăng ký Kinh doanh của Công ty TNHH Thiên Ân (TATRA)',date:'15/10/2019',image:'news-letter',topic:'health',summary:'Thư ngỏ giới thiệu doanh nghiệp và thông tin đăng ký kinh doanh.'},
 {id:'xuan-2018',title:'Tatra Mừng Xuân 2018',date:'25/10/2018',image:'news-spring',topic:'activity',summary:'Hoạt động gặp mặt, kết nối các phòng ban của TATRA.'},
 {id:'gan',title:'Những điều đáng ngạc nhiên có thể gây tổn thương gan của bạn',date:'25/10/2018',image:'news-liver',topic:'health',summary:'Thông tin sức khỏe - đời sống từ kho bài viết lưu trữ.'}
];
const docs=[
 {id:'shopping',name:'Hướng dẫn mua hàng'},
 {id:'payment',name:'Phương thức thanh toán'},
 {id:'delivery',name:'Chính sách vận chuyển'},
 {id:'returns',name:'Chính sách đổi trả'},
 {id:'privacy',name:'Chính sách bảo mật'},
 {id:'terms',name:'Điều khoản sử dụng'}
];
const routes=new URLSearchParams(location.search),page=(routes.get('page')==='about'?'history':(routes.get('page')||'home'));const main=$('#main');
function esc(s){return String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function category(id){return cats.find(c=>c.id===id);}
function linkProducts(cat=''){return 'index.html?page=products'+(cat?'&category='+encodeURIComponent(cat):'');}
function breadcrumb(label){return `<div class="breadcrumbs"><a href="index.html">Trang chủ</a><span>/</span>${esc(label)}</div>`;}
function pageHero(label,subtitle=''){return `<section class="page-hero"><div class="container">${breadcrumb(label)}<h1>${esc(label)}</h1>${subtitle?`<p>${esc(subtitle)}</p>`:''}</div></section>`;}
function btn(title,href,kind='primary'){return `<a class="button button-${kind}" href="${href}">${esc(title)} <span aria-hidden="true">↗</span></a>`;}
function heading(kicker,title,description='',more=''){return `<div class="section-header"><div><span class="eyebrow">${esc(kicker)}</span><h2>${esc(title)}</h2>${description?`<p class="section-kicker">${esc(description)}</p>`:''}</div>${more?`<a class="text-link" href="${more}">Xem tất cả <span aria-hidden="true">→</span></a>`:''}</div>`;}
function productCard(p){return `<article class="product-card"><div class="product-image"><img loading="lazy" src="${asset(p.image)}" alt="${esc(p.title)}" width="400" height="400"><span class="product-badge">TATRA</span></div><div class="product-info"><span class="product-type">${esc(category(p.category)?.name||'Sản phẩm')}</span><h3>${esc(p.title)}</h3><p>Thông tin sản phẩm và tư vấn chi tiết từ TATRA.</p><button class="button button-ghost button-small" type="button" data-product="${esc(p.id)}">Xem chi tiết <span aria-hidden="true">→</span></button></div></article>`;}

const featuredLabels={"aikido":{label:"AIKIDO",subtitle:"Miếng dán hạ sốt"},"ecosip":{label:"ECOSIP",subtitle:"Kem giảm đau"},"santis-peach":{label:"Santis",subtitle:"Nước rửa tay hương đào"},"cool-kid":{label:"Cool-Kid",subtitle:"Miếng dán chườm lạnh"},"ecosip-cool":{label:"ECOSIP COOL",subtitle:"Miếng dán lạnh thảo dược"},"santis-lavender":{label:"Santis",subtitle:"Sữa rửa tay hương Lavender"},"double-safe":{label:"Double Safe",subtitle:"Khẩu trang y tế"},"fever-kids":{label:"FEVER KIDs",subtitle:"Miếng dán chườm lạnh"}};
function featuredCard(p){
 const info=featuredLabels[p.id]||{label:p.title,subtitle:category(p.category)?.name||'Sản phẩm TATRA'};
 return `<article class="featured-card product-card"><div class="product-image"><img loading="lazy" src="${asset(p.image)}" alt="${esc(p.title)}" width="340" height="340"></div><div class="product-info"><h3>${esc(info.label)}</h3><p>${esc(info.subtitle)}</p><button class="button button-ghost button-small" type="button" data-product="${esc(p.id)}">Xem chi tiết <span aria-hidden="true">→</span></button></div></article>`;
}
function newsCard(a){return `<article class="news-card"><a href="index.html?page=article&id=${encodeURIComponent(a.id)}"><img class="news-cover" src="${asset(a.image)}" loading="lazy" width="400" height="250" alt="${esc(a.title)}"><div class="news-body"><span class="news-date">◷ ${esc(a.date)}</span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><span class="more">Đọc bài viết →</span></div></a></article>`;}
const slides=[
 {image:'banner-aikido',alt:'TATRA - Miếng dán hạ sốt Aikido'},
 {image:'banner-yaguchi',alt:'TATRA - Sản phẩm hỗ trợ chăm sóc sức khỏe'},
 {image:'banner-double-safe',alt:'TATRA - Khẩu trang y tế Double Safe'}
];
let slideIdx=0,timer=null;
function stopSlide(){if(timer!==null){clearInterval(timer);timer=null;}}
function paintSlide(index,animate=true){
 const track=$('#brand-track');
 if(!track)return;
 slideIdx=index;
 track.style.transition=animate?'transform 350ms ease':'none';
 track.style.transform=`translate3d(-${index*100}%,0,0)`;
 $$('#brand-dots [data-slide]').forEach(dot=>dot.setAttribute('aria-current',String(Number(dot.dataset.slide)===index%slides.length)));
}
function nextSlide(){if(slideIdx<slides.length)paintSlide(slideIdx+1);}
function previousSlide(){
 if(slideIdx===0){paintSlide(slides.length,false);requestAnimationFrame(()=>requestAnimationFrame(()=>paintSlide(slides.length-1)));}
 else paintSlide(slideIdx-1);
}
function startSlide(){
 stopSlide();
 if(!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  timer=setInterval(nextSlide,3000);
 }
}
function bindSlides(){
 const slider=$('#brand-slider'),track=$('#brand-track');
 track.addEventListener('transitionend',e=>{
  if(e.target===track&&e.propertyName==='transform'&&slideIdx===slides.length)paintSlide(0,false);
 });
 let pointerX=null,pointerY=null;
 slider.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  pointerX=e.clientX;pointerY=e.clientY;stopSlide();
 });
 slider.addEventListener('pointerup',e=>{
  if(pointerX===null)return;
  const deltaX=e.clientX-pointerX,deltaY=e.clientY-pointerY;
  pointerX=null;pointerY=null;
  if(Math.abs(deltaX)>48&&Math.abs(deltaX)>Math.abs(deltaY)){
   deltaX<0?nextSlide():previousSlide();
  }
  startSlide();
 });
 slider.addEventListener('pointercancel',()=>{pointerX=null;pointerY=null;startSlide()});
 slider.addEventListener('dragstart',e=>e.preventDefault());
 slider.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'){e.preventDefault();nextSlide();startSlide()}
  if(e.key==='ArrowLeft'){e.preventDefault();previousSlide();startSlide()}
 });
 slider.addEventListener('mouseenter',stopSlide);
 slider.addEventListener('mouseleave',startSlide);
 slider.addEventListener('focusin',stopSlide);
 slider.addEventListener('focusout',startSlide);
 document.addEventListener('visibilitychange',()=>document.hidden?stopSlide():startSlide());
 startSlide();
}
function renderHome(){main.innerHTML=`<section class="brand-slideshow" aria-label="Trình chiếu ảnh quảng bá TATRA"><div class="brand-slider" id="brand-slider" role="region" tabindex="0" aria-roledescription="trình chiếu" aria-label="Ba banner quảng bá TATRA, vuốt ngang hoặc dùng phím mũi tên để chuyển slide"><div class="brand-track" id="brand-track">${[...slides,slides[0]].map((s,i)=>`<div class="brand-slide" ${i===slides.length?'aria-hidden="true"':''}><img src="${asset(s.image)}" alt="${esc(s.alt)}" width="1440" height="636" draggable="false" ${i===0?'fetchpriority="high"':'loading="lazy"'}></div>`).join('')}</div></div><div class="brand-dots" id="brand-dots" role="group" aria-label="Chọn ảnh quảng bá">${slides.map((s,i)=>`<button type="button" class="brand-dot" data-slide="${i}" aria-label="Xem ảnh quảng bá ${i+1}" aria-current="${i===0?'true':'false'}"></button>`).join('')}</div></section>
<section class="categories"><div class="container"><div class="category-strip"><a class="category-item" href="${linkProducts('thiet-bi-y-te')}"><span class="category-icon">${icon('thermo')}</span><span>Chăm sóc<br>hạ sốt</span></a><a class="category-item" href="${linkProducts('duoc-pham')}"><span class="category-icon green">${icon('heart')}</span><span>Giảm đau,<br>chăm sóc</span></a><a class="category-item" href="${linkProducts('my-pham')}"><span class="category-icon">${icon('shield')}</span><span>Vệ sinh,<br>chăm sóc cá nhân</span></a><a class="category-item" href="${linkProducts()}"><span class="category-icon green">${icon('leaf')}</span><span>Khám phá<br>danh mục TATRA</span></a></div></div></section>
<section class="section-tight featured-section" id="featured"><div class="container"><div class="featured-heading"><h2 class="lined-title">Sản phẩm tiêu biểu của TATRA</h2><div class="featured-actions"><a class="featured-all" href="${linkProducts()}">Xem tất cả</a><button class="featured-arrow" type="button" id="featured-prev" aria-label="Xem sản phẩm trước">‹</button><button class="featured-arrow" type="button" id="featured-next" aria-label="Xem sản phẩm tiếp theo">›</button></div></div><div class="featured-track" id="featured-track">${['aikido','ecosip','santis-peach','cool-kid','ecosip-cool','santis-lavender','double-safe','fever-kids'].map(id=>featuredCard(products.find(p=>p.id===id))).join('')}</div></div></section>
<section class="about-section"><div class="container about-grid"><div class="about-visual"><img src="${asset('tatra-brand-products')}" loading="lazy" width="512" height="512" alt="Các sản phẩm mang thương hiệu TATRA từ nguồn website chính thức"><div class="about-floating"><strong>TATRA</strong> Đồng hành cùng sức khỏe Việt</div></div><div class="about-content"><span class="eyebrow">Về TATRA</span><h2>Công ty dược phẩm Việt vì sức khỏe cộng đồng</h2><p>Thành lập từ năm 2001, Công ty TNHH Dược phẩm Thiên Ân – TATRA giới thiệu các sản phẩm dược phẩm, thiết bị y tế, mỹ phẩm và chăm sóc sức khỏe phục vụ người Việt.</p><p>Chúng tôi hướng đến các sản phẩm thiết thực, đa dạng và thông tin minh bạch cho khách hàng.</p>${btn('Tìm hiểu về TATRA','index.html?page=history#history')}</div></div></section>
<section class="stats"><div class="container"><div class="stats-grid"><div class="stat"><div class="stat-icon">${icon('clock')}</div><span>Thành lập</span><strong>năm 2001</strong></div><div class="stat"><div class="stat-icon">${icon('spark')}</div><span>Hơn <strong>20 năm</strong></span><span>đồng hành cùng khách hàng</span></div><div class="stat"><div class="stat-icon">${icon('leaf')}</div><span>Sản phẩm</span><strong>đa dạng</strong></div><div class="stat"><div class="stat-icon">${icon('heart')}</div><span>Đồng hành cùng</span><strong>sức khỏe cộng đồng</strong></div></div></div></section>
<section class="section news-section"><div class="container">${heading('Tin tức & hoạt động','Tin tức & Hoạt động','','index.html?page=news')}<div class="news-grid">${articles.slice(0,3).map(newsCard).join('')}</div></div></section>`;
bindSlides();
 const rail=$('#featured-track');
 const shift=(direction)=>{
  const card=rail.querySelector('.featured-card');
  if(!card)return;
  const gap=parseFloat(getComputedStyle(rail).columnGap)||0;
  const count=matchMedia('(max-width:620px)').matches?1:matchMedia('(max-width:900px)').matches?2:4;
  rail.scrollBy({left:direction*(card.getBoundingClientRect().width+gap)*count,behavior:'smooth'});
 };
 $('#featured-prev').addEventListener('click',()=>shift(-1));
 $('#featured-next').addEventListener('click',()=>shift(1));
 $('#brand-dots').addEventListener('click',event=>{
  const button=event.target.closest('[data-slide]');
  if(!button)return;
  paintSlide(Number(button.dataset.slide));
  startSlide();
 });
}

function renderProducts(){const selected=cats.some(c=>c.id===routes.get('category'))?routes.get('category'):'all';const q=(routes.get('q')||'').trim().toLocaleLowerCase('vi');const title=selected==='all'?'Danh mục sản phẩm':category(selected).name;main.innerHTML=pageHero(title,'Khám phá sản phẩm TATRA theo nhóm danh mục và tìm kiếm theo tên.')+`<section class="page-body"><div class="container"><div class="filterbar"><div class="filter-pills"><a class="filter-pill ${selected==='all'?'active':''}" href="${linkProducts()}">Tất cả (${products.length})</a>${cats.map(c=>`<a class="filter-pill ${c.id===selected?'active':''}" href="${linkProducts(c.id)}">${esc(c.name)} (${c.qty})</a>`).join('')}</div><label class="sort-label">Sắp xếp <select id="sort-products"><option value="original">Mặc định</option><option value="az">Tên A → Z</option><option value="za">Tên Z → A</option></select></label></div><div id="product-results" class="product-grid"></div></div></section>`;
const collection=products.filter(p=>(selected==='all'||p.category===selected)&&(!q||p.title.toLocaleLowerCase('vi').includes(q)));const holder=$('#product-results');const draw=()=>{const sort=$('#sort-products').value;const values=[...collection].sort((a,b)=>sort==='az'?a.title.localeCompare(b.title,'vi'):sort==='za'?b.title.localeCompare(a.title,'vi'):0);holder.className=values.length?'product-grid':'';holder.innerHTML=values.length?values.map(productCard).join(''):`<div class="empty-state"><h3>Chưa có sản phẩm phù hợp</h3><p>${selected==='thuc-pham-bvsk'?'Danh mục này chưa có sản phẩm trong dữ liệu được lưu.':'Thử tìm kiếm bằng tên sản phẩm khác hoặc xem toàn bộ danh mục.'}</p>${btn('Xem tất cả sản phẩm',linkProducts(),'outline')}</div>`;};$('#sort-products').addEventListener('change',draw);draw();}
function renderHistory(){main.innerHTML=pageHero('Lịch sử hình thành','Công ty TNHH Dược phẩm Thiên Ân – TATRA · Đồng hành cùng chất lượng cuộc sống')+`<section class="page-body"><div class="container about-page-grid"><div><span class="eyebrow">Hành trình thương hiệu</span><h2>Công ty TNHH Dược phẩm Thiên Ân – TATRA</h2><p>Theo dữ liệu website gốc, công ty được cấp giấy chứng nhận đăng ký kinh doanh số <strong>0101149648</strong> do Sở Kế hoạch và Đầu tư Thành phố Hà Nội cấp ngày <strong>12/07/2001</strong>.</p><p>TATRA có các danh mục dược phẩm, thiết bị y tế, mỹ phẩm, thực phẩm bảo vệ sức khỏe và sản phẩm khác. Bản demo giới thiệu lại nội dung bằng thiết kế hiện đại, không thêm chứng nhận hay cam kết y tế chưa được xác minh.</p>${btn('Khám phá sản phẩm',linkProducts())}</div><div><img class="about-timeline" id="history" src="${asset('tatra-timeline')}" alt="Lịch sử hình thành và phát triển TATRA, tư liệu từ website gốc" width="540" height="690"></div></div><div class="container"><div class="source-box"><strong>Thông tin doanh nghiệp:</strong> M1-17 đô thị Trung Hòa – Nhân Chính, P. Trung Hòa, Q. Cầu Giấy, Hà Nội. Nhà máy: Lô II-8.3 Khu Công nghiệp Quế Võ 2, xã Ngọc Xá, huyện Quế Võ, Bắc Ninh (theo tư liệu nguồn).</div></div></section>`;}
function renderNews(){const topic=routes.get('topic')||'all',list=articles.filter(a=>topic==='all'||a.topic===topic);main.innerHTML=pageHero('Tin tức & hoạt động','Bài viết lưu trữ từ website TATRA, giữ ngày đăng của nguồn thay vì tạo tin tức mới.')+`<section class="page-body"><div class="container"><div class="filter-pills" style="margin-bottom:30px"><a class="filter-pill ${topic==='all'?'active':''}" href="index.html?page=news">Tất cả</a><a class="filter-pill ${topic==='activity'?'active':''}" href="index.html?page=news&topic=activity">Hoạt động TATRA</a><a class="filter-pill ${topic==='health'?'active':''}" href="index.html?page=news&topic=health">Sức khỏe - Đời sống</a></div><div class="news-grid">${list.map(newsCard).join('')}</div></div></section>`;}
function renderArticle(){const a=articles.find(x=>x.id===routes.get('id'));if(!a){renderNews();return;}const source=window.TATRA_SOURCE_CONTENT?.articles?.[a.id];main.innerHTML=pageHero('Tin tức & hoạt động')+`<section class="page-body"><div class="container detail-content"><article class="detail-card"><img src="${asset(a.image)}" alt="${esc(a.title)}" width="850" height="530"><span class="article-meta">Đăng ngày ${esc(a.date)} · Bài viết lưu trữ</span><h2>${esc(a.title)}</h2><p>${esc(a.summary)}</p>${source?`<div class="policy-text">${formatText(source)}</div>`:''}<p class="demo-note">Nội dung tham chiếu từ bản lưu website; một số bài gốc chỉ có mô tả tóm tắt.</p>${btn('Quay lại tin tức','index.html?page=news','outline')}</article></div></section>`;}
function formatText(s){return esc(String(s).slice(0,25000)).split(/\n\s*\n/).filter(Boolean).map(p=>'<p>'+p.replace(/\n/g,'<br>')+'</p>').join('')}
function renderPolicy(){const id=docs.some(d=>d.id===routes.get('doc'))?routes.get('doc'):'shopping';const doc=docs.find(d=>d.id===id);const content=window.TATRA_SOURCE_CONTENT?.policies?.[id]||'Nội dung chi tiết được đối chiếu từ trang chính sách trong bản lưu website gốc. Vui lòng liên hệ TATRA để xác nhận chính sách đang áp dụng.';main.innerHTML=pageHero('Chính sách & hỗ trợ','Các điều khoản và hướng dẫn từ trang thông tin của TATRA.')+`<section class="page-body"><div class="container policies-layout"><nav class="policy-nav" aria-label="Các chính sách">${docs.map(d=>`<a class="${d.id===id?'active':''}" href="index.html?page=policy&doc=${d.id}">${esc(d.name)}</a>`).join('')}</nav><article class="detail-card"><span class="eyebrow">Thông tin hỗ trợ</span><h2>${esc(doc.name)}</h2><div class="source-box">Nội dung chính sách được giữ từ bản lưu của website TATRA. Khi thực hiện giao dịch thực tế, vui lòng xác nhận các điều kiện đang áp dụng với công ty.</div><div class="policy-text">${formatText(content)}</div></article></div></section>`;}
function renderContact(){main.innerHTML=pageHero('Liên hệ TATRA','Kết nối với đội ngũ TATRA để được cung cấp thông tin sản phẩm và dịch vụ.')+`<section class="page-body"><div class="container contact-layout"><div class="contact-details"><h2>Chúng tôi luôn sẵn sàng lắng nghe</h2><p class="muted">Thông tin theo bản lưu website của Công ty TNHH Dược phẩm Thiên Ân – TATRA.</p><div class="contact-line"><span class="contact-symbol">⌖</span><div><strong>Văn phòng</strong>M1-17 đô thị Trung Hòa – Nhân Chính, P. Trung Hòa, Q. Cầu Giấy, Hà Nội</div></div><div class="contact-line"><span class="contact-symbol">☎</span><div><strong>Điện thoại</strong><a href="tel:+842462815896">024 6281 5896</a></div></div><div class="contact-line"><span class="contact-symbol">✉</span><div><strong>Email</strong><a href="mailto:duoctatra@gmail.com">duoctatra@gmail.com</a></div></div><div class="contact-line"><span class="contact-symbol">◈</span><div><strong>Nhà máy</strong>Lô II-8.3, KCN Quế Võ 2, xã Ngọc Xá, huyện Quế Võ, tỉnh Bắc Ninh</div></div></div><form class="contact-form" id="contact-form"><h2>Gửi thông tin liên hệ</h2><label>Họ và tên *<input name="name" autocomplete="name" maxlength="100" required placeholder="Nhập họ và tên"></label><label>Email *<input name="email" type="email" autocomplete="email" maxlength="150" required placeholder="you@example.com"></label><label class="form-full">Số điện thoại<input name="phone" type="tel" autocomplete="tel" maxlength="22" placeholder="Số điện thoại liên hệ"></label><label class="form-full">Nội dung *<textarea name="message" minlength="10" maxlength="2000" required placeholder="Bạn cần TATRA hỗ trợ thông tin gì?"></textarea></label><p class="form-note">Đây là bản demo tĩnh, không lưu hay gửi dữ liệu lên máy chủ. Nút bên dưới chỉ mở ứng dụng email của bạn với nội dung đã soạn.</p><button class="button button-primary" type="submit">Soạn email liên hệ ↗</button><output class="form-feedback" id="form-feedback" aria-live="polite"></output></form></div></section>`;$('#contact-form').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const fd=new FormData(form),subject='Liên hệ từ giao diện demo TATRA',body=`Họ và tên: ${fd.get('name')}\nEmail: ${fd.get('email')}\nĐiện thoại: ${fd.get('phone')}\n\nNội dung:\n${fd.get('message')}`;$('#form-feedback').textContent='Đã chuẩn bị email. Vui lòng kiểm tra và bấm gửi trong ứng dụng email của bạn.';location.href='mailto:duoctatra@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);});}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;$('#dialog-body').innerHTML=`<div class="modal-grid"><img src="${asset(p.image)}" width="420" height="420" alt="${esc(p.title)}"><div><span class="eyebrow">${esc(category(p.category)?.name||'TATRA')}</span><h2 id="dialog-title">${esc(p.title)}</h2><p>Đây là sản phẩm có trong danh mục của Công ty TNHH Dược phẩm Thiên Ân – TATRA.</p><p><strong>Giá bán:</strong> Liên hệ</p><p class="demo-note">Demo không hỗ trợ đặt hàng, thanh toán hoặc tư vấn y khoa trực tiếp.</p><a class="button button-primary" href="mailto:duoctatra@gmail.com?subject=${encodeURIComponent('Tư vấn sản phẩm: '+p.title)}">Liên hệ tư vấn ↗</a></div></div>`;const dialog=$('#product-dialog');if(!dialog.open)dialog.showModal();}
function initChrome(){const pageMap={home:'home',history:'history',products:'products',news:'news',article:'news',policy:'policy',contact:'contact'};$$('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===pageMap[page]));$$('.nav-group .nav-toggle').forEach(b=>{b.addEventListener('click',e=>{e.stopPropagation();const was=b.getAttribute('aria-expanded')==='true';$$('.nav-toggle').forEach(n=>n.setAttribute('aria-expanded','false'));b.setAttribute('aria-expanded',String(!was));});});document.addEventListener('click',e=>{if(!e.target.closest('.nav-group'))$$('.nav-toggle').forEach(b=>b.setAttribute('aria-expanded','false'));const p=e.target.closest('[data-product]');if(p)openProduct(p.dataset.product);});document.addEventListener('keydown',e=>{if(e.key==='Escape'){$$('.nav-toggle').forEach(b=>b.setAttribute('aria-expanded','false'));$('#search-panel').hidden=true;}});const menu=$('#menu-button');menu.addEventListener('click',()=>{const open=!$('#nav').classList.contains('open');$('#nav').classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Đóng menu':'Mở menu')});$('#search-open').addEventListener('click',()=>{$('#search-panel').hidden=false;$('#site-search').focus()});$('#search-close').addEventListener('click',()=>{$('#search-panel').hidden=true});$('#search-form').addEventListener('submit',e=>{e.preventDefault();const q=$('#site-search').value.trim();if(q.length>=2)location.href='index.html?page=products&q='+encodeURIComponent(q)});$('#dialog-close').addEventListener('click',()=>$('#product-dialog').close());$('#product-dialog').addEventListener('click',e=>{if(e.target===$('#product-dialog'))e.target.close()});$('#back-top').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));$('#copyright-year').textContent=String(new Date().getFullYear());}
initChrome();({home:renderHome,products:renderProducts,history:renderHistory,news:renderNews,article:renderArticle,policy:renderPolicy,contact:renderContact}[page]||renderHome)();
})();
