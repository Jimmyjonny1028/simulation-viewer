import { mixedTransientCircuit } from "examples/data/circuit-to-svg"
import { SimulationViewer } from "lib"

export default () => (
  <SimulationViewer
    circuitJson={[mixedTransientCircuit[0]!]}
    containerStyle={{ height: "100%" }}
  />
)
