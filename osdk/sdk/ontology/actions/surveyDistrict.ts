import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace surveyDistrict {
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
    districtId: {
      displayName: 'DistrictId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    districtName: {
      displayName: 'DistrictName';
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
    elevation: {
      displayName: 'Elevation';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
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
    isSurveyed: {
      displayName: 'IsSurveyed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    loreCompleteness: {
      displayName: 'LoreCompleteness';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pipelineId: {
      displayName: 'PipelineId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    populationDensity: {
      displayName: 'PopulationDensity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    surveyedAt: {
      displayName: 'SurveyedAt';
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
   * Marks a district as surveyed, updates the surveyedAt timestamp, and recalculates lore completeness.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly districtId: ActionParam.PrimitiveType<'string'>;

    readonly districtName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly elevation?: ActionParam.PrimitiveType<'double'> | null;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSurveyed: ActionParam.PrimitiveType<'boolean'>;

    readonly loreCompleteness?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pipelineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly populationDensity: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly surveyedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a district as surveyed, updates the surveyedAt timestamp, and recalculates lore completeness.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: surveyDistrict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<surveyDistrict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a district as surveyed, updates the surveyedAt timestamp, and recalculates lore completeness.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} districtId
 * @param {ActionParam.PrimitiveType<"string">} districtName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [elevation]
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSurveyed
 * @param {ActionParam.PrimitiveType<"double">} [loreCompleteness]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [pipelineId]
 * @param {ActionParam.PrimitiveType<"double">} populationDensity
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [surveyedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface surveyDistrict extends ActionDefinition<surveyDistrict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'surveyDistrict';
    description: 'Marks a district as surveyed, updates the surveyedAt timestamp, and recalculates lore completeness.';
    displayName: 'Survey District';
    modifiedEntities: {
      WaterCityDistrict: {
        created: true;
        modified: false;
      };
    };
    parameters: surveyDistrict.ParamsDefinition;
    rid: 'ri.action.survey-district';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'survey-district';

    signatures: surveyDistrict.Signatures;
  };
  apiName: 'surveyDistrict';
  type: 'action';
  unsanitizedApiName: 'survey-district';
  osdkMetadata: typeof $osdkMetadata;
}

export const surveyDistrict: surveyDistrict = {
  apiName: 'surveyDistrict',
  type: 'action',
  unsanitizedApiName: 'survey-district',
  osdkMetadata: $osdkMetadata,
};
