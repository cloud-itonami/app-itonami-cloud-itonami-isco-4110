export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4110" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-411-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco4110officeadmin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4110" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-4110 Office Administration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent office administration practice where a document-handling robot performs scanning and filing under an Office Admin Governor that gates safety-critical actions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco-4110-office-admin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DocumentRecord": "entityId",
  "RobotTask": "entityId",
  "GovernorGate": "entityId",
  "AuditLedgerEntry": "entityId",
  "PracticeProfile": "entityId",
  "MailSortBatch": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "scan-document": {
    "objectType": "DocumentRecord",
    "primaryKey": "entityId"
  },
  "approve-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  },
  "reject-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  },
  "file-document": {
    "objectType": "DocumentRecord",
    "primaryKey": "entityId"
  },
  "create-mail-sort-batch": {
    "objectType": "MailSortBatch",
    "primaryKey": "entityId"
  },
  "flag-document-exception": {
    "objectType": "DocumentRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
