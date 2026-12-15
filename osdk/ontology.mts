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
  description: "Common governed interface for cloud-itonami/app-itonami-sip under ADR-2608130100 and ADR-0093.",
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

export const objSpiritEntity = defineObject({
  apiName: "SpiritEntity",
  displayName: "Spirit Entity",
  pluralDisplayName: "Spirit Entitys",
  description: "A living spirit character within the Spirit in Physics world, representing the player's companion or NPC presence in the water-city.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    spiritName: str(),
    spiritType: str(),
    harmonyLevel: int(),
    isDormant: bool(),
    lastAwakening: ts(),
    sessionId: str(),
    artifactId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterCityDistrict = defineObject({
  apiName: "WaterCityDistrict",
  displayName: "Water City District",
  pluralDisplayName: "Water City Districts",
  description: "A geographic district within the water-city Tokyo 2065 setting where spirits and storylines are situated.",
  primaryKeyPropertyApiName: "districtId",
  titlePropertyApiName: "districtId",
  implementsInterfaces: interfaceMapping,
  properties: {
    districtId: str(),
    districtName: str(),
    elevationLevel: int(),
    populationDensity: dbl(),
    isAccessible: bool(),
    lastSurveyed: ts(),
    entityId: str(),
    pipelineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStoryBibleArtifact = defineObject({
  apiName: "StoryBibleArtifact",
  displayName: "Story Bible Artifact",
  pluralDisplayName: "Story Bible Artifacts",
  description: "A canonical narrative artifact from the source story-bible repository that governs in-game content and lore.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactTitle: str(),
    chapterIndex: int(),
    loreComplexity: dbl(),
    isCanon: bool(),
    lastRevision: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchSession = defineObject({
  apiName: "ResearchSession",
  displayName: "Research Session",
  pluralDisplayName: "Research Sessions",
  description: "An active research session where the player investigates spirit phenomena and lore within the game world.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    researcherName: str(),
    hypothesisCount: int(),
    dataPointsCollected: int(),
    isCompleted: bool(),
    startedAt: ts(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRecord = defineObject({
  apiName: "KotobaRecord",
  displayName: "Kotoba Record",
  pluralDisplayName: "Kotoba Records",
  description: "A content-addressed durable record in the Kotoba distributed layer, used for persistent game state and cross-node synchronization.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    recordType: str(),
    payloadSizeBytes: int(),
    replicationFactor: int(),
    isSynced: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderPipeline = defineObject({
  apiName: "RenderPipeline",
  displayName: "Render Pipeline",
  pluralDisplayName: "Render Pipelines",
  description: "A GPU rendering pipeline configuration managed through kami-engine-sdk and kami-render for visual output.",
  primaryKeyPropertyApiName: "pipelineId",
  titlePropertyApiName: "pipelineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pipelineId: str(),
    pipelineName: str(),
    wgpuBackend: str(),
    frameBudgetMs: dbl(),
    isActive: bool(),
    lastCompiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSpiritDwellsInDistrict = defineLink({
  apiName: "spiritDwellsInDistrict",
  one: {
    object: objSpiritEntity,
    metadata: {
      apiName: "residentSpirits",
      displayName: "residentSpirits",
      pluralDisplayName: "residentSpirits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterCityDistrict,
    metadata: {
      apiName: "dwellingDistrict",
      displayName: "dwellingDistrict",
      pluralDisplayName: "dwellingDistrict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResearchSessionInvestigatesSpirit = defineLink({
  apiName: "researchSessionInvestigatesSpirit",
  one: {
    object: objResearchSession,
    metadata: {
      apiName: "investigatedSpirits",
      displayName: "investigatedSpirits",
      pluralDisplayName: "investigatedSpirits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpiritEntity,
    metadata: {
      apiName: "investigatingSession",
      displayName: "investigatingSession",
      pluralDisplayName: "investigatingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkStoryBibleInformsSpirit = defineLink({
  apiName: "storyBibleInformsSpirit",
  one: {
    object: objStoryBibleArtifact,
    metadata: {
      apiName: "derivedSpirits",
      displayName: "derivedSpirits",
      pluralDisplayName: "derivedSpirits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpiritEntity,
    metadata: {
      apiName: "sourceArtifact",
      displayName: "sourceArtifact",
      pluralDisplayName: "sourceArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkKotobaRecordStoresResearch = defineLink({
  apiName: "kotobaRecordStoresResearch",
  one: {
    object: objKotobaRecord,
    metadata: {
      apiName: "storedSessions",
      displayName: "storedSessions",
      pluralDisplayName: "storedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchSession,
    metadata: {
      apiName: "storingRecord",
      displayName: "storingRecord",
      pluralDisplayName: "storingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const linkRenderPipelineVisualizesDistrict = defineLink({
  apiName: "renderPipelineVisualizesDistrict",
  one: {
    object: objRenderPipeline,
    metadata: {
      apiName: "renderedDistricts",
      displayName: "renderedDistricts",
      pluralDisplayName: "renderedDistricts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterCityDistrict,
    metadata: {
      apiName: "renderingPipeline",
      displayName: "renderingPipeline",
      pluralDisplayName: "renderingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pipelineId",
});

export const actionAwakenSpirit = defineCreateObjectAction({
  objectType: objSpiritEntity,
  apiName: "awaken-spirit",
  displayName: "Awaken Spirit",
  description: "Transition a dormant spirit entity to an awakened state, incrementing harmony level and updating the last awakening timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    spiritName: reqStr(),
    spiritType: reqStr(),
    harmonyLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSurveyDistrict = defineCreateObjectAction({
  objectType: objWaterCityDistrict,
  apiName: "survey-district",
  displayName: "Survey District",
  description: "Initiate a cartographic survey of a water-city district, updating population density and last surveyed timestamp.",
  status: "active",
  parameterConfiguration: {
    districtId: reqStr(),
    districtName: reqStr(),
    elevationLevel: reqInt(),
    populationDensity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenResearchSession = defineCreateObjectAction({
  objectType: objResearchSession,
  apiName: "open-research-session",
  displayName: "Open Research Session",
  description: "Create a new research session for investigating spirit phenomena, initializing hypothesis tracking and data collection.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    researcherName: reqStr(),
    hypothesisCount: reqInt(),
    dataPointsCollected: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncKotobaRecord = defineCreateObjectAction({
  objectType: objKotobaRecord,
  apiName: "sync-kotoba-record",
  displayName: "Sync Kotoba Record",
  description: "Trigger synchronization of a Kotoba record across the distributed node network, updating replication state and sync timestamp.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    recordType: reqStr(),
    payloadSizeBytes: reqInt(),
    replicationFactor: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileRenderPipeline = defineCreateObjectAction({
  objectType: objRenderPipeline,
  apiName: "compile-render-pipeline",
  displayName: "Compile Render Pipeline",
  description: "Compile the render pipeline to WASM via kami-render, updating the last compiled timestamp and activating the pipeline.",
  status: "active",
  parameterConfiguration: {
    pipelineId: reqStr(),
    pipelineName: reqStr(),
    wgpuBackend: reqStr(),
    frameBudgetMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
