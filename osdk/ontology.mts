import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-meisai under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStatementRecord = defineObject({
  apiName: "StatementRecord",
  displayName: "利用明細レコード",
  pluralDisplayName: "利用明細レコードs",
  description: "A single ingested card-statement row (EAVT datom) representing one transaction line from a member's card statement file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statementDate: ts(),
    amountYen: dbl(),
    merchantName: str(),
    categoryCode: str(),
    ingestedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatementBatch = defineObject({
  apiName: "StatementBatch",
  displayName: "明細バッチ",
  pluralDisplayName: "明細バッチs",
  description: "A single ingestion batch — one EDN file produced by a computer-use agent run, containing multiple StatementRecord rows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourcePortal: str(),
    batchTimestamp: ts(),
    rowCount: int(),
    guardPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourcePortal = defineObject({
  apiName: "SourcePortal",
  displayName: "情報源ポータル",
  pluralDisplayName: "情報源ポータルs",
  description: "A registered card-statement source portal that the system knows how to read via computer-use automation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    portalUrl: str(),
    isActive: bool(),
    lastSeenAt: ts(),
    lexiconVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomLogEntry = defineObject({
  apiName: "DatomLogEntry",
  displayName: "ダトムログエントリ",
  pluralDisplayName: "ダトムログエントリs",
  description: "An append-only entry in the local kotoba Datom log, content-addressed and immutable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomType: str(),
    payloadHash: str(),
    appendedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuardViolation = defineObject({
  apiName: "GuardViolation",
  displayName: "ガード違反",
  pluralDisplayName: "ガード違反s",
  description: "A recorded violation event when ingest.guard detected credential-shaped keys or PAN-shaped values and raised.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    violationType: str(),
    detectedKey: str(),
    batchEntityId: str(),
    occurredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecurringHandoff = defineObject({
  apiName: "RecurringHandoff",
  displayName: "定期引き継ぎ",
  pluralDisplayName: "定期引き継ぎs",
  description: "A scheduled recurring ingestion handoff event that triggers automatic statement fetching and ingest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleCron: str(),
    lastExecutedAt: ts(),
    nextScheduledAt: ts(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsRecords = defineLink({
  apiName: "batchContainsRecords",
  one: {
    object: objStatementBatch,
    metadata: {
      apiName: "records",
      displayName: "records",
      pluralDisplayName: "records",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatementRecord,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchFromPortal = defineLink({
  apiName: "batchFromPortal",
  one: {
    object: objStatementBatch,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourcePortal,
    metadata: {
      apiName: "portal",
      displayName: "portal",
      pluralDisplayName: "portal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordAppendedToLog = defineLink({
  apiName: "recordAppendedToLog",
  one: {
    object: objStatementRecord,
    metadata: {
      apiName: "logEntries",
      displayName: "logEntries",
      pluralDisplayName: "logEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomLogEntry,
    metadata: {
      apiName: "record",
      displayName: "record",
      pluralDisplayName: "record",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchTriggeredViolation = defineLink({
  apiName: "batchTriggeredViolation",
  one: {
    object: objStatementBatch,
    metadata: {
      apiName: "violations",
      displayName: "violations",
      pluralDisplayName: "violations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuardViolation,
    metadata: {
      apiName: "triggeringBatch",
      displayName: "triggeringBatch",
      pluralDisplayName: "triggeringBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHandoffTargetsPortal = defineLink({
  apiName: "handoffTargetsPortal",
  one: {
    object: objRecurringHandoff,
    metadata: {
      apiName: "portals",
      displayName: "portals",
      pluralDisplayName: "portals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourcePortal,
    metadata: {
      apiName: "handoffs",
      displayName: "handoffs",
      pluralDisplayName: "handoffs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestStatementBatch = defineCreateObjectAction({
  objectType: objStatementBatch,
  apiName: "ingest-statement-batch",
  displayName: "明細バッチ取り込み",
  description: "Ingest a locally-produced EDN statement file into the kotoba Datom log, applying ingest.guard structural checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourcePortal: reqStr(),
    batchTimestamp: reqTs(),
    rowCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSourcePortal = defineCreateObjectAction({
  objectType: objSourcePortal,
  apiName: "register-source-portal",
  displayName: "情報源ポータル登録",
  description: "Register a new card-statement source portal and its associated wire lexicon for automated ingestion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    portalUrl: reqStr(),
    isActive: reqBool(),
    lastSeenAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealDatomLogEntry = defineCreateObjectAction({
  objectType: objDatomLogEntry,
  apiName: "seal-datom-log-entry",
  displayName: "ダトムログエントリ封印",
  description: "Mark a Datom log entry as immutable, enforcing the append-only guarantee.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomType: reqStr(),
    payloadHash: reqStr(),
    appendedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagGuardViolation = defineCreateObjectAction({
  objectType: objGuardViolation,
  apiName: "flag-guard-violation",
  displayName: "ガード違反記録",
  description: "Record a structural invariant violation detected during ingest.guard processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    violationType: reqStr(),
    detectedKey: reqStr(),
    batchEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleRecurringHandoff = defineCreateObjectAction({
  objectType: objRecurringHandoff,
  apiName: "schedule-recurring-handoff",
  displayName: "定期引き継ぎスケジュール",
  description: "Create or update a recurring ingestion handoff schedule for a source portal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleCron: reqStr(),
    lastExecutedAt: reqTs(),
    nextScheduledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
