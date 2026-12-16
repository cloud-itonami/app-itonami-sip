<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sip — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sip-v1`
- **Display Name**: Spirit in Physics Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `spiritInPhysicsSipToRepositoryAnchor` -> `gov.RepositoryAnchor`, `spiritInPhysicsSipToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SpiritEntity` (PK: `entityId`) — A living spirit character in the SIP world, representing the game's inhabitants that players can interact with and accompany.
- `ResearchSession` (PK: `sessionId`) — A session in which a researcher studies the spirit-in-physics phenomena, collecting data and generating lore.
- `StoryBibleArtifact` (PK: `artifactId`) — A canonical lore document from the story-bible source of truth that governs narrative consistency across the SIP world.
- `KotobaRecord` (PK: `recordId`) — A content-addressed durable record in the Kotoba distributed layer, used for game state persistence and cross-node consistency.
- `RenderPipeline` (PK: `pipelineId`) — A GPU render pipeline configuration that compiles game scenes via kami-render (Rust/wgpu) into WebGPU output.
- `WaterCityDistrict` (PK: `districtId`) — A geographic district within the water-city Tokyo 2065 setting, each with its own spirit population and lore.
