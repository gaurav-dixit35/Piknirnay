# Engine module card (initial pure-function primitives)

Version: 0.1.0. These generic primitives are not agricultural recommendations. A typed worker client and message round-trip test exist; advice UI intentionally abstains and does not run the simulator without source-backed inputs.

| Module | Implemented behavior | Data / limitation |
|---|---|---|
| M1 validation | Zod farm validation; missing optional fields recorded; confidence penalty, no imputation | Location/crop/district catalogs not yet available |
| M2 suitability | Trapezoid membership; weighted soft scoring; season/water/window/rotation vetoes | Generic caller-supplied rules only; no approved crop rules |
| M7 simulation | Seeded 5,000-draw Monte Carlo; correlated yield/price normals; P10/P50/P90, loss probability, CVaR10, break-even | Caller must supply validated source-backed distributions; no defaults |
| M9 confidence | Mean component score and low/medium/high thresholds with hard abstention | Thresholds provisional and need tuning against expert-reviewed scenarios |
| Other M3–M6, M10–M12 | Not implemented | No licensed weather/yield/price/cost data or reviewed templates |

The 30 structural regression scenarios are labeled `pending-expert-review`; they validate reproducibility and finite outputs, not agronomic correctness.
