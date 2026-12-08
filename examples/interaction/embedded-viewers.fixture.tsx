import {
  acDecadeSweepCircuitJson,
  mixedTransientCircuit,
} from "examples/data/circuit-to-svg"
import { SimulationViewer } from "lib"

export default () => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(2,minmax(0,1fr))",
      gap: 16,
      height: "100%",
    }}
  >
    <SimulationViewer
      circuitJson={mixedTransientCircuit}
      containerStyle={{ height: "100%" }}
    />
    <SimulationViewer
      circuitJson={acDecadeSweepCircuitJson}
      hideControls
      containerStyle={{ height: "100%" }}
    />
  </div>
)
