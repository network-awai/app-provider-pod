export const REPO_FULL_NAME = "network-awai/app-provider-pod" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-provider-pod-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.providerpodsurface" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppProviderPod" as const;
export const ONTOLOGY_DISPLAY_NAME = "Provider Pod Surface Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing provider pod surfaces, AIUEOS artifacts, MCP components, and their publication lifecycle within the network-awai ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/provider-pod-surface-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProviderPodSurface": "surfaceId",
  "AiueosArtifact": "artifactId",
  "McpComponent": "componentId",
  "SurfacePublication": "publicationId",
  "MigrationRecord": "migrationId",
  "SurfaceParityCheck": "parityCheckId"
} as const;
export const ACTION_BINDINGS = {
  "publish-surface": {
    "objectType": "SurfacePublication",
    "primaryKey": "publicationId"
  },
  "approve-publication": {
    "objectType": "SurfacePublication",
    "primaryKey": "publicationId"
  },
  "run-parity-check": {
    "objectType": "SurfaceParityCheck",
    "primaryKey": "parityCheckId"
  },
  "complete-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "migrationId"
  },
  "register-aiueos-artifact": {
    "objectType": "AiueosArtifact",
    "primaryKey": "artifactId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
