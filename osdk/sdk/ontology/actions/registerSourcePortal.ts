import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSourcePortal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSeenAt: {
      displayName: 'LastSeenAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    lexiconVersion: {
      displayName: 'LexiconVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    portalUrl: {
      displayName: 'PortalUrl';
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
   * Register a new card-statement source portal and its associated wire lexicon for automated ingestion.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSeenAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly lexiconVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly portalUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new card-statement source portal and its associated wire lexicon for automated ingestion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSourcePortal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSourcePortal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new card-statement source portal and its associated wire lexicon for automated ingestion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSeenAt
 * @param {ActionParam.PrimitiveType<"string">} [lexiconVersion]
 * @param {ActionParam.PrimitiveType<"string">} portalUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSourcePortal extends ActionDefinition<registerSourcePortal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSourcePortal';
    description: 'Register a new card-statement source portal and its associated wire lexicon for automated ingestion.';
    displayName: '情報源ポータル登録';
    modifiedEntities: {
      SourcePortal: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSourcePortal.ParamsDefinition;
    rid: 'ri.action.register-source-portal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-source-portal';

    signatures: registerSourcePortal.Signatures;
  };
  apiName: 'registerSourcePortal';
  type: 'action';
  unsanitizedApiName: 'register-source-portal';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSourcePortal: registerSourcePortal = {
  apiName: 'registerSourcePortal',
  type: 'action',
  unsanitizedApiName: 'register-source-portal',
  osdkMetadata: $osdkMetadata,
};
