import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activatePreservationPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    environmentalControl: {
      displayName: 'EnvironmentalControl';
      multiplicity: false;
      nullable: true;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReviewed: {
      displayName: 'LastReviewed';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    planType: {
      displayName: 'PlanType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
  };

  /**
   * Activates a preservation plan and sets environmental control monitoring parameters.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly environmentalControl?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReviewed: ActionParam.PrimitiveType<'timestamp'>;

    readonly planType: ActionParam.PrimitiveType<'string'>;

    readonly priorityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a preservation plan and sets environmental control monitoring parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activatePreservationPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activatePreservationPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a preservation plan and sets environmental control monitoring parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [environmentalControl]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastReviewed
 * @param {ActionParam.PrimitiveType<"string">} planType
 * @param {ActionParam.PrimitiveType<"integer">} priorityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activatePreservationPlan extends ActionDefinition<activatePreservationPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activatePreservationPlan';
    description: 'Activates a preservation plan and sets environmental control monitoring parameters.';
    displayName: 'Activate Preservation Plan';
    modifiedEntities: {
      PreservationPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: activatePreservationPlan.ParamsDefinition;
    rid: 'ri.action.activate-preservation-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-preservation-plan';

    signatures: activatePreservationPlan.Signatures;
  };
  apiName: 'activatePreservationPlan';
  type: 'action';
  unsanitizedApiName: 'activate-preservation-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const activatePreservationPlan: activatePreservationPlan = {
  apiName: 'activatePreservationPlan',
  type: 'action',
  unsanitizedApiName: 'activate-preservation-plan',
  osdkMetadata: $osdkMetadata,
};
