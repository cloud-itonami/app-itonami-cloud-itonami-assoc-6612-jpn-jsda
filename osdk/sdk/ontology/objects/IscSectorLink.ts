import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryRule } from './RegulatoryRule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace IscSectorLink {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicCode'
    | 'isicDescription'
    | 'linkedDate'
    | 'linkId'
    | 'relevanceScore'
    | 'ruleId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly rule: $SingleLinkAccessor<RegulatoryRule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicDescription'
     */
    readonly isicDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkedDate'
     */
    readonly linkedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkId'
     */
    readonly linkId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RelevanceScore'
     */
    readonly relevanceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IscSectorLink, IscSectorLink.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IscSectorLink.Props = keyof IscSectorLink.Props,
  > = $Osdk.Instance<IscSectorLink, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IscSectorLink.Props = keyof IscSectorLink.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IscSectorLink extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IscSectorLink';
  primaryKeyApiName: 'linkId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IscSectorLink.ObjectSet;
    props: IscSectorLink.Props;
    linksType: IscSectorLink.Links;
    strictProps: IscSectorLink.StrictProps;
    requiredProps: 'linkId';
    apiName: 'IscSectorLink';
    description: 'A cross-reference between a JSDA rule and an ISIC industry classification code, enabling vertical compliance-intelligence mapping.';
    displayName: 'ISIC Sector Link';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      rule: $ObjectMetadata.Link<RegulatoryRule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'linkId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicDescription'
       */
      isicDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkedDate'
       */
      linkedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkId'
       */
      linkId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelevanceScore'
       */
      relevanceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IscSectorLink';
    status: 'ACTIVE';
    titleProperty: 'linkId';
    type: 'object';
    visibility: undefined;
  };
}

export const IscSectorLink = {
  type: 'object',
  apiName: 'IscSectorLink',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'linkId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IscSectorLink',
  },
} satisfies IscSectorLink & { internalDoNotUseMetadata: { rid: string } } as IscSectorLink;
