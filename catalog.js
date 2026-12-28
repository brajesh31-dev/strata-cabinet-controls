// Three independent original folios; target fixed once, actual implemented count derives from entries.
import {ITEMS as ITEMS_A, TARGET as TARGET_A} from './catalog-a.js';
import {ITEMS_B, TARGET as TARGET_B} from './catalog-b.js';
import {ITEMS_C, TARGET as TARGET_C} from './catalog-c.js';
if(TARGET_A!==76||TARGET_B!==TARGET_A||TARGET_C!==TARGET_A)throw new Error('Strata target mismatch');
export const TARGET=TARGET_A;
export const ITEMS=[...ITEMS_A,...ITEMS_B,...ITEMS_C];
