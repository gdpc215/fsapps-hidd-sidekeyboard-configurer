// import { Injectable } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';

// export interface KeyMapping {
//   keyId: number;          // physical key index (0..n)
//   usagePage: number;      // HID usage page
//   usage: number;          // HID usage
// }

// export interface KeyLighting {
//   keyId: number;
//   r: number;
//   g: number;
//   b: number;
// }

// export interface KeyboardState {
//   keyMappings: Map<number, KeyMapping>;
//   lighting: Map<number, KeyLighting>;
// }

// @Injectable({ providedIn: 'root' })
// export class KeyboardModelService {
//   private readonly _state = new BehaviorSubject<KeyboardState>({
//     keyMappings: new Map(),
//     lighting: new Map()
//   });

//   readonly state$ = this._state.asObservable();

//   get snapshot(): KeyboardState {
//     return this._state.value;
//   }

//   setKeyMapping(mapping: KeyMapping) {
//     console.log('[Model] setKeyMapping:', mapping);
//     const next: KeyboardState = {
//       keyMappings: new Map(this.snapshot.keyMappings),
//       lighting: new Map(this.snapshot.lighting)
//     };

//     next.keyMappings.set(mapping.keyId, mapping);
//     this._state.next(next);
//   }

//   getKeyMapping(keyId: number): KeyMapping | undefined {
//     const found = this.snapshot.keyMappings.get(keyId);
//     console.log('[Model] getKeyMapping:', { keyId, found });
//     return found;
//   }

//   setKeyLighting(lighting: KeyLighting) {
//     console.log('[Model] setKeyLighting:', lighting);
//     const next: KeyboardState = {
//       keyMappings: new Map(this.snapshot.keyMappings),
//       lighting: new Map(this.snapshot.lighting)
//     };

//     next.lighting.set(lighting.keyId, lighting);
//     this._state.next(next);
//   }

//   getKeyLighting(keyId: number): KeyLighting | undefined {
//     const found = this.snapshot.lighting.get(keyId);
//     console.log('[Model] getKeyLighting:', { keyId, found });
//     return found;
//   }

//   bulkSetMappings(mappings: KeyMapping[]) {
//     console.log('[Model] bulkSetMappings: count=', mappings.length);
//     const next: KeyboardState = {
//       keyMappings: new Map(this.snapshot.keyMappings),
//       lighting: new Map(this.snapshot.lighting)
//     };

//     mappings.forEach(m => next.keyMappings.set(m.keyId, m));
//     this._state.next(next);
//   }

//   getAllKeyMappings(): KeyMapping[] {
//     const all = Array.from(this.snapshot.keyMappings.values());
//     console.log('[Model] getAllKeyMappings: count=', all.length);
//     return all;
//   }

//   bulkSetLighting(lights: KeyLighting[]) {
//     console.log('[Model] bulkSetLighting: count=', lights.length);
//     const next: KeyboardState = {
//       keyMappings: new Map(this.snapshot.keyMappings),
//       lighting: new Map(this.snapshot.lighting)
//     };

//     lights.forEach(l => next.lighting.set(l.keyId, l));
//     this._state.next(next);
//   }

//   getAllKeyLighting(): KeyLighting[] {
//     const all = Array.from(this.snapshot.lighting.values());
//     console.log('[Model] getAllKeyLighting: count=', all.length);
//     return all;
//   }

//   reset() {
//     console.log('[Model] reset: clearing model state');
//     this._state.next({
//       keyMappings: new Map(),
//       lighting: new Map()
//     });
//   }
// }
