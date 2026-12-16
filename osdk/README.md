<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-meisai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-meisai-v1`
- **Display Name**: Meisai Statement Ingestion Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `meisaiStatementIngestionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `meisaiStatementIngestionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SourcePortal` (PK: `entityId`) — A registered card-statement source portal (e.g. sumitclub.jp) that the fetch leg can read from.
- `StatementBatch` (PK: `entityId`) — A batch of card-statement records ingested from a source portal into the Datom log.
- `StatementRecord` (PK: `entityId`) — An individual card-statement line item within a batch, representing a single transaction or fee.
- `DatomLogEntry` (PK: `entityId`) — An append-only EAVT datom entry in the local kotoba Datom log, content-addressed.
- `GuardViolation` (PK: `entityId`) — A recorded violation of structural invariants during ingestion (e.g. credential-shaped keys detected).
- `RecurringHandoff` (PK: `entityId`) — A scheduled recurring task for automated statement fetching and ingestion handoffs.
