import type {
  HybridObject,
  HybridView,
  HybridViewMethods,
  HybridViewProps,
} from 'react-native-nitro-modules'

// TODO: Export specs that extend HybridObject<...> here
export interface Math extends HybridObject<{
  android: 'kotlin'
  ios: 'swift'
}> {
  add(a: number, b: number): number
}

export interface CameraProps extends HybridViewProps {
  enableFlash: boolean
}
export interface CameraMethods extends HybridViewMethods {}

export type CameraView = HybridView<CameraProps, CameraMethods>
