/* MLC EXPERIENCE LAYER — tap-to-reveal and local reader trail */
(function(){
"use strict";
const TRAIL_KEY="mlc_reader_trail_v1";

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
const recommendationShelf=[
 {title:"Ifemelu and the question of belonging",label:"CHARACTER FILE",url:"americanah.html",description:"Follow a sharp, complicated journey through identity, home and the feeling of being seen.",tags:["identity","belonging","character","african-lit"]},
 {title:"Half of a Yellow Sun",label:"BOOK REVIEW",url:"half-of-a-yellow-sun.html",description:"A story of love, history and ordinary lives changed by extraordinary events.",tags:["african-lit","history","war","characters"]},
 {title:"Purple Hibiscus",label:"BOOK REVIEW",url:"purple-hibiscus.html",description:"A quietly powerful story about voice, family and the possibility of change.",tags:["african-lit","family","identity","characters"]},
 {title:"Ugwu",label:"CHARACTER FILE",url:"ugwu.html",description:"Look closer at a character whose growth asks readers to hold more than one truth at once.",tags:["character","african-lit","war","morality"]},
 {title:"Percy Jackson & the Heroes of Olympus",label:"BOOK REVIEW",url:"percy-jackson-heroes-of-olympus.html",description:"A bigger look at friendship, identity and finding your people beneath all the mythology.",tags:["fantasy","friendship","identity","characters"]},
 {title:"Who gets to decide if a character is good?",label:"THE COURTROOM",url:"debate-001.html",description:"Intentions, actions or consequences? Put your standards on the record.",tags:["characters","morality","debate"]},
 {title:"Is a slow story always a boring story?",label:"THE COURTROOM",url:"debate-003.html",description:"A little debate about pacing, atmosphere and what makes a story worth staying for.",tags:["writing","pacing","debate"]},
 {title:"Can a popular book still be ambitious?",label:"THE COURTROOM",url:"debate-004.html",description:"Popularity and craft go head-to-head in this literary argument.",tags:["books","writing","debate"]}
];
function renderYouMayLike(){
 const grid=document.querySelector("#mlc-yml-grid");if(!grid)return;
 const trail=readTrail(),history=[...trail.visited,...trail.saved];
 const shelf=[
  {title:"Ifemelu and the question of belonging",label:"CHARACTER FILE",url:"americanah.html",description:"Identity, home and the complicated feeling of being seen.",tags:["identity","belonging","character","african-lit"],department:"characters"},
  {title:"Half of a Yellow Sun",label:"BOOK REVIEW",url:"half-of-a-yellow-sun.html",description:"Love, history and ordinary lives changed by extraordinary events.",tags:["african-lit","history","war","characters","relationships"],department:"reviews"},
  {title:"Purple Hibiscus",label:"BOOK REVIEW",url:"purple-hibiscus.html",description:"Voice, family, silence and the possibility of change.",tags:["african-lit","family","identity","characters"],department:"reviews"},
  {title:"Ugwu",label:"CHARACTER FILE",url:"ugwu.html",description:"A complicated journey that asks readers to hold more than one truth.",tags:["character","african-lit","war","morality","growth"],department:"characters"},
  {title:"Percy Jackson & the Heroes of Olympus",label:"BOOK REVIEW",url:"percy-jackson-heroes-of-olympus.html",description:"Friendship, identity and finding your people beneath the mythology.",tags:["fantasy","friendship","identity","characters","adventure"],department:"reviews"},
  {title:"Who gets to decide if a character is good?",label:"THE COURTROOM",url:"debate-001.html",description:"Intentions, actions or consequences? Put your standards on the record.",tags:["characters","morality","debate","ethics"],department:"debates"},
  {title:"Love should leave room to breathe",label:"THE COURTROOM",url:"debate-002.html",description:"A debate about devotion, independence and what makes love compelling.",tags:["relationships","love","debate","characters"],department:"debates"},
  {title:"Is a slow story always a boring story?",label:"THE COURTROOM",url:"debate-003.html",description:"Pacing, atmosphere and what makes a story worth staying for.",tags:["writing","pacing","debate","books"],department:"debates"},
  {title:"Can a popular book still be ambitious?",label:"THE COURTROOM",url:"debate-004.html",description:"Popularity and craft go head-to-head in a literary argument.",tags:["books","writing","debate","culture"],department:"debates"},
  {title:"The Library",label:"EXPLORE A DEPARTMENT",url:"book-reviews.html",description:"Browse reviews of stories that move, challenge and stay with us.",tags:["books","reviews","african-lit","fantasy"],department:"reviews"},
  {title:"The Study",label:"EXPLORE A DEPARTMENT",url:"character-studies.html",description:"Spend more time with the characters you can't stop thinking about.",tags:["character","morality","identity","growth"],department:"characters"},
  {title:"The Courtroom",label:"EXPLORE A DEPARTMENT",url:"literary-debates.html",description:"Take a side, question an opinion and join the argument.",tags:["debate","books","writing","morality"],department:"debates"},
  {title:"The Detour",label:"EXPLORE A DEPARTMENT",url:"reading-room.html",description:"Games, playful challenges and bookish distractions.",tags:["games","play","books","discovery"],department:"interactive"},
  {title:"The Community Board",label:"EXPLORE MLC",url:"community.html",description:"See what readers are thinking and join the conversation.",tags:["community","discussion","books","culture"],department:"community"}
 ];
 const key=x=>(x.url||"").toLowerCase();
 const visited=new Set((trail.visited||[]).map(key));
 const saved=new Set((trail.saved||[]).map(key));
 const feedback=trail.taste.feedback||{};
 const interests={};
 function addTags(item,weight){if(!item)return;item.tags.forEach(tag=>interests[tag]=(interests[tag]||0)+weight)}
 (trail.visited||[]).forEach(x=>{const item=shelf.find(y=>key(y)===key(x));addTags(item,Math.min(3,1+(Number(x.count)||1)*.35))});
 (trail.saved||[]).forEach(x=>addTags(shelf.find(y=>key(y)===key(x)),4));
 shelf.forEach(item=>{if(feedback[key(item)]==="like")addTags(item,5)});
 const intro=document.querySelector("#mlc-yml-intro");
 const hasSignals=Object.keys(interests).length>0;
 if(intro)intro.textContent=hasSignals?"Shaped by the stories and subjects you've spent time with. Tell us what feels right and we'll keep learning.":"A little editor-curated starting point. Save stories and share your taste to make this shortlist yours.";
 const candidates=shelf.filter(item=>key(item)!==path&&!visited.has(key(item))&&!saved.has(key(item))&&feedback[key(item)]!=="skip").map((item,index)=>{
  const overlap=item.tags.reduce((sum,tag)=>sum+(interests[tag]||0),0);
  const matched=item.tags.filter(tag=>(interests[tag]||0)>0).length;
  const score=hasSignals?(overlap+(matched*.8)):0;
  return {item,index,score,matched};
 });
 const ranked=[];
 const pool=candidates.slice();
 while(pool.length&&ranked.length<3){
  pool.sort((a,b)=>{
   const aScore=a.score-(ranked.some(x=>x.item.department===a.item.department)?2.4:0);
   const bScore=b.score-(ranked.some(x=>x.item.department===b.item.department)?2.4:0);
   const turn=(trail.recommendationOpens||0)%Math.max(1,pool.length);\n   return bScore-aScore||((a.index-turn+pool.length)%pool.length)-((b.index-turn+pool.length)%pool.length);
  });
  ranked.push(pool.shift());
 }
 grid.replaceChildren();
 if(!ranked.length){
  const p=document.createElement("p");p.className="mlc-yml-empty";p.textContent="You've explored this shortlist. Try the Archive for another little rabbit hole.";grid.append(p);
 } else ranked.forEach(({item},i)=>{
  const card=document.createElement("article");card.className="mlc-yml-card";
  const top=document.createElement("span");top.className="mlc-yml-card-label";top.textContent=item.label;
  const number=document.createElement("span");number.className="mlc-yml-card-number";number.textContent="0"+(i+1);
  const title=document.createElement("strong");title.textContent=item.title;
  const desc=document.createElement("p");desc.textContent=item.description;
  const link=document.createElement("a");link.className="mlc-yml-card-link";link.href=item.url;link.textContent="TAKE A LOOK ↗";
  const actions=document.createElement("div");actions.className="mlc-yml-feedback";
  const like=document.createElement("button");like.type="button";like.textContent=feedback[key(item)]==="like"?"✓ MORE LIKE THIS":"♡ MORE LIKE THIS";like.setAttribute("aria-pressed",String(feedback[key(item)]==="like"));
  like.addEventListener("click",()=>{const t=readTrail();t.taste.feedback[key(item)]="like";writeTrail(t);renderYouMayLike()});
  const skip=document.createElement("button");skip.type="button";skip.textContent="NOT FOR ME";skip.addEventListener("click",()=>{const t=readTrail();t.taste.feedback[key(item)]="skip";writeTrail(t);renderYouMayLike()});
  actions.append(like,skip);card.append(top,number,title,desc,link,actions);grid.append(card);
 });
 const refresh=document.querySelector("#mlc-yml-refresh");
 if(refresh){refresh.textContent="REFINE MY PICKS ↻";refresh.onclick=()=>{const t=readTrail();t.recommendationOpens=(t.recommendationOpens||0)+1;writeTrail(t);renderYouMayLike()};refresh.hidden=!ranked.length}
}
function trackPage(){
 const articlePages=["americanah.html","ugwu.html","half-of-a-yellow-sun.html","purple-hibiscus.html","percy-jackson-heroes-of-olympus.html","debate-001.html","debate-002.html","debate-003.html","debate-004.html","character-studies.html","book-reviews.html","literary-debates.html","community.html","reading-room.html"];
 if(!articlePages.includes(path))return;
 const title=document.querySelector("main h1")?.textContent.trim()||document.title;
 const trail=readTrail(),existing=trail.visited.find(x=>(x.url||"").toLowerCase()===path);
 const visit={title,url:path,kind:"Article",count:(existing?.count||0)+1,date:new Date().toISOString()};
 trail.visited=addUnique(trail.visited,visit,"url");writeTrail(trail);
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

function renderTrail(){
 const trail=readTrail(),visited=document.querySelector("#mlc-visited-list"),saved=document.querySelector("#mlc-saved-list"),responses=document.querySelector("#mlc-response-list");
 function render(list,items,empty){if(!list)return;list.replaceChildren();if(!items.length){const p=document.createElement("p");p.className="mlc-trail-empty";p.textContent=empty;list.append(p);return}items.forEach(item=>{const row=document.createElement("div");row.className="mlc-trail-item";const a=document.createElement("a");a.href=item.url||"index.html";a.textContent=item.title;const meta=document.createElement("small");meta.textContent=item.kind||"Discovery";a.append(meta);row.append(a);if(item.key){const b=document.createElement("button");b.className="mlc-trail-clear";b.textContent="REMOVE";b.addEventListener("click",()=>{const t=readTrail();t.saved=t.saved.filter(x=>x.key!==item.key);writeTrail(t);renderTrail()});row.append(b)}list.append(row)})}
 render(visited,trail.visited,"Your reading trail starts here. Explore an article and it will appear here.");
 render(saved,trail.saved,"Save an article and find it here later.");
 render(responses,trail.responses.map(x=>({title:x.choice+" · "+x.title,url:x.url,kind:"Your take"})),"Your revealed choices will appear here.");
 render(document.querySelector("#mlc-game-list"),trail.games,"Your played games will appear here.");
 const clear=document.querySelector("#mlc-clear-trail");if(clear)clear.onclick=()=>{if(confirm("Clear your local MLC Trail?")){localStorage.removeItem(TRAIL_KEY);renderTrail()}};
}
document.addEventListener("click",e=>{
 const save=e.target.closest("[data-mlc-save]");if(save){e.preventDefault();saveItem(save)}
 const game=e.target.closest(".game-card,[data-game],.quiz-option");if(game){const label=game.textContent.trim().replace(/\s+/g," ").slice(0,90);const t=readTrail();t.games=addUnique(t.games,{title:label,url:"reading-room.html",kind:"Game",date:new Date().toISOString()},"title");writeTrail(t)}
});
trackPage();injectLayers();renderTrail();renderYouMayLike();
})();