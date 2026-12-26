/* MLC EXPERIENCE LAYER — tap-to-reveal, curated discovery and local reader trail */
(function(){
"use strict";
const TRAIL_KEY="mlc_reader_trail_v1";
const FYP_ITEMS=[{title:"Ifemelu and the question of belonging",url:"americanah.html",image:"https://images4.penguinrandomhouse.com/cover/9780307455925",dept:"THE LIBRARY",type:"Book review",desc:"A story about identity, migration and the complicated meaning of home.",category:"review"},{title:"Ugwu: the making of a complicated man",url:"ugwu.html",dept:"THE STUDY",type:"Character file",desc:"Some characters become harder to understand the closer you look.",category:"character"},{title:"Can a good character be a bad person?",url:"debate-001.html",dept:"THE COURTROOM",type:"Open debate",desc:"Good intentions, questionable decisions and the standards we use to judge.",category:"debate"},{title:"Half of a Yellow Sun",url:"half-of-a-yellow-sun.html",image:"Screenshot 2026-12-05 144115.png",dept:"THE LIBRARY",type:"Book review",desc:"A novel, a nation and the people whose lives make its history personal.",category:"review"},{title:"Purple Hibiscus: hauntingly pretty",url:"purple-hibiscus.html",image:"images/9781616202415.jpg",dept:"THE LIBRARY",type:"Book review",desc:"Silence, voice and the first signs of a different kind of freedom.",category:"review"},{title:"Are slow books automatically boring?",url:"debate-003.html",dept:"THE COURTROOM",type:"Open debate",desc:"Atmosphere, pacing and what readers expect a story to do.",category:"debate"},{title:"Percy Jackson is more than mythology",url:"percy-jackson-heroes-of-olympus.html",image:"images/percy-jackson.jpg",dept:"THE LIBRARY",type:"Reading feature",desc:"Friendship, identity and a cast that makes a whole universe matter.",category:"review"},{title:"When does loyalty become complicity?",url:"debate-002.html",dept:"THE COURTROOM",type:"Open debate",desc:"A difficult question about devotion, boundaries and responsibility.",category:"debate"},{title:"Can popularity and literary merit coexist?",url:"debate-004.html",dept:"THE COURTROOM",type:"Open debate",desc:"Does a bestseller have to prove itself differently?",category:"debate"},{title:"The people behind the pages",url:"community.html",dept:"THE COMMUNITY BOARD",type:"Reader conversation",desc:"Join the conversation and see what other readers are thinking.",category:"community"}];
const TOPIC_MAP={"americanah.html":["identity","belonging","migration","african-literature","character"],"ugwu.html":["character","morality","growth","african-literature","war"],"debate-001.html":["character","morality","ethics","debate"],"half-of-a-yellow-sun.html":["african-literature","history","war","relationships","character"],"purple-hibiscus.html":["african-literature","family","identity","voice","relationships"],"debate-003.html":["pacing","writing","reading-habits","debate"],"percy-jackson-heroes-of-olympus.html":["fantasy","mythology","friendship","identity","series"],"debate-002.html":["relationships","loyalty","debate","character"],"debate-004.html":["popular-fiction","literary-merit","reading-culture","debate"],"community.html":["community","conversation","reading-culture"]};
const path=(location.pathname.split("/").pop()||"index.html").toLowerCase();
function readTrail(){
 const empty=()=>({visited:[],saved:[],games:[],responses:[],taste:{topics:{},departments:{},feedback:{}},recommendationOpens:0});
 try{
  const raw=JSON.parse(localStorage.getItem(TRAIL_KEY)||"null");
  if(!raw||typeof raw!=="object"||Array.isArray(raw))return empty();
  const data={...empty(),...raw};
  ["visited","saved","games","responses"].forEach(key=>{if(!Array.isArray(data[key]))data[key]=[]});
  const taste=data.taste&&typeof data.taste==="object"?data.taste:{};
  data.taste={topics:taste.topics&&typeof taste.topics==="object"?taste.topics:{},departments:taste.departments&&typeof taste.departments==="object"?taste.departments:{},feedback:taste.feedback&&typeof taste.feedback==="object"?taste.feedback:{}};
  if(!Number.isFinite(data.recommendationOpens))data.recommendationOpens=0;
  return data;
 }catch(e){return empty()}
}
function writeTrail(data){try{localStorage.setItem(TRAIL_KEY,JSON.stringify(data))}catch(e){}}
function addUnique(list,item,key){const old=list.filter(x=>x[key]!==item[key]);old.unshift(item);return old.slice(0,40)}
function trackPage(){
 const articlePages=["americanah.html","ugwu.html","half-of-a-yellow-sun.html","purple-hibiscus.html","percy-jackson-heroes-of-olympus.html","debate-001.html","debate-002.html","debate-003.html","debate-004.html","character-studies.html","book-reviews.html","literary-debates.html","community.html","reading-room.html"];
 if(!articlePages.includes(path))return;
 const title=document.querySelector("main h1")?.textContent.trim()||document.title;
 const trail=readTrail();trail.visited=addUnique(trail.visited,{title,url:path,kind:"Article",date:new Date().toISOString()},"url");trail.taste=trail.taste||{topics:{},departments:{},feedback:{}};trail.taste.topics=trail.taste.topics||{};trail.taste.departments=trail.taste.departments||{};(TOPIC_MAP[path]||[]).forEach(tag=>{trail.taste.topics[tag]=(trail.taste.topics[tag]||0)+1});const item=FYP_ITEMS.find(x=>x.url===path);if(item){trail.taste.departments[item.category]=(trail.taste.departments[item.category]||0)+1}writeTrail(trail);
}
const layers={
 "americanah.html":[
  {after:4,type:"LOOK AGAIN",title:"The room changes before Ifemelu does",body:"Ifemelu's experiences of race shift dramatically between Nigeria and America. The striking part is how ordinary situations can suddenly carry a new meaning when the rules around identity change."},
  {after:8,type:"THE UNSAID",title:"Home is not a place frozen in time",body:"The novel quietly complicates the idea of returning home: Ifemelu has changed, but Nigeria has changed too. A homecoming can be both familiar and disorienting."},
  {after:12,type:"CONNECTION THREAD",title:"Follow the question of belonging",body:"Move from Ifemelu's experience of identity to Kambili's very different search for a voice and a place of her own.",link:"purple-hibiscus.html",linkText:"EXPLORE PURPLE HIBISCUS"}
 ],
 "ugwu.html":[
  {after:5,type:"LOOK AGAIN",title:"The moment the tone changes",body:"The shift from 'Then the war happens' to the consequences that follow is doing more than moving the plot forward. It marks the point where affection for a character has to coexist with difficult judgement."},
  {after:15,type:"ANOTHER READING",title:"Growth is not the same as innocence",body:"Ugwu's development is not a neat transformation from boyhood to heroism. The novel asks readers to hold growth, responsibility and harm in view at the same time."},
  {after:24,type:"CONNECTION THREAD",title:"Back to the story behind the file",body:"Revisit the novel review and see how Ugwu's story sits alongside Richard, Olanna, Kainene and Odenigbo.",link:"half-of-a-yellow-sun.html",linkText:"READ THE BOOK REVIEW"}
 ],
 "half-of-a-yellow-sun.html":[
  {after:5,type:"LOOK AGAIN",title:"The war is not just a backdrop",body:"Notice how the review moves from the scale of history to ordinary lives. The novel's emotional force comes from making the human consequences impossible to keep at a distance."},
  {after:10,type:"THE UNSAID",title:"Every character carries a different version of home",body:"Richard, Ugwu, Olanna and Kainene do not experience the same world in the same way. Their different perspectives make the story feel larger than any single narrator could."},
  {after:18,type:"CONNECTION THREAD",title:"Meet one of the people at the centre",body:"The Ugwu character file follows one of the novel's most complicated journeys.",link:"ugwu.html",linkText:"OPEN UGWU'S CHARACTER FILE"}
 ],
 "purple-hibiscus.html":[
  {after:4,type:"LOOK AGAIN",title:"Silence is doing a lot of work here",body:"The quietness of the novel is not an absence of conflict. It is part of how the reader experiences Kambili's world and notices the difference when she encounters another way of living."},
  {after:8,type:"ANOTHER READING",title:"The contrast is the point",body:"Aunt Ifeoma's home is not simply a happier setting. It offers a different model of family life—one where disagreement and expression can exist without being treated as disobedience."},
  {after:13,type:"CONNECTION THREAD",title:"Another story about finding your place",body:"Ifemelu's search for identity takes place across countries rather than within two contrasting households.",link:"americanah.html",linkText:"EXPLORE AMERICANAH"}
 ],
 "percy-jackson-heroes-of-olympus.html":[
  {after:4,type:"LOOK AGAIN",title:"The mythology is the setting, not the whole point",body:"The monsters and prophecies create momentum, but the emotional centre is the cast learning to trust one another, negotiate identity and build relationships."},
  {after:9,type:"THE UNSAID",title:"Multiple perspectives change the story",body:"A shift in narrator can change what readers know, what they sympathise with and which details feel important. The same world can look very different from another character's point of view."},
  {after:14,type:"YOUR TURN",title:"Choose your defining ingredient",body:"What keeps you invested in a long-running fictional universe?",choices:["The characters","The world-building","The relationships"]}
 ],
 "debate-001.html":[
  {after:4,type:"ANOTHER READING",title:"Try switching the standard",body:"Would you judge a character the same way if you disliked them? And do you apply the same standard to a favourite that you apply to everyone else?"},
  {after:9,type:"YOUR TURN",title:"Put your verdict on the record",body:"Which matters most when judging a fictional character?",choices:["Intentions","Actions","Consequences"]}
 ],
 "debate-002.html":[
  {after:3,type:"LOOK AGAIN",title:"Notice what each side values",body:"The prosecution values stability and room to grow. The defence values devotion under pressure. The disagreement is partly about what love needs in order to thrive."},
  {after:6,type:"YOUR TURN",title:"Pick your side",body:"Which makes a more compelling love story?",choices:["Love with room to breathe","Love tested by adversity"]}
 ],
 "debate-003.html":[
  {after:4,type:"ANOTHER READING",title:"Maybe the pace is part of the point",body:"A slower novel can ask readers to pay attention to atmosphere, voice and tiny shifts. That does not make every slow book successful—but it gives us another way to judge pacing."},
  {after:7,type:"YOUR TURN",title:"Your reading deal-breaker",body:"What makes you put a book down?",choices:["Slow pacing","Writing that doesn't work for me","Characters I can't connect with"]}
 ],
 "debate-004.html":[
  {after:4,type:"LOOK AGAIN",title:"Popularity tells us something—but not everything",body:"Sales reveal that a book has reached readers. They do not, by themselves, explain why it resonates or settle every question about its craft."},
  {after:8,type:"YOUR TURN",title:"Where do you land?",body:"Can a book be both wildly popular and artistically ambitious?",choices:["Absolutely","Sometimes","Not necessarily"]}
 ]
};
function makeLayer(item){
 const section=document.createElement("section");section.className="mlc-layer";section.dataset.layerType=item.type;
 const id="mlc-layer-"+Math.random().toString(36).slice(2,9);
 const trigger=document.createElement("button");trigger.type="button";trigger.className="mlc-layer-trigger";trigger.setAttribute("aria-expanded","false");trigger.setAttribute("aria-controls",id);
 const heading=document.createElement("span");heading.className="mlc-layer-heading";
 const kicker=document.createElement("span");kicker.className="mlc-layer-kicker";kicker.textContent="THE SECOND LAYER · "+item.type;
 const title=document.createElement("span");title.className="mlc-layer-title";title.textContent=item.title;
 const hint=document.createElement("span");hint.className="mlc-layer-hint";hint.textContent="OPEN THIS EXTRA LAYER";
 heading.append(kicker,title,hint);
 const icon=document.createElement("span");icon.className="mlc-layer-icon";icon.setAttribute("aria-hidden","true");icon.textContent="+";
 trigger.append(heading,icon);
 const reveal=document.createElement("div");reveal.className="mlc-layer-reveal";reveal.id=id;reveal.hidden=true;
 const p=document.createElement("p");p.textContent=item.body;reveal.append(p);
 if(item.choices){
  const group=document.createElement("div");group.className="mlc-layer-choices";
  item.choices.forEach(choice=>{const b=document.createElement("button");b.type="button";b.className="mlc-choice";b.textContent=choice;b.setAttribute("aria-pressed","false");b.addEventListener("click",()=>{group.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));feedback.textContent="Your choice has been saved to your MLC Trail on this device.";const t=readTrail();t.responses=addUnique(t.responses,{title:item.title,choice,url:path,date:new Date().toISOString()},"title");writeTrail(t)});group.append(b)});
  reveal.append(group);
  var feedback=document.createElement("p");feedback.className="mlc-layer-feedback";feedback.setAttribute("aria-live","polite");reveal.append(feedback);
 }
 const actions=document.createElement("div");actions.className="mlc-layer-actions";
 if(item.link){const a=document.createElement("a");a.className="mlc-layer-link";a.href=item.link;a.textContent=item.linkText||"FOLLOW THE CONNECTION ↗";actions.append(a)}
 const save=document.createElement("button");save.type="button";save.className="mlc-save";const savedKey=path+"|"+item.title;const alreadySaved=readTrail().saved.some(x=>x.key===savedKey);save.textContent=alreadySaved?"✓ SAVED TO TRAIL":"＋ SAVE DISCOVERY";save.setAttribute("aria-pressed",String(alreadySaved));
 save.addEventListener("click",()=>{const t=readTrail();const key=path+"|"+item.title;const exists=t.saved.some(x=>x.key===key);if(exists){t.saved=t.saved.filter(x=>x.key!==key);save.setAttribute("aria-pressed","false");save.textContent="＋ SAVE DISCOVERY"}else{t.saved=addUnique(t.saved,{key,title:item.title,url:path,kind:item.type,body:item.body,date:new Date().toISOString()},"key");save.setAttribute("aria-pressed","true");save.textContent="✓ SAVED TO TRAIL"}writeTrail(t)});
 actions.append(save);reveal.append(actions);
 trigger.addEventListener("click",()=>{const open=trigger.getAttribute("aria-expanded")==="true";trigger.setAttribute("aria-expanded",String(!open));reveal.hidden=open;hint.textContent=open?"OPEN THIS EXTRA LAYER":"CLOSE EXTRA LAYER"});
 section.append(trigger,reveal);return section;
}
function injectLayers(){
 const items=layers[path];if(!items)return;
 const selectors=[".debate-post-body",".ugwu-article",".review-post-card article",".book-page article"];
 let container=null;for(const sel of selectors){container=document.querySelector(sel);if(container)break}
 if(!container)return;
 const paragraphs=Array.from(container.querySelectorAll(":scope > p"));
 items.slice().sort((a,b)=>b.after-a.after).forEach(item=>{const target=paragraphs[item.after];if(target)target.insertAdjacentElement("afterend",makeLayer(item))});
}
function saveItem(button){
 const raw=button.dataset.mlcSave||"";let item;try{item=JSON.parse(decodeURIComponent(raw))}catch(e){return}
 const t=readTrail(),key=item.url+"|"+item.title,exists=t.saved.some(x=>x.key===key);
 if(exists){t.saved=t.saved.filter(x=>x.key!==key);button.textContent="SAVE";button.setAttribute("aria-pressed","false")}
 else{t.saved=addUnique(t.saved,{...item,key,date:new Date().toISOString()},"key");button.textContent="SAVED";button.setAttribute("aria-pressed","true")}
 writeTrail(t);
}
function setupDiscover(){
 const search=document.querySelector("#mlc-discover-search"),filters=[...document.querySelectorAll("[data-mlc-filter]")],cards=[...document.querySelectorAll("[data-mlc-card]")];let category="all";
 function apply(){const q=(search?.value||"").toLowerCase().trim();cards.forEach(card=>{const tags=(card.dataset.category||"").toLowerCase(),hay=(card.dataset.search||card.textContent).toLowerCase();card.hidden=!(category==="all"||tags.includes(category))||!hay.includes(q)})}
 search?.addEventListener("input",apply);filters.forEach(b=>b.addEventListener("click",()=>{category=b.dataset.mlcFilter;filters.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));apply()}));
 const trail=readTrail();const visited=new Set(trail.visited.map(x=>x.url));cards.forEach(c=>{if(visited.has(c.dataset.url))c.classList.add("mlc-visited")});
 const pick=document.querySelector("#mlc-personal-pick"),pickTitle=document.querySelector("#mlc-pick-title"),pickCopy=document.querySelector("#mlc-pick-copy"),pickLink=document.querySelector("#mlc-pick-link");
 const last=trail.visited[0]?.url;const suggestions={
  "americanah.html":{title:"Stay with the question of belonging.",copy:"Kambili's story in Purple Hibiscus explores identity and voice from a very different angle.",url:"purple-hibiscus.html"},
  "ugwu.html":{title:"Return to the world behind the character.",copy:"The Half of a Yellow Sun review connects Ugwu's journey to the novel's wider cast and history.",url:"half-of-a-yellow-sun.html"},
  "half-of-a-yellow-sun.html":{title:"Follow one character a little further.",copy:"Open Ugwu's character file for a closer look at his complicated transformation.",url:"ugwu.html"},
  "purple-hibiscus.html":{title:"Try another story about finding home.",copy:"Americanah takes the question of identity across borders and back again.",url:"americanah.html"},
  "percy-jackson-heroes-of-olympus.html":{title:"Trade prophecies for character drama.",copy:"Explore the Ugwu file for another layered character study.",url:"ugwu.html"},
  "debate-001.html":{title:"Keep the verdicts coming.",copy:"The Detour has more literary dilemmas waiting, including the existing Verdict game.",url:"reading-room.html"},
  "debate-002.html":{title:"Take the argument somewhere new.",copy:"Try the existing Hot Take Desk in The Detour.",url:"reading-room.html"},
  "debate-003.html":{title:"Put another literary opinion on trial.",copy:"Explore the other open cases in the Courtroom.",url:"literary-debates.html"},
  "debate-004.html":{title:"See what readers are discussing next.",copy:"Move from literary merit to the wider community conversation.",url:"community.html"}
 };
 const next=suggestions[last];if(next&&pick){pick.hidden=false;pickTitle.textContent=next.title;pickCopy.textContent=next.copy;pickLink.href=next.url;}
}
function setupHomeDiscover(){
 if(path!=="index.html")return;
 const bubble=document.createElement("button");
 bubble.id="mlc-home-discover";bubble.className="mlc-discover-bubble";bubble.type="button";
 bubble.innerHTML='<span class="mlc-discover-bubble-spark" aria-hidden="true">✳</span><span class="mlc-discover-bubble-label">DISCOVER</span>';bubble.setAttribute("aria-label","Open Discover");bubble.title="Discover · tap to open, long-press to move";
 bubble.setAttribute("aria-expanded","false");bubble.setAttribute("aria-controls","mlc-discover-popover");
 const panel=document.createElement("aside");panel.className="mlc-discover-popover";panel.id="mlc-discover-popover";panel.hidden=true;panel.setAttribute("aria-label","Your Discover feed");
 const header=document.createElement("div");header.className="mlc-discover-popover-head";
 const heading=document.createElement("div");heading.innerHTML='<span class="mlc-eyebrow">THE MLC READING FEED</span><h2>Discover<span>.</span></h2><p>Find stories by department. Pick a card and step inside.</p>';
 const close=document.createElement("button");close.type="button";close.className="mlc-discover-close";close.textContent="×";close.setAttribute("aria-label","Close Discover");header.append(heading,close);
 const stats=document.createElement("div");stats.className="mlc-discover-stats";
 const total=document.createElement("strong");total.textContent=FYP_ITEMS.length+" hand-picked discoveries";
 const explored=document.createElement("span");stats.append(total,explored);
 const taste=document.createElement("p");taste.className="mlc-discover-taste";
 let activeCategory="all";
 const filters=document.createElement("nav");filters.className="mlc-discover-filters";filters.setAttribute("aria-label","Filter Discover by department");
 const filterOptions=[["all","ALL"],["review","THE LIBRARY"],["character","THE STUDY"],["debate","THE COURTROOM"],["community","COMMUNITY"]];
 filterOptions.forEach(([value,label])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.dataset.filter=value;b.setAttribute("aria-pressed",String(value==="all"));b.addEventListener("click",()=>{activeCategory=value;filters.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.filter===value)));stream.querySelectorAll(".mlc-discover-item").forEach(card=>{card.hidden=value!=="all"&&card.dataset.category!==value})});filters.append(b)});
 const stream=document.createElement("div");stream.className="mlc-discover-stream";
 const foot=document.createElement("div");foot.className="mlc-discover-foot";
 function getProfile(){
  const t=readTrail(),p=t.taste||{},topics={...(p.topics||{})},departments={...(p.departments||{})},feedback=p.feedback||{};
  const now=Date.now(),recent=(t.visited||[]).slice(0,24);
  const recencyTopics={},recencyDepartments={},visitCounts={};
  recent.forEach((v,index)=>{
   const tags=TOPIC_MAP[v.url]||[],age=v.date?Math.max(0,(now-Date.parse(v.date))/86400000):index*3;
   const weight=Math.exp(-age/35)*Math.pow(.94,index);
   tags.forEach(tag=>recencyTopics[tag]=(recencyTopics[tag]||0)+weight);
   const item=FYP_ITEMS.find(x=>x.url===v.url);
   if(item)recencyDepartments[item.category]=(recencyDepartments[item.category]||0)+weight;
   visitCounts[v.url]=(visitCounts[v.url]||0)+1;
  });
  return {trail:t,topics,departments,feedback,recencyTopics,recencyDepartments,visitCounts};
 }
 function score(item,p){
  const tags=TOPIC_MAP[item.url]||[];
  const longTerm=tags.reduce((n,k)=>n+Math.log1p(Math.max(0,p.topics[k]||0)),0)/(Math.sqrt(tags.length)||1);
  const recentFit=tags.reduce((n,k)=>n+(p.recencyTopics[k]||0),0)/(Math.sqrt(tags.length)||1);
  const deptLong=Math.log1p(Math.max(0,p.departments[item.category]||0));
  const deptRecent=p.recencyDepartments[item.category]||0;
  const explicit=p.feedback[item.url]==="more"?10:p.feedback[item.url]==="less"?-16:0;
  const visits=p.visitCounts[item.url]||0;
  const freshness=visits===0?2.8:Math.max(-8,-2.4*visits);
  const last=(p.trail.visited||[])[0],lastTags=last?TOPIC_MAP[last.url]||[]:[];
  const connection=lastTags.filter(t=>tags.includes(t)).length*.65;
  const seed=[...new Date().toISOString().slice(0,7)+item.url].reduce((n,c)=>(n*33+c.charCodeAt(0))>>>0,11);
  const exploration=(seed%100)/100*1.4;
  return longTerm*1.35+recentFit*2.2+deptLong*.8+deptRecent*.9+explicit+freshness+connection+exploration;
 }
 function rankDiverse(items,p){
  const pool=items.map(item=>({...item,_score:score(item,p)})),out=[];
  while(pool.length){
   pool.sort((a,b)=>{
    const diversityPenalty=item=>out.reduce((n,chosen)=>n+(chosen.category===item.category?2.1:0)+(TOPIC_MAP[chosen.url]||[]).filter(t=>(TOPIC_MAP[item.url]||[]).includes(t)).length*.22,0);
    return (b._score-diversityPenalty(b))-(a._score-diversityPenalty(a));
   });
   out.push(pool.shift());
  }
  return out;
 }
 function renderFeed(){
  const p=getProfile(),seen=new Set(p.trail.visited.map(x=>x.url)),topics=p.topics,feedbackMap=p.feedback;
  const strongest=Object.entries(topics).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0].replace(/-/g," "));
  explored.textContent=FYP_ITEMS.filter(x=>seen.has(x.url)).length+" of "+FYP_ITEMS.length+" explored · "+(p.trail.recommendationOpens||0)+" visits";
  taste.textContent=strongest.length?"YOUR READING DNA  /  "+strongest.join("  ·  "):"YOUR READING DNA  /  Your reading trail will shape what appears here.";
  stream.replaceChildren();
  rankDiverse(FYP_ITEMS,p).forEach((item,index)=>{
   const tags=TOPIC_MAP[item.url]||[],match=tags.filter(t=>(topics[t]||0)>0).sort((a,b)=>(topics[b]||0)-(topics[a]||0))[0];
   const card=document.createElement("article");card.className="mlc-discover-item "+(seen.has(item.url)?"is-read":"");card.classList.add("mlc-discover-"+item.category);card.dataset.category=item.category;card.hidden=activeCategory!=="all"&&activeCategory!==item.category;
   const art=document.createElement("div");art.className="mlc-discover-art";
   if(item.image){const img=document.createElement("img");img.src=item.image;img.alt="";img.loading="lazy";img.onerror=()=>{img.remove();const fallback=document.createElement("span");fallback.className="mlc-discover-art-mark";fallback.textContent=item.category==="debate"?"THE CASE IS OPEN":item.category==="character"?"CHARACTER FILE":"FROM THE CORNER";art.prepend(fallback)};art.append(img)}
   else{const mark=document.createElement("span");mark.className="mlc-discover-art-mark";mark.textContent=item.category==="debate"?"THE CASE IS OPEN":item.category==="character"?"CHARACTER FILE":item.category==="community"?"THE COMMUNITY BOARD":"FROM THE CORNER";art.append(mark)}
   const tag=document.createElement("span");tag.className="mlc-discover-art-tag";tag.textContent=item.dept;art.append(tag);card.append(art);
   const type=document.createElement("span");type.className="mlc-discover-dept";type.textContent=(index===0?"✳ PICKED FOR YOU  ·  ":"")+item.type;
   const title=document.createElement("h3");title.textContent=item.title;
   const desc=document.createElement("p");desc.textContent=item.desc;
   const why=document.createElement("small");why.className="mlc-discover-why";why.textContent=match?"A thread you enjoy: "+match.replace(/-/g," "):seen.has(item.url)?"A familiar stop on your reading trail":"A fresh corner to explore";
   const link=document.createElement("a");link.href=item.url;link.textContent=seen.has(item.url)?"REVISIT THIS ↗":"STEP INSIDE ↗";
   const feedback=document.createElement("div");feedback.className="mlc-discover-feedback";
   [["more","MORE LIKE THIS"],["less","LESS LIKE THIS"]].forEach(([value,label])=>{
    const b=document.createElement("button");b.type="button";b.textContent=label;b.setAttribute("aria-pressed",String(feedbackMap[item.url]===value));
    b.addEventListener("click",()=>{
     const data=readTrail();data.taste=data.taste||{topics:{},departments:{},feedback:{}};const tp=data.taste;tp.topics=tp.topics||{};tp.departments=tp.departments||{};tp.feedback=tp.feedback||{};
     const previous=tp.feedback[item.url],deltaFor=v=>v==="more"?2:v==="less"?-3:0,diff=deltaFor(value)-deltaFor(previous);
     (TOPIC_MAP[item.url]||[]).forEach(t=>{tp.topics[t]=Math.max(0,(tp.topics[t]||0)+diff)});
     tp.departments[item.category]=Math.max(0,(tp.departments[item.category]||0)+diff);tp.feedback[item.url]=value;writeTrail(data);renderFeed();
    });
    feedback.append(b);
   });
   card.append(type,title,desc,why,link,feedback);stream.append(card);
  });
  foot.textContent="Your feed balances familiar interests with new discoveries. Reading history and feedback stay on this device.";
 }
 panel.append(header,stats,taste,filters,stream,foot);
 const anchor=document.querySelector(".archive-badge-wrap");
 if(anchor){anchor.append(bubble)}else{document.body.append(bubble)}
 document.body.append(panel);renderFeed();
 function toggle(open){panel.hidden=!open;bubble.setAttribute("aria-expanded",String(open));if(open){const t=readTrail();t.recommendationOpens=(t.recommendationOpens||0)+1;writeTrail(t);renderFeed()}}
 
 // Tap opens Discover. Long-press, then move, to reposition it.
 const positionKey="mlc_discover_offset_v3";
 let offset={x:0,y:0},press=null,dragging=false,suppressNextClick=false;
 try{const saved=JSON.parse(localStorage.getItem(positionKey)||"null");if(saved&&Number.isFinite(saved.x)&&Number.isFinite(saved.y))offset=saved}catch(e){}
 function applyOffset(){bubble.style.transform="translate("+offset.x+"px,"+offset.y+"px)";}
 applyOffset();
 bubble.addEventListener("pointerdown",e=>{
  if(e.pointerType==="mouse"&&e.button!==0)return;
  press={id:e.pointerId,x:e.clientX,y:e.clientY,baseX:offset.x,baseY:offset.y,timer:setTimeout(()=>{
   if(!press)return;
   dragging=true;
   try{bubble.setPointerCapture(e.pointerId)}catch(err){}
  },380)};
 });
 bubble.addEventListener("pointermove",e=>{
  if(!press||press.id!==e.pointerId)return;
  const dx=e.clientX-press.x,dy=e.clientY-press.y;
  if(!dragging&&Math.hypot(dx,dy)>9){clearTimeout(press.timer);return}
  if(dragging){offset.x=press.baseX+dx;offset.y=press.baseY+dy;applyOffset()}
 });
 function finishPress(e){
  if(!press||press.id!==e.pointerId)return;
  clearTimeout(press.timer);
  if(dragging){suppressNextClick=true;try{localStorage.setItem(positionKey,JSON.stringify(offset))}catch(err){}}
  press=null;dragging=false;
 }
 bubble.addEventListener("pointerup",finishPress);
 bubble.addEventListener("pointercancel",finishPress);
 bubble.addEventListener("click",e=>{
  if(suppressNextClick){suppressNextClick=false;e.preventDefault();e.stopImmediatePropagation();return}
  toggle(panel.hidden);
 });
 bubble.addEventListener("keydown",e=>{
  if(!e.altKey||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key))return;
  e.preventDefault();const step=20;
  offset.x+=e.key==="ArrowRight"?step:e.key==="ArrowLeft"?-step:0;
  offset.y+=e.key==="ArrowDown"?step:e.key==="ArrowUp"?-step:0;
  applyOffset();try{localStorage.setItem(positionKey,JSON.stringify(offset))}catch(err){}
 });
 close.addEventListener("click",()=>toggle(false));
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden)toggle(false)});
}function renderTrail(){
 const trail=readTrail(),visited=document.querySelector("#mlc-visited-list"),saved=document.querySelector("#mlc-saved-list"),responses=document.querySelector("#mlc-response-list");
 function render(list,items,empty){if(!list)return;list.replaceChildren();if(!items.length){const p=document.createElement("p");p.className="mlc-trail-empty";p.textContent=empty;list.append(p);return}items.forEach(item=>{const row=document.createElement("div");row.className="mlc-trail-item";const a=document.createElement("a");a.href=item.url||"index.html";a.textContent=item.title;const meta=document.createElement("small");meta.textContent=item.kind||"Discovery";a.append(meta);row.append(a);if(item.key){const b=document.createElement("button");b.className="mlc-trail-clear";b.textContent="REMOVE";b.addEventListener("click",()=>{const t=readTrail();t.saved=t.saved.filter(x=>x.key!==item.key);writeTrail(t);renderTrail()});row.append(b)}list.append(row)})}
 render(visited,trail.visited,"Your reading trail starts here. Explore an article and it will appear here.");
 render(saved,trail.saved,"Save a discovery from any article and find it here later.");
 render(responses,trail.responses.map(x=>({title:x.choice+" · "+x.title,url:x.url,kind:"Your take"})),"Your revealed choices will appear here.");
 render(document.querySelector("#mlc-game-list"),trail.games,"Your played games will appear here.");
 const clear=document.querySelector("#mlc-clear-trail");if(clear)clear.onclick=()=>{if(confirm("Clear your local MLC Trail?")){localStorage.removeItem(TRAIL_KEY);renderTrail()}};
}
document.addEventListener("click",e=>{
 const save=e.target.closest("[data-mlc-save]");if(save){e.preventDefault();saveItem(save)}
 const game=e.target.closest(".game-card,[data-game],.quiz-option");if(game){const label=game.textContent.trim().replace(/\s+/g," ").slice(0,90);const t=readTrail();t.games=addUnique(t.games,{title:label,url:"reading-room.html",kind:"Game",date:new Date().toISOString()},"title");writeTrail(t)}
});
trackPage();injectLayers();setupDiscover();setupHomeDiscover();renderTrail();
})();