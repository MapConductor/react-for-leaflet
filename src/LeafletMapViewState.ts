import { useState } from 'react';
import {
  LeafletMapViewState,
  type LeafletMapViewStateInterface,
  type LeafletMapViewStateParams,
} from '@mapconductor/js-for-leaflet';

// The view state itself lives in @mapconductor/js-for-leaflet, shared with
// vue-for-leaflet. Only the React hook stays here.
export { LeafletMapViewState };
export type { LeafletMapViewStateInterface, LeafletMapViewStateParams };

export function useLeafletMapViewState(
  params: LeafletMapViewStateParams = {},
): LeafletMapViewStateInterface {
  const [state] = useState(() => new LeafletMapViewState(params));
  return state;
}
