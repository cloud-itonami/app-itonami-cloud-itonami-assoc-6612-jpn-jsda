import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCatalogSnapshot {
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
    isFailClosed: {
      displayName: 'IsFailClosed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceAuthority: {
      displayName: 'SourceAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalRuleCount: {
      displayName: 'TotalRuleCount';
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
   * Creates a new point-in-time snapshot of the JSDA rule catalog with provenance metadata.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFailClosed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceAuthority: ActionParam.PrimitiveType<'string'>;

    readonly totalRuleCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new point-in-time snapshot of the JSDA rule catalog with provenance metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCatalogSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCatalogSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new point-in-time snapshot of the JSDA rule catalog with provenance metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFailClosed]
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotTimestamp
 * @param {ActionParam.PrimitiveType<"string">} sourceAuthority
 * @param {ActionParam.PrimitiveType<"integer">} totalRuleCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCatalogSnapshot extends ActionDefinition<registerCatalogSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCatalogSnapshot';
    description: 'Creates a new point-in-time snapshot of the JSDA rule catalog with provenance metadata.';
    displayName: 'Register Catalog Snapshot';
    modifiedEntities: {
      CatalogSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCatalogSnapshot.ParamsDefinition;
    rid: 'ri.action.register-catalog-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-catalog-snapshot';

    signatures: registerCatalogSnapshot.Signatures;
  };
  apiName: 'registerCatalogSnapshot';
  type: 'action';
  unsanitizedApiName: 'register-catalog-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCatalogSnapshot: registerCatalogSnapshot = {
  apiName: 'registerCatalogSnapshot',
  type: 'action',
  unsanitizedApiName: 'register-catalog-snapshot',
  osdkMetadata: $osdkMetadata,
};
