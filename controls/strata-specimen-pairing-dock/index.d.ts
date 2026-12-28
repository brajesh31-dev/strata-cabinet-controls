export interface StrataSpecimenPairingDockElement extends HTMLElement { value:{left:"A"|"B"|"C";right:"X"|"Y"|"Z"}[]; readonly pending:"A"|"B"|"C"|null; connect(left:"A"|"B"|"C",right:"X"|"Y"|"Z"):boolean; disconnect(left:"A"|"B"|"C"):boolean; }
declare global {interface HTMLElementTagNameMap {"strata-specimen-pairing-dock":StrataSpecimenPairingDockElement}}
