import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AiueosArtifact } from './AiueosArtifact.js';
import type { SurfacePublication } from './SurfacePublication.js';
import type { McpComponent } from './McpComponent.js';
import type { MigrationRecord } from './MigrationRecord.js';
import type { SurfaceParityCheck } from './SurfaceParityCheck.js';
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

export namespace ProviderPodSurface {
  export type PropertyKeys =
    | 'componentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublished'
    | 'lastCompiledAt'
    | 'migrationId'
    | 'parityCheckId'
    | 'sourceEdnPath'
    | 'surfaceId'
    | 'surfaceName'
    | 'updatedAt'
    | 'validationDigest'
    | 'wasmArtifactPath';

  export interface Links {
    readonly aiueosArtifacts: AiueosArtifact.ObjectSet;
    readonly checkingParity: $SingleLinkAccessor<SurfaceParityCheck>;
    readonly publications: SurfacePublication.ObjectSet;
    readonly relatedMigration: $SingleLinkAccessor<MigrationRecord>;
    readonly servingComponent: $SingleLinkAccessor<McpComponent>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComponentId'
     */
    readonly componentId: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCompiledAt'
     */
    readonly lastCompiledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MigrationId'
     */
    readonly migrationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParityCheckId'
     */
    readonly parityCheckId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceEdnPath'
     */
    readonly sourceEdnPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurfaceId'
     */
    readonly surfaceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SurfaceName'
     */
    readonly surfaceName: $PropType['string'] | undefined;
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
     *   display name: 'WasmArtifactPath'
     */
    readonly wasmArtifactPath: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProviderPodSurface, ProviderPodSurface.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderPodSurface.Props = keyof ProviderPodSurface.Props,
  > = $Osdk.Instance<ProviderPodSurface, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderPodSurface.Props = keyof ProviderPodSurface.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProviderPodSurface extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProviderPodSurface';
  primaryKeyApiName: 'surfaceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProviderPodSurface.ObjectSet;
    props: ProviderPodSurface.Props;
    linksType: ProviderPodSurface.Links;
    strictProps: ProviderPodSurface.StrictProps;
    requiredProps: 'surfaceId';
    apiName: 'ProviderPodSurface';
    description: "A rendered surface artifact representing a provider pod's user-facing interface, compiled from ClojureScript to WASM.";
    displayName: 'Provider Pod Surface';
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
      aiueosArtifacts: $ObjectMetadata.Link<AiueosArtifact, true>;
      checkingParity: $ObjectMetadata.Link<SurfaceParityCheck, false>;
      publications: $ObjectMetadata.Link<SurfacePublication, true>;
      relatedMigration: $ObjectMetadata.Link<MigrationRecord, false>;
      servingComponent: $ObjectMetadata.Link<McpComponent, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'surfaceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComponentId'
       */
      componentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCompiledAt'
       */
      lastCompiledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MigrationId'
       */
      migrationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParityCheckId'
       */
      parityCheckId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceEdnPath'
       */
      sourceEdnPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurfaceId'
       */
      surfaceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurfaceName'
       */
      surfaceName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WasmArtifactPath'
       */
      wasmArtifactPath: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProviderPodSurface';
    status: 'ACTIVE';
    titleProperty: 'surfaceId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProviderPodSurface = {
  type: 'object',
  apiName: 'ProviderPodSurface',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'surfaceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProviderPodSurface',
  },
} satisfies ProviderPodSurface & { internalDoNotUseMetadata: { rid: string } } as ProviderPodSurface;
