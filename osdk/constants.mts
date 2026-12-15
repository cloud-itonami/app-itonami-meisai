export const REPO_FULL_NAME = "cloud-itonami/app-itonami-meisai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-meisai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.meisaistatementingestion" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMeisai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Meisai Statement Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ingesting member card statements from local computer-use agents into an append-only kotoba Datom log, enforcing structural invariants around credential and PAN exclusion." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/meisai-statement-ingestion-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatementRecord": "entityId",
  "StatementBatch": "entityId",
  "SourcePortal": "entityId",
  "DatomLogEntry": "entityId",
  "GuardViolation": "entityId",
  "RecurringHandoff": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-statement-batch": {
    "objectType": "StatementBatch",
    "primaryKey": "entityId"
  },
  "register-source-portal": {
    "objectType": "SourcePortal",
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
