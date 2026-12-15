import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueLendingRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    borrowerId: {
      displayName: 'BorrowerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkoutDate: {
      displayName: 'CheckoutDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dueDate: {
      displayName: 'DueDate';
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
    isOverdue: {
      displayName: 'IsOverdue';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    renewalCount: {
      displayName: 'RenewalCount';
      multiplicity: false;
      nullable: true;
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
   * Creates a new lending record for an item checkout with due date and renewal terms.
   */
  export interface Params {
    readonly borrowerId: ActionParam.PrimitiveType<'string'>;

    readonly checkoutDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverdue?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly renewalCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new lending record for an item checkout with due date and renewal terms.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueLendingRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueLendingRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new lending record for an item checkout with due date and renewal terms.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} borrowerId
 * @param {ActionParam.PrimitiveType<"timestamp">} checkoutDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dueDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOverdue]
 * @param {ActionParam.PrimitiveType<"integer">} [renewalCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueLendingRecord extends ActionDefinition<issueLendingRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueLendingRecord';
    description: 'Creates a new lending record for an item checkout with due date and renewal terms.';
    displayName: 'Issue Lending Record';
    modifiedEntities: {
      LendingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issueLendingRecord.ParamsDefinition;
    rid: 'ri.action.issue-lending-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-lending-record';

    signatures: issueLendingRecord.Signatures;
  };
  apiName: 'issueLendingRecord';
  type: 'action';
  unsanitizedApiName: 'issue-lending-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueLendingRecord: issueLendingRecord = {
  apiName: 'issueLendingRecord',
  type: 'action',
  unsanitizedApiName: 'issue-lending-record',
  osdkMetadata: $osdkMetadata,
};
