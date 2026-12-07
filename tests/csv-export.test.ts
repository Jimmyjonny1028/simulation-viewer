import { expect, test } from "bun:test"
import { createLargeCircuit } from "../examples/data/circuit-to-svg/large-recording"
import { scopeCircuit } from "../examples/data/circuit-to-svg/transient"
import { getSimulationResult, toSimulationCsv } from "../lib/data"

test("CSV preserves every original sample and its full numeric precision", () => {
  const simulationResult = getSimulationResult({
    circuitJson: createLargeCircuit(),
    simulationExperimentId: "saved_waveform",
  })
  const csv = toSimulationCsv(simulationResult)
  const lines = csv.trimEnd().split("\r\n")
  expect(lines.length).toBe(200002)
  const point = simulationResult.series[0]!.points[175421]!
  expect(lines[175422]).toBe(
    `${simulationResult.series[0]!.label},${point.x},ms,${point.y},V`,
  )
})

test("CSV quotes labels and exports physical units instead of scope divisions", () => {
  const simulationResult = getSimulationResult({
    circuitJson: scopeCircuit,
    simulationExperimentId: "exp-probe-display-test",
  })
  simulationResult.series = [simulationResult.series[0]!]
  simulationResult.series[0]!.label = 'CH1, "output"'
  const csv = toSimulationCsv(simulationResult)
  expect(csv).toMatch(/"CH1, ""output""",0,ms,3.25,V/)
  expect(csv).not.toMatch(/,div/)
})
