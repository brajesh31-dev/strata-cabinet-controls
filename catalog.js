// Thirteen independent original folios; fixed target derives once, actual count from exact entries.
import {ITEMS as ITEMS_A,TARGET as TARGET_A} from './catalog-a.js';
import {ITEMS_B,TARGET as TARGET_B} from './catalog-b.js';
import {ITEMS_C,TARGET as TARGET_C} from './catalog-c.js';
import {ITEMS_D,TARGET as TARGET_D} from './catalog-d.js';
import {ITEMS_E,TARGET as TARGET_E} from "./catalog-e.js";
import {ITEMS_F,TARGET as TARGET_F} from "./catalog-f.js";
import {ITEMS_G,TARGET as TARGET_G} from "./catalog-g.js";
import {ITEMS_H,TARGET as TARGET_H} from "./catalog-h.js";
import {ITEMS_I,TARGET as TARGET_I} from "./catalog-i.js";
import {ITEMS_J,TARGET as TARGET_J} from "./catalog-j.js";
import {ITEMS_K,TARGET as TARGET_K} from "./catalog-k.js";
import {ITEMS_L,TARGET as TARGET_L} from "./catalog-l.js";
import {ITEMS_M,TARGET as TARGET_M} from "./catalog-m.js";
if(TARGET_A!==76||TARGET_B!==TARGET_A||TARGET_C!==TARGET_A||TARGET_D!==TARGET_A||TARGET_E!==TARGET_A||TARGET_F!==TARGET_A||TARGET_G!==TARGET_A||TARGET_H!==TARGET_A||TARGET_I!==TARGET_A||TARGET_J!==TARGET_A||TARGET_K!==TARGET_A||TARGET_L!==TARGET_A||TARGET_M!==TARGET_A)throw new Error('Strata target mismatch');
export const TARGET=TARGET_A;
export const ITEMS=[...ITEMS_A,...ITEMS_B,...ITEMS_C,...ITEMS_D,...ITEMS_E,...ITEMS_F,...ITEMS_G,...ITEMS_H,...ITEMS_I,...ITEMS_J,...ITEMS_K,...ITEMS_L,...ITEMS_M];
