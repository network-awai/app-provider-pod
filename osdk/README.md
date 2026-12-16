<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-provider-pod — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-provider-pod-v1`
- **Display Name**: Provider Pod Surface Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `providerPodSurfaceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `providerPodSurfaceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AiueosArtifact` (PK: `entityId`) — A versioned AIUEOS surface artifact (EDN, CLJK, or WASM) registered in the provider-pod repository.
- `McpComponent` (PK: `entityId`) — An MCP (Model Context Protocol) component built from ClojureScript or TypeScript for the provider-pod surface.
- `MigrationRecord` (PK: `entityId`) — A record tracking a migration step from legacy format to the current provider-pod surface structure.
- `ProviderPodSurface` (PK: `entityId`) — The canonical surface definition for the provider-pod, aggregating artifacts, components, and publications.
- `SurfaceParityCheck` (PK: `entityId`) — A test run verifying parity between the ClojureScript surface and the TypeScript MCP component.
- `SurfacePublication` (PK: `entityId`) — A publication event recording the approval and deployment of a provider-pod surface version.
