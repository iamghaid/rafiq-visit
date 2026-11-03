import {describe,it,expect} from 'vitest';
import {occasions,gifts,recommend} from './data';
describe('occasion recommendations',()=>{
 it('offers a free thoughtful gesture for every occasion',()=>{for(const o of occasions){const results=recommend(o.id,0);expect(results.length).toBeGreaterThan(0);expect(results.every(g=>g.budget===0)).toBe(true);}});
 it('respects budget and occasion',()=>{expect(recommend('baby',100).every(g=>g.budget<=100&&g.occasions.includes('baby'))).toBe(true);expect(recommend('condolence',500).some(g=>g.id==='sun')).toBe(false);});
 it('has complete content and HTTPS external shop links',()=>{for(const o of occasions){expect(o.phrases.length).toBeGreaterThanOrEqual(3);expect(o.tasks.length).toBe(5);}for(const g of gifts){expect(g.url===''||new URL(g.url).protocol==='https:').toBe(true);}});
});

// Sourced catalog filters should never silently substitute a different arrangement.
import {catalogMatches,defaultFilters} from './CatalogFilters';
describe('flower catalog',()=>{
 it('offers sourced vase, bouquet, box and basket choices',()=>{for(const style of ['vase','bouquet','box','basket'])expect(gifts.some(g=>g.style===style&&g.source)).toBe(true);});
 it('filters exact arrangement and selected price ceiling',()=>{const matches=gifts.filter(g=>catalogMatches(g,{...defaultFilters,shape:'vase',maxBudget:350}));expect(matches.length).toBeGreaterThan(0);expect(matches.every(g=>g.style==='vase'&&g.budget<=350)).toBe(true);});
 it('has unique ids, source links and observation dates for merchant products',()=>{expect(new Set(gifts.map(g=>g.id)).size).toBe(gifts.length);for(const g of gifts.filter(g=>g.source)){expect(g.url.startsWith('https:')).toBe(true);expect(g.image.startsWith('https:')).toBe(true);expect(g.checkedAt).toBe('2026-11-03');}});
});

import {words,getWords,channels,voices,occasionIdeas} from './occasionContent';
import {cardDesigns} from './cardDesign';
describe('occasion writing and planning',()=>{
 it('covers every occasion, channel and voice without empty or overlong card suggestions',()=>{for(const o of occasions)for(const c of channels){expect(words[o.id][c.id]).toHaveLength(3);for(const v of voices){const text=getWords(o.id,c.id,v.id,'نورة');expect(text.startsWith('نورة، ')).toBe(true);expect(text.length).toBeLessThanOrEqual(240);expect(text.length).toBeGreaterThan(30);}}});
 it('keeps baby ideas relevant to both parents and child and all occasion ideas actionable',()=>{expect(occasionIdeas.baby).toHaveLength(6);for(const o of occasions){expect(occasionIdeas[o.id].length).toBeGreaterThanOrEqual(3);expect(occasionIdeas[o.id].every(i=>i.title&&i.note)).toBe(true);}expect(occasionIdeas.baby.some(i=>i.title.includes('للأم'))).toBe(true);});
 it('offers eight distinct exported card designs',()=>{expect(cardDesigns).toHaveLength(8);expect(new Set(cardDesigns.map(d=>d.id)).size).toBe(8);expect(new Set(cardDesigns.map(d=>d.bg)).size).toBe(8);});
});

import {composeCard,writingGuides} from './cardWriting';
import {cardFormats} from './cardDesign';
describe('bilingual card writing',()=>{
 it('creates a suitable draft for each occasion in Arabic and English with optional personal text',()=>{for(const lang of ['ar','en'] as const)for(const o of occasions){const g=writingGuides[lang][o.id];expect(g.why.length).toBeGreaterThan(30);expect(g.open).toHaveLength(2);expect(g.close).toHaveLength(2);const draft=composeCard(lang,o.id,1,'A personal memory',0);expect(draft).toContain(g.open[1]);expect(draft).toContain('A personal memory');expect(draft).toContain(g.close[0]);expect(composeCard(lang,o.id,0,'',0)).not.toContain('\n\n\n');}});
 it('defines portrait, square and landscape exports at usable resolution',()=>{expect(cardFormats.map(f=>[f.width,f.height])).toEqual([[1080,1350],[1080,1080],[1080,720]]);});
});

import {visitPhrases,visitStages,visitRules,situations} from './visitGuideData';
import {mapsSearch} from './NearbyShops';
describe('visit-centered guidance',()=>{
 it('has 90 unique phrases and complete stage coverage for every occasion',()=>{expect(visitPhrases).toHaveLength(90);expect(new Set(visitPhrases.map(p=>p.id)).size).toBe(90);for(const o of occasions)for(const stage of visitStages)expect(visitPhrases.some(p=>p.occasion===o.id&&p.stage===stage.id)).toBe(true);});
 it('pairs all 18 situations with a useful reply, an avoid example and explanation',()=>{for(const o of occasions){expect(situations[o.id]).toHaveLength(3);expect(visitRules[o.id].do.length).toBeGreaterThanOrEqual(3);for(const s of situations[o.id]){expect(s.reply.length).toBeGreaterThan(20);expect(s.avoid).not.toBe(s.reply);expect(s.reason.length).toBeGreaterThan(15);}}});
 it('searches the chosen city and occasion need without claiming geolocation',()=>{const url=new URL(mapsSearch('جدة','مستلزمات مواليد'));expect(url.hostname).toBe('www.google.com');expect(url.searchParams.get('query')).toContain('جدة');expect(url.searchParams.get('query')).toContain('مستلزمات مواليد');});
});
