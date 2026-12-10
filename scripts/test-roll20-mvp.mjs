import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {runInNewContext} from 'node:vm';
const root=fileURLToPath(new URL('../',import.meta.url)),html=readFileSync(root+'roll20/mvp/sheet.html','utf8'),worker=html.match(/<script type="text\/worker">([\s\S]*?)<\/script>/)[1];
let values={},events={},rowId=0,rolls=0;
const ids=s=>[...new Set(Object.keys(values).filter(k=>k.startsWith(s+'_')).map(k=>k.slice(s.length+1).split('_')[0]))];
const ctx={on:(names,fn)=>names.split(' ').forEach(n=>(events[n]??=[]).push(fn)),getAttrs:(ks,fn)=>fn(Object.fromEntries(ks.map(k=>[k,values[k]??'']))),setAttrs:(v,opts,cb)=>{Object.assign(values,v);if(cb)cb();},getSectionIDs:(s,fn)=>fn(ids(s)),generateRowID:()=>'-test'+(++rowId),removeRepeatingRow:p=>{for(const k of Object.keys(values))if(k.startsWith(p+'_'))delete values[k];},startRoll:(expr,fn)=>{if(expr.includes('4d6kh3'))fn({rollId:'test',results:Object.fromEntries(Array.from({length:6},(_,i)=>['score'+(i+1),{result:10+i}]))});else {assert.match(expr,/Level-up hit die/);fn({rollId:'test',results:{result:{result:4}}});}},finishRoll:()=>{rolls++;}};
runInNewContext(worker,ctx);const {BB_CORE:core,BB_DATA:d,BB_EXPORT:ex,BB_START:starts,BB_FIELD_KIT:kit}=ctx;
function fire(event){assert.ok(events[event],event);for(const fn of events[event])fn({sourceAttribute:event.split(':').slice(1).join(':')});}
function click(name){fire('clicked:'+name);}
function set(k,v){values[k]=v;if(events['change:'+k])fire('change:'+k);}
function rows(s){return ids('repeating_'+s).map(id=>Object.fromEntries(Object.entries(values).filter(([k])=>k.startsWith('repeating_'+s+'_'+id+'_')).map(([k,v])=>[k.slice(('repeating_'+s+'_'+id+'_').length),v])));}
const lookup=(s,name)=>ids('repeating_'+s).map(id=>'repeating_'+s+'_'+id+'_').find(p=>values[p+'name']===name);
function reset(){values={};fire('sheet:opened');assert.equal(values.tab,'build');}
function base(c){reset();click('begin_pc');set('d_class',c.id);values.d_name='Test '+c.name;for(const s of core.classSkillOptions(c).slice(0,c.skills.choose))values[ctx.bbSkillKey(c.id,s)]=1;for(const a of core.abilities)values['d_base_'+a.toLowerCase()]=14;
const stance=c.features.some(f=>f.name==='Lightsaber Stance');const style=c.features.some(f=>f.name==='Fighting Style');if(stance)values['d_style_'+c.id]=d.lightsaberStances[0].name;if(style)values['d_style_'+c.id]=d.fightingStyles.find(s=>s.availableTo.includes(c.name)).id;if(c.id==='agent')values.d_expert1=core.classSkillOptions(c)[0];starts[c.id].choices.forEach((opts,i)=>values['d_start_'+c.id+'_'+i]=opts[0]);click('use_starting');assert.ok(!String(values.d_status).includes('Choose every'));}
let levels=0,pcCount=0,overrideCount=0,overrideReasons=new Set();
for(const c of d.classes)for(const sub of c.subclasses){base(c);let previousHp,previousMax;
for(let level=1;level<=18;level++){
 if(level>1){click('level_up');assert.equal(Number(values.d_level),level);}
 if(level===3)set('d_sub_'+c.id,sub.id);
 if([4,8,12,16].includes(level)){values['d_asi_'+level+'_'+(level===16?'dexterity':'constitution')]=2;const tree=d.talentTrees.find(t=>t.id===sub.id);values['d_talent_'+sub.id+'_'+(level/4)]=tree.tiers[level/4-1].options[0].id;}
 if(c.id==='agent'&&level===11)values.d_expert2=core.classSkillOptions(c)[1];
 click('preview_build');let b=JSON.parse(values.bb_draft),s=core.calculateBuild(b);
 if(s.known){while(b.force.length<s.known){values.d_force_pick=d.forceAbilities.find(a=>!b.force.includes(a.id)).id;click('force_add');b=JSON.parse(values.bb_draft);}}
 if(s.gadgetSlots&&!Object.keys(b.gadgets).length){const g=core.gadgetCatalog(b).find(g=>g.slots<=s.gadgetSlots);if(g){values.d_gadget_pick=g.id;values.d_gadget_slots=0;click('gadget_add');b=JSON.parse(values.bb_draft);}}
 if(s.choice?.limit!==undefined){while((b.choices[sub.id]??[]).length<s.choice.limit){let opt=s.choice.options.find(a=>!(b.choices[sub.id]??[]).includes(a.id));if(!opt)break;values['d_choice_'+sub.id]=opt.id;click('choice_add_'+sub.id);b=JSON.parse(values.bb_draft);}}
 // Some source choices and equipment have conditional effects; use explicit override only for genuine warnings.
 click('preview_build');b=JSON.parse(values.bb_draft);s=core.calculateBuild(b);const review=ctx.bbReview(values,b);if(review._warnings.length){overrideCount++;review._warnings.forEach(w=>overrideReasons.add(w));values.d_override=1;}else values.d_override=0;click('apply_build');assert.equal(values.bb_ready,1,`${c.id}/${sub.id}/${level}: ${values.d_status}`);assert.equal(values.level,level);assert.equal(values.class_id,c.id);assert.equal(values.subclass,level>=3?sub.name:'');assert.equal(values.hp_max,Math.max(1,s.hp));assert.equal(values.ac,s.ac);assert.equal(values.pb,s.pb);assert.equal(values.speed,s.speed);assert.equal(values.initiative,s.initiative);assert.equal(rows('abilities').filter(r=>r.kind==='Talent').length,s.talents.length);assert.ok(!rows('abilities').some(r=>r.kind==='Talent'&&!String(r.name).includes(sub.name)));assert.equal(values.credits,1500);assert.equal(rows('gear').find(r=>r.name==='Bacta Patch').quantity,1);if(level>1)assert.equal(values.hp,Math.min(values.hp_max,previousHp+Math.max(0,values.hp_max-previousMax)));const fp=lookup('resources','Force Points');if(fp&&level>1)assert.ok(Number(values[fp+'current'])<Number(values[fp+'max']),'spent FP preserved');if(fp)values[fp+'current']=0;values.hp=Math.max(1,values.hp-2);previousHp=values.hp;previousMax=values.hp_max;levels++;
}
click('level_up');assert.match(values.d_status,/maximum/);pcCount++;}
// Normal valid level-one creation without override, duplicate starting package and preserved inventory.
base(d.classes.find(c=>c.id==='trooper'));click('preview_build');assert.match(values.d_review,/No baseline validation warnings/);click('apply_build');assert.equal(values.bb_ready,1);let before=rows('gear').length;values.credits=1000;values.d_inventory_pick='item:bacta-patch';values.d_inventory_qty=2;click('inventory_buy');assert.equal(values.credits,500);assert.equal(rows('gear').find(x=>x.name==='Bacta Patch').quantity,3);assert.equal(rows('gear').length,before);values.d_inventory_pick='item:thermal-detonator';click('inventory_buy');assert.equal(values.credits,500);assert.match(values.d_inventory_status,/insufficient/i);click('tab_build');click('use_starting');assert.match(values.d_status,/only granted/);click('level_up');click('apply_build');assert.equal(values.level,2);assert.equal(values.credits,500);assert.equal(rows('gear').find(x=>x.name==='Bacta Patch').quantity,3);
// Draft changes never commit unless Apply. Preserve custom rows and HP at zero.
values['repeating_abilities_-manual_name']='Homebrew';values.hp=0;click('level_up');assert.equal(values.level,2);set('d_sub_trooper','commando');click('cancel_build');assert.equal(values.level,2);assert.equal(values.tab,'combat');assert.equal(values.hp,0);assert.ok(rows('abilities').some(r=>r.name==='Homebrew'));
// Starting choices invalid without override; no orphan rows.
reset();click('begin_pc');set('d_class','trooper');click('apply_build');assert.equal(values.bb_ready,undefined);assert.match(values.d_status,/Resolve/);assert.equal(rows('gear').length,0);
// Every bestiary creature uses native selection and retains exact stats/actions.
for(const e of d.enemies){reset();click('open_npc');values.d_enemy=e.id;click('create_npc');assert.equal(values.bb_ready,1);assert.equal(values.sheet_type,'npc');assert.equal(values.hp,e.hp);assert.equal(values.ac,e.ac);assert.equal(values.ep,e.encounterPoints);assert.equal(rows('attacks').length+rows('abilities').length,ex.enemyPacket(e).rows.attacks.length+ex.enemyPacket(e).rows.abilities.length);values.hp=1;click('create_npc');assert.equal(values.hp,1);assert.match(values.d_status,/new blank/);}
for(const id of ['light-chassis','medium-chassis','heavy-chassis','horror']){reset();click('open_npc');values.d_companion=id;values.d_owner_level=7;click('create_companion');assert.equal(values.bb_ready,1);assert.equal(values.sheet_type,'npc');assert.ok(values.hp>0);}
reset();click('open_npc');click('create_custom_npc');assert.equal(values.character_name,'Custom NPC');set('str',18);assert.equal(values.str_mod,4);
reset();values['repeating_gear_-old_name']='Legacy item';click('open_npc');values.d_enemy='rancor';click('create_npc');assert.equal(values.bb_ready,undefined);assert.equal(values['repeating_gear_-old_name'],'Legacy item');assert.match(values.d_status,/Existing sheet rows/);
reset();click('begin_pc');click('roll_scores');assert.equal(values.d_rolled,'10, 11, 12, 13, 14, 15');assert.equal(rolls,1);
// Native level HP roll is a staged adjustment; cancel does not affect play.
base(d.classes.find(c=>c.id==='trooper'));click('apply_build');const maxBefore=values.hp_max;click('level_up');click('roll_hp');assert.equal(values.hp_max,maxBefore);assert.equal(values.d_hp_adjust,4-(Number(core.getClass(JSON.parse(values.bb_draft)).hitDie.slice(2))/2+1));click('apply_build');assert.equal(values.level,2);assert.equal(values.hp_max,maxBefore+4+2);assert.equal(values.hit_dice,2);assert.ok(rows('resources').some(r=>r.name==='Action Surge'));
// Unequipping and re-equipping a spent Gadget does not grant free uses.
base(d.classes.find(c=>c.id==='agent'));values.d_gadget_pick='flamethrower';click('gadget_add');click('apply_build');assert.equal(values.bb_ready,1);let fl=lookup('resources','Flamethrower');assert.ok(fl);values[fl+'current']=0;click('tab_build');click('gadget_unequip');click('apply_build');assert.ok(!lookup('resources','Flamethrower'));click('tab_build');click('gadget_add');click('apply_build');fl=lookup('resources','Flamethrower');assert.equal(values[fl+'current'],0);click('long_resources');assert.equal(values[fl+'current'],2);
// Verify every canonical starting item is resolvable and no gadgets in purchase catalogue.
for(const p of Object.values(starts))for(const id of [...kit,...p.items,...p.weapons,...(p.armor?[p.armor]:[]),...p.choices.flat()])assert.ok(ctx.bbItem(id),id);
assert.ok(!html.includes('name="attr_import_packet"'));assert.ok(!html.includes('!bb-encounter'));assert.match(html,/name="act_level_up"/);assert.match(html,/name="act_create_npc"/);
assert.equal(overrideCount,0,`Unexpected review warnings: ${[...overrideReasons].join('; ')}`);
console.log(`Overrides: ${overrideCount}/${levels}; reasons: ${[...overrideReasons].join('; ')||'none'}`);
console.log(`PASS: ${pcCount} full 1–18 progression routes (${levels} committed levels), 70 native NPC creations, 4 companion bases, custom NPC, starting packages, draft/cancel, inventory purchase, legacy overwrite safety, spent resource preservation and native dice callback.`);
