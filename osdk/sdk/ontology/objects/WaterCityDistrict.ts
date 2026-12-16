import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SpiritEntity } from './SpiritEntity.js';
import type { RenderPipeline } from './RenderPipeline.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WaterCityDistrict {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'districtId'
    | 'districtName'
    | 'egressPermitted'
    | 'elevation'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSurveyed'
    | 'loreCompleteness'
    | 'ontologyVerificationState'
    | 'pipelineId'
    | 'populationDensity'
    | 'repositoryAnchorId'
    | 'surveyedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly hostDistrict: $SingleLinkAccessor<SpiritEntity>;
    readonly renderingPipeline: $SingleLinkAccessor<RenderPipeline>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DistrictId'
     */
    readonly districtId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DistrictName'
     */
    readonly districtName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Elevation'
     */
    readonly elevation: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSurveyed'
     */
    readonly isSurveyed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoreCompleteness'
     */
    readonly loreCompleteness: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipelineId'
     */
    readonly pipelineId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PopulationDensity'
     */
    readonly populationDensity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyedAt'
     */
    readonly surveyedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WaterCityDistrict, WaterCityDistrict.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaterCityDistrict.Props = keyof WaterCityDistrict.Props,
  > = $Osdk.Instance<WaterCityDistrict, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaterCityDistrict.Props = keyof WaterCityDistrict.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WaterCityDistrict extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WaterCityDistrict';
  primaryKeyApiName: 'districtId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WaterCityDistrict.ObjectSet;
    props: WaterCityDistrict.Props;
    linksType: WaterCityDistrict.Links;
    strictProps: WaterCityDistrict.StrictProps;
    requiredProps: 'districtId';
    apiName: 'WaterCityDistrict';
    description: 'A geographic district within the water-city Tokyo 2065 setting, each with its own spirit population and lore.';
    displayName: 'Water City District';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      hostDistrict: $ObjectMetadata.Link<SpiritEntity, false>;
      renderingPipeline: $ObjectMetadata.Link<RenderPipeline, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'districtId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DistrictId'
       */
      districtId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DistrictName'
       */
      districtName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Elevation'
       */
      elevation: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSurveyed'
       */
      isSurveyed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoreCompleteness'
       */
      loreCompleteness: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipelineId'
       */
      pipelineId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PopulationDensity'
       */
      populationDensity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyedAt'
       */
      surveyedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WaterCityDistrict';
    status: 'ACTIVE';
    titleProperty: 'districtId';
    type: 'object';
    visibility: undefined;
  };
}

export const WaterCityDistrict = {
  type: 'object',
  apiName: 'WaterCityDistrict',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'districtId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WaterCityDistrict',
  },
} satisfies WaterCityDistrict & { internalDoNotUseMetadata: { rid: string } } as WaterCityDistrict;
