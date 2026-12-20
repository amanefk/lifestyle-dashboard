{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(k,n)=>{const d=parse(k);d.setDate(d.getDate()+n);return key(d)};
const diff=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const today=()=>key(new Date());
const monday=k=>addD(k,-((parse(k).getDay()+6)%7));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const MC=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const JOURS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
const JC=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
const cap=s=>s.replace(/^./,x=>x.toUpperCase());
const fmtD=k=>{const d=parse(k);return JOURS[d.getDay()]+' '+d.getDate()+' '+MOIS[d.getMonth()]};
const short=k=>{const d=parse(k);return d.getDate()+' '+MC[d.getMonth()]};
const eur=n=>(Math.round(n*100)/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const wd=k=>(parse(k).getDay()+6)%7;

const ICON={
aujourdhui:'<path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/><circle cx="12" cy="12" r="4"/>',
calendrier:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
courses:'<path d="M5 8h14l-1.5 11a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
soins:'<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
notes:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h5"/>',
argent:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="16" cy="14.5" r="1.3"/>',
cycle:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 8 8"/><circle cx="12" cy="12" r="2.5"/>'};
const BOW='<svg viewBox="0 0 60 44" aria-hidden="true"><path d="M30 22C22 8 6 4 4 14s8 22 26 8z" fill="#f6a5c8" stroke="#2a1a24" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 22C38 8 54 4 56 14s-8 22-26 8z" fill="#f6a5c8" stroke="#2a1a24" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 30l-6 12 8-3 4 4M36 30l6 12-8-3-4 4" fill="#f6a5c8" stroke="#2a1a24" stroke-width="2.5" stroke-linejoin="round"/><circle cx="30" cy="22" r="6.5" fill="#ffd0e3" stroke="#2a1a24" stroke-width="2.5"/></svg>';
const SKULL='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5c-8 0-13 5.5-13 12.5 0 4 1.8 6.8 4.5 8.5V31a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-5c2.7-1.7 4.5-4.5 4.5-8.5C33 10.5 28 5 20 5z" fill="#f4eef2" stroke="#16121a" stroke-width="2.2"/><circle cx="14.5" cy="18.5" r="3.4" fill="#16121a"/><circle cx="25.5" cy="18.5" r="3.4" fill="#16121a"/><path d="M18.5 25l1.5-2.2 1.5 2.2z" fill="#16121a"/><path d="M15 33v-3.5M20 33v-3.5M25 33v-3.5" stroke="#16121a" stroke-width="2"/></svg>';
const STAR=c=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1l2.4 6.6L19 10l-6.6 2.4L10 19l-2.4-6.6L1 10l6.6-2.4z" fill="${c}"/></svg>`;
const VIEWS=[['aujourdhui',"Aujourd'hui"],['calendrier','Calendrier'],['courses','Courses'],['soins','Cheveux & peau'],['notes','Notes'],['argent','Argent'],['cycle','Cycle']];

const DEF_SETTINGS={budget:1200,cycleLen:28,periodLen:5,
 trackers:['Magnésium','Vitamine D','B12','Lire 10 pages'],
 habits:['Debout à 7 h','10 min de lumière du jour','Pas de sieste après 15 h','Téléphone rangé à 22 h','Au lit avant 23 h'],
 skinWeek:['Exfoliation','Récupération · wash day','Sérum actif','Récupération','Rétinol','Récupération · wash day','Masque'],
 routines:[
 {id:'r1',name:'Peau matin',steps:[{t:'Rinçage à l\'eau',n:'Eau tiède'},{t:'Sérum vitamine C',n:''},{t:'Crème hydratante',n:''},{t:'SPF 50',n:'Même s\'il fait gris'}]},
 {id:'r2',name:'Peau soir',steps:[{t:'Démaquillant',n:'Huile ou baume'},{t:'Nettoyant doux',n:''},{t:'Actif du jour',n:'Selon le planning'},{t:'Crème de nuit',n:''}]},
 {id:'r3',name:'Cheveux',steps:[{t:'Hydrater les longueurs',n:'Leave-in'},{t:'Sceller',n:'Huile ou beurre'},{t:'Protéger pour la nuit',n:'Bonnet ou taie en satin'}]}]};
const RCOL=['var(--c2)','var(--c3)','var(--c4)','#d77fae','#7b6cd9','#d9a63a'];
const SHOP_CATS=['Fruits & légumes','Frais','Épicerie','Boissons','Hygiène & beauté','Maison','Autre'];
const OUT_CATS=['Courses','Logement','Factures & abonnements','Transport','Beauté','Restos & sorties','Shopping','Santé','Crédits & cartes','Autre'];
const CATCOL=['#5fae8b','#3d6fd1','#7b6cd9','#ff7a45','#e98fb3','#d9a63a','#c2185b','#2aa6a6','#a05a2c','#9a8a95'];
const catC=c=>CATCOL[OUT_CATS.indexOf(c)]||'#9a8a95';
const IN_CATS=['Salaire','Bourse / aides','Remboursement','Autre revenu'];
const SYMG=[['Douleurs',['Crampes','Maux de tête','Migraine','Migraine avec aura','Douleur d\'ovulation','Seins sensibles','Ballonnements']],['Émotions',['Triste','Sensible','Sautes d\'humeur','Irritable','En colère','Pas sûre de moi','Perte de contrôle','Humeur basse','Heureuse']],['Énergie',['Épuisée','Fatigue','Plein d\'énergie']],['Autres',['SPM','Acné','Envies sucrées','Libido +','Pertes']]];
const SYMALL=SYMG.flatMap(g=>g[1]);
const FLOWS=['Aucune','Légères','Moyennes','Abondantes','Très abondantes'];
const CLUE={period:{light:1,medium:2,heavy:3,very_heavy:4},spotting:{red:'Rouge',brown:'Marron'},
 pain:{breast_tenderness:'Seins sensibles',headache:'Maux de tête',migraine:'Migraine',migraine_with_aura:'Migraine avec aura',ovulation:'Douleur d\'ovulation',period_cramps:'Crampes'},
 feelings:{angry:'En colère',insecure:'Pas sûre de moi',irritable:'Irritable',mood_swings:'Sautes d\'humeur',not_in_control:'Perte de contrôle',sad:'Triste',sensitive:'Sensible',happy:'Heureuse'},
 energy:{exhausted:'Épuisée',tired:'Fatigue',energized:'Plein d\'énergie',fully_energized:'Plein d\'énergie'},
 pms:{yes:'SPM'},tests:{pregnancy_positive:'Test de grossesse positif',pregnancy_negative:'Test de grossesse négatif',ovulation_positive:'Test d\'ovulation positif',ovulation_negative:'Test d\'ovulation négatif'},
 medication:{emergency_contraception:'Contraception d\'urgence',pain:'Antidouleur'},iud:{inserted:'Stérilet posé',removed:'Stérilet retiré'}};
const human=s=>cap(String(s).replace(/_/g,' '));
const MOODS=['Lourde','Bof','Ok','Bien','Rayonnante'];
const WASH=['Shampoing','Après-shampoing','Masque','Bain d\'huile','Protéines','Coiffure protectrice','Coupe / pointes'];
const SLOTS=['Petit-déj','Déjeuner','Dîner','Collation'];
const stepT=s=>typeof s==='string'?{t:s,n:''}:s;

/* ---------- storage : Supabase (table dash_items, RLS + double authentification) ---------- */
const CFG=window.DASH_CONFIG||{};
const sb=window.supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
const S=new Map();let userId=null,chan=null,ready=false,syncTxt='Chargement…';
function put(o,quiet){o.u=Date.now();S.set(o.id,o);if(!quiet)render();write(['set',o])}
function del(id){S.delete(id);render();write(['del',id])}
const inflight=new Map();
function write(op){
 if(!userId)return;
 const id=op[0]==='set'?op[1].id:op[1];
 const run=()=>(op[0]==='set'?sb.from('dash_items').upsert({id,k:op[1].k,data:op[1]}):sb.from('dash_items').delete().eq('id',id))
  .then(({error})=>{if(error){console.error(error);setSync('Pas enregistré : vérifie ta connexion');toast('Pas pu enregistrer, réessaie')}else setSync('Synchronisé sur tous tes appareils')});
 const p=(inflight.get(id)||Promise.resolve()).then(run);inflight.set(id,p);p.finally(()=>{if(inflight.get(id)===p)inflight.delete(id)});
}
const all=k=>[...S.values()].filter(o=>o.k===k);
const settings=()=>({...DEF_SETTINGS,...(S.get('settings')||{})});
function setSettings(p){put({...settings(),...p,id:'settings',k:'settings'})}
function setSync(t){syncTxt=t;const e=$('#sync');if(e)e.textContent=t}

async function loadAll(){
 S.clear();
 for(let from=0;;from+=1000){
  const {data,error}=await sb.from('dash_items').select('id,data').order('id').range(from,from+999);
  if(error)throw error;
  data.forEach(r=>S.set(r.id,{...r.data,id:r.id}));
  if(data.length<1000)break;
 }
}
function listen(){
 if(chan)sb.removeChannel(chan);
 chan=sb.channel('dash-'+userId).on('postgres_changes',{event:'*',schema:'public',table:'dash_items',filter:'user_id=eq.'+userId},p=>{
  if(p.eventType==='DELETE'){if(p.old?.id&&S.delete(p.old.id))render(true);return}
  const o={...p.new.data,id:p.new.id},cur=S.get(o.id);
  if(cur&&(cur.u||0)>(o.u||0))return;
  S.set(o.id,o);render(true);
 }).subscribe();
}
async function startApp(){
 try{await loadAll()}catch(e){console.error(e);authView('error');return}
 ready=true;setSync('Synchronisé sur tous tes appareils');listen();document.body.classList.remove('locked');route();loadStickers();
}

/* ---------- connexion + double authentification ---------- */
let authBusy=false;
function authView(step,extra={}){
 ready=false;document.body.classList.add('locked');$('#nav').innerHTML='';
 const err=extra.err?`<p class="autherr" role="alert">${esc(extra.err)}</p>`:'';
 const box=b=>`<div class="auth"><div class="card"><h1>Mon dashboard</h1>${b}${err}</div></div>`;
 const H={
  login:()=>box(`<p class="mute">Connecte-toi pour accéder à ton espace privé.</p><form id="af" data-step="login"><label>E-mail<input name="email" type="email" autocomplete="username" required></label><label>Mot de passe<input name="pw" type="password" autocomplete="current-password" required></label><button class="btn" style="width:100%">Se connecter</button></form><button class="linkbtn" data-auth="forgot">Mot de passe oublié ?</button>`),
  forgot:()=>box(`<p class="mute">Tu vas recevoir un lien pour choisir un nouveau mot de passe.</p><form id="af" data-step="forgot"><label>E-mail<input name="email" type="email" autocomplete="username" required></label><button class="btn" style="width:100%">Envoyer le lien</button></form><button class="linkbtn" data-auth="login">Retour</button>`),
  sent:()=>box(`<p>Si ce compte existe, un e-mail vient de partir. Ouvre le lien depuis cet appareil.</p><button class="linkbtn" data-auth="login">Retour</button>`),
  newpw:()=>box(`<p class="mute">Choisis un nouveau mot de passe (12 caractères minimum).</p><form id="af" data-step="newpw"><label>Nouveau mot de passe<input name="pw" type="password" autocomplete="new-password" minlength="12" required></label><button class="btn" style="width:100%">Enregistrer</button></form>`),
  enroll:()=>box(`<p>Pour protéger tes données de santé, la double authentification est obligatoire. Scanne ce QR code avec une appli d'authentification (Google Authenticator, Authy, 1Password…), puis entre le code à 6 chiffres.</p><img class="qr" alt="QR code à scanner" src="${esc(extra.qr)}"><p class="mute" style="font-size:13px;overflow-wrap:anywhere">Ou saisis cette clé : <code>${esc(extra.secret)}</code></p><form id="af" data-step="enroll"><label>Code à 6 chiffres<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required></label><button class="btn" style="width:100%">Activer</button></form><button class="linkbtn" data-auth="logout">Se déconnecter</button>`),
  mfa:()=>box(`<p class="mute">Entre le code à 6 chiffres de ton appli d'authentification.</p><form id="af" data-step="mfa"><label>Code<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required></label><button class="btn" style="width:100%">Valider</button></form><button class="linkbtn" data-auth="logout">Se déconnecter</button>`),
  error:()=>box(`<p>Impossible de charger tes données. Vérifie ta connexion puis réessaie.</p><button class="btn" data-auth="retry">Réessayer</button> <button class="linkbtn" data-auth="logout">Se déconnecter</button>`)
 };
 $('#main').innerHTML=H[step]();
 enrollFactor=extra.factor||enrollFactor;
 $('#af input')?.focus();
}
let enrollFactor=null;
async function afterLogin(){
 const {data:{session}}=await sb.auth.getSession();
 if(!session){authView('login');return}
 userId=session.user.id;
 const {data:aal}=await sb.auth.mfa.getAuthenticatorAssuranceLevel();
 if(aal?.currentLevel==='aal2'){startApp();return}
 const {data:f}=await sb.auth.mfa.listFactors();
 const totp=(f?.totp||[]).filter(x=>x.status==='verified');
 if(totp.length){enrollFactor=totp[0].id;authView('mfa');return}
 for(const x of (f?.all||[]).filter(x=>x.status!=='verified'))await sb.auth.mfa.unenroll({factorId:x.id});
 const {data:en,error}=await sb.auth.mfa.enroll({factorType:'totp',friendlyName:'Dashboard '+new Date().toISOString().slice(0,10)});
 if(error){authView('login',{err:'Double authentification indisponible : '+error.message});return}
 authView('enroll',{qr:en.totp.qr_code,secret:en.totp.secret,factor:en.id});
}
document.addEventListener('submit',async e=>{
 const f=e.target.closest('#af');if(!f)return;e.preventDefault();e.stopImmediatePropagation();if(authBusy)return;authBusy=true;
 const fd=new FormData(f),st=f.dataset.step;const btn=f.querySelector('button');btn.disabled=true;
 try{
  if(st==='login'){const {error}=await sb.auth.signInWithPassword({email:fd.get('email').trim(),password:fd.get('pw')});if(error)return authView('login',{err:error.status===400?'E-mail ou mot de passe incorrect.':'Connexion impossible, vérifie ton réseau.'});await afterLogin()}
  if(st==='forgot'){await sb.auth.resetPasswordForEmail(fd.get('email').trim(),{redirectTo:location.origin+location.pathname});authView('sent')}
  if(st==='newpw'){const {error}=await sb.auth.updateUser({password:fd.get('pw')});if(error)return authView('newpw',{err:error.message});await afterLogin()}
  if(st==='enroll'||st==='mfa'){const {error}=await sb.auth.mfa.challengeAndVerify({factorId:enrollFactor,code:fd.get('code').trim()});if(error){const q=st==='enroll'?{qr:$('.qr')?.src,secret:$('.auth code')?.textContent}:{};return authView(st,{...q,err:'Code incorrect, réessaie.'})}await afterLogin()}
 }finally{authBusy=false;if(btn.isConnected)btn.disabled=false}
},true);
async function logout(){if(chan)sb.removeChannel(chan);chan=null;S.clear();userId=null;await sb.auth.signOut({scope:'local'});authView('login')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-auth]');if(!b)return;const a=b.dataset.auth;if(a==='logout')logout();else if(a==='retry')afterLogin();else authView(a)});
sb.auth.onAuthStateChange((ev)=>{if(ev==='PASSWORD_RECOVERY')setTimeout(()=>authView('newpw'),0);if(ev==='SIGNED_OUT'&&ready){ready=false;S.clear();authView('login')}});
// Verrouillage automatique après 30 minutes sans activité
let idleT=null;const IDLE=30*60*1000;
function bump(){clearTimeout(idleT);idleT=setTimeout(()=>{if(ready){toast('Session verrouillée après 30 min d\'inactivité');logout()}},IDLE)}
['pointerdown','keydown','visibilitychange'].forEach(x=>addEventListener(x,bump,{passive:true}));bump();

/* ---------- stickers (images perso, bucket privé) ---------- */
const STK={};
function heroStk(){const st=(settings().stickers||[]).slice(0,2).filter(x=>STK[x.path]);return st.length?`<div class="stk">${st.map(x=>`<img alt="" src="${STK[x.path]}">`).join('')}</div>`:''}
// Détoure les images dont le fond blanc (ou le damier gris/blanc) est « imprimé » dans le PNG :
// on part des bords et on efface les pixels clairs et peu colorés qui touchent le bord.
async function cleanImg(blob){return URL.createObjectURL(await cleanBlob(blob))}
async function cleanBlob(blob){
 try{
  const bm=await createImageBitmap(blob),k=Math.min(1,700/Math.max(bm.width,bm.height));
  const w=Math.max(1,Math.round(bm.width*k)),h=Math.max(1,Math.round(bm.height*k));
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(bm,0,0,w,h);
  const im=x.getImageData(0,0,w,h),d=im.data,N=w*h;
  const corners=[0,w-1,(h-1)*w,N-1];if(corners.every(i=>d[i*4+3]<20))return blob;
  const bg=i=>{const r=d[i*4],g=d[i*4+1],b=d[i*4+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);return d[i*4+3]<20||(mn>178&&mx-mn<22)};
  const seen=new Uint8Array(N),st=[];
  for(let i=0;i<w;i++){st.push(i,N-w+i)}for(let j=0;j<h;j++){st.push(j*w,j*w+w-1)}
  while(st.length){const i=st.pop();if(seen[i]||!bg(i))continue;seen[i]=1;const px=i%w;if(px>0)st.push(i-1);if(px<w-1)st.push(i+1);if(i>=w)st.push(i-w);if(i<N-w)st.push(i+w)}
  for(let i=0;i<N;i++){if(seen[i]){d[i*4+3]=0;continue}
   const px=i%w;const nb=(px>0&&seen[i-1])||(px<w-1&&seen[i+1])||(i>=w&&seen[i-w])||(i<N-w&&seen[i+w]);
   if(nb){const l=(d[i*4]+d[i*4+1]+d[i*4+2])/3;if(l>150)d[i*4+3]=Math.round(d[i*4+3]*Math.max(.25,(255-l)/105))}}
  x.putImageData(im,0,0);
  const out=await new Promise(r=>c.toBlob(r,'image/png'));return out||blob;
 }catch(e){console.error(e);return blob}
}
async function loadStickers(){for(const x of settings().stickers||[]){if(STK[x.path])continue;const {data,error}=await sb.storage.from('dash-stickers').download(x.path);if(!error&&data)STK[x.path]=await cleanImg(data)}render(true)}
// Déco : les stickers sont répartis dans chaque page (en-tête, coins de cartes, coin de l'écran).
function decorate(){
 const L=(settings().stickers||[]).map(x=>STK[x.path]).filter(Boolean);if(!L.length)return;
 const vi=VIEWS.findIndex(v=>v[0]===view),pick=n=>L[(vi*2+n)%L.length];
 const img=(src,cls,rot)=>{const i=document.createElement('img');i.src=src;i.alt='';i.className=cls;i.style.setProperty('--r',rot+'deg');i.setAttribute('aria-hidden','true');return i};
 const hd=$('#main .head');if(hd&&view!=='aujourdhui'){const d=document.createElement('div');d.className='hd-stk';d.append(img(pick(0),'',-6));if(L.length>1)d.append(img(pick(1),'',7));hd.firstElementChild.after(d)}
 const cards=[...document.querySelectorAll('#main .card:not(.hero)')];
 [[1,'cs-br',8],[4,'cs-br',-7],[8,'cs-br',6]].forEach(([n,cls,r],j)=>{const c=cards[n]||(j===0?cards[0]:null);if(c&&!c.querySelector('.cs')){c.classList.add('has-cs');c.append(img(pick(2+j),'cs '+cls,r))}});
 const ft=$('#main .foot');if(ft){ft.classList.add('has-stk');ft.append(img(pick(5),'ft-stk',-5))}
}
async function addSticker(file){
 if(!/^image\/(png|jpeg|webp|gif)$/.test(file.type)||file.size>2097152){toast('Image PNG, JPG, WebP ou GIF de 2 Mo maximum');return}
 const cleaned=await cleanBlob(file);if(cleaned!==file)file=new File([cleaned],'s.png',{type:'image/png'});const cu=URL.createObjectURL(file);
 const path=userId+'/'+uid()+'.'+file.type.split('/')[1];
 const {error}=await sb.storage.from('dash-stickers').upload(path,file,{contentType:file.type,upsert:false});
 if(error){toast('Envoi impossible : '+error.message);return}
 STK[path]=cu;setSettings({stickers:[...(settings().stickers||[]),{path}]});acctDlg();
}
async function delSticker(path){await sb.storage.from('dash-stickers').remove([path]);setSettings({stickers:(settings().stickers||[]).filter(x=>x.path!==path)});acctDlg()}
document.addEventListener('change',e=>{if(e.target.id==='stkf'&&e.target.files[0])addSticker(e.target.files[0])});
document.addEventListener('click',e=>{const b=e.target.closest('[data-stkdel]');if(b)delSticker(b.dataset.stkdel)});

/* ---------- sauvegarde ---------- */
function acctDlg(){
 openDlg(`<h2 style="margin-bottom:14px">Mon compte</h2><p class="mute" style="margin:0 0 14px">Tes données sont stockées dans ta base Supabase, protégées par ton mot de passe et ta double authentification.</p>
 <h3 style="margin:0 0 6px">Mes stickers</h3><p class="mute" style="margin:0;font-size:13px">Ajoute tes images préférées (Hello Kitty, Kuromi…). Elles décorent toutes les pages, et le fond blanc est retiré automatiquement. Elles restent privées.</p>
 <div class="stkl">${(settings().stickers||[]).map(x=>`<div>${STK[x.path]?`<img alt="" src="${STK[x.path]}">`:'<span class="mute">…</span>'}<button type="button" data-stkdel="${esc(x.path)}" aria-label="Retirer">×</button></div>`).join('')}</div>
 <label class="btn ghost sm" style="cursor:pointer;margin-bottom:16px">+ Ajouter une image<input type="file" id="stkf" accept="image/png,image/jpeg,image/webp,image/gif" style="position:absolute;opacity:0;width:1px;height:1px"></label>
 <div class="row" style="margin-bottom:12px"><button type="button" class="btn ghost" data-acct="export">Télécharger une sauvegarde</button><label class="btn ghost" style="cursor:pointer">Importer une sauvegarde<input type="file" id="bkp" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></label></div>
 <details style="margin-bottom:12px"><summary>Coller des données copiées depuis l'ancienne version</summary><textarea id="bkptxt" style="min-height:100px;margin-top:8px" placeholder="Colle ici"></textarea><button type="button" class="btn ghost sm" data-acct="paste" style="margin-top:8px">Importer le texte collé</button></details>
 <p class="mute" style="font-size:13px;margin:0 0 14px">La sauvegarde contient tes données de santé : garde-la dans un endroit sûr.</p>
 <div class="row" style="justify-content:space-between"><button type="button" class="btn" data-auth="logout">Se déconnecter</button><button class="btn ghost" value="cancel" formnovalidate>Fermer</button></div>`,()=>{});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-acct]');if(!b)return;
 if(b.dataset.acct==='paste'){const t=$('#bkptxt').value;importBackup({text:async()=>t});return}
 const blob=new Blob([JSON.stringify({app:'lifestyle-dashboard',v:1,exported:new Date().toISOString(),items:[...S.values()]},null,1)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='dashboard-sauvegarde-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)});
async function importBackup(file){
 let j;try{j=JSON.parse(await file.text())}catch(e){toast('Fichier illisible');return}
 const items=Array.isArray(j)?j:j?.items;
 if(!Array.isArray(items)){toast('Ce fichier n\'est pas une sauvegarde du dashboard');return}
 let n=0;items.forEach(o=>{if(o&&typeof o.id==='string'&&typeof o.k==='string'&&o.id.length<=100){const cur=S.get(o.id);if(!cur||(cur.u||0)<=(o.u||0)){S.set(o.id,o);write(['set',o]);n++}}});
 dlg.close();render();toast(n+' éléments importés');
}
document.addEventListener('change',e=>{if(e.target.id==='bkp'&&e.target.files[0])importBackup(e.target.files[0])});

/* ---------- state ---------- */
let view='aujourdhui',dayK=today(),sel=today(),calM=null,moneyM=today().slice(0,7),cycD=today(),careD=today(),careTab='routine',
 shopList='main',histN=12,mealW=monday(today()),noteId=null,noteQ='',txType='out',txCat='Courses';
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2200)}
function navHTML(){const st=settings().stickers||[],sideS=st[2]||st[0];return '<div class="brand">'+BOW+'Mon dashboard</div>'+VIEWS.map(([id,l])=>`<a href="#${id}" class="${view===id?'on':''}" aria-current="${view===id?'page':'false'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[id]}</svg><span>${l}</span></a>`).join('')+(sideS&&STK[sideS.path]?'<div class="side-stk"><img alt="" src="'+STK[sideS.path]+'"></div>':'')+'<button class="acct" data-act="acct">Mon compte</button><div class="sync" id="sync">'+esc(syncTxt)+'</div>'}
const X=id=>`<button class="x" data-act="del" data-id="${esc(id)}" aria-label="Supprimer">×</button>`;
function head(t,sub,right=''){return `<div class="head"><div><h1>${t}</h1>${sub?`<p>${sub}</p>`:''}</div>${right}</div>`}
const navBtns=(act,lbl='Aujourd\'hui')=>`<div class="row"><button class="btn ghost" data-act="${act}" data-v="-1" aria-label="Précédent">‹</button><button class="btn ghost" data-act="${act}" data-v="0">${lbl}</button><button class="btn ghost" data-act="${act}" data-v="1" aria-label="Suivant">›</button></div>`;
const dayDoc=k=>S.get('day-'+k)||{id:'day-'+k,k:'day',date:k,water:0,mood:null,energy:null,trk:[],hab:[]};
const careDoc=k=>S.get('care-'+k)||{id:'care-'+k,k:'care',date:k,done:{},wash:[]};
const sm=t=>`<span class="mute" style="font:400 14px Poppins,sans-serif">${t}</span>`;

/* ---------- day progress ---------- */
function progress(k){
 const st=settings(),d=dayDoc(k),c=careDoc(k);
 const tasks=all('task').filter(o=>o.date===k);
 const steps=st.routines.reduce((a,r)=>a+r.steps.length,0),sd=st.routines.reduce((a,r)=>a+(c.done?.[r.id]||[]).filter(i=>i<r.steps.length).length,0);
 const p=[['Programme',tasks.filter(o=>o.done).length,tasks.length,'var(--c1)'],['Cheveux & peau',sd,steps,'var(--c2)'],['Trackers',(d.trk||[]).filter(i=>i<st.trackers.length).length+((d.water||0)>=8?1:0),st.trackers.length+1,'var(--c3)'],['Habitudes',(d.hab||[]).filter(i=>i<st.habits.length).length,st.habits.length,'var(--c4)']];
 const done=p.reduce((a,x)=>a+x[1],0),tot=p.reduce((a,x)=>a+x[2],0);
 return {p,done,tot,pct:tot?Math.round(done/tot*100):0};
}
function stones(p){
 const L=[{y:126,rx:62,ry:22},{y:90,rx:52,ry:19},{y:59,rx:42,ry:16},{y:33,rx:30,ry:13}];
 return `<svg class="stones" viewBox="0 0 150 160" aria-hidden="true"><ellipse cx="75" cy="150" rx="58" ry="6" fill="#00000030"/>${L.map((l,i)=>{const x=p[i],f=x[2]?x[1]/x[2]:0,id='cp'+i;return `<clipPath id="${id}"><ellipse cx="75" cy="${l.y}" rx="${l.rx}" ry="${l.ry}"/></clipPath><ellipse cx="75" cy="${l.y}" rx="${l.rx}" ry="${l.ry}" fill="#ffffff2e"/><rect clip-path="url(#${id})" x="${75-l.rx}" y="${l.y-l.ry}" width="${2*l.rx*f}" height="${2*l.ry}" fill="${x[3]}"/><ellipse cx="75" cy="${l.y}" rx="${l.rx}" ry="${l.ry}" fill="none" stroke="#ffffff66"/>`}).join('')}</svg>`;
}
function miniRing(pct,n){const r=16,C=2*Math.PI*r;return `<svg class="rg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="3.5"/><circle cx="20" cy="20" r="${r}" fill="none" stroke="var(--ok)" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="${C*pct/100} ${C}" transform="rotate(-90 20 20)"/><text x="20" y="24.5" text-anchor="middle">${n}</text></svg>`}

/* ---------- cycle maths ---------- */
function cycleInfo(){
 const st=settings();
 const days=all('cyc').filter(o=>o.flow>0).map(o=>o.date).sort();
 const set=new Set(days);
 const starts=days.filter(d=>!set.has(addD(d,-1))&&!set.has(addD(d,-2)));
 const lens=[];for(let i=1;i<starts.length;i++){const l=diff(starts[i-1],starts[i]);if(l>=18&&l<=50)lens.push(l)}
 const recent=lens.slice(-6);
 const cl=recent.length?Math.round(recent.reduce((a,b)=>a+b,0)/recent.length):st.cycleLen;
 const plens=starts.map(s=>{let n=0;while(set.has(addD(s,n))||set.has(addD(s,n+1)))n++;return Math.max(n,1)});
 const pl=plens.length?Math.round(plens.slice(-6).reduce((a,b)=>a+b,0)/Math.min(6,plens.length)):st.periodLen;
 const last=starts[starts.length-1]||null;
 const t=today();let dayN=null,next=null,phase=null,ov=null;
 if(last){dayN=diff(last,t)+1;next=addD(last,cl);ov=cl-14;
  phase=dayN<=pl?'Règles':dayN<ov-5?'Phase folliculaire':dayN<=ov+1?'Fenêtre fertile':dayN<=cl?'Phase lutéale':'Retard'}
 return {cl,pl,last,dayN,next,phase,ov,set,starts};
}
function cycleMarks(){
 const c=cycleInfo();const pred=new Set(),fert=new Set();
 if(c.last){let s=c.next;for(let i=0;i<3;i++){for(let j=0;j<c.pl;j++)pred.add(addD(s,j));const o=addD(s,-14);for(let j=-5;j<=1;j++)fert.add(addD(o,j));s=addD(s,c.cl)}
  const o0=addD(c.last,c.ov-1);for(let j=-5;j<=1;j++)fert.add(addD(o0,j))}
 return {per:c.set,pred,fert};
}
const PHASE_TXT={'Règles':'Repos, chaleur, fer et magnésium.','Phase folliculaire':'L\'énergie remonte, bon moment pour lancer des projets.','Fenêtre fertile':'Pic d\'énergie et de confiance.','Phase lutéale':'On ralentit, plus de douceur et de sommeil.','Retard':'Tes règles sont en retard sur l\'estimation.'};

/* ---------- views ---------- */
function stepList(r,k){
 const dn=careDoc(k).done?.[r.id]||[];
 return `<ul class="list">${r.steps.map((s0,j)=>{const s=stepT(s0);return `<li class="${dn.includes(j)?'done':''}"><input type="checkbox" class="chk" data-act="step" data-id="${esc(r.id)}" data-v="${j}" data-d="${k}" ${dn.includes(j)?'checked':''} aria-label="${esc(s.t)}"><span class="t"><span>${esc(s.t)}</span>${s.n?`<small>${esc(s.n)}</small>`:''}</span>${k===careD&&view==='soins'?`<button class="swap" data-act="swap" data-id="${esc(r.id)}" data-v="${j}" aria-label="Changer de produit" title="Changer de produit">⇄</button>`:''}</li>`}).join('')||'<li class="empty">Aucune étape.</li>'}</ul>`;
}
function vToday(){
 const t=today(),k=dayK,st=settings(),d=dayDoc(k),pr=progress(k);
 const tasks=all('task').filter(o=>o.date===k).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99')||a.c-b.c);
 const late=k===t?all('task').filter(o=>!o.done&&o.date<t):[];
 const rems=all('rem').sort((a,b)=>a.done-b.done||a.c-b.c);
 const up=all('event').filter(o=>o.date>=t).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||''))).slice(0,5);
 const c=cycleInfo();
 const m=t.slice(0,7),spent=all('tx').filter(o=>o.type==='out'&&o.date.startsWith(m)).reduce((a,o)=>a+o.amt,0)+all('bill').reduce((a,o)=>a+o.amt,0);
 const mon=monday(k);const h=new Date().getHours();
 const label=[d.tag,st.skinWeek[wd(k)]].filter(Boolean).join(' · ');
 return `<div class="card hero today"><span class="deco" style="top:14px;left:46%;width:46px;transform:rotate(-12deg)">${BOW}</span><span class="deco" style="bottom:16px;left:52%;width:30px;transform:rotate(10deg)">${SKULL}</span><span class="deco" style="top:30px;left:38%;width:14px">${STAR('#e7a8c8')}</span><span class="deco" style="bottom:30px;left:44%;width:10px">${STAR('#f4eef2')}</span><div><h1>${h<5||h>=18?'Bonsoir':'Bonjour'}, <span class="hi">Amina</span></h1><p class="sub">${cap(fmtD(k))}${label?' · '+esc(label):''}</p></div>
  <div class="stat">${heroStk()}${stones(pr.p)}<div><div class="big">${pr.pct}%</div><div style="color:#f8cfe0">${pr.done} sur ${pr.tot} fait</div><ul class="legend2">${pr.p.map(x=>`<li><i style="--c:${x[3]}"></i>${x[0]} <span style="opacity:.7">${x[1]}/${x[2]}</span></li>`).join('')}</ul></div></div></div>
 <div class="row" style="justify-content:space-between;margin-bottom:10px"><b>${short(mon)} – ${short(addD(mon,6))}</b>${navBtns('dayw')}</div>
 <div class="week">${[0,1,2,3,4,5,6].map(i=>{const dk=addD(mon,i),p=progress(dk);return `<button class="${dk===k?'on':''}" data-act="dayk" data-v="${dk}" aria-label="${fmtD(dk)}">${JC[i]}${miniRing(p.pct,parse(dk).getDate())}<small>${esc((st.skinWeek[i]||'').split(' · ')[0])}</small></button>`}).join('')}</div>
 <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))">
 <div class="card"><h2>Programme du ${JOURS[parse(k).getDay()]} <small>${tasks.filter(o=>o.done).length}/${tasks.length}</small></h2>
  <form class="add" data-form="task"><input name="time" type="time" aria-label="Heure"><input name="t" placeholder="Ajouter au programme…" required autocomplete="off" style="flex-basis:140px"><button class="plus" aria-label="Ajouter">+</button></form>
  <ul class="list">${tasks.map(o=>`<li class="${o.done?'done':''}"><input type="checkbox" class="chk" data-act="tog" data-id="${esc(o.id)}" ${o.done?'checked':''} aria-label="Fait"><span class="time">${esc(o.time||'')}</span><span class="t"><span>${esc(o.t)}</span></span>${X(o.id)}</li>`).join('')||'<li class="empty">Ta journée est libre. Ajoute tes créneaux ci-dessus.</li>'}</ul>
  ${late.length?`<h3>En retard <span class="tag">${late.length}</span></h3><ul class="list">${late.map(o=>`<li><input type="checkbox" class="chk" data-act="tog" data-id="${esc(o.id)}" aria-label="Fait"><span class="t"><span>${esc(o.t)}</span><small>${short(o.date)}</small></span><button class="btn ghost sm" data-act="move" data-id="${esc(o.id)}">Aujourd'hui</button>${X(o.id)}</li>`).join('')}</ul>`:''}
 </div>
 <div class="col">
 <div class="card"><h2>Trackers <small>${(d.trk||[]).length}/${st.trackers.length} <button class="btn ghost sm" data-act="editlist" data-v="trackers">Modifier</button></small></h2>
  <ul class="list">${st.trackers.map((x,i)=>{const on=(d.trk||[]).includes(i);return `<li class="${on?'done':''}"><input type="checkbox" class="chk" data-act="trk" data-v="${i}" ${on?'checked':''} aria-label="${esc(x)}"><span class="t"><span>${esc(x)}</span></span></li>`}).join('')}</ul>
  <h3>Eau ${sm((d.water||0)+' / 8 verres')}</h3>
  <div class="drops">${Array.from({length:8},(_,i)=>`<button class="${i<(d.water||0)?'on':''}" data-act="water" data-v="${i+1}" aria-label="${i+1} verres"><svg viewBox="0 0 24 32"><path d="M12 2C8 9 4 14 4 20a8 8 0 0 0 16 0c0-6-4-11-8-18z"/></svg></button>`).join('')}</div>
  <h3>Humeur ${sm(d.mood!=null?MOODS[d.mood]:'')}</h3>
  <div class="seg5">${MOODS.map((e,i)=>`<button class="pill ${d.mood===i?'on':''}" data-act="mood" data-v="${i}">${e}</button>`).join('')}</div>
  <h3>Énergie ${sm(d.energy!=null?d.energy+' sur 5':'')}</h3>
  <div class="seg5">${[1,2,3,4,5].map(i=>`<button class="pill ${d.energy===i?'on':''}" data-act="energy" data-v="${i}">${i}</button>`).join('')}</div>
 </div>
 <div class="card"><h2>Cheveux & peau <small>${esc(st.skinWeek[wd(k)]||'')} <a class="btn ghost sm" href="#soins">Ouvrir</a></small></h2>
  ${st.routines.map((r,i)=>{const dn=(careDoc(k).done?.[r.id]||[]).length;return `<h3 style="margin-top:${i?16:0}px"><span><span class="dot" style="--c:${RCOL[i%6]}"></span>${esc(r.name)}</span>${sm(dn+'/'+r.steps.length)}</h3>${stepList(r,k)}`}).join('')}
 </div></div>
 <div class="col">
 <div class="card"><h2>À venir <a class="btn ghost sm" href="#calendrier">Calendrier</a></h2>
  <ul class="list">${up.map(o=>`<li><span class="tag">${o.date===t?'Aujourd\'hui':short(o.date)}</span><span class="t"><span>${esc(o.t)}</span>${o.time?`<small>${esc(o.time)}</small>`:''}</span></li>`).join('')||'<li class="empty">Rien de prévu pour l\'instant.</li>'}</ul></div>
 <div class="card"><h2>Rappels <small>${rems.filter(o=>!o.done).length}</small></h2>
  <form class="add" data-form="rem"><input name="t" placeholder="Appeler le dentiste…" required autocomplete="off"><button class="plus" aria-label="Ajouter">+</button></form>
  <ul class="list">${rems.map(o=>`<li class="${o.done?'done':''}"><input type="checkbox" class="chk" data-act="tog" data-id="${esc(o.id)}" ${o.done?'checked':''} aria-label="Fait"><span class="t"><span>${esc(o.t)}</span><small>depuis le ${short(key(new Date(o.c)))}</small></span>${X(o.id)}</li>`).join('')||'<li class="empty">Aucun rappel.</li>'}</ul></div>
 <div class="card"><h2>Habitudes <small>${(d.hab||[]).length}/${st.habits.length} <button class="btn ghost sm" data-act="editlist" data-v="habits">Modifier</button></small></h2>
  <ul class="list">${st.habits.map((x,i)=>{const on=(d.hab||[]).includes(i);return `<li class="${on?'done':''}"><input type="checkbox" class="chk" data-act="hab" data-v="${i}" ${on?'checked':''} aria-label="${esc(x)}"><span class="t"><span>${esc(x)}</span></span></li>`}).join('')}</ul></div>
 <div class="card"><h2>Cycle <a class="btn ghost sm" href="#cycle">Détails</a></h2>
  ${c.last?`<div class="big" style="color:var(--berry2);font-size:44px">J${c.dayN}</div><p style="margin:6px 0 0"><b>${c.phase}</b>. ${PHASE_TXT[c.phase]}</p><p class="mute" style="margin:6px 0 0">Prochaines règles : ${fmtD(c.next)} (${diff(t,c.next)>=0?'dans '+diff(t,c.next)+' j':'il y a '+(-diff(t,c.next))+' j'})</p>`:'<p class="empty">Note tes prochaines règles dans l\'onglet Cycle pour voir ta phase ici.</p>'}</div>
 <div class="card"><h2>Argent ce mois <a class="btn ghost sm" href="#argent">Détails</a></h2>
  <div class="kpis"><div class="kpi"><span class="mute">Dépensé</span><b>${eur(spent)}</b></div><div class="kpi"><span class="mute">Budget restant</span><b style="color:${spent>st.budget?'var(--acc)':'var(--ok)'}">${eur(st.budget-spent)}</b></div></div></div>
 </div></div>`;
}

function vCal(){
 if(!calM)calM=sel.slice(0,7);
 const [y,m]=calM.split('-').map(Number);const first=new Date(y,m-1,1);
 const off=(first.getDay()+6)%7;const start=new Date(y,m-1,1-off);
 const ev=all('event');const by={};ev.forEach(o=>(by[o.date]=by[o.date]||[]).push(o));
 const mk=cycleMarks();const t=today();
 let cells='';for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);const k=key(d);
  const cls=[d.getMonth()!==m-1?'out':'',k===t?'today':'',k===sel?'sel':'',mk.per.has(k)?'per':mk.pred.has(k)?'pred':mk.fert.has(k)?'fert':''].join(' ');
  const n=(by[k]||[]).length;
  const evk=(by[k]||[]).slice().sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  cells+=`<button class="${cls}" data-act="day" data-v="${k}" aria-label="${fmtD(k)}${n?', '+n+' événement(s)':''}"><span>${d.getDate()}</span><span class="evs">${evk.slice(0,3).map(o=>`<i>${esc((o.time?o.time+' ':'')+o.t)}</i>`).join('')}${n>3?`<i class="more">+${n-3}</i>`:''}</span><span class="dots">${'<i></i>'.repeat(Math.min(n,3))}</span></button>`}
 const list=(by[sel]||[]).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
 const month=ev.filter(o=>o.date.startsWith(calM)).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
 const wm=monday(sel),tasks=all('task'),sk=settings().skinWeek;
 const week=`<div class="card" style="margin-bottom:18px"><h2>Semaine du ${short(wm)} au ${short(addD(wm,6))} <small><button class="btn ghost sm" data-act="day" data-v="${addD(sel,-7)}" aria-label="Semaine précédente">‹</button><button class="btn ghost sm" data-act="day" data-v="${addD(sel,7)}" aria-label="Semaine suivante">›</button></small></h2><div class="scroll"><div class="meals">${[0,1,2,3,4,5,6].map(i=>{const dk=addD(wm,i);const evs=(by[dk]||[]).slice().sort((a,b)=>(a.time||'').localeCompare(b.time||''));const tk=tasks.filter(o=>o.date===dk).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));const cy=mk.per.has(dk)?'Règles':mk.pred.has(dk)?'Règles estimées':mk.fert.has(dk)?'Fenêtre fertile':'';return `<div class="day ${dk===t?'now':''} ${dk===sel?'sel':''}"><header><span>${JC[i]}</span><span class="mute">${parse(dk).getDate()}</span></header>${cy?`<span class="tag" style="align-self:flex-start">${cy}</span>`:''}${evs.map(o=>`<div class="wi">${o.time?`<small>${esc(o.time)}</small>`:''}${esc(o.t)}</div>`).join('')}${tk.map(o=>`<div class="wi ${o.done?'done':''}">${o.time?`<small>${esc(o.time)}</small>`:''}${esc(o.t)}</div>`).join('')}${!evs.length&&!tk.length?'<div class="wi" style="color:var(--mute)">Libre</div>':''}${sk[i]?`<div class="wi"><small>${esc(sk[i])}</small></div>`:''}</div>`}).join('')}</div></div></div>`;
 return head('Calendrier',cap(MOIS[m-1])+' '+y,navBtns('calm'))+
 `<div class="card" style="margin-bottom:18px"><div class="cal">${['L','M','M','J','V','S','D'].map(x=>`<div class="dn">${x}</div>`).join('')}${cells}</div>
 <div class="legend"><span style="--c:var(--acc)">Événement</span><span style="--c:var(--berry)">Règles</span><span style="--c:transparent;--b:2px dashed var(--berry2)">Règles estimées</span><span style="--c:#1f3a31">Fenêtre fertile</span></div></div>
 ${week}
 <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr))">
 <div class="card"><h2>${cap(fmtD(sel))}</h2>
  <form class="add" data-form="event"><input name="t" placeholder="Rendez-vous, anniversaire…" required autocomplete="off" style="flex-basis:100%"><input name="time" type="time" aria-label="Heure"><button class="btn">Ajouter</button></form>
  <ul class="list">${list.map(o=>`<li><span class="tag">${esc(o.time||'Journée')}</span><span class="t"><span>${esc(o.t)}</span></span>${X(o.id)}</li>`).join('')||'<li class="empty">Rien de prévu ce jour-là.</li>'}</ul></div>
 <div class="card"><h2>Temps forts du mois <small>${month.length}</small></h2>
  <ul class="list">${month.map(o=>`<li><span class="tag">${short(o.date)}</span><span class="t"><span>${esc(o.t)}</span>${o.time?`<small>${esc(o.time)}</small>`:''}</span></li>`).join('')||'<li class="empty">Aucun événement ce mois-ci.</li>'}</ul></div>
 </div>`;
}

function shopLists(){return [{id:'main',name:'Courses'},...all('slist').sort((a,b)=>a.c-b.c)]}
function vShop(){
 const lists=shopLists();if(!lists.some(l=>l.id===shopList))shopList='main';
 const items=all('shop').filter(o=>(o.list||'main')===shopList);
 const groups=SHOP_CATS.map(c=>[c,items.filter(o=>(o.cat||'Autre')===c).sort((a,b)=>a.done-b.done||a.c-b.c)]).filter(g=>g[1].length);
 const left=items.filter(o=>!o.done).length,done=items.length-left;
 const t=today();
 return head('Courses',left+' article'+(left>1?'s':'')+' à acheter')+
 `<div class="row" style="margin-bottom:14px">${lists.map(l=>{const n=all('shop').filter(o=>(o.list||'main')===l.id&&!o.done).length;return `<button class="pill ${l.id===shopList?'on':''}" data-act="slist" data-v="${esc(l.id)}">${esc(l.name)}${n?' · '+n:''}</button>`}).join('')}<button class="pill" data-act="newlist">+ Nouvelle liste</button>${shopList!=='main'?`<button class="btn ghost sm" data-act="dellist">Supprimer cette liste</button>`:''}</div>
 <div class="card" style="margin-bottom:18px"><form class="add" data-form="shop" style="margin:0"><input name="t" placeholder="Ex. : lait d'avoine, 2 avocats…" required autocomplete="off" style="flex-basis:220px"><select name="cat" aria-label="Rayon">${SHOP_CATS.map(c=>`<option>${c}</option>`).join('')}</select><button class="btn">Ajouter</button></form>${done?`<button class="btn ghost sm" data-act="clearshop" style="margin-top:12px">Retirer les ${done} articles cochés</button>`:''}</div>
 <div class="grid">${groups.map(([c,l])=>`<div class="card"><h2>${c} <small>${l.filter(o=>!o.done).length}</small></h2><ul class="list">${l.map(o=>`<li class="${o.done?'done':''}"><input type="checkbox" class="chk" data-act="tog" data-id="${esc(o.id)}" ${o.done?'checked':''} aria-label="Acheté"><span class="t"><span>${esc(o.t)}</span></span>${X(o.id)}</li>`).join('')}</ul></div>`).join('')||'<div class="card"><p class="empty">Cette liste est vide. Ajoute ce qu\'il te faut ci-dessus.</p></div>'}</div>
 <div class="row" style="justify-content:space-between;margin:30px 0 12px"><h2 style="font-size:26px">Repas de la semaine</h2><div class="row"><span class="mute">${short(mealW)} – ${short(addD(mealW,6))}</span>${navBtns('mealw','Cette semaine')}</div></div>
 <div class="scroll"><div class="meals">${[0,1,2,3,4,5,6].map(i=>{const dk=addD(mealW,i);return `<div class="day ${dk===t?'now':''}"><header><span>${JC[i]}</span><span class="mute">${parse(dk).getDate()}</span></header>${SLOTS.map(s=>{const o=S.get('meal-'+dk+'-'+s);if(!o&&(s==='Petit-déj'||s==='Collation'))return '';return `<button class="meal ${o?'':'emptym'}" data-act="meal" data-v="${dk}|${s}"><small>${s}</small><span>${o?esc(o.t):'À planifier'}</span></button>`}).join('')}<button class="btn ghost sm" data-act="meal" data-v="${dk}|">+ Repas</button></div>`}).join('')}</div></div>
 <p class="mute" style="font-size:14px">En planifiant un repas, tu peux envoyer ses ingrédients directement dans ta liste de courses.</p>`;
}

function vCare(){
 const st=settings(),d=careD,log=careDoc(d);
 const washes=all('care').filter(o=>o.wash?.length).map(o=>o.date).sort();
 const lastW=washes.filter(x=>x<=today()).pop();
 const prods=all('product').sort((a,b)=>a.c-b.c);
 const mon=monday(d);
 const top=head(cap(JOURS[parse(d).getDay()])+' '+parse(d).getDate()+' '+MOIS[parse(d).getMonth()],esc(st.skinWeek[wd(d)]||'Cheveux & peau'),`<div class="tabs"><button class="${careTab==='routine'?'on':''}" data-act="caretab" data-v="routine">Routine</button><button class="${careTab==='prod'?'on':''}" data-act="caretab" data-v="prod">Produits ${prods.length}</button></div>`);
 if(careTab==='prod'){
  const T=['Peau','Cheveux','Corps'];
  return top+`<div class="card" style="margin-bottom:18px"><form class="add" data-form="product" style="margin:0"><input name="t" placeholder="Nom du produit" required autocomplete="off" style="flex-basis:200px"><input name="n" placeholder="Note (actif, usage…)" autocomplete="off"><select name="type" aria-label="Type">${T.map(x=>`<option>${x}</option>`).join('')}</select><select name="st" aria-label="État"><option>En cours</option><option>Presque fini</option><option>À racheter</option><option>À tester</option></select><button class="btn">Ajouter</button></form></div>
  <div class="grid">${T.map(ty=>{const l=prods.filter(o=>o.type===ty);return `<div class="card"><h2>${ty} <small>${l.length}</small></h2><ul class="list">${l.map(o=>`<li><span class="t"><span>${esc(o.t)}</span>${o.n?`<small>${esc(o.n)}</small>`:''}</span><button class="pill ${o.st==='À racheter'||o.st==='Presque fini'?'on':''}" data-act="pst" data-id="${esc(o.id)}" style="min-height:34px;padding:4px 10px;font-size:13px">${esc(o.st)}</button>${X(o.id)}</li>`).join('')||'<li class="empty">Aucun produit.</li>'}</ul></div>`}).join('')}</div>
  <p class="mute" style="font-size:14px">Touche l'état d'un produit pour le changer. Dans tes routines, le bouton ⇄ te laisse choisir un produit de cette liste.</p>`;
 }
 return top+`<div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn ghost sm" data-act="renday">Renommer le ${JOURS[parse(d).getDay()]}</button>${navBtns('carew','Cette semaine')}</div>
 <div class="sw">${[0,1,2,3,4,5,6].map(i=>{const dk=addD(mon,i);return `<button class="${dk===d?'on':''}" data-act="cared" data-v="${dk}">${JC[i]}<small>${esc(st.skinWeek[i]||'')}</small></button>`}).join('')}</div>
 <div class="grid">
 ${st.routines.map((r,i)=>{const dn=log.done?.[r.id]||[];return `<div class="card"><h2><span><span class="dot" style="--c:${RCOL[i%6]}"></span>${esc(r.name)}</span><small>${dn.length}/${r.steps.length} <button class="btn ghost sm" data-act="editr" data-id="${esc(r.id)}">Modifier</button></small></h2>
  ${stepList(r,d)}
  <form class="addstep" data-form="step" data-id="${esc(r.id)}"><input name="t" placeholder="+ Ajouter une étape" autocomplete="off" required><button class="plus" aria-label="Ajouter">+</button></form></div>`}).join('')}
 <div class="card"><h2>Wash day <small>${lastW?(diff(lastW,today())===0?'fait aujourd\'hui':'dernier il y a '+diff(lastW,today())+' j'):''}</small></h2><p class="mute" style="margin:0 0 10px">Coche ce que tu as fait aux cheveux ce jour-là.</p><div class="row">${WASH.map(w=>`<button class="pill ${(log.wash||[]).includes(w)?'on':''}" data-act="wash" data-v="${esc(w)}">${esc(w)}</button>`).join('')}</div>
  <h3>Note du jour</h3><textarea data-act="carenote" placeholder="Réaction de la peau, nouveau produit testé…" style="min-height:80px">${esc(log.note||'')}</textarea>
  <button class="btn ghost sm" data-act="newr" style="margin-top:14px">+ Nouvelle routine</button></div>
 </div>`;
}

function noteHTML(o){
 if(o.html!=null&&window.DOMPurify)return DOMPurify.sanitize(o.html,{FORBID_TAGS:['style','form','input','button','textarea','select','img','iframe','svg','math','a'],FORBID_ATTR:['style','color','bgcolor']});
 return esc(o.body||'').replace(/\n/g,'<br>');
}
function vNotes(){
 const q=noteQ.toLowerCase();
 const ns=all('note').sort((a,b)=>(b.pin|0)-(a.pin|0)||b.u-a.u);
 const shown=ns.filter(o=>!q||((o.t||'')+' '+(o.body||'')).toLowerCase().includes(q));
 if(!noteId||!S.has(noteId))noteId=ns[0]?.id||null;
 const o=noteId&&S.get(noteId);
 const tb=[['h1','H1','Titre'],['h2','H2','Sous-titre'],['p','Aa','Texte normal'],'|',['bold','<b>B</b>','Gras'],['italic','<i>I</i>','Italique'],['underline','<u>U</u>','Souligné'],['strikeThrough','<s>S</s>','Barré'],'|',['insertUnorderedList','•','Liste à puces'],['insertOrderedList','1.','Liste numérotée'],['todo','☐','Liste à cocher'],['insertHorizontalRule','—','Séparateur'],['removeFormat','Tx','Effacer la mise en forme']];
 return head('Notes',ns.length+' page'+(ns.length>1?'s':''))+
 `<div class="nb"><div class="pages"><div class="row" style="justify-content:space-between"><h2 style="font-size:22px">Pages</h2><button class="plus" data-act="newnote" aria-label="Nouvelle page">+</button></div>
 <input id="noteq" type="search" placeholder="Rechercher…" value="${esc(noteQ)}" aria-label="Rechercher">
 ${shown.map(x=>`<button class="page ${x.id===noteId?'on':''}" data-act="opennote" data-id="${esc(x.id)}"><b><span style="all:unset">${x.pin?'★ ':''}${esc(x.t||'Sans titre')}</span><small>${short(key(new Date(x.u)))}</small></b><span>${esc((x.body||'').slice(0,80))||'&nbsp;'}</span></button>`).join('')||'<p class="empty">Aucune page.</p>'}</div>
 <div>${o?`<div class="tools" role="toolbar" aria-label="Mise en forme">${tb.map(b=>b==='|'?'<span class="sep"></span>':`<button data-fmt="${b[0]}" title="${b[2]}" aria-label="${b[2]}">${b[1]}</button>`).join('')}<span class="sep"></span><button data-act="pin" title="Épingler en haut" aria-label="Épingler">${o.pin?'★':'☆'}</button><button data-act="delnote" title="Supprimer la page" aria-label="Supprimer la page">×</button></div>
 <div class="paper"><input class="ttl" id="nttl" value="${esc(o.t||'')}" placeholder="Titre de la page" aria-label="Titre"><div class="ed" id="ned" contenteditable="true" data-ph="Écris ici : idées, listes, objectifs…">${noteHTML(o)}</div></div>`
 :'<div class="paper"><p class="empty">Crée ta première page avec le bouton +.</p></div>'}</div></div>`;
}

function lineChart(y,m,out,bills){
 const n=new Date(y,m,0).getDate(),daily=Array(n).fill(0);
 out.forEach(o=>daily[+o.date.slice(8)-1]+=o.amt);bills.forEach(o=>daily[Math.min(n,o.due)-1]+=o.amt);
 const t=today(),ym=y+'-'+pad(m),last=t.slice(0,7)===ym?+t.slice(8):t.slice(0,7)>ym?n:0;
 const cum=[];daily.reduce((a,v,i)=>(cum[i]=a+v),0);
 const W=640,H=220,L=46,R=12,T=16,B=26,max=Math.max(...cum.slice(0,Math.max(last,1)),1)*1.15;
 const X=i=>L+(W-L-R)*i/(n-1),Y=v=>T+(H-T-B)*(1-v/max);
 const pts=cum.slice(0,Math.max(last,1)).map((v,i)=>[X(i),Y(v)]);
 let d='M'+pts[0].join(' ');for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]],cx=(a[0]+b[0])/2;d+=` C${cx} ${a[1]} ${cx} ${b[1]} ${b[0]} ${b[1]}`}
 const lp=pts[pts.length-1];const ticks=[0,.5,1].map(f=>max/1.15*f);
 if(!last)return '<p class="empty">Ce mois n\'a pas encore commencé.</p>';
 return `<svg class="line" viewBox="0 0 ${W} ${H}" role="img" aria-label="Dépenses cumulées : ${eur(cum[last-1])} au ${last}"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c58fb6" stop-opacity=".45"/><stop offset="1" stop-color="#c58fb6" stop-opacity="0"/></linearGradient></defs>
 ${ticks.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#ffffff12"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end">${Math.round(v)}€</text>`).join('')}
 ${[1,8,15,22,n].map(i=>`<text x="${X(i-1)}" y="${H-6}" text-anchor="middle">${i}</text>`).join('')}
 <path d="${d} L${lp[0]} ${H-B} L${L} ${H-B}Z" fill="url(#lg)"/><path d="${d}" fill="none" stroke="#e7b8d4" stroke-width="2.5"/>
 <line x1="${lp[0]}" x2="${lp[0]}" y1="${lp[1]}" y2="${H-B}" stroke="#e7b8d4" stroke-dasharray="3 4"/><circle cx="${lp[0]}" cy="${lp[1]}" r="7" fill="#f6c6de" stroke="#0e0c0f" stroke-width="3"/>
 <g transform="translate(${Math.min(lp[0]-60,W-R-120)},${Math.max(lp[1]-62,2)})"><rect width="120" height="44" rx="10" fill="#1a1519" stroke="#2f262d"/><text x="12" y="17">${last} ${MC[m-1]}</text><text x="12" y="35" style="fill:#f4eef2;font-size:14px;font-weight:500">${eur(cum[last-1])}</text></g></svg>`;
}
function vMoney(){
 const st=settings();const [y,m]=moneyM.split('-').map(Number);
 const txs=all('tx').filter(o=>o.date.startsWith(moneyM)).sort((a,b)=>b.date.localeCompare(a.date)||b.u-a.u);
 const out=txs.filter(o=>o.type==='out'),inc=txs.filter(o=>o.type==='in');
 const bills=all('bill').sort((a,b)=>a.due-b.due);
 const bt=bills.reduce((a,o)=>a+o.amt,0),bp=bills.filter(o=>o.paid?.[moneyM]);
 const so=out.reduce((a,o)=>a+o.amt,0)+bt,si=inc.reduce((a,o)=>a+o.amt,0);
 const catMap={};out.forEach(o=>catMap[o.cat]=(catMap[o.cat]||0)+o.amt);bills.forEach(o=>catMap[o.cat]=(catMap[o.cat]||0)+o.amt);
 const byCat=Object.entries(catMap).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
 const max=byCat[0]?.[1]||1;
 const srcMap={};inc.forEach(o=>{const s=o.t||o.cat;srcMap[s]=(srcMap[s]||0)+o.amt});
 const left=si>0?si-so:st.budget-so;
 const days=new Date(y,m,0).getDate();const wks=[0,0,0,0,0];out.forEach(o=>{wks[Math.min(4,Math.floor((+o.date.slice(8)-1)/7))]+=o.amt});const wmax=Math.max(...wks,1);
 const cats=txType==='in'?IN_CATS:OUT_CATS;if(!cats.includes(txCat))txCat=cats[0];
 return head('Argent',cap(MOIS[m-1])+' '+y,navBtns('mon','Ce mois'))+
 `<div class="card hero" style="margin-bottom:18px;display:grid;gap:22px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));align-items:center">
  <div><p style="margin:0 0 6px">${si>0?'Reste ce mois':'Reste du budget'}</p><div class="big" style="color:${left<0?'#ffb08f':'#fff'}">${eur(left)}</div><p style="margin:10px 0 0;color:#f8cfe0">${si>0?'Revenus '+eur(si)+' − dépensé '+eur(so):'Budget '+eur(st.budget)+' − dépensé '+eur(so)}</p><button class="btn sm" style="background:#ffffff26;margin-top:10px" data-act="budget">Modifier le budget</button></div>
  <div><div class="kpis" style="margin-bottom:14px">${Object.entries(srcMap).map(([s,v])=>`<div class="src"><span>${esc(s)}</span><b>${eur(v)}</b></div>`).join('')}<div class="src"><span>Factures</span><b>${eur(bt)}</b></div><div class="src"><span>Dépenses</span><b>${eur(so-bt)}</b></div></div>
  ${byCat.length?`<div class="stack">${byCat.map(([c,v])=>`<i style="width:${v/so*100}%;background:${catC(c)}" title="${esc(c)}"></i>`).join('')}</div>
  <div class="row" style="margin-top:10px;font-size:13px;gap:12px">${byCat.slice(0,6).map(([c,v])=>`<span><span class="dot" style="--c:${catC(c)};margin-right:5px;width:8px;height:8px"></span>${esc(c)} ${eur(v)}</span>`).join('')}</div>`:''}</div>
 </div>
 <div class="grid">
 <div class="card"><h2>${txType==='in'?'Revenu':'Dépense'} <div class="tabs"><button class="${txType==='out'?'on':''}" data-act="txtype" data-v="out">Dépense</button><button class="${txType==='in'?'on':''}" data-act="txtype" data-v="in">Revenu</button></div></h2>
  <form class="add" data-form="tx"><input name="amt" type="number" step="0.01" min="0" inputmode="decimal" placeholder="0,00 €" required><input name="date" type="date" value="${moneyM===today().slice(0,7)?today():moneyM+'-01'}" aria-label="Date"><input name="t" placeholder="${txType==='in'?'Source (ex. : salaire)':'Pour quoi ? (facultatif)'}" autocomplete="off" style="flex-basis:100%">
  <div class="row" style="flex-basis:100%">${cats.map(c=>`<button type="button" class="pill ${c===txCat?'on':''}" data-act="txcat" data-v="${esc(c)}"><i style="--c:${txType==='in'?'var(--ok)':catC(c)}"></i>${esc(c)}</button>`).join('')}</div>
  <button class="btn" style="flex-basis:100%">Ajouter ${txType==='in'?'le revenu':'la dépense'}</button></form></div>
 <div class="card"><h2>Factures du mois <small>${bp.length}/${bills.length} payées · ${eur(bt)}</small></h2>
  <ul class="list">${bills.map(o=>{const p=!!o.paid?.[moneyM];return `<li class="${p?'done':''}"><input type="checkbox" class="chk" data-act="paid" data-id="${esc(o.id)}" ${p?'checked':''} aria-label="Payée"><span class="t"><span>${esc(o.t)}</span><small><span class="dot" style="--c:${catC(o.cat)};width:7px;height:7px;margin-right:4px"></span>${esc(o.cat)} · le ${o.due} du mois</small></span><span class="amt">${eur(o.amt)}</span>${X(o.id)}</li>`}).join('')||'<li class="empty">Ajoute ton loyer, tes abonnements, ton forfait… Ils reviennent chaque mois.</li>'}</ul>
  <form class="add" data-form="bill" style="margin:14px 0 0"><input name="t" placeholder="Loyer, Netflix, forfait…" required autocomplete="off" style="flex-basis:100%"><input name="amt" type="number" step="0.01" min="0" inputmode="decimal" placeholder="Montant €" required><input name="due" type="number" min="1" max="31" placeholder="Jour" required aria-label="Jour d'échéance"><select name="cat" aria-label="Catégorie">${OUT_CATS.map(c=>`<option ${c==='Factures & abonnements'?'selected':''}>${c}</option>`).join('')}</select><button class="plus" aria-label="Ajouter">+</button></form></div>
 <div class="col"><div class="card"><h2>Où va l'argent</h2>${byCat.map(([c,v])=>`<div style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><span><span class="dot" style="--c:${catC(c)}"></span>${esc(c)}</span><b>${eur(v)}</b></div><div class="bar"><i style="width:${v/max*100}%;background:${catC(c)}"></i></div></div>`).join('')||'<p class="empty">Pas encore de dépenses ce mois-ci.</p>'}</div>
 <div class="card"><h2>Dépenses par semaine <small>hors factures</small></h2><div class="wk" style="grid-template-columns:repeat(${Math.ceil(days/7)},minmax(0,1fr))">${wks.slice(0,Math.ceil(days/7)).map((v,i)=>`<div><b style="color:var(--ink)">${v?eur(v):''}</b><i style="height:${v/wmax*75}%"></i>Sem. ${i+1}</div>`).join('')}</div></div></div>
 <div class="card" style="grid-column:1/-1"><h2>Évolution du mois <small>dépenses cumulées, factures comprises</small></h2>${lineChart(y,m,out,bills)}</div>
 <div class="card" style="grid-column:1/-1"><h2>Mouvements <small>${txs.length}</small></h2><ul class="list">${txs.map(o=>`<li><span class="tag">${short(o.date)}</span><span class="t"><span>${esc(o.t||o.cat)}</span><small>${esc(o.cat)}</small></span><span class="amt ${o.type}">${o.type==='in'?'+':'−'}${eur(o.amt)}</span>${X(o.id)}</li>`).join('')||'<li class="empty">Aucun mouvement.</li>'}</ul></div>
 </div>`;
}

function vCycle(){
 const c=cycleInfo(),t=today(),d=cycD,log=S.get('cyc-'+d)||{flow:0,sym:[]};
 const R=90,C=2*Math.PI*R;
 let ring='';
 if(c.last){const cl=Math.max(c.cl,c.dayN);const arc=(a,b,col)=>`<circle cx="120" cy="120" r="${R}" fill="none" stroke="${col}" stroke-width="22" stroke-dasharray="${(b-a)/cl*C} ${C}" stroke-dashoffset="${-a/cl*C}" transform="rotate(-90 120 120)"/>`;
  const ov=c.ov;const ang=((c.dayN-.5)/cl)*2*Math.PI-Math.PI/2;
  ring=`<svg class="ring" viewBox="0 0 240 240" role="img" aria-label="Jour ${c.dayN} du cycle">${arc(0,cl,'var(--blush)')}${arc(0,c.pl,'#d77fae')}${arc(ov-6,ov+1,'#6fbf9c')}<circle cx="${120+R*Math.cos(ang)}" cy="${120+R*Math.sin(ang)}" r="14" fill="var(--acc)" stroke="var(--panel)" stroke-width="4"/><text x="120" y="118" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="48" fill="currentColor">J${c.dayN}</text><text x="120" y="146" text-anchor="middle" font-size="14" fill="currentColor" opacity=".7">sur ~${c.cl} jours</text></svg>`}
 const hist=c.starts.slice(-histN).reverse();
 const cnt={};all('cyc').forEach(o=>(o.sym||[]).forEach(x=>{if(SYMALL.includes(x))cnt[x]=(cnt[x]||0)+1}));const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,8),tmax=top[0]?.[1]||1;
 return head('Suivi du cycle',c.last?c.phase:'Commence par noter le premier jour de tes règles')+
 `<div class="grid">
 <div class="card" style="text-align:center">${ring||'<p class="empty" style="padding:40px 0">Sélectionne un jour ci-contre et indique ton flux pour démarrer le suivi.</p>'}
  ${c.last?`<p style="margin:12px 0 0"><b>${c.phase}</b> · ${PHASE_TXT[c.phase]}</p><div class="kpis" style="margin-top:16px;text-align:left"><div class="kpi"><span class="mute">Prochaines règles</span><b style="font-size:22px">${parse(c.next).getDate()} ${MOIS[parse(c.next).getMonth()]}</b></div><div class="kpi"><span class="mute">Ovulation estimée</span><b style="font-size:22px">${(()=>{const o=addD(c.last,c.ov-1);return parse(o).getDate()+' '+MOIS[parse(o).getMonth()]})()}</b></div></div>`:''}
 </div>
 <div class="card"><h2>${d===t?'Aujourd\'hui':cap(fmtD(d))} <small><button class="btn ghost sm" data-act="cycd" data-v="-1" aria-label="Jour précédent">‹</button><button class="btn ghost sm" data-act="cycd" data-v="1" aria-label="Jour suivant">›</button></small></h2>
  <input type="date" id="cycdate" value="${d}" max="${t}" aria-label="Choisir le jour" style="margin-bottom:14px">
  <p style="margin:0 0 8px;font-weight:700">Règles</p><div class="row">${FLOWS.map((f,i)=>`<button class="pill ${(log.flow|0)===i?'on':''}" data-act="flow" data-v="${i}">${f}</button>`).join('')}</div>
  <p style="margin:16px 0 8px;font-weight:700">Spotting</p><div class="row">${['Aucun','Rouge','Marron'].map(f=>`<button class="pill ${(log.spot||'Aucun')===f?'on':''}" data-act="spot" data-v="${f}">${f}</button>`).join('')}</div>
  ${SYMG.map(([g,l],gi)=>{const extra=gi===3?(log.sym||[]).filter(x=>!SYMALL.includes(x)):[];return `<p style="margin:16px 0 8px;font-weight:700">${g}</p><div class="row">${[...l,...extra].map(s=>`<button class="pill ${(log.sym||[]).includes(s)?'on':''}" data-act="sym" data-v="${esc(s)}">${esc(s)}</button>`).join('')}</div>`}).join('')}
 </div>
 <div class="card"><h2>Mes cycles</h2>
  <div class="kpis"><div class="kpi"><span class="mute">Durée moyenne</span><b>${c.cl} j</b></div><div class="kpi"><span class="mute">Règles</span><b>${c.pl} j</b></div></div>
  <div style="margin-top:14px">${hist.map((s,i)=>{const nx=c.starts[c.starts.length-i];const len=nx?diff(s,nx):c.dayN;let pl=0;while(c.set.has(addD(s,pl))||c.set.has(addD(s,pl+1)))pl++;pl=Math.max(pl,1);return `<div style="margin-bottom:10px"><div class="row" style="justify-content:space-between;font-size:14px"><span>${parse(s).getDate()} ${MC[parse(s).getMonth()]} ${parse(s).getFullYear()}</span><b>${nx?len+' j':'en cours · J'+len}</b></div><div class="bar" style="height:12px;background:var(--blush)"><i style="width:${Math.min(100,len/45*100)}%;background:linear-gradient(90deg,#d77fae ${pl/len*100}%,#e98fb3 ${pl/len*100}%)"></i></div></div>`}).join('')||'<p class="empty">Ton historique apparaîtra ici.</p>'}
  ${c.starts.length>histN?`<button class="btn ghost sm" data-act="histmore">Voir plus de cycles</button>`:''}</div>
  <p class="mute" style="font-size:13px;margin:14px 0 0">${c.starts.length} cycle${c.starts.length>1?'s':''} enregistré${c.starts.length>1?'s':''}. Les cycles de plus de 50 jours ne comptent pas dans la moyenne. Durée par défaut : <button class="btn ghost sm" data-act="cycset">${settings().cycleLen} j / ${settings().periodLen} j</button>. Ce sont des estimations, pas un moyen de contraception.</p>
 </div>
 <div class="card"><h2>Ce que tu ressens le plus</h2>${top.map(([x,n])=>`<div style="margin-bottom:10px"><div class="row" style="justify-content:space-between;font-size:15px"><span>${esc(x)}</span><b>${n} j</b></div><div class="bar"><i style="width:${n/tmax*100}%;background:#e98fb3"></i></div></div>`).join('')||'<p class="empty">Tes symptômes les plus fréquents apparaîtront ici.</p>'}</div>
 <div class="card"><h2>Importer depuis Clue</h2><p style="margin:0 0 12px">Choisis les fichiers <b>measurements.json</b> et <b>profile.json</b> de ton export Clue. Tout est enregistré dans ta base privée, et réimporter ne crée pas de doublon.</p>
  <label class="btn" style="cursor:pointer">Choisir les fichiers<input type="file" id="clue" accept=".json,application/json" multiple style="position:absolute;opacity:0;width:1px;height:1px"></label>
  <p class="mute" id="clueres" style="font-size:14px;margin:10px 0 0">${all('cyc').some(o=>o.src==='clue')?all('cyc').filter(o=>o.src==='clue').length+' jours déjà importés depuis Clue.':''}</p></div>
 </div>`;
}

const RENDER={aujourdhui:vToday,calendrier:vCal,courses:vShop,soins:vCare,notes:vNotes,argent:vMoney,cycle:vCycle};
let deferred=false;
function editing(){const a=document.activeElement;return a&&$('#main').contains(a)&&(a.isContentEditable||(a.matches('textarea,input:not([type=checkbox]):not([type=date]),select')&&a.value))}
function render(soft){
 if(!ready)return;
 if(soft&&editing()){deferred=true;return}
 deferred=false;
 $('#nav').innerHTML=navHTML();
 $('#main').innerHTML=RENDER[view]()+'<p class="foot">Dis-moi ce que tu veux ajouter ou changer, on affine au fur et à mesure.</p>';
 decorate();
}
document.addEventListener('focusout',()=>setTimeout(()=>{if(deferred&&!editing())render()},0));
function route(){if(!ready)return;saveNote();const h=location.hash.slice(1);view=RENDER[h]?h:'aujourdhui';render();scrollTo(0,0)}
addEventListener('hashchange',route);

/* ---------- dialogs ---------- */
const dlg=$('#dlg');
function openDlg(html,onSubmit){dlg.innerHTML='<form>'+html+'</form>';if(!dlg.open)dlg.showModal();const f=dlg.querySelector('form');f.onsubmit=e=>{e.preventDefault();const v=e.submitter?.value;if(v==='cancel'){dlg.close();return}onSubmit(new FormData(f),v);dlg.close()};const i=f.querySelector('input:not([type=hidden]),textarea');i&&i.focus()}
const dlgBtns=delLbl=>`<div class="row" style="justify-content:space-between;margin-top:14px">${delLbl?`<button class="btn ghost" value="delete" formnovalidate>${delLbl}</button>`:'<span></span>'}<span class="row"><button class="btn ghost" value="cancel" formnovalidate>Annuler</button><button class="btn" value="save">Enregistrer</button></span></div>`;
function routineDlg(r){
 const st=settings();const isNew=!r;r=r||{id:uid(),name:'',steps:[]};
 openDlg(`<h2 style="margin-bottom:14px">${isNew?'Nouvelle routine':'Modifier la routine'}</h2><label>Nom<input name="name" placeholder="Ex. : Wash day" value="${esc(r.name)}" required></label><label>Étapes, une par ligne. Ajoute une note après « | ».<textarea name="steps" style="min-height:200px" placeholder="Sérum vitamine C | le matin seulement">${esc(r.steps.map(s=>{s=stepT(s);return s.t+(s.n?' | '+s.n:'')}).join('\n'))}</textarea></label>${dlgBtns(isNew?'':'Supprimer la routine')}`,
 (fd,v)=>{let rs=st.routines.slice();if(v==='delete')rs=rs.filter(x=>x.id!==r.id);else{const nr={id:r.id,name:fd.get('name').trim(),steps:fd.get('steps').split('\n').map(s=>s.trim()).filter(Boolean).map(s=>{const[t,...n]=s.split('|');return{t:t.trim(),n:n.join('|').trim()}})};rs=isNew?[...rs,nr]:rs.map(x=>x.id===r.id?nr:x)}setSettings({routines:rs})});
}
function listDlg(field,title){
 const st=settings();
 openDlg(`<h2 style="margin-bottom:14px">${title}</h2><label>Un élément par ligne<textarea name="l" style="min-height:220px">${esc(st[field].join('\n'))}</textarea></label>${dlgBtns()}`,fd=>setSettings({[field]:fd.get('l').split('\n').map(s=>s.trim()).filter(Boolean)}));
}
function textDlg(title,label,val,cb,del){openDlg(`<h2 style="margin-bottom:14px">${title}</h2><label>${label}<input name="v" value="${esc(val)}" autocomplete="off"></label>${dlgBtns(del)}`,cb)}
function numDlg(title,fields,cb){openDlg(`<h2 style="margin-bottom:14px">${title}</h2>${fields.map(f=>`<label>${f.l}<input name="${f.n}" type="number" step="${f.s||1}" min="0" value="${f.v}" required></label>`).join('')}${dlgBtns()}`,cb)}
function mealDlg(dk,slot){
 const o=slot&&S.get('meal-'+dk+'-'+slot);
 openDlg(`<h2 style="margin-bottom:14px">${cap(fmtD(dk))}</h2><label>Repas<select name="slot">${SLOTS.map(s=>`<option ${s===(slot||'Déjeuner')?'selected':''}>${s}</option>`).join('')}</select></label><label>Au menu<input name="t" value="${esc(o?.t||'')}" placeholder="Curry de tofu, sarrasin et salade" autocomplete="off"></label><label>Ingrédients à ajouter aux courses, un par ligne (facultatif)<textarea name="ing" style="min-height:90px" placeholder="Tofu&#10;Lait de coco"></textarea></label>${dlgBtns(o?'Retirer le repas':'')}`,
 (fd,v)=>{const s=fd.get('slot'),id='meal-'+dk+'-'+s;if(v==='delete'){del('meal-'+dk+'-'+slot);return}
  const t=fd.get('t').trim();if(o&&(slot!==s||!t))del(o.id);if(t)put({id,k:'meal',date:dk,slot:s,t});
  const ing=fd.get('ing').split('\n').map(x=>x.trim()).filter(Boolean);ing.forEach((x,i)=>put({id:uid()+i,k:'shop',t:x,cat:'Autre',list:'main',done:false,c:Date.now()+i},true));if(ing.length){render();toast(ing.length+' ingrédient(s) ajouté(s) aux courses')}});
}
function swapDlg(rid,j){
 const st=settings(),r=st.routines.find(x=>x.id===rid),s=stepT(r.steps[j]);const prods=all('product');
 openDlg(`<h2 style="margin-bottom:14px">Changer « ${esc(s.t)} »</h2>${prods.length?`<label>Choisir dans mes produits<select name="p"><option value="">—</option>${prods.map(p=>`<option value="${esc(p.id)}">${esc(p.t)} (${esc(p.type)})</option>`).join('')}</select></label>`:''}<label>Ou écrire<input name="t" value="${esc(s.t)}" autocomplete="off"></label><label>Note<input name="n" value="${esc(s.n)}" autocomplete="off"></label>${dlgBtns('Retirer l\'étape')}`,
 (fd,v)=>{const steps=r.steps.map(stepT);if(v==='delete')steps.splice(j,1);else{const p=fd.get('p')&&S.get(fd.get('p'));const n=(fd.get('n')||'').trim();steps[j]={t:p?p.t:(fd.get('t')||'').trim()||s.t,n:p&&!n?p.n||'':n}}setSettings({routines:st.routines.map(x=>x.id===rid?{...x,steps}:x)})});
}

/* ---------- notes editor ---------- */
let saveT=null;
function saveNote(){clearTimeout(saveT);const o=noteId&&S.get(noteId),ed=$('#ned'),tt=$('#nttl');if(!o||!ed||!tt)return;const html=ed.innerHTML,body=ed.innerText.trim(),t=tt.value;if(html===o.html&&t===o.t)return;put({...o,html,body,t},true)}
document.addEventListener('mousedown',e=>{if(e.target.closest('[data-fmt]'))e.preventDefault()});
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-fmt]');if(!f)return;const c=f.dataset.fmt,ed=$('#ned');if(!ed)return;if(!ed.contains(document.getSelection().anchorNode))ed.focus();
 if(['h1','h2','p'].includes(c))document.execCommand('formatBlock',false,c);
 else if(c==='todo')document.execCommand('insertHTML',false,'<ul class="todo"><li>&#8203;</li></ul>');
 else document.execCommand(c,false,null);
 saveNote();
});
document.addEventListener('click',e=>{const li=e.target.closest('.ed ul.todo li');if(li&&e.clientX-li.getBoundingClientRect().left<28){li.classList.toggle('ok');saveNote()}});

/* ---------- events ---------- */
document.addEventListener('submit',e=>{
 const f=e.target.closest('form[data-form]');if(!f)return;e.preventDefault();
 const fd=new FormData(f),k=f.dataset.form,t=(fd.get('t')||'').trim();
 document.activeElement?.blur();
 const base={id:uid(),c:Date.now()};
 if(k==='task'&&t)put({...base,k:'task',t,date:dayK,time:fd.get('time')||'',done:false});
 if(k==='rem'&&t)put({...base,k:'rem',t,done:false});
 if(k==='event'&&t)put({...base,k:'event',t,date:sel,time:fd.get('time')||''});
 if(k==='shop'&&t){put({...base,k:'shop',t,cat:fd.get('cat'),list:shopList,done:false});const s=$('form[data-form=shop] select');if(s)s.value=fd.get('cat');$('form[data-form=shop] input')?.focus()}
 if(k==='product'&&t)put({...base,k:'product',t,n:(fd.get('n')||'').trim(),type:fd.get('type'),st:fd.get('st')});
 if(k==='step'&&t){const st=settings();setSettings({routines:st.routines.map(r=>r.id===f.dataset.id?{...r,steps:[...r.steps.map(stepT),{t,n:''}]}:r)})}
 if(k==='bill'&&t){const amt=parseFloat(fd.get('amt'));if(amt>0)put({...base,k:'bill',t,amt,due:Math.min(31,Math.max(1,+fd.get('due')||1)),cat:fd.get('cat'),paid:{}})}
 if(k==='tx'){const amt=parseFloat(fd.get('amt'));if(amt>0){put({...base,k:'tx',amt,t,cat:txCat,type:txType,date:fd.get('date')||today()});toast('Ajouté')}}
});
const shift=(ym,n)=>{const[y,m]=ym.split('-').map(Number);return key(new Date(y,m-1+n,1)).slice(0,7)};
const toggleIn=(arr,v)=>{const s=new Set(arr||[]);s.has(v)?s.delete(v):s.add(v);return [...s]};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.dataset.act==='carenote')return;const a=b.dataset.act,id=b.dataset.id,v=b.dataset.v;
 const o=id&&S.get(id);
 const act={
  tog:()=>o&&put({...o,done:b.checked}),
  del:()=>{if(o){del(id);toast('Supprimé')}},
  move:()=>o&&put({...o,date:today()}),
  dayk:()=>{dayK=v;render()},
  dayw:()=>{dayK=+v===0?today():addD(dayK,7*v);render()},
  daytag:()=>{const d=dayDoc(dayK);textDlg('Nommer la journée','Ex. : Journée bureau, télétravail, repos…',d.tag||'',fd=>put({...dayDoc(dayK),tag:fd.get('v').trim()}))},
  mood:()=>{const d=dayDoc(dayK);put({...d,mood:+v===d.mood?null:+v})},
  energy:()=>{const d=dayDoc(dayK);put({...d,energy:+v===d.energy?null:+v})},
  water:()=>{const d=dayDoc(dayK);put({...d,water:+v===d.water?+v-1:+v})},
  trk:()=>{const d=dayDoc(dayK);put({...d,trk:toggleIn(d.trk,+v)})},
  hab:()=>{const d=dayDoc(dayK);put({...d,hab:toggleIn(d.hab,+v)})},
  editlist:()=>listDlg(v,v==='trackers'?'Mes trackers':'Mes habitudes'),
  day:()=>{sel=v;if(v.slice(0,7)!==calM)calM=v.slice(0,7);render()},
  calm:()=>{if(+v===0){sel=today();calM=sel.slice(0,7)}else calM=shift(calM,+v);render()},
  slist:()=>{shopList=v;render()},
  newlist:()=>textDlg('Nouvelle liste','Nom de la liste (ex. : Pharmacie, Maison)','',fd=>{const n=fd.get('v').trim();if(n){const id=uid();shopList=id;put({id,k:'slist',name:n,c:Date.now()})}}),
  dellist:()=>{const l=S.get(shopList);textDlg('Supprimer « '+esc(l?.name||'')+' » ?','Tape « oui » pour supprimer la liste et ses articles','',fd=>{if(/^oui$/i.test(fd.get('v').trim())){const lid=shopList;shopList='main';all('shop').filter(x=>x.list===lid).forEach(x=>del(x.id));del(lid)}})},
  clearshop:()=>all('shop').filter(x=>x.done&&(x.list||'main')===shopList).forEach(x=>del(x.id)),
  mealw:()=>{mealW=+v===0?monday(today()):addD(mealW,7*v);render()},
  meal:()=>{const[dk,s]=v.split('|');mealDlg(dk,s)},
  caretab:()=>{careTab=v;render()},
  cared:()=>{careD=v;render()},
  carew:()=>{careD=+v===0?today():addD(careD,7*v);render()},
  renday:()=>{const st=settings(),i=wd(careD);textDlg('Renommer le '+JOURS[parse(careD).getDay()],'Ex. : Exfoliation, Rétinol, Récupération · wash day',st.skinWeek[i]||'',fd=>{const w=st.skinWeek.slice();w[i]=fd.get('v').trim();setSettings({skinWeek:w})})},
  step:()=>{const dk=b.dataset.d,l=careDoc(dk);const dn={...l.done};const s=new Set(dn[id]||[]);b.checked?s.add(+v):s.delete(+v);dn[id]=[...s];put({...l,done:dn})},
  swap:()=>swapDlg(id,+v),
  wash:()=>{const l=careDoc(careD);put({...l,wash:toggleIn(l.wash,v)})},
  editr:()=>routineDlg(settings().routines.find(r=>r.id===id)),
  newr:()=>routineDlg(null),
  pst:()=>{const L=['En cours','Presque fini','À racheter','À tester'];put({...o,st:L[(L.indexOf(o.st)+1)%L.length]})},
  newnote:()=>{saveNote();const id=uid();noteId=id;noteQ='';put({id,k:'note',t:'',html:'',body:'',pin:false,c:Date.now()});$('#nttl')?.focus()},
  opennote:()=>{saveNote();noteId=id;render()},
  pin:()=>{saveNote();const n=S.get(noteId);n&&put({...n,pin:!n.pin})},
  delnote:()=>{const n=S.get(noteId);if(!n)return;textDlg('Supprimer cette page ?','Tape « oui » pour confirmer','',fd=>{if(/^oui$/i.test(fd.get('v').trim())){noteId=null;del(n.id);toast('Page supprimée')}})},
  mon:()=>{moneyM=+v===0?today().slice(0,7):shift(moneyM,+v);render()},
  txtype:()=>{txType=v;txCat=(v==='in'?IN_CATS:OUT_CATS)[0];render()},
  txcat:()=>{txCat=v;b.parentNode.querySelectorAll('.pill').forEach(x=>x.classList.toggle('on',x===b))},
  paid:()=>o&&put({...o,paid:{...(o.paid||{}),[moneyM]:b.checked}}),
  budget:()=>numDlg('Budget mensuel',[{l:'Montant (€)',n:'b',v:settings().budget,s:'0.01'}],fd=>setSettings({budget:parseFloat(fd.get('b'))||0})),
  acct:()=>acctDlg(),
  histmore:()=>{histN+=12;render()},
  spot:()=>{const l=S.get('cyc-'+cycD)||{id:'cyc-'+cycD,k:'cyc',date:cycD,flow:0,sym:[]};put({...l,spot:v==='Aucun'?'':v})},
  cycd:()=>{const n=addD(cycD,+v);if(n<=today()){cycD=n;render()}},
  flow:()=>{const l=S.get('cyc-'+cycD)||{id:'cyc-'+cycD,k:'cyc',date:cycD,flow:0,sym:[]};put({...l,flow:+v})},
  sym:()=>{const l=S.get('cyc-'+cycD)||{id:'cyc-'+cycD,k:'cyc',date:cycD,flow:0,sym:[]};put({...l,sym:toggleIn(l.sym,v)})},
  cycset:()=>numDlg('Cycle par défaut',[{l:'Durée du cycle (jours)',n:'c',v:settings().cycleLen},{l:'Durée des règles (jours)',n:'p',v:settings().periodLen}],fd=>setSettings({cycleLen:+fd.get('c')||28,periodLen:+fd.get('p')||5}))
 };
 act[a]?.();
});
document.addEventListener('input',e=>{
 if(e.target.id==='noteq'){noteQ=e.target.value;const pos=e.target.selectionStart;$('#main').innerHTML=RENDER.notes();const i=$('#noteq');i.focus();i.setSelectionRange(pos,pos)}
 if(e.target.id==='ned'||e.target.id==='nttl'){clearTimeout(saveT);saveT=setTimeout(saveNote,700)}
});
async function importClue(files){
 const res=$('#clueres');let meas=null,prof=null;
 for(const f of files){try{const j=JSON.parse(await f.text());if(Array.isArray(j)&&j.some(x=>x&&x.type&&x.date))meas=j;else if(j?.profileData)prof=j.profileData}catch(e){}}
 if(!meas&&!prof){res.textContent='Je n\'ai pas reconnu ces fichiers. Choisis measurements.json (et profile.json).';return}
 const days={};
 (meas||[]).forEach(x=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(x.date||''))return;const d=days[x.date]=days[x.date]||{flow:0,spot:'',sym:new Set()};const vals=(Array.isArray(x.value)?x.value:[x.value]).map(v=>v?.option).filter(Boolean);const map=CLUE[x.type];
  vals.forEach(o=>{if(x.type==='period')d.flow=Math.max(d.flow,map[o]||2);else if(x.type==='spotting')d.spot=map[o]||human(o);else d.sym.add(map?.[o]||(human(x.type)+' : '+String(o).replace(/_/g,' ')))})});
 let n=0;const ks=Object.keys(days);
 ks.forEach((k,i)=>{const d=days[k],id='cyc-'+k,o=S.get(id)||{id,k:'cyc',date:k,flow:0,sym:[]};put({...o,flow:Math.max(o.flow|0,d.flow),spot:d.spot||o.spot||'',sym:[...new Set([...(o.sym||[]),...d.sym])],src:'clue'},true);n++});
 if(prof&&(prof.cycle_length||prof.period_length))setSettings({cycleLen:+prof.cycle_length||settings().cycleLen,periodLen:+prof.period_length||settings().periodLen});
 render();toast(n+' jours importés');
 const r=$('#clueres');if(r)r.textContent=n+' jours importés'+(prof?', et ta durée de cycle ('+prof.cycle_length+' j) et de règles ('+prof.period_length+' j).':'.');
}
document.addEventListener('change',e=>{
 if(e.target.id==='clue'&&e.target.files.length)importClue([...e.target.files]);
 if(e.target.id==='cycdate'&&e.target.value){cycD=e.target.value>today()?today():e.target.value;render()}
 if(e.target.dataset.act==='carenote'){const l=careDoc(careD);const n=e.target.value;if((l.note||'')!==n){e.target.blur();put({...l,note:n})}}
});
document.addEventListener('focusout',e=>{if(e.target.id==='ned'||e.target.id==='nttl')saveNote()});
addEventListener('pagehide',saveNote);

sb.auth.getSession().then(({data})=>data.session?afterLogin():authView('login'));
}
