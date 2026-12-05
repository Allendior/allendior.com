import { Environment, Lightformer } from '@react-three/drei'

// Image-based lighting built in code (no HDR file to download or license):
// a soft studio of light panels — warm gold key, cool navy rim, gentle top fill.
// Only used for lighting/reflections; the visible background is GradientBackground.
export default function Env({ intensity }: { intensity: number }) {
  return (
    <Environment resolution={256} environmentIntensity={intensity}>
      {/* top fill */}
      <Lightformer form="rect" intensity={2.2} color="#fff4e2" position={[0, 6, 1]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
      {/* warm key, front-right */}
      <Lightformer form="rect" intensity={3} color="#ffd9a8" position={[4, 2, 4]} scale={[4, 6, 1]} target={[0, 1, 0]} />
      {/* cool rim, back-left */}
      <Lightformer form="rect" intensity={2.4} color="#8fa6ff" position={[-5, 2, -3]} scale={[3, 6, 1]} target={[0, 1, 0]} />
      {/* soft gold kicker from below */}
      <Lightformer form="ring" intensity={1.2} color="#c9a84c" position={[0, -3, 3]} scale={3} target={[0, 1, 0]} />
    </Environment>
  )
}
