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
