// Enerji haritası yorumları: çakra × arkana tablolarını tek yerden sunar.
import type { Chakra, ChakraArc } from './chakraTypes';
import { CHAKRA_ARC_A } from './chakraA';
import { CHAKRA_ARC_B } from './chakraB';
import { CHAKRA_ARC_C } from './chakraC';
import { CHAKRA_ARC_D, CHAKRA_INFO } from './chakraD';
export { CHAKRA_INFO };
export const chakraArc = (c: Chakra, n: number): ChakraArc | undefined => (CHAKRA_ARC_A[c] ?? CHAKRA_ARC_B[c] ?? CHAKRA_ARC_C[c] ?? CHAKRA_ARC_D[c])?.[n];
