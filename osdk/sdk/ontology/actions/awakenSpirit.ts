import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace awakenSpirit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affinityLevel: {
      displayName: 'AffinityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    awakenedAt: {
      displayName: 'AwakenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    isAwakened: {
      displayName: 'IsAwakened';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInteractionAt: {
      displayName: 'LastInteractionAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    spiritName: {
      displayName: 'SpiritName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    spiritType: {
      displayName: 'SpiritType';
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
   * Awakens a dormant spirit entity, setting isAwakened to true and recording the awakening timestamp.
   */
  export interface Params {
    readonly affinityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly awakenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAwakened?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInteractionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly spiritName: ActionParam.PrimitiveType<'string'>;

    readonly spiritType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Awakens a dormant spirit entity, setting isAwakened to true and recording the awakening timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: awakenSpirit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<awakenSpirit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Awakens a dormant spirit entity, setting isAwakened to true and recording the awakening timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} affinityLevel
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [awakenedAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAwakened]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInteractionAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"string">} spiritName
 * @param {ActionParam.PrimitiveType<"string">} spiritType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface awakenSpirit extends ActionDefinition<awakenSpirit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'awakenSpirit';
    description: 'Awakens a dormant spirit entity, setting isAwakened to true and recording the awakening timestamp.';
    displayName: 'Awaken Spirit';
    modifiedEntities: {
      SpiritEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: awakenSpirit.ParamsDefinition;
    rid: 'ri.action.awaken-spirit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'awaken-spirit';

    signatures: awakenSpirit.Signatures;
  };
  apiName: 'awakenSpirit';
  type: 'action';
  unsanitizedApiName: 'awaken-spirit';
  osdkMetadata: typeof $osdkMetadata;
}

export const awakenSpirit: awakenSpirit = {
  apiName: 'awakenSpirit',
  type: 'action',
  unsanitizedApiName: 'awaken-spirit',
  osdkMetadata: $osdkMetadata,
};
