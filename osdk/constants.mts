export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sip" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sip-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.spiritinphysicssip" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSip" as const;
export const ONTOLOGY_DISPLAY_NAME = "Spirit in Physics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Spirit in Physics cozy slow-life healing MMO set in water-city Tokyo 2065, modelling game entities, world geography, story artifacts, and research workflows built on the Kami Engine a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/spirit-in-physics-sip-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SpiritEntity": "entityId",
  "WaterCityDistrict": "districtId",
  "StoryBibleArtifact": "artifactId",
  "ResearchSession": "sessionId",
  "KotobaRecord": "recordId",
  "RenderPipeline": "pipelineId"
} as const;
export const ACTION_BINDINGS = {
  "awaken-spirit": {
    "objectType": "SpiritEntity",
    "primaryKey": "entityId"
  },
  "survey-district": {
    "objectType": "WaterCityDistrict",
    "primaryKey": "districtId"
  },
  "open-research-session": {
    "objectType": "ResearchSession",
    "primaryKey": "sessionId"
  },
  "sync-kotoba-record": {
    "objectType": "KotobaRecord",
    "primaryKey": "recordId"
  },
  "compile-render-pipeline": {
    "objectType": "RenderPipeline",
    "primaryKey": "pipelineId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
