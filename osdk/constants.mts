export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9101" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-910-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.libraryarchiveops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9101" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Library & Archive Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9101 library and archive operations covering item intake, legal-deposit assessment, lending, and preservation workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/library-archive-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CatalogedItem": "entityId",
  "LegalDepositAssessment": "entityId",
  "LendingRecord": "entityId",
  "PreservationPlan": "entityId",
  "ExhibitionEntry": "entityId",
  "GovernanceDirective": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cataloged-item": {
    "objectType": "CatalogedItem",
    "primaryKey": "entityId"
  },
  "assess-legal-deposit": {
    "objectType": "LegalDepositAssessment",
    "primaryKey": "entityId"
  },
  "issue-lending-record": {
    "objectType": "LendingRecord",
    "primaryKey": "entityId"
  },
  "activate-preservation-plan": {
    "objectType": "PreservationPlan",
    "primaryKey": "entityId"
  },
  "schedule-exhibition-entry": {
    "objectType": "ExhibitionEntry",
    "primaryKey": "entityId"
  },
  "issue-governance-directive": {
    "objectType": "GovernanceDirective",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
