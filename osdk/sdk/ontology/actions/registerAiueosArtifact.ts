import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAiueosArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    artifactType: {
      displayName: 'ArtifactType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildVersion: {
      displayName: 'BuildVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    compiledAt: {
      displayName: 'CompiledAt';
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
    filePath: {
      displayName: 'FilePath';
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
    isProvenanceTracked: {
      displayName: 'IsProvenanceTracked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    surfaceId: {
      displayName: 'SurfaceId';
      multiplicity: false;
      nullable: true;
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
   * Registers a new AIUEOS artifact (WASM, EDN, or provenance) into the ontology with build metadata.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly artifactType: ActionParam.PrimitiveType<'string'>;

    readonly buildVersion: ActionParam.PrimitiveType<'string'>;

    readonly compiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProvenanceTracked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly surfaceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new AIUEOS artifact (WASM, EDN, or provenance) into the ontology with build metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAiueosArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAiueosArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new AIUEOS artifact (WASM, EDN, or provenance) into the ontology with build metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"string">} artifactType
 * @param {ActionParam.PrimitiveType<"string">} buildVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [compiledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProvenanceTracked]
 * @param {ActionParam.PrimitiveType<"string">} [surfaceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAiueosArtifact extends ActionDefinition<registerAiueosArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAiueosArtifact';
    description: 'Registers a new AIUEOS artifact (WASM, EDN, or provenance) into the ontology with build metadata.';
    displayName: 'Register AIUEOS Artifact';
    modifiedEntities: {
      AiueosArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAiueosArtifact.ParamsDefinition;
    rid: 'ri.action.register-aiueos-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-aiueos-artifact';

    signatures: registerAiueosArtifact.Signatures;
  };
  apiName: 'registerAiueosArtifact';
  type: 'action';
  unsanitizedApiName: 'register-aiueos-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAiueosArtifact: registerAiueosArtifact = {
  apiName: 'registerAiueosArtifact',
  type: 'action',
  unsanitizedApiName: 'register-aiueos-artifact',
  osdkMetadata: $osdkMetadata,
};
