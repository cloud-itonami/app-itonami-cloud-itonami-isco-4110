import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scanDocument {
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
   * Initiates a scanning operation on a document record, updating its scan status and creating a corresponding robot task.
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
     * Initiates a scanning operation on a document record, updating its scan status and creating a corresponding robot task.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scanDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scanDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a scanning operation on a document record, updating its scan status and creating a corresponding robot task.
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
export interface scanDocument extends ActionDefinition<scanDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scanDocument';
    description: 'Initiates a scanning operation on a document record, updating its scan status and creating a corresponding robot task.';
    displayName: 'Scan Document';
    modifiedEntities: {
      DocumentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: scanDocument.ParamsDefinition;
    rid: 'ri.action.scan-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'scan-document';

    signatures: scanDocument.Signatures;
  };
  apiName: 'scanDocument';
  type: 'action';
  unsanitizedApiName: 'scan-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const scanDocument: scanDocument = {
  apiName: 'scanDocument',
  type: 'action',
  unsanitizedApiName: 'scan-document',
  osdkMetadata: $osdkMetadata,
};
