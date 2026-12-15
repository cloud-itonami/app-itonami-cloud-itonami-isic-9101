import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleExhibitionEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessLevel: {
      displayName: 'AccessLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endDate: {
      displayName: 'EndDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startDate: {
      displayName: 'StartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    venueName: {
      displayName: 'VenueName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    visitorCount: {
      displayName: 'VisitorCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Schedules an item or collection segment for public exhibition with access controls.
   */
  export interface Params {
    readonly accessLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly startDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly venueName: ActionParam.PrimitiveType<'string'>;

    readonly visitorCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedules an item or collection segment for public exhibition with access controls.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleExhibitionEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleExhibitionEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedules an item or collection segment for public exhibition with access controls.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accessLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} startDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} venueName
 * @param {ActionParam.PrimitiveType<"integer">} [visitorCount]
 */
export interface scheduleExhibitionEntry extends ActionDefinition<scheduleExhibitionEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleExhibitionEntry';
    description: 'Schedules an item or collection segment for public exhibition with access controls.';
    displayName: 'Schedule Exhibition Entry';
    modifiedEntities: {
      ExhibitionEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleExhibitionEntry.ParamsDefinition;
    rid: 'ri.action.schedule-exhibition-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-exhibition-entry';

    signatures: scheduleExhibitionEntry.Signatures;
  };
  apiName: 'scheduleExhibitionEntry';
  type: 'action';
  unsanitizedApiName: 'schedule-exhibition-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleExhibitionEntry: scheduleExhibitionEntry = {
  apiName: 'scheduleExhibitionEntry',
  type: 'action',
  unsanitizedApiName: 'schedule-exhibition-entry',
  osdkMetadata: $osdkMetadata,
};
