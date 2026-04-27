import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Sphere, Stars } from '@react-three/drei';

function FloatingCore() {
  useFrame(({ clock, camera }) => {
    camera.position.x = Math.sin(clock.elapsedTime * 0.2) * 0.35;
    camera.position.y = Math.cos(clock.elapsedTime * 0.18) * 0.25;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <Stars radius={50} depth={20} count={1400} factor={4} saturation={0} fade speed={0.5} />
      <Float speed={2.2} rotationIntensity={1.4} floatIntensity={1.5}>
        <Sphere args={[1.25, 128, 128]}>
          <MeshDistortMaterial
            color="#7c3aed"
            distort={0.38}
            speed={2.2}
            roughness={0}
            metalness={0.45}
          />
        </Sphere>
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.55} />
    </>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 4] }}>
      <FloatingCore />
    </Canvas>
  );
}

