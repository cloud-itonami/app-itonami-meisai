import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleRecurringHandoff {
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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastExecutedAt: {
      displayName: 'LastExecutedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    nextScheduledAt: {
      displayName: 'NextScheduledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduleCron: {
      displayName: 'ScheduleCron';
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
   * Create or update a recurring ingestion handoff schedule for a source portal.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastExecutedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly nextScheduledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduleCron: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a recurring ingestion handoff schedule for a source portal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleRecurringHandoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleRecurringHandoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a recurring ingestion handoff schedule for a source portal.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastExecutedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} nextScheduledAt
 * @param {ActionParam.PrimitiveType<"string">} scheduleCron
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleRecurringHandoff extends ActionDefinition<scheduleRecurringHandoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleRecurringHandoff';
    description: 'Create or update a recurring ingestion handoff schedule for a source portal.';
    displayName: '定期引き継ぎスケジュール';
    modifiedEntities: {
      RecurringHandoff: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleRecurringHandoff.ParamsDefinition;
    rid: 'ri.action.schedule-recurring-handoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-recurring-handoff';

    signatures: scheduleRecurringHandoff.Signatures;
  };
  apiName: 'scheduleRecurringHandoff';
  type: 'action';
  unsanitizedApiName: 'schedule-recurring-handoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleRecurringHandoff: scheduleRecurringHandoff = {
  apiName: 'scheduleRecurringHandoff',
  type: 'action',
  unsanitizedApiName: 'schedule-recurring-handoff',
  osdkMetadata: $osdkMetadata,
};
