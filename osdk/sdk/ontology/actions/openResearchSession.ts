import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openResearchSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    closedAt: {
      displayName: 'ClosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataPointsCollected: {
      displayName: 'DataPointsCollected';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isDeepSurvey: {
      displayName: 'IsDeepSurvey';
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
    recordId: {
      displayName: 'RecordId';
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
    researcherId: {
      displayName: 'ResearcherId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionStatus: {
      displayName: 'SessionStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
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
   * Opens a new research session with the given researcher, setting status to active and recording the start time.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly closedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataPointsCollected?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeepSurvey?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly researcherId: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly sessionStatus: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new research session with the given researcher, setting status to active and recording the start time.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openResearchSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openResearchSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new research session with the given researcher, setting status to active and recording the start time.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [closedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [dataPointsCollected]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeepSurvey]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} researcherId
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"string">} sessionStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openResearchSession extends ActionDefinition<openResearchSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openResearchSession';
    description: 'Opens a new research session with the given researcher, setting status to active and recording the start time.';
    displayName: 'Open Research Session';
    modifiedEntities: {
      ResearchSession: {
        created: true;
        modified: false;
      };
    };
    parameters: openResearchSession.ParamsDefinition;
    rid: 'ri.action.open-research-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-research-session';

    signatures: openResearchSession.Signatures;
  };
  apiName: 'openResearchSession';
  type: 'action';
  unsanitizedApiName: 'open-research-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const openResearchSession: openResearchSession = {
  apiName: 'openResearchSession',
  type: 'action',
  unsanitizedApiName: 'open-research-session',
  osdkMetadata: $osdkMetadata,
};
