import '../../shared/claims-core.js';
import type { Claim } from '../types/claim';

const core = globalThis.__MEGAMP_CLAIMS_CORE__;

export const SAMPLE_CLAIMS: readonly Claim[] = core.SAMPLE_CLAIMS;

export function getInitialClaims(): Claim[] {
  return core.cloneSampleClaims();
}
