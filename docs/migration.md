# Host integration and release

This repository owns `@tscircuit/simulation-viewer`. The implementation was developed and reviewed in [ShiboSoftwareDev/simulation-viewer #1](https://github.com/ShiboSoftwareDev/simulation-viewer/pull/1). [Runframe #6597](https://github.com/tscircuit/runframe/pull/6597) is a separate evaluation integration, currently pinned to the prototype's prebuilt GitHub package. Replace that dependency with the first organization release before merging the integration.

## Ownership boundaries

| Layer | Responsibility |
| --- | --- |
| `simulation-viewer` | Embeddable React plots, contextual selectors, inline trace toggles/readouts, and UI states. |
| `simulation-viewer/data` | Circuit JSON result interpretation, physical units, labels, scope transforms, and recorded eye-window folding. No React or SVG generation. |
| `circuit-to-svg` | Static graph and combined schematic SVG exports. Existing APIs remain intact. |
| Simulation engine/host | Running simulations, storing results, and passing loading/error state into the viewer. |

The data module is deliberately separate so its pure helpers can later move to a common Circuit JSON utility package. When that happens, both the viewer and static exporter should depend on the common module. Do not make the exporter depend on the React entrypoint, and do not make the viewer call the static SVG converter.

## Runframe transition

After this package is reviewed and released under its final name, replace:

```tsx
import { AnalogSimulationViewer } from "@tscircuit/schematic-viewer"

<AnalogSimulationViewer
  circuitJson={circuitJson}
  hideSchematic={hideSchematicInAnalogSimulation}
  containerStyle={{ height: "100%" }}
/>
```

with:

```tsx
import { SimulationViewer } from "@tscircuit/simulation-viewer"

<SimulationViewer
  circuitJson={circuitJson}
  isLoading={isAnalogSimulationGraphPending}
  error={analogSimulationError?.message}
  containerStyle={{ height: "100%" }}
/>
```

`@tscircuit/simulation-viewer` is the package name used by this implementation. Before the first release, build and pack it locally as described in the README.

The host owns the surrounding border, tabs, application title, and export actions. Use `hideControls` when it also owns result selection, and pass `simulationExperimentId`, `eyeDiagramId`, and `acSweepView` as appropriate. `hideGrid` hides plot grid lines. The viewer uses a single light appearance. `toSimulationCsv` is a headless helper for host export actions.

The Runframe simulation tab uses the standalone results viewer by default. Explicit `hideSchematicInAnalogSimulation={false}` retains the previous combined schematic/graph renderer in the host; the standalone package has no schematic renderer or ignored compatibility props. Hosts can also compose their existing `SchematicViewer` in a separate pane. Schematic-specific `colorOverrides` are not a viewer prop; use scoped chart CSS variables for styling.

Check loading/error behavior, experiment selection, layout at narrow widths, and large recordings in the actual host before deleting the old component. Passing the Cosmos fixtures does not establish that Runframe/Desktop migration is complete.

## Release and host rollout

1. Review the package API and run the complete checks on real saved SPICE/channel recordings.
2. Set up the organization's publication workflow and release the package.
3. Replace the prototype dependency and import in Runframe with the released `@tscircuit/simulation-viewer` package.
4. Verify the actual host integration and bundled dependencies before migrating additional consumers such as Desktop.

Package publication and host integration merges are separate from this implementation PR.
