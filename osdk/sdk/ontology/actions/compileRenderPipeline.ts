import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileRenderPipeline {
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
    frameBudgetMs: {
      displayName: 'FrameBudgetMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCompiledAt: {
      displayName: 'LastCompiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pipelineId: {
      displayName: 'PipelineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pipelineName: {
      displayName: 'PipelineName';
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
    wgpuBackend: {
      displayName: 'WgpuBackend';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Compile the render pipeline to WASM via kami-render, updating the last compiled timestamp and activating the pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameBudgetMs: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCompiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pipelineId: ActionParam.PrimitiveType<'string'>;

    readonly pipelineName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wgpuBackend: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compile the render pipeline to WASM via kami-render, updating the last compiled timestamp and activating the pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileRenderPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileRenderPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compile the render pipeline to WASM via kami-render, updating the last compiled timestamp and activating the pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} frameBudgetMs
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCompiledAt]
 * @param {ActionParam.PrimitiveType<"string">} pipelineId
 * @param {ActionParam.PrimitiveType<"string">} pipelineName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wgpuBackend
 */
export interface compileRenderPipeline extends ActionDefinition<compileRenderPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileRenderPipeline';
    description: 'Compile the render pipeline to WASM via kami-render, updating the last compiled timestamp and activating the pipeline.';
    displayName: 'Compile Render Pipeline';
    modifiedEntities: {
      RenderPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: compileRenderPipeline.ParamsDefinition;
    rid: 'ri.action.compile-render-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-render-pipeline';

    signatures: compileRenderPipeline.Signatures;
  };
  apiName: 'compileRenderPipeline';
  type: 'action';
  unsanitizedApiName: 'compile-render-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileRenderPipeline: compileRenderPipeline = {
  apiName: 'compileRenderPipeline',
  type: 'action',
  unsanitizedApiName: 'compile-render-pipeline',
  osdkMetadata: $osdkMetadata,
};
