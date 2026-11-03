import {describe,it,expect} from 'vitest';
import {occasions,gifts,recommend} from './data';
describe('occasion recommendations',()=>{
 it('offers a free thoughtful gesture for every occasion',()=>{for(const o of occasions){const results=recommend(o.id,0);expect(results.length).toBeGreaterThan(0);expect(results.every(g=>g.budget===0)).toBe(true);}});
 it('respects budget and occasion',()=>{expect(recommend('baby',100).every(g=>g.budget<=100&&g.occasions.includes('baby'))).toBe(true);expect(recommend('condolence',500).some(g=>g.id==='sun')).toBe(false);});
 it('has complete content and HTTPS external shop links',()=>{for(const o of occasions){expect(o.phrases.length).toBeGreaterThanOrEqual(3);expect(o.tasks.length).toBe(5);}for(const g of gifts){expect(g.url===''||new URL(g.url).protocol==='https:').toBe(true);}});
});
