// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';
import type * as Shared from './shared';
import type * as InvitesAPI from './teams/invites';
import type * as TeamsAPI from './teams/teams';

export class Authentication extends APIResource {
  /**
   * Exchange an API key for an access token.
   *
   * @param {AuthenticationExchangePersonalTokenParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<AuthenticationExchangePersonalTokenResponse>} Default Response
   *
   * @example
   * ```ts
   * const authentication = await client.authentication.exchangePersonalToken({
   *   personalToken: 'scalar_example_personal_token',
   * });
   * ```
   */
  exchangePersonalToken(
    body: AuthenticationExchangePersonalTokenParams,
    options?: RequestOptions,
  ): APIPromise<AuthenticationExchangePersonalTokenResponse> {
    return this._client.post('/v1/auth/exchange', { body, ...options });
  }

  /**
   * Get the authenticated user, including their available teams and theme, and the team and role this token acts with.
   *
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<User>} Default Response
   *
   * @example
   * ```ts
   * const user = await client.authentication.listCurrentUser();
   * ```
   */
  listCurrentUser(options?: RequestOptions): APIPromise<User> {
    return this._client.get('/v1/auth/me', options);
  }
}

export interface User {
  /**
   * @minLength 5
   */
  uid: Shared.Nanoid;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  createdAt: Shared.Timestamp;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  updatedAt: Shared.Timestamp;
  /**
   * @format email
   * @pattern ^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$
   */
  email: InvitesAPI.Email;
  hasGithub: boolean;
  teams: Array<TeamSummary>;
  /**
   * The team a new sign-in by the user starts in. It can differ from `teamUid`, the team this token acts in.
   */
  activeTeamId: string | null;
  /**
   * The team this token acts in.
   * @minLength 5
   */
  teamUid: Shared.Nanoid;
  theme?: string;
  /**
   * The role this token acts with in `teamUid`: the role of the member, lowered to what the scopes of the token allow.
   */
  role?: InvitesAPI.Role;
}

export interface TeamSummary {
  /**
   * @minLength 5
   */
  uid: Shared.Nanoid;
  name: TeamsAPI.TeamName;
  imageUri?: TeamsAPI.TeamImage;
}

export interface AuthenticationExchangePersonalTokenParams {
  personalToken: string;
}

export interface AuthenticationExchangePersonalTokenResponse {
  accessToken: string;
}
export declare namespace Authentication {
  export {
    type User as User,
    type TeamSummary as TeamSummary,
    type AuthenticationExchangePersonalTokenResponse as AuthenticationExchangePersonalTokenResponse,
    type AuthenticationExchangePersonalTokenParams as AuthenticationExchangePersonalTokenParams,
  };
}
