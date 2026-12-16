import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncKotobaRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    isSynced: {
      displayName: 'IsSynced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    payloadDigest: {
      displayName: 'PayloadDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordNamespace: {
      displayName: 'RecordNamespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordType: {
      displayName: 'RecordType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    replicationFactor: {
      displayName: 'ReplicationFactor';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    syncedAt: {
      displayName: 'SyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Triggers synchronization of a Kotoba record across the distributed layer, updating isSynced and syncedAt.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSynced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly payloadDigest: ActionParam.PrimitiveType<'string'>;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly recordNamespace: ActionParam.PrimitiveType<'string'>;

    readonly recordType: ActionParam.PrimitiveType<'string'>;

    readonly replicationFactor?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly syncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers synchronization of a Kotoba record across the distributed layer, updating isSynced and syncedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncKotobaRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncKotobaRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers synchronization of a Kotoba record across the distributed layer, updating isSynced and syncedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSynced]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} payloadDigest
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"string">} recordNamespace
 * @param {ActionParam.PrimitiveType<"string">} recordType
 * @param {ActionParam.PrimitiveType<"integer">} [replicationFactor]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [syncedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncKotobaRecord extends ActionDefinition<syncKotobaRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncKotobaRecord';
    description: 'Triggers synchronization of a Kotoba record across the distributed layer, updating isSynced and syncedAt.';
    displayName: 'Sync Kotoba Record';
    modifiedEntities: {
      KotobaRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: syncKotobaRecord.ParamsDefinition;
    rid: 'ri.action.sync-kotoba-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-kotoba-record';

    signatures: syncKotobaRecord.Signatures;
  };
  apiName: 'syncKotobaRecord';
  type: 'action';
  unsanitizedApiName: 'sync-kotoba-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncKotobaRecord: syncKotobaRecord = {
  apiName: 'syncKotobaRecord',
  type: 'action',
  unsanitizedApiName: 'sync-kotoba-record',
  osdkMetadata: $osdkMetadata,
};
