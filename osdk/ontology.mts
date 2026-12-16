import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSourcePortal = defineObject({
  apiName: "SourcePortal",
  displayName: "Source Portal",
  pluralDisplayName: "Source Portals",
  description: "A registered card-statement source portal (e.g. sumitclub.jp) that the fetch leg can read from.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    portalUrl: str(),
    issuerName: str(),
    isActive: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatementBatch = defineObject({
  apiName: "StatementBatch",
  displayName: "Statement Batch",
  pluralDisplayName: "Statement Batchs",
  description: "A batch of card-statement records ingested from a source portal into the Datom log.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchDigest: str(),
    recordCount: int(),
    ingestedAt: ts(),
    validationPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatementRecord = defineObject({
  apiName: "StatementRecord",
  displayName: "Statement Record",
  pluralDisplayName: "Statement Records",
  description: "An individual card-statement line item within a batch, representing a single transaction or fee.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionDate: ts(),
    amount: dbl(),
    currencyCode: str(),
    merchantDescriptor: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomLogEntry = defineObject({
  apiName: "DatomLogEntry",
  displayName: "Datom Log Entry",
  pluralDisplayName: "Datom Log Entrys",
  description: "An append-only EAVT datom entry in the local kotoba Datom log, content-addressed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomDigest: str(),
    attributeKeyword: str(),
    valueType: str(),
    sealedAt: ts(),
    isSealed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuardViolation = defineObject({
  apiName: "GuardViolation",
  displayName: "Guard Violation",
  pluralDisplayName: "Guard Violations",
  description: "A recorded violation of structural invariants during ingestion (e.g. credential-shaped keys detected).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    violationType: str(),
    severity: str(),
    detectedAt: ts(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecurringHandoff = defineObject({
  apiName: "RecurringHandoff",
  displayName: "Recurring Handoff",
  pluralDisplayName: "Recurring Handoffs",
  description: "A scheduled recurring task for automated statement fetching and ingestion handoffs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleCron: str(),
    lastRunAt: ts(),
    nextRunAt: ts(),
    isEnabled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourcePortalProvidesBatch = defineLink({
  apiName: "sourcePortalProvidesBatch",
  one: {
    object: objSourcePortal,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatementBatch,
    metadata: {
      apiName: "sourcePortal",
      displayName: "sourcePortal",
      pluralDisplayName: "sourcePortal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatementBatchContainsRecord = defineLink({
  apiName: "statementBatchContainsRecord",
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
      apiName: "statementBatch",
      displayName: "statementBatch",
      pluralDisplayName: "statementBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatementRecordBecomesDatom = defineLink({
  apiName: "statementRecordBecomesDatom",
  one: {
    object: objStatementRecord,
    metadata: {
      apiName: "datomEntries",
      displayName: "datomEntries",
      pluralDisplayName: "datomEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomLogEntry,
    metadata: {
      apiName: "statementRecord",
      displayName: "statementRecord",
      pluralDisplayName: "statementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatementBatchTriggeredViolation = defineLink({
  apiName: "statementBatchTriggeredViolation",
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
      apiName: "statementBatch",
      displayName: "statementBatch",
      pluralDisplayName: "statementBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecurringHandoffTargetsPortal = defineLink({
  apiName: "recurringHandoffTargetsPortal",
  one: {
    object: objRecurringHandoff,
    metadata: {
      apiName: "targetPortals",
      displayName: "targetPortals",
      pluralDisplayName: "targetPortals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourcePortal,
    metadata: {
      apiName: "recurringHandoff",
      displayName: "recurringHandoff",
      pluralDisplayName: "recurringHandoff",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "meisaiStatementIngestionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "meisaiStatementIngestionGovernedRecords",
      displayName: "meisaiStatementIngestionGovernedRecords",
      pluralDisplayName: "meisaiStatementIngestionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourcePortal,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "meisaiStatementIngestionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "meisaiStatementIngestionDomainItems",
      displayName: "meisaiStatementIngestionDomainItems",
      pluralDisplayName: "meisaiStatementIngestionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourcePortal,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSourcePortal = defineCreateObjectAction({
  objectType: objSourcePortal,
  apiName: "register-source-portal",
  displayName: "Register Source Portal",
  description: "Register a new card-statement source portal for ingestion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    portalUrl: reqStr(),
    issuerName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestStatementBatch = defineCreateObjectAction({
  objectType: objStatementBatch,
  apiName: "ingest-statement-batch",
  displayName: "Ingest Statement Batch",
  description: "Ingest a batch of statement records from a source portal into the Datom log.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchDigest: reqStr(),
    recordCount: reqInt(),
    ingestedAt: reqTs(),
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
  displayName: "Seal Datom Log Entry",
  description: "Seal a datom log entry making it immutable and content-addressed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomDigest: reqStr(),
    attributeKeyword: reqStr(),
    valueType: reqStr(),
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
  displayName: "Flag Guard Violation",
  description: "Record a structural invariant violation detected during ingestion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    violationType: reqStr(),
    severity: reqStr(),
    detectedAt: reqTs(),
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
  displayName: "Schedule Recurring Handoff",
  description: "Schedule a recurring automated statement fetch and ingestion task.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleCron: reqStr(),
    lastRunAt: reqTs(),
    nextRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
