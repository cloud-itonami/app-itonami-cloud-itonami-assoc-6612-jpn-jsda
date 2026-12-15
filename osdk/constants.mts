export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6612-jpn-jsda" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-66-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jsdaindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6612JpnJs" as const;
export const ONTOLOGY_DISPLAY_NAME = "JSDA Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Read-only reference ontology for the Japan Securities Dealers Association (日本証券業協会) self-regulatory rule catalog, aligned to ISIC 6612 securities brokerage." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jsda-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "ruleId",
  "AssociationMember": "memberId",
  "ComplianceObligation": "obligationId",
  "AuditLedgerEntry": "entryId",
  "CatalogSnapshot": "snapshotId",
  "IscSectorLink": "linkId"
} as const;
export const ACTION_BINDINGS = {
  "register-catalog-snapshot": {
    "objectType": "CatalogSnapshot",
    "primaryKey": "snapshotId"
  },
  "flag-rule-revision": {
    "objectType": "RegulatoryRule",
    "primaryKey": "ruleId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "deactivate-member": {
    "objectType": "AssociationMember",
    "primaryKey": "memberId"
  },
  "update-obligation-review": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
