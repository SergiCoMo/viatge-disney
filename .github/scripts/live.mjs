// Fetches Disneyland Paris park hours, wait times and show times from ThemeParks.wiki
// and writes them to a JSON file that the trip page reads.
import {writeFileSync,mkdirSync} from 'node:fs';
import {dirname} from 'node:path';

const OUT=process.argv[2]||'out/live.json';
const END=new Date('2027-01-08T12:00:00+01:00'); // the trip is over: stop updating
if(new Date()>END){console.log('Trip finished, nothing to do');process.exit(0)}

const BASE='https://api.themeparks.wiki/v1';
async function get(path){
  const r=await fetch(BASE+path,{headers:{'user-agent':'viatge-disney (GitHub Action)'}});
  if(!r.ok)throw new Error(`${path}: HTTP ${r.status}`);
  return r.json();
}

const {destinations}=await get('/destinations');
const dest=destinations.find(d=>d.slug==='disneylandparis'||/disneyland\s*paris/i.test(d.name));
if(!dest)throw new Error('Disneyland Paris not found in /destinations');
const parcs=dest.parks.map(p=>({id:p.id,nom:p.name,clau:/studios|adventure\s*world/i.test(p.name)?'daw':'dlp'}));

const today=new Date().toISOString().slice(0,10);
const until=new Date(Date.now()+45*864e5).toISOString().slice(0,10);
const out={actualitzat:new Date().toISOString(),font:'ThemeParks.wiki',parcs,horaris:{},atraccions:[],espectacles:[]};

for(const p of parcs){
  const live=await get(`/entity/${p.id}/live`);
  for(const e of live.liveData||[]){
    if(e.entityType==='ATTRACTION')out.atraccions.push({nom:e.name,parc:p.clau,estat:e.status,espera:e.queue?.STANDBY?.waitTime??null});
    else if(e.entityType==='SHOW'&&e.showtimes?.length)out.espectacles.push({nom:e.name,parc:p.clau,hores:e.showtimes.map(s=>s.startTime).filter(Boolean)});
  }
  const sch=await get(`/entity/${p.id}/schedule`);
  out.horaris[p.clau]=(sch.schedule||[])
    .filter(s=>['OPERATING','EXTRA_HOURS'].includes(s.type)&&s.date>=today&&s.date<=until)
    .map(s=>({data:s.date,tipus:s.type,obre:s.openingTime,tanca:s.closingTime}));
}

mkdirSync(dirname(OUT),{recursive:true});
writeFileSync(OUT,JSON.stringify(out));
console.log(`OK: ${parcs.length} parks, ${out.atraccions.length} attractions, ${out.espectacles.length} shows`);
