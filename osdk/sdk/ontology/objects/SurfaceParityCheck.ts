import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProviderPodSurface } from './ProviderPodSurface.js';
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

export namespace SurfaceParityCheck {
  export type PropertyKeys =
    | 'checkResult'
    | 'coveragePercent'
    | 'createdAt'
    | 'diffCount'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isBlocking'
    | 'parityCheckId'
    | 'ranAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly validatedSurfaces: ProviderPodSurface.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckResult'
     */
    readonly checkResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoveragePercent'
     */
    readonly coveragePercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiffCount'
     */
    readonly diffCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsBlocking'
     */
    readonly isBlocking: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParityCheckId'
     */
    readonly parityCheckId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RanAt'
     */
    readonly ranAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SurfaceParityCheck, SurfaceParityCheck.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SurfaceParityCheck.Props = keyof SurfaceParityCheck.Props,
  > = $Osdk.Instance<SurfaceParityCheck, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SurfaceParityCheck.Props = keyof SurfaceParityCheck.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SurfaceParityCheck extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SurfaceParityCheck';
  primaryKeyApiName: 'parityCheckId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SurfaceParityCheck.ObjectSet;
    props: SurfaceParityCheck.Props;
    linksType: SurfaceParityCheck.Links;
    strictProps: SurfaceParityCheck.StrictProps;
    requiredProps: 'parityCheckId';
    apiName: 'SurfaceParityCheck';
    description: 'A test record verifying that the ClojureScript surface and its MCP component render equivalent output.';
    displayName: 'Surface Parity Check';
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
      validatedSurfaces: $ObjectMetadata.Link<ProviderPodSurface, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'parityCheckId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckResult'
       */
      checkResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoveragePercent'
       */
      coveragePercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiffCount'
       */
      diffCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsBlocking'
       */
      isBlocking: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParityCheckId'
       */
      parityCheckId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RanAt'
       */
      ranAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.SurfaceParityCheck';
    status: 'ACTIVE';
    titleProperty: 'parityCheckId';
    type: 'object';
    visibility: undefined;
  };
}

export const SurfaceParityCheck = {
  type: 'object',
  apiName: 'SurfaceParityCheck',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'parityCheckId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SurfaceParityCheck',
  },
} satisfies SurfaceParityCheck & { internalDoNotUseMetadata: { rid: string } } as SurfaceParityCheck;
