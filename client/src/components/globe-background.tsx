import { useRef, useEffect } from "react";
import Globe from "react-globe.gl";

const GlobeBackground = () => {
  const globeEl = useRef<any>(null);

  useEffect(() => {
    const globe = globeEl.current;
    if (globe) {
      globe.controls().autoRotate = true;
      globe.controls().autoRotateSpeed = 0.5;
      globe.pointOfView({ altitude: 2.5 });
    }
  }, []);

  return (
    <div className="absolute inset-0 -z-10">
      <Globe
        ref={globeEl}
        width={window.innerWidth}
        height={window.innerHeight}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
        backgroundColor="rgba(0,0,0,0)"
      />
    </div>
  );
};

export default GlobeBackground;
