import { useRive, SemanticMode } from "@rive-app/react-canvas";
import "./rive.css";

// Screen reader semantics. Roles and labels are set in the Rive Editor's
// Semantics panel; this turns them on at runtime (they're off by default).
// Note: semanticsMode and semanticsOptions are experimental. Pin your runtime version.
export default function LoginAnimation() {
  const { RiveComponent } = useRive({
    src: "/login.riv",
    stateMachine: "State Machine 1",
    autoplay: true,
    autoBind: true,
    semanticsMode: SemanticMode.Enabled,
    semanticsOptions: {
      riveCanvasLabel: "Login experience",
    },
  });

  return <RiveComponent className="rive-container" />;
}
