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

export const objSpiritEntity = defineObject({
  apiName: "SpiritEntity",
  displayName: "Spirit Entity",
  pluralDisplayName: "Spirit Entitys",
  description: "A living spirit character in the SIP world, representing the game's inhabitants that players can interact with and accompany.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    spiritName: str(),
    spiritType: str(),
    affinityLevel: int(),
    isAwakened: bool(),
    awakenedAt: ts(),
    lastInteractionAt: ts(),
    sessionId: str(),
    artifactId: str(),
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

export const objResearchSession = defineObject({
  apiName: "ResearchSession",
  displayName: "Research Session",
  pluralDisplayName: "Research Sessions",
  description: "A session in which a researcher studies the spirit-in-physics phenomena, collecting data and generating lore.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    researcherId: str(),
    sessionStatus: str(),
    startedAt: ts(),
    closedAt: ts(),
    dataPointsCollected: int(),
    isDeepSurvey: bool(),
    recordId: str(),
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

export const objStoryBibleArtifact = defineObject({
  apiName: "StoryBibleArtifact",
  displayName: "Story Bible Artifact",
  pluralDisplayName: "Story Bible Artifacts",
  description: "A canonical lore document from the story-bible source of truth that governs narrative consistency across the SIP world.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactTitle: str(),
    artifactCategory: str(),
    contentDigest: str(),
    isCanonical: bool(),
    lastSyncedAt: ts(),
    revisionCount: int(),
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

export const objKotobaRecord = defineObject({
  apiName: "KotobaRecord",
  displayName: "Kotoba Record",
  pluralDisplayName: "Kotoba Records",
  description: "A content-addressed durable record in the Kotoba distributed layer, used for game state persistence and cross-node consistency.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    recordNamespace: str(),
    recordType: str(),
    payloadDigest: str(),
    isSynced: bool(),
    syncedAt: ts(),
    replicationFactor: int(),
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

export const objRenderPipeline = defineObject({
  apiName: "RenderPipeline",
  displayName: "Render Pipeline",
  pluralDisplayName: "Render Pipelines",
  description: "A GPU render pipeline configuration that compiles game scenes via kami-render (Rust/wgpu) into WebGPU output.",
  primaryKeyPropertyApiName: "pipelineId",
  titlePropertyApiName: "pipelineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pipelineId: str(),
    pipelineName: str(),
    renderBackend: str(),
    targetResolutionWidth: int(),
    targetResolutionHeight: int(),
    isCompiled: bool(),
    compiledAt: ts(),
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

export const objWaterCityDistrict = defineObject({
  apiName: "WaterCityDistrict",
  displayName: "Water City District",
  pluralDisplayName: "Water City Districts",
  description: "A geographic district within the water-city Tokyo 2065 setting, each with its own spirit population and lore.",
  primaryKeyPropertyApiName: "districtId",
  titlePropertyApiName: "districtId",
  implementsInterfaces: interfaceMapping,
  properties: {
    districtId: str(),
    districtName: str(),
    populationDensity: dbl(),
    isSurveyed: bool(),
    surveyedAt: ts(),
    loreCompleteness: dbl(),
    elevation: dbl(),
    entityId: str(),
    pipelineId: str(),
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

export const linkSpiritResidesInDistrict = defineLink({
  apiName: "spiritResidesInDistrict",
  one: {
    object: objSpiritEntity,
    metadata: {
      apiName: "residingSpirits",
      displayName: "residingSpirits",
      pluralDisplayName: "residingSpirits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterCityDistrict,
    metadata: {
      apiName: "hostDistrict",
      displayName: "hostDistrict",
      pluralDisplayName: "hostDistrict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResearchSessionStudiesSpirit = defineLink({
  apiName: "researchSessionStudiesSpirit",
  one: {
    object: objResearchSession,
    metadata: {
      apiName: "studiedSpirits",
      displayName: "studiedSpirits",
      pluralDisplayName: "studiedSpirits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpiritEntity,
    metadata: {
      apiName: "researchSession",
      displayName: "researchSession",
      pluralDisplayName: "researchSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkStoryBibleGovernsSpirit = defineLink({
  apiName: "storyBibleGovernsSpirit",
  one: {
    object: objStoryBibleArtifact,
    metadata: {
      apiName: "governedSpirits",
      displayName: "governedSpirits",
      pluralDisplayName: "governedSpirits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpiritEntity,
    metadata: {
      apiName: "governingArtifact",
      displayName: "governingArtifact",
      pluralDisplayName: "governingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkKotobaRecordStoresSession = defineLink({
  apiName: "kotobaRecordStoresSession",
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
      apiName: "storageRecord",
      displayName: "storageRecord",
      pluralDisplayName: "storageRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const linkRenderPipelineRendersDistrict = defineLink({
  apiName: "renderPipelineRendersDistrict",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "spiritInPhysicsSipToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "spiritInPhysicsSipGovernedRecords",
      displayName: "spiritInPhysicsSipGovernedRecords",
      pluralDisplayName: "spiritInPhysicsSipGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpiritEntity,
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
  apiName: "spiritInPhysicsSipToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "spiritInPhysicsSipDomainItems",
      displayName: "spiritInPhysicsSipDomainItems",
      pluralDisplayName: "spiritInPhysicsSipDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpiritEntity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAwakenSpirit = defineCreateObjectAction({
  objectType: objSpiritEntity,
  apiName: "awaken-spirit",
  displayName: "Awaken Spirit",
  description: "Awakens a dormant spirit entity, setting isAwakened to true and recording the awakening timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    spiritName: reqStr(),
    spiritType: reqStr(),
    affinityLevel: reqInt(),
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
  description: "Opens a new research session with the given researcher, setting status to active and recording the start time.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    researcherId: reqStr(),
    sessionStatus: reqStr(),
    startedAt: reqTs(),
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
  description: "Marks a district as surveyed, updates the surveyedAt timestamp, and recalculates lore completeness.",
  status: "active",
  parameterConfiguration: {
    districtId: reqStr(),
    districtName: reqStr(),
    populationDensity: reqDbl(),
    isSurveyed: reqBool(),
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
  description: "Triggers synchronization of a Kotoba record across the distributed layer, updating isSynced and syncedAt.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    recordNamespace: reqStr(),
    recordType: reqStr(),
    payloadDigest: reqStr(),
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
  description: "Compiles the render pipeline to WASM via kami-render, setting isCompiled to true and recording the compilation time.",
  status: "active",
  parameterConfiguration: {
    pipelineId: reqStr(),
    pipelineName: reqStr(),
    renderBackend: reqStr(),
    targetResolutionWidth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
