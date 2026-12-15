import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WaterCityDistrict } from './WaterCityDistrict.js';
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

export namespace RenderPipeline {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'frameBudgetMs'
    | 'governanceStatus'
    | 'isActive'
    | 'lastCompiledAt'
    | 'pipelineId'
    | 'pipelineName'
    | 'updatedAt'
    | 'validationDigest'
    | 'wgpuBackend';

  export interface Links {
    readonly renderedDistricts: WaterCityDistrict.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FrameBudgetMs'
     */
    readonly frameBudgetMs: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCompiledAt'
     */
    readonly lastCompiledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipelineId'
     */
    readonly pipelineId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PipelineName'
     */
    readonly pipelineName: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WgpuBackend'
     */
    readonly wgpuBackend: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RenderPipeline, RenderPipeline.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RenderPipeline.Props = keyof RenderPipeline.Props,
  > = $Osdk.Instance<RenderPipeline, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RenderPipeline.Props = keyof RenderPipeline.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RenderPipeline extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RenderPipeline';
  primaryKeyApiName: 'pipelineId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RenderPipeline.ObjectSet;
    props: RenderPipeline.Props;
    linksType: RenderPipeline.Links;
    strictProps: RenderPipeline.StrictProps;
    requiredProps: 'pipelineId';
    apiName: 'RenderPipeline';
    description: 'A GPU rendering pipeline configuration managed through kami-engine-sdk and kami-render for visual output.';
    displayName: 'Render Pipeline';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      renderedDistricts: $ObjectMetadata.Link<WaterCityDistrict, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pipelineId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrameBudgetMs'
       */
      frameBudgetMs: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCompiledAt'
       */
      lastCompiledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipelineId'
       */
      pipelineId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipelineName'
       */
      pipelineName: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WgpuBackend'
       */
      wgpuBackend: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RenderPipeline';
    status: 'ACTIVE';
    titleProperty: 'pipelineId';
    type: 'object';
    visibility: undefined;
  };
}

export const RenderPipeline = {
  type: 'object',
  apiName: 'RenderPipeline',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pipelineId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RenderPipeline',
  },
} satisfies RenderPipeline & { internalDoNotUseMetadata: { rid: string } } as RenderPipeline;
