import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-provider-pod under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProviderPodSurface = defineObject({
  apiName: "ProviderPodSurface",
  displayName: "Provider Pod Surface",
  pluralDisplayName: "Provider Pod Surfaces",
  description: "A rendered surface artifact representing a provider pod's user-facing interface, compiled from ClojureScript to WASM.",
  primaryKeyPropertyApiName: "surfaceId",
  titlePropertyApiName: "surfaceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    surfaceId: str(),
    surfaceName: str(),
    wasmArtifactPath: str(),
    sourceEdnPath: str(),
    isPublished: bool(),
    lastCompiledAt: ts(),
    componentId: str(),
    migrationId: str(),
    parityCheckId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueosArtifact = defineObject({
  apiName: "AiueosArtifact",
  displayName: "AIUEOS Artifact",
  pluralDisplayName: "AIUEOS Artifacts",
  description: "An AIUEOS-compiled artifact (WASM, EDN, or provenance record) produced by the provider pod build pipeline.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactType: str(),
    filePath: str(),
    buildVersion: str(),
    isProvenanceTracked: bool(),
    compiledAt: ts(),
    surfaceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpComponent = defineObject({
  apiName: "McpComponent",
  displayName: "MCP Component",
  pluralDisplayName: "MCP Components",
  description: "A Model Context Protocol component providing appview rendering and XRPC proxy capabilities for the provider pod.",
  primaryKeyPropertyApiName: "componentId",
  titlePropertyApiName: "componentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    componentId: str(),
    componentName: str(),
    runtimeTarget: str(),
    entryPoint: str(),
    hasXrpcProxy: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurfacePublication = defineObject({
  apiName: "SurfacePublication",
  displayName: "Surface Publication",
  pluralDisplayName: "Surface Publications",
  description: "A publication record that registers a provider pod surface in the network-awai registry with provenance and versioning.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    publicationVersion: str(),
    registryEndpoint: str(),
    isApproved: bool(),
    publishedAt: ts(),
    provenanceHash: str(),
    surfaceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record tracking migration state and TODO items for evolving the provider pod surface between versions.",
  primaryKeyPropertyApiName: "migrationId",
  titlePropertyApiName: "migrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    migrationId: str(),
    migrationTitle: str(),
    sourceWave: int(),
    targetWave: int(),
    isComplete: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurfaceParityCheck = defineObject({
  apiName: "SurfaceParityCheck",
  displayName: "Surface Parity Check",
  pluralDisplayName: "Surface Parity Checks",
  description: "A test record verifying that the ClojureScript surface and its MCP component render equivalent output.",
  primaryKeyPropertyApiName: "parityCheckId",
  titlePropertyApiName: "parityCheckId",
  implementsInterfaces: interfaceMapping,
  properties: {
    parityCheckId: str(),
    checkResult: str(),
    diffCount: int(),
    coveragePercent: dbl(),
    ranAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSurfaceHasAiueosArtifact = defineLink({
  apiName: "surfaceHasAiueosArtifact",
  one: {
    object: objProviderPodSurface,
    metadata: {
      apiName: "aiueosArtifacts",
      displayName: "aiueosArtifacts",
      pluralDisplayName: "aiueosArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosArtifact,
    metadata: {
      apiName: "owningSurface",
      displayName: "owningSurface",
      pluralDisplayName: "owningSurface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surfaceId",
});

export const linkSurfaceHasPublication = defineLink({
  apiName: "surfaceHasPublication",
  one: {
    object: objProviderPodSurface,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurfacePublication,
    metadata: {
      apiName: "publishedSurface",
      displayName: "publishedSurface",
      pluralDisplayName: "publishedSurface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surfaceId",
});

export const linkMcpComponentServesSurface = defineLink({
  apiName: "mcpComponentServesSurface",
  one: {
    object: objMcpComponent,
    metadata: {
      apiName: "servedSurfaces",
      displayName: "servedSurfaces",
      pluralDisplayName: "servedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderPodSurface,
    metadata: {
      apiName: "servingComponent",
      displayName: "servingComponent",
      pluralDisplayName: "servingComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "componentId",
});

export const linkMigrationCoversSurface = defineLink({
  apiName: "migrationCoversSurface",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "coveredSurfaces",
      displayName: "coveredSurfaces",
      pluralDisplayName: "coveredSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderPodSurface,
    metadata: {
      apiName: "relatedMigration",
      displayName: "relatedMigration",
      pluralDisplayName: "relatedMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "migrationId",
});

export const linkParityCheckValidatesSurface = defineLink({
  apiName: "parityCheckValidatesSurface",
  one: {
    object: objSurfaceParityCheck,
    metadata: {
      apiName: "validatedSurfaces",
      displayName: "validatedSurfaces",
      pluralDisplayName: "validatedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderPodSurface,
    metadata: {
      apiName: "checkingParity",
      displayName: "checkingParity",
      pluralDisplayName: "checkingParity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "parityCheckId",
});

export const actionPublishSurface = defineCreateObjectAction({
  objectType: objSurfacePublication,
  apiName: "publish-surface",
  displayName: "Publish Surface",
  description: "Creates a new SurfacePublication record and marks the associated ProviderPodSurface as published.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    publicationVersion: reqStr(),
    registryEndpoint: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePublication = defineCreateObjectAction({
  objectType: objSurfacePublication,
  apiName: "approve-publication",
  displayName: "Approve Publication",
  description: "Sets the isApproved flag to true on a SurfacePublication after governance review.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    publicationVersion: reqStr(),
    registryEndpoint: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunParityCheck = defineCreateObjectAction({
  objectType: objSurfaceParityCheck,
  apiName: "run-parity-check",
  displayName: "Run Parity Check",
  description: "Executes a surface parity test between the ClojureScript surface and its MCP component rendering.",
  status: "active",
  parameterConfiguration: {
    parityCheckId: reqStr(),
    checkResult: reqStr(),
    diffCount: reqInt(),
    coveragePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "complete-migration",
  displayName: "Complete Migration",
  description: "Marks a MigrationRecord as complete and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    migrationId: reqStr(),
    migrationTitle: reqStr(),
    sourceWave: reqInt(),
    targetWave: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAiueosArtifact = defineCreateObjectAction({
  objectType: objAiueosArtifact,
  apiName: "register-aiueos-artifact",
  displayName: "Register AIUEOS Artifact",
  description: "Registers a new AIUEOS artifact (WASM, EDN, or provenance) into the ontology with build metadata.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    artifactType: reqStr(),
    filePath: reqStr(),
    buildVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
