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
    elevationLevel: {
      displayName: 'ElevationLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isAccessible: {
      displayName: 'IsAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSurveyed: {
      displayName: 'LastSurveyed';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Initiate a cartographic survey of a water-city district, updating population density and last surveyed timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly districtId: ActionParam.PrimitiveType<'string'>;

    readonly districtName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly elevationLevel: ActionParam.PrimitiveType<'integer'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSurveyed?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pipelineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly populationDensity: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a cartographic survey of a water-city district, updating population density and last surveyed timestamp.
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
 * Initiate a cartographic survey of a water-city district, updating population density and last surveyed timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} districtId
 * @param {ActionParam.PrimitiveType<"string">} districtName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} elevationLevel
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAccessible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSurveyed]
 * @param {ActionParam.PrimitiveType<"string">} [pipelineId]
 * @param {ActionParam.PrimitiveType<"double">} populationDensity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface surveyDistrict extends ActionDefinition<surveyDistrict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'surveyDistrict';
    description: 'Initiate a cartographic survey of a water-city district, updating population density and last surveyed timestamp.';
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
