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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9101 under ADR-2608130100 and ADR-0093.",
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

export const objCatalogedItem = defineObject({
  apiName: "CatalogedItem",
  displayName: "Cataloged Item",
  pluralDisplayName: "Cataloged Items",
  description: "A library or archive item that has been intake-processed and cataloged into the collection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    formatCode: str(),
    intakeDate: ts(),
    conditionGrade: int(),
    isArchival: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalDepositAssessment = defineObject({
  apiName: "LegalDepositAssessment",
  displayName: "Legal Deposit Assessment",
  pluralDisplayName: "Legal Deposit Assessments",
  description: "Per-jurisdiction regulatory assessment of whether an item qualifies for legal deposit or conservation standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    complianceStatus: str(),
    assessmentDate: ts(),
    riskScore: dbl(),
    requiresPreservation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLendingRecord = defineObject({
  apiName: "LendingRecord",
  displayName: "Lending Record",
  pluralDisplayName: "Lending Records",
  description: "A record tracking an item's circulation to a borrower, including due dates and renewal history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    borrowerId: str(),
    checkoutDate: ts(),
    dueDate: ts(),
    renewalCount: int(),
    isOverdue: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPreservationPlan = defineObject({
  apiName: "PreservationPlan",
  displayName: "Preservation Plan",
  pluralDisplayName: "Preservation Plans",
  description: "A conservation and preservation strategy for an item or collection segment, including environmental and handling requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planType: str(),
    priorityLevel: int(),
    lastReviewed: ts(),
    environmentalControl: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExhibitionEntry = defineObject({
  apiName: "ExhibitionEntry",
  displayName: "Exhibition Entry",
  pluralDisplayName: "Exhibition Entrys",
  description: "An item or collection segment scheduled for public exhibition, with provenance and access controls.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    venueName: str(),
    startDate: ts(),
    endDate: ts(),
    accessLevel: str(),
    visitorCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDirective = defineObject({
  apiName: "GovernanceDirective",
  displayName: "Governance Directive",
  pluralDisplayName: "Governance Directives",
  description: "A policy or regulatory directive issued by the Library Governor to govern operational conduct.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveCode: str(),
    issuedDate: ts(),
    scope: str(),
    enforcementLevel: int(),
    isBinding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkItemHasAssessment = defineLink({
  apiName: "itemHasAssessment",
  one: {
    object: objCatalogedItem,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalDepositAssessment,
    metadata: {
      apiName: "catalogedItem",
      displayName: "catalogedItem",
      pluralDisplayName: "catalogedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemHasLendingRecord = defineLink({
  apiName: "itemHasLendingRecord",
  one: {
    object: objCatalogedItem,
    metadata: {
      apiName: "lendingRecords",
      displayName: "lendingRecords",
      pluralDisplayName: "lendingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLendingRecord,
    metadata: {
      apiName: "catalogedItem",
      displayName: "catalogedItem",
      pluralDisplayName: "catalogedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemHasPreservationPlan = defineLink({
  apiName: "itemHasPreservationPlan",
  one: {
    object: objCatalogedItem,
    metadata: {
      apiName: "preservationPlans",
      displayName: "preservationPlans",
      pluralDisplayName: "preservationPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreservationPlan,
    metadata: {
      apiName: "catalogedItem",
      displayName: "catalogedItem",
      pluralDisplayName: "catalogedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemScheduledForExhibition = defineLink({
  apiName: "itemScheduledForExhibition",
  one: {
    object: objCatalogedItem,
    metadata: {
      apiName: "exhibitionEntries",
      displayName: "exhibitionEntries",
      pluralDisplayName: "exhibitionEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExhibitionEntry,
    metadata: {
      apiName: "catalogedItem",
      displayName: "catalogedItem",
      pluralDisplayName: "catalogedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDirectiveGovernsPreservation = defineLink({
  apiName: "directiveGovernsPreservation",
  one: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "governedPreservationPlans",
      displayName: "governedPreservationPlans",
      pluralDisplayName: "governedPreservationPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreservationPlan,
    metadata: {
      apiName: "governingDirective",
      displayName: "governingDirective",
      pluralDisplayName: "governingDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCatalogedItem = defineCreateObjectAction({
  objectType: objCatalogedItem,
  apiName: "register-cataloged-item",
  displayName: "Register Cataloged Item",
  description: "Registers a new item into the collection with intake metadata and condition grading.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    formatCode: reqStr(),
    intakeDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessLegalDeposit = defineCreateObjectAction({
  objectType: objLegalDepositAssessment,
  apiName: "assess-legal-deposit",
  displayName: "Assess Legal Deposit",
  description: "Performs a jurisdiction-specific regulatory assessment for an item's legal deposit eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    complianceStatus: reqStr(),
    assessmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueLendingRecord = defineCreateObjectAction({
  objectType: objLendingRecord,
  apiName: "issue-lending-record",
  displayName: "Issue Lending Record",
  description: "Creates a new lending record for an item checkout with due date and renewal terms.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    borrowerId: reqStr(),
    checkoutDate: reqTs(),
    dueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivatePreservationPlan = defineCreateObjectAction({
  objectType: objPreservationPlan,
  apiName: "activate-preservation-plan",
  displayName: "Activate Preservation Plan",
  description: "Activates a preservation plan and sets environmental control monitoring parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planType: reqStr(),
    priorityLevel: reqInt(),
    lastReviewed: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleExhibitionEntry = defineCreateObjectAction({
  objectType: objExhibitionEntry,
  apiName: "schedule-exhibition-entry",
  displayName: "Schedule Exhibition Entry",
  description: "Schedules an item or collection segment for public exhibition with access controls.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    venueName: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernanceDirective = defineCreateObjectAction({
  objectType: objGovernanceDirective,
  apiName: "issue-governance-directive",
  displayName: "Issue Governance Directive",
  description: "Issues a new governance directive from the Library Governor with scope and enforcement level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveCode: reqStr(),
    issuedDate: reqTs(),
    scope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
