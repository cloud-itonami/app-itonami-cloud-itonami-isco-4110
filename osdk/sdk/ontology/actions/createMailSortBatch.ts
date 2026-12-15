import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createMailSortBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchSize: {
      displayName: 'BatchSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationZone: {
      displayName: 'DestinationZone';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    exceptionCount: {
      displayName: 'ExceptionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    processingCompletedAt: {
      displayName: 'ProcessingCompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    processingStartedAt: {
      displayName: 'ProcessingStartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sortedCount: {
      displayName: 'SortedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Creates a new mail sort batch and assigns it to the robot fleet for processing.
   */
  export interface Params {
    readonly batchSize: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationZone?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly exceptionCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly processingCompletedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly processingStartedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sortedCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new mail sort batch and assigns it to the robot fleet for processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createMailSortBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createMailSortBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new mail sort batch and assigns it to the robot fleet for processing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} batchSize
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [destinationZone]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} exceptionCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [processingCompletedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [processingStartedAt]
 * @param {ActionParam.PrimitiveType<"integer">} sortedCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createMailSortBatch extends ActionDefinition<createMailSortBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createMailSortBatch';
    description: 'Creates a new mail sort batch and assigns it to the robot fleet for processing.';
    displayName: 'Create Mail Sort Batch';
    modifiedEntities: {
      MailSortBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: createMailSortBatch.ParamsDefinition;
    rid: 'ri.action.create-mail-sort-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-mail-sort-batch';

    signatures: createMailSortBatch.Signatures;
  };
  apiName: 'createMailSortBatch';
  type: 'action';
  unsanitizedApiName: 'create-mail-sort-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const createMailSortBatch: createMailSortBatch = {
  apiName: 'createMailSortBatch',
  type: 'action',
  unsanitizedApiName: 'create-mail-sort-batch',
  osdkMetadata: $osdkMetadata,
};
