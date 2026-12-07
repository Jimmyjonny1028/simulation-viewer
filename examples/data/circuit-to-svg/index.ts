/*
 * Fixtures in this directory are adapted from tscircuit/circuit-to-svg at
 * https://github.com/tscircuit/circuit-to-svg/tree/8c0c6c67833fcb74fab0f2fc0626b87a59f4fd4b
 *
 * ISC License — Copyright: tscircuit contributors.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
 * REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
 * AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
 * INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
 * LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
 * OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
 * PERFORMANCE OF THIS SOFTWARE.
 */
import type { CircuitJson } from "circuit-json"
import {
  acDecadeSweepCircuitJson,
  dcOperatingPointCircuitJson,
} from "./non-transient"
import { mixedTransientCircuit } from "./transient"

export * from "./transient"
export * from "./non-transient"
export * from "./large-recording"
export const upstreamRevision = "8c0c6c67833fcb74fab0f2fc0626b87a59f4fd4b"
export const transientCircuit = mixedTransientCircuit
export const acCircuit = acDecadeSweepCircuitJson
export const biasCircuit = dcOperatingPointCircuitJson
export const multipleSimulations: CircuitJson = [
  ...transientCircuit,
  ...acCircuit,
  ...biasCircuit,
]
