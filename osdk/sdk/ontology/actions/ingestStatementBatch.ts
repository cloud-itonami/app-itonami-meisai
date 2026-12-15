import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestStatementBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchTimestamp: {
      displayName: 'BatchTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    guardPassed: {
      displayName: 'GuardPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rowCount: {
      displayName: 'RowCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourcePortal: {
      displayName: 'SourcePortal';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Ingest a locally-produced EDN statement file into the kotoba Datom log, applying ingest.guard structural checks.
   */
  export interface Params {
    readonly batchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guardPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rowCount: ActionParam.PrimitiveType<'integer'>;

    readonly sourcePortal: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a locally-produced EDN statement file into the kotoba Datom log, applying ingest.guard structural checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestStatementBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestStatementBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a locally-produced EDN statement file into the kotoba Datom log, applying ingest.guard structural checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} batchTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [guardPassed]
 * @param {ActionParam.PrimitiveType<"integer">} rowCount
 * @param {ActionParam.PrimitiveType<"string">} sourcePortal
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestStatementBatch extends ActionDefinition<ingestStatementBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestStatementBatch';
    description: 'Ingest a locally-produced EDN statement file into the kotoba Datom log, applying ingest.guard structural checks.';
    displayName: '明細バッチ取り込み';
    modifiedEntities: {
      StatementBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestStatementBatch.ParamsDefinition;
    rid: 'ri.action.ingest-statement-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-statement-batch';

    signatures: ingestStatementBatch.Signatures;
  };
  apiName: 'ingestStatementBatch';
  type: 'action';
  unsanitizedApiName: 'ingest-statement-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestStatementBatch: ingestStatementBatch = {
  apiName: 'ingestStatementBatch',
  type: 'action',
  unsanitizedApiName: 'ingest-statement-batch',
  osdkMetadata: $osdkMetadata,
};
