// Two original isolated folios; target fixed once, actual implemented count derives from their entries.
import {ITEMS as ITEMS_A, TARGET as TARGET_A} from './catalog-a.js';
import {ITEMS_B, TARGET as TARGET_B} from './catalog-b.js';
if(TARGET_A!==TARGET_B||TARGET_A!==76)throw new Error('Strata target mismatch');
export const TARGET=TARGET_A;
export const ITEMS=[...ITEMS_A,...ITEMS_B];
