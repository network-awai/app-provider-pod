import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAiueosArtifact = defineObject({
  apiName: "AiueosArtifact",
  displayName: "AIUEOS Artifact",
  pluralDisplayName: "AIUEOS Artifacts",
  description: "A versioned AIUEOS surface artifact (EDN, CLJK, or WASM) registered in the provider-pod repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    artifactFormat: str(),
    sha256Digest: str(),
    registeredAt: ts(),
    provenanceLinked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpComponent = defineObject({
  apiName: "McpComponent",
  displayName: "MCP Component",
  pluralDisplayName: "MCP Components",
  description: "An MCP (Model Context Protocol) component built from ClojureScript or TypeScript for the provider-pod surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    buildToolchain: str(),
    entryPoint: str(),
    parityScore: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record tracking a migration step from legacy format to the current provider-pod surface structure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationWave: int(),
    sourceFormat: str(),
    targetFormat: str(),
    completedAt: ts(),
    isComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProviderPodSurface = defineObject({
  apiName: "ProviderPodSurface",
  displayName: "Provider Pod Surface",
  pluralDisplayName: "Provider Pod Surfaces",
  description: "The canonical surface definition for the provider-pod, aggregating artifacts, components, and publications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surfaceEdnPath: str(),
    wasmPublicationPath: str(),
    publicationDigest: str(),
    lastPublishedAt: ts(),
    isPublicationApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurfaceParityCheck = defineObject({
  apiName: "SurfaceParityCheck",
  displayName: "Surface Parity Check",
  pluralDisplayName: "Surface Parity Checks",
  description: "A test run verifying parity between the ClojureScript surface and the TypeScript MCP component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkTimestamp: ts(),
    passRate: dbl(),
    totalAssertions: int(),
    failedAssertions: int(),
    isBlocking: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurfacePublication = defineObject({
  apiName: "SurfacePublication",
  displayName: "Surface Publication",
  pluralDisplayName: "Surface Publications",
  description: "A publication event recording the approval and deployment of a provider-pod surface version.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationDigest: str(),
    approvedBy: str(),
    approvedAt: ts(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSurfaceContainsArtifact = defineLink({
  apiName: "surfaceContainsArtifact",
  one: {
    object: objProviderPodSurface,
    metadata: {
      apiName: "surface",
      displayName: "surface",
      pluralDisplayName: "surface",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosArtifact,
    metadata: {
      apiName: "containedArtifacts",
      displayName: "containedArtifacts",
      pluralDisplayName: "containedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurfaceHasComponent = defineLink({
  apiName: "surfaceHasComponent",
  one: {
    object: objProviderPodSurface,
    metadata: {
      apiName: "surfaceViaSurfaceHasComponent",
      displayName: "surfaceViaSurfaceHasComponent",
      pluralDisplayName: "surfaceViaSurfaceHasComponent",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpComponent,
    metadata: {
      apiName: "components",
      displayName: "components",
      pluralDisplayName: "components",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentSubjectToParityCheck = defineLink({
  apiName: "componentSubjectToParityCheck",
  one: {
    object: objMcpComponent,
    metadata: {
      apiName: "component",
      displayName: "component",
      pluralDisplayName: "component",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurfaceParityCheck,
    metadata: {
      apiName: "parityChecks",
      displayName: "parityChecks",
      pluralDisplayName: "parityChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurfaceHasPublication = defineLink({
  apiName: "surfaceHasPublication",
  one: {
    object: objProviderPodSurface,
    metadata: {
      apiName: "surfaceViaSurfaceHasPublication",
      displayName: "surfaceViaSurfaceHasPublication",
      pluralDisplayName: "surfaceViaSurfaceHasPublication",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurfacePublication,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationCoversSurface = defineLink({
  apiName: "migrationCoversSurface",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderPodSurface,
    metadata: {
      apiName: "coveredSurfaces",
      displayName: "coveredSurfaces",
      pluralDisplayName: "coveredSurfaces",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "providerPodSurfaceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "providerPodSurfaceGovernedRecords",
      displayName: "providerPodSurfaceGovernedRecords",
      pluralDisplayName: "providerPodSurfaceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosArtifact,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "providerPodSurfaceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "providerPodSurfaceDomainItems",
      displayName: "providerPodSurfaceDomainItems",
      pluralDisplayName: "providerPodSurfaceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAiueosArtifact = defineCreateObjectAction({
  objectType: objAiueosArtifact,
  apiName: "register-aiueos-artifact",
  displayName: "Register AIUEOS Artifact",
  description: "Register a new AIUEOS surface artifact (EDN, CLJK, or WASM) with provenance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    artifactFormat: reqStr(),
    sha256Digest: reqStr(),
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
  displayName: "Run Surface Parity Check",
  description: "Execute a surface parity test suite comparing ClojureScript and TypeScript implementations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkTimestamp: reqTs(),
    passRate: reqDbl(),
    totalAssertions: reqInt(),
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
  displayName: "Approve Surface Publication",
  description: "Approve a pending surface publication for deployment, enforcing egress policy checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationDigest: reqStr(),
    approvedBy: reqStr(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSurface = defineCreateObjectAction({
  objectType: objProviderPodSurface,
  apiName: "publish-surface",
  displayName: "Publish Surface",
  description: "Publish the approved surface version, updating the publication digest and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surfaceEdnPath: reqStr(),
    wasmPublicationPath: reqStr(),
    publicationDigest: reqStr(),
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
  displayName: "Complete Migration Step",
  description: "Mark a migration wave as complete and advance to the next migration step.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationWave: reqInt(),
    sourceFormat: reqStr(),
    targetFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
