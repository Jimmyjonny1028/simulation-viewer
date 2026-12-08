import { type CSSProperties, type ReactNode, useMemo, useState } from "react"
import {
  getSimulationOptions,
  getSimulationResult,
} from "../data/get-simulation-result"
import type {
  AcSweepView,
  SimulationCircuitJson,
  SimulationResult,
} from "../data/types"
import { SimulationResults } from "./SimulationResults"
import { styles } from "./simulation-viewer-styles"

export type AcSweepDisplay = AcSweepView | "both"
export interface SimulationViewerProps {
  circuitJson: SimulationCircuitJson
  simulationExperimentId?: string
  onSimulationChange?: (simulationExperimentId: string) => void
  acSweepView?: AcSweepDisplay
  onAcSweepViewChange?: (view: AcSweepDisplay) => void
  hideControls?: boolean
  hideGrid?: boolean
  isLoading?: boolean
  error?: string | null
  width?: number
  height?: number
  plotHeight?: number
  className?: string
  containerStyle?: CSSProperties
}

type RenderResult =
  | { simulationResults: SimulationResult[]; error?: never }
  | { error: string; simulationResults?: never }

export function SimulationViewer({
  circuitJson,
  simulationExperimentId,
  onSimulationChange,
  acSweepView: controlledAcView,
  onAcSweepViewChange,
  hideControls = false,
  hideGrid = false,
  isLoading = false,
  error,
  width,
  height = 500,
  plotHeight,
  className = "",
  containerStyle,
}: SimulationViewerProps): React.JSX.Element {
  const options = useMemo(
    () => getSimulationOptions(circuitJson),
    [circuitJson],
  )
  const [selectedId, setSelectedId] = useState<string>()
  const [localAcView, setLocalAcView] = useState<AcSweepDisplay>("both")
  const acView = controlledAcView ?? localAcView
  const activeId =
    simulationExperimentId ??
    (options.some((option) => option.id === selectedId)
      ? selectedId
      : options[0]?.id)
  const active = options.find((option) => option.id === activeId)
  const result = useMemo((): RenderResult | undefined => {
    if (!activeId || isLoading || error) return undefined
    try {
      if (!active) throw new Error(`Simulation "${activeId}" was not found`)
      const simulationResult = getSimulationResult({
        circuitJson,
        simulationExperimentId: activeId,
        acSweepView: acView === "both" ? "magnitude" : acView,
      })
      const simulationResults = [simulationResult]
      if (simulationResult.kind === "ac_sweep" && acView === "both")
        simulationResults.push(
          getSimulationResult({
            circuitJson,
            simulationExperimentId: activeId,
            acSweepView: "phase",
          }),
        )
      return { simulationResults }
    } catch (cause) {
      return { error: cause instanceof Error ? cause.message : String(cause) }
    }
  }, [circuitJson, activeId, active, acView, isLoading, error])
  const simulationResult = result?.simulationResults?.[0]
  const renderError = error ?? result?.error
  const selectors = active && (
    <>
      {options.length > 1 ? (
        <select
          aria-label="Simulation"
          value={activeId}
          title={active.name}
          onChange={(event) => {
            setSelectedId(event.target.value)
            onSimulationChange?.(event.target.value)
          }}
        >
          {options.map((option, index) => (
            <option key={option.id} value={option.id}>
              {option.name}
              {options
                .slice(0, index)
                .some((previous) => previous.name === option.name)
                ? ` (${options.slice(0, index).filter((previous) => previous.name === option.name).length + 1})`
                : ""}
            </option>
          ))}
        </select>
      ) : null}
      {simulationResult?.kind === "ac_sweep" && (
        <select
          className="simv-ac-view"
          aria-label="AC view"
          value={acView}
          onChange={(event) => {
            const view = event.target.value as AcSweepDisplay
            setLocalAcView(view)
            onAcSweepViewChange?.(view)
          }}
        >
          <option value="both">Magnitude + phase</option>
          <option value="magnitude">Magnitude</option>
          <option value="phase">Phase</option>
        </select>
      )}
    </>
  )
  let message: ReactNode
  if (isLoading)
    message = (
      <Message title="Running simulation…">
        Waiting for simulation results.
      </Message>
    )
  else if (renderError)
    message = (
      <Message title="Unable to display simulation" error>
        {renderError}
      </Message>
    )
  else if (!active)
    message = (
      <Message title="No simulation found">
        Open Circuit JSON containing saved simulation results.
      </Message>
    )
  else if (
    !simulationResult ||
    (!simulationResult.series.some((series) => series.points.length > 0) &&
      simulationResult.operatingPoints.length === 0)
  )
    message = (
      <Message title="No recorded results">
        This simulation has no saved samples yet.
      </Message>
    )

  return (
    <div
      className={`simv ${className}`}
      style={{ width: width ?? "100%", height, ...containerStyle }}
      aria-label="Simulation viewer"
      aria-busy={isLoading}
    >
      <style>{styles}</style>
      {!hideControls &&
        active &&
        (options.length > 1 || simulationResult?.kind === "ac_sweep") && (
          <div className="simv-selectors">{selectors}</div>
        )}
      {message ?? (
        <SimulationResults
          key={activeId}
          simulationResults={result!.simulationResults!}
          plotHeight={plotHeight}
          showGrid={!hideGrid}
        />
      )}
    </div>
  )
}

function Message({
  title,
  children,
  error = false,
}: {
  title: string
  children: ReactNode
  error?: boolean
}): React.JSX.Element {
  return (
    <div className="simv-message" role={error ? "alert" : "status"}>
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  )
}
