import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidentialityLevel: {
      displayName: 'ConfidentialityLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentCategory: {
      displayName: 'DocumentCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentTitle: {
      displayName: 'DocumentTitle';
      multiplicity: false;
      nullable: false;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingLocation: {
      displayName: 'FilingLocation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scanStatus: {
      displayName: 'ScanStatus';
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
   * Assigns a filing location to a scanned document and updates its lifecycle status to filed.
   */
  export interface Params {
    readonly confidentialityLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentCategory: ActionParam.PrimitiveType<'string'>;

    readonly documentTitle: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingLocation?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scanStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a filing location to a scanned document and updates its lifecycle status to filed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a filing location to a scanned document and updates its lifecycle status to filed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [confidentialityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentCategory
 * @param {ActionParam.PrimitiveType<"string">} documentTitle
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [filingLocation]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} scanStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileDocument extends ActionDefinition<fileDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileDocument';
    description: 'Assigns a filing location to a scanned document and updates its lifecycle status to filed.';
    displayName: 'File Document';
    modifiedEntities: {
      DocumentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileDocument.ParamsDefinition;
    rid: 'ri.action.file-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-document';

    signatures: fileDocument.Signatures;
  };
  apiName: 'fileDocument';
  type: 'action';
  unsanitizedApiName: 'file-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileDocument: fileDocument = {
  apiName: 'fileDocument',
  type: 'action',
  unsanitizedApiName: 'file-document',
  osdkMetadata: $osdkMetadata,
};
