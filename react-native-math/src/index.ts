import { getHostComponent, NitroModules } from 'react-native-nitro-modules'
import type { Math } from './specs/Example.nitro'
// TODO: Export all HybridObjects here for the user
export const NitroMath = NitroModules.createHybridObject<Math>('Math')

export const Camera = getHostComponent('CameraView', () => ({
  uiViewClassName: 'CameraView',
  supportsRawText: false,
  bubblingEventTypes: {},
  directEventTypes: {},
  validAttributes: {
    enableFlash: true,
  },
}))
