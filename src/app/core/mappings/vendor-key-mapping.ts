// import { KEY_ENTRIES } from './vendor-key-data';

// // Compute numeric vendor code from an entry: usage = value2 | (value1 << 8)
// function codeFromEntry(e: any): number {
//   const v1 = e.value1 || 0;
//   const v2 = e.value2 || 0;
//   return (v2 & 0xff) | ((v1 & 0xff) << 8);
// }

// const codeToLogical = new Map<number, string>();
// const logicalToLabel = new Map<string, string>();

// // Build maps at module init using manufacturer's data only.
// for (const e of KEY_ENTRIES) {
//   try {
//     const code = codeFromEntry(e);
//     if (e.code && typeof e.code === 'string' && e.code.length > 0) {
//       // Prefer the first declared mapping for a numeric code
//       if (!codeToLogical.has(code)) codeToLogical.set(code, e.code);
//       // Use the manufacturer-provided human name as the label
//       const label = (e.name || '').trim();
//       if (e.code && !logicalToLabel.has(e.code)) {
//         // KC_NO should be treated as empty label per manufacturer behavior
//         if (e.code === 'KC_NO') logicalToLabel.set(e.code, '');
//         else if (label === ' ' || label === '') logicalToLabel.set(e.code, '');
//         else logicalToLabel.set(e.code, label);
//       }
//     }
//   } catch (err) {
//     // ignore malformed entries
//   }
// }

// export function mapCodeToLogical(code: number): string | null {
//   return codeToLogical.get(code) || null;
// }

// export function mapLogicalToLabel(logical: string): string | null {
//   return logicalToLabel.get(logical) ?? null;
// }

// export default { mapCodeToLogical, mapLogicalToLabel };
