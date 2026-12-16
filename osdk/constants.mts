export const REPO_FULL_NAME = "cloud-itonami/app-itonami-meisai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-meisai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.meisaistatementingestion" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMeisai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Meisai Statement Ingestion Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for member card-statement ingestion into a local kotoba Datom log, governing source portals, statement batches, datom entries, guard violations, and recurring handoffs." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "meisaiStatementIngestionToRepositoryAnchor",
    "fromObject": "SourcePortal",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "meisaiStatementIngestionToCanonicalParent",
    "fromObject": "SourcePortal",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/meisai-statement-ingestion-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SourcePortal": "entityId",
  "StatementBatch": "entityId",
  "StatementRecord": "entityId",
  "DatomLogEntry": "entityId",
  "GuardViolation": "entityId",
  "RecurringHandoff": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-source-portal": {
    "objectType": "SourcePortal",
    "primaryKey": "entityId"
  },
  "ingest-statement-batch": {
    "objectType": "StatementBatch",
    "primaryKey": "entityId"
  },
  "seal-datom-log-entry": {
    "objectType": "DatomLogEntry",
    "primaryKey": "entityId"
  },
  "flag-guard-violation": {
    "objectType": "GuardViolation",
    "primaryKey": "entityId"
  },
  "schedule-recurring-handoff": {
    "objectType": "RecurringHandoff",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
