import { useEffect, useRef } from "react";
import { useRive } from "@rive-app/react-canvas";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

// Reduced motion via Data Binding.
// The .riv needs a View Model (here "Hero") with a Boolean "prefersReducedMotion".
export default function HeroAnimation() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const vmiRef = useRef(null);

  const { RiveComponent } = useRive({
    src: "/hero.riv",
    stateMachine: "State Machine 1",
    autoplay: true,
    autoBind: false, // bind manually so the value is set before frame one
    onRiveReady: (rive) => {
      const vm = rive.viewModelByName("Hero");
      const vmi = vm.defaultInstance();

      vmi.boolean("prefersReducedMotion").value =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      rive.setViewModelInstance(vmi);
      rive.bind();
      vmiRef.current = vmi;
    },
  });

  // Keep Rive in sync if the user changes the setting while the page is open
  useEffect(() => {
    if (vmiRef.current) {
      vmiRef.current.boolean("prefersReducedMotion").value = prefersReducedMotion;
    }
  }, [prefersReducedMotion]);

  return <RiveComponent />;
}
