// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';
import type * as Shared from '../shared';
import type * as ScalarDocsAPI from '../scalar-docs';
import * as VersionsAPI from './versions';
import {
  Versions,
  type VersionCreateResponse,
  type VersionDeleteResponse,
  type VersionCreateParams,
  type VersionDeleteParams,
} from './versions';
import * as RepositoriesAPI from './repositories';
import {
  Repositories,
  type RepositoryLinkResponse,
  type RepositoryUnlinkResponse,
  type RepositoryUpdatePublishingResponse,
  type RepositoryLinkParams,
  type RepositoryUnlinkParams,
  type RepositoryUpdatePublishingParams,
} from './repositories';

export class Sdks extends APIResource {
  versions: VersionsAPI.Versions = new VersionsAPI.Versions(this._client);
  repositories: RepositoriesAPI.Repositories = new RepositoriesAPI.Repositories(this._client);

  /**
   * List the SDKs on the team, a page of 50 at a time unless `limit` says otherwise: send the `nextCursor` of a page as `cursor` to get the next one. `namespace` and `slug` narrow the list to the SDKs that have them. `targets` are the languages its config declares, which the next build builds. `current` (the version label per language a request without a version serves) and each version label’s `languages`, highest label first, are what is served, and can include a language a later config dropped: a version keeps the languages its builds produced. Also returns the `currentVersion` and `latestVersion` tags.
   *
   * @param {SdkListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SdkListResponse>} Default Response
   *
   * @example
   * ```ts
   * const sdk = await client.sdks.list();
   * ```
   */
  list(query: SdkListParams | null | undefined = {}, options?: RequestOptions): APIPromise<SdkListResponse> {
    return this._client.get('/v1/sdks', { query, ...options });
  }

  /**
   * Create an SDK from an existing API document on the team. Its current version must have content. Send languages or a config declaring targets; omit languages to derive them from config. SDK and target counts must fit the team plan. Config is a JSON string.
   *
   * @param {SdkCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<Shared.UID>} Default Response
   *
   * @example
   * ```ts
   * const uid = await client.sdks.create({
   *   apiUid: 'UakgbKJ5m9gl0JDMbcJqL',
   * });
   * ```
   */
  create(body: SdkCreateParams, options?: RequestOptions): APIPromise<Shared.UID> {
    return this._client.post('/v1/sdks', { body, ...options });
  }

  /**
   * Get a single SDK by its uid. `targets` are the languages its config declares, which the next build builds. `current` (the version label per language a request without a version serves) and each version label’s `languages`, highest label first, are what is served, and can include a language a later config dropped: a version keeps the languages its builds produced. Also returns the `currentVersion` and `latestVersion` tags.
   *
   * @param {Shared.Nanoid} uid
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<Sdk>} Default Response
   *
   * @example
   * ```ts
   * const sdk = await client.sdks.retrieve('UakgbKJ5m9gl0JDMbcJqL');
   * ```
   */
  retrieve(uid: Shared.Nanoid, options?: RequestOptions): APIPromise<Sdk> {
    return this._client.get(__scalarPath`/v1/sdks/${uid}`, options);
  }

  /**
   * Update SDK metadata, its linked API, or its JSON-string config. Targets using native GitHub delivery need separate repositories; delivery writes each package at the repository root. Sharing a repository across language targets in this SDK and using reserved promote branches are rejected before config saves. A `config` replaces the whole saved one, so send it complete: a language sent without its `destinations`, `promotion` and `publish` is unlinked from its repository, takes the team's policy for production and is no longer published.
   *
   * @param {Shared.Nanoid} uid
   * @param {SdkUpdateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SdkUpdateResponse>} Default Response
   *
   * @example
   * ```ts
   * await client.sdks.update('UakgbKJ5m9gl0JDMbcJqL', {});
   * ```
   */
  update(uid: Shared.Nanoid, body: SdkUpdateParams, options?: RequestOptions): APIPromise<SdkUpdateResponse> {
    return this._client.patch(__scalarPath`/v1/sdks/${uid}`, { body, ...options });
  }

  /**
   * Delete an SDK and every version it holds.
   *
   * @param {Shared.Nanoid} uid
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SdkDeleteResponse>} Default Response
   *
   * @example
   * ```ts
   * await client.sdks.delete('UakgbKJ5m9gl0JDMbcJqL');
   * ```
   */
  delete(uid: Shared.Nanoid, options?: RequestOptions): APIPromise<SdkDeleteResponse> {
    return this._client.delete(__scalarPath`/v1/sdks/${uid}`, options);
  }

  /**
   * Start a build with the SDK's saved config, or with the `config` sent. Every input is optional: `version` is the version of the linked API description to build (default: its latest version), `customCodeRef` the branch, tag or commit each language merges as custom code (default: each language's `scalar-next` branch), `languages` the languages to build (default: every language the config declares), and `config` a JSON-string config to build once in place of the saved one, without saving it. Git destinations in a sent `config` are ignored: each language keeps the one in the saved config, if any. A language the SDK does not have yet is not built from a sent `config`: add it to the saved config with `updateSdk` first. A successful build of a sent `config` ships like any other: for each language the saved config declares it becomes the version's active build, and unless that language's policy is `manual` (its saved `promotion`, else the team's policy for production) it can also become the current build and sync to the linked repository. An SDK whose config comes from a linked git repository refuses `config` with a 403. The response names the version built and `buildUid`, the build's uid in the SDK's history. A 503 means the custom code could not be read from GitHub and nothing was built; try again.
   *
   * @param {Shared.Nanoid} uid
   * @param {SdkBuildParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SdkBuildResponse>} Default Response
   *
   * @example
   * ```ts
   * const sdk = await client.sdks.build('UakgbKJ5m9gl0JDMbcJqL', {});
   * ```
   */
  build(uid: Shared.Nanoid, body: SdkBuildParams, options?: RequestOptions): APIPromise<SdkBuildResponse> {
    return this._client.post(__scalarPath`/v1/sdks/${uid}/build`, { body, ...options });
  }
}

export interface Sdk {
  /**
   * @minLength 5
   */
  uid: Shared.Nanoid;
  /**
   * @maxLength 100
   */
  title: string;
  /**
   * @minLength 1
   * @maxLength 60
   * @pattern ^[a-z](?:[a-z0-9-]*[a-z0-9])?$
   */
  slug: ScalarDocsAPI.Slug;
  /**
   * @minLength 2
   * @maxLength 50
   * @pattern ^[a-zA-Z0-9-_]+$
   */
  namespace: Shared.Namespace;
  description: string;
  isPrivate: boolean;
  /**
   * @minLength 5
   */
  apiUid: Shared.Nanoid | null;
  current: Record<string, string>;
  currentVersion: string;
  latestVersion: string | null;
  targets: Array<SdkTargetSummary>;
  versions: Array<SdkVersion>;
}

export interface SdkTargetSummary {
  language:
    | 'typescript'
    | 'python'
    | 'cli'
    | 'csharp'
    | 'java'
    | 'ruby'
    | 'php'
    | 'go'
    | 'rust'
    | 'kotlin'
    | 'swift'
    | 'cpp'
    | 'dart';
  /**
   * @minLength 1
   * @maxLength 60
   * @pattern ^[a-z](?:[a-z0-9-]*[a-z0-9])?$
   */
  slug: ScalarDocsAPI.Slug;
}

export interface SdkVersion {
  version: string;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  createdAt: Shared.Timestamp;
  languages: Array<
    | 'typescript'
    | 'python'
    | 'cli'
    | 'csharp'
    | 'java'
    | 'ruby'
    | 'php'
    | 'go'
    | 'rust'
    | 'kotlin'
    | 'swift'
    | 'cpp'
    | 'dart'
  >;
}

export interface SdkListParams {
  /**
   * The `nextCursor` of the previous page, to continue after it.
   */
  cursor?: string;
  /**
   * @minLength 2
   * @maxLength 50
   * @pattern ^[a-zA-Z0-9-_]+$
   */
  namespace?: Shared.Namespace;
  /**
   * @minLength 1
   * @maxLength 60
   * @pattern ^[a-z](?:[a-z0-9-]*[a-z0-9])?$
   */
  slug?: ScalarDocsAPI.Slug;
  /**
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
}

export interface SdkListResponse {
  data: Array<Sdk>;
  hasMore: boolean;
  /**
   * Send as `cursor` to get the next page. Null when this is the last page.
   */
  nextCursor: string | null;
}

export interface SdkCreateParams {
  /**
   * @minLength 5
   */
  apiUid: Shared.Nanoid;
  /**
   * Languages to create. Defaults to the targets declared by config.
   * @minItems 1
   */
  languages?: Array<
    | 'typescript'
    | 'python'
    | 'cli'
    | 'csharp'
    | 'java'
    | 'ruby'
    | 'php'
    | 'go'
    | 'rust'
    | 'kotlin'
    | 'swift'
    | 'cpp'
    | 'dart'
  >;
  title?: string;
  /**
   * @minLength 1
   * @maxLength 60
   * @pattern ^[a-z](?:[a-z0-9-]*[a-z0-9])?$
   */
  slug?: ScalarDocsAPI.Slug;
  className?: string;
  config?: string;
}

export interface SdkUpdateParams {
  title?: string;
  /**
   * @minLength 1
   * @maxLength 60
   * @pattern ^[a-z](?:[a-z0-9-]*[a-z0-9])?$
   */
  slug?: ScalarDocsAPI.Slug;
  isPrivate?: boolean;
  config?: string;
  /**
   * @minLength 5
   */
  apiUid?: Shared.Nanoid | null;
  /**
   * Removed. A request that carries it is refused with a 400.
   * @deprecated
   */
  apiVersion?: unknown;
}

export type SdkUpdateResponse = null;

export type SdkDeleteResponse = null;

export interface SdkBuildParams {
  version?: string;
  customCodeRef?: string;
  languages?: Array<
    | 'typescript'
    | 'python'
    | 'cli'
    | 'csharp'
    | 'java'
    | 'ruby'
    | 'php'
    | 'go'
    | 'rust'
    | 'kotlin'
    | 'swift'
    | 'cpp'
    | 'dart'
  >;
  config?: string;
}

export interface SdkBuildResponse {
  /**
   * @minLength 5
   */
  buildUid: Shared.Nanoid;
  version: string;
}
Sdks.Versions = Versions;
Sdks.Repositories = Repositories;

export declare namespace Sdks {
  export {
    type Sdk as Sdk,
    type SdkTargetSummary as SdkTargetSummary,
    type SdkVersion as SdkVersion,
    type SdkListResponse as SdkListResponse,
    type SdkUpdateResponse as SdkUpdateResponse,
    type SdkDeleteResponse as SdkDeleteResponse,
    type SdkBuildResponse as SdkBuildResponse,
    type SdkListParams as SdkListParams,
    type SdkCreateParams as SdkCreateParams,
    type SdkUpdateParams as SdkUpdateParams,
    type SdkBuildParams as SdkBuildParams,
  };

  export {
    Versions as Versions,
    type VersionCreateResponse as VersionCreateResponse,
    type VersionDeleteResponse as VersionDeleteResponse,
    type VersionCreateParams as VersionCreateParams,
    type VersionDeleteParams as VersionDeleteParams,
  };

  export {
    Repositories as Repositories,
    type RepositoryLinkResponse as RepositoryLinkResponse,
    type RepositoryUnlinkResponse as RepositoryUnlinkResponse,
    type RepositoryUpdatePublishingResponse as RepositoryUpdatePublishingResponse,
    type RepositoryLinkParams as RepositoryLinkParams,
    type RepositoryUnlinkParams as RepositoryUnlinkParams,
    type RepositoryUpdatePublishingParams as RepositoryUpdatePublishingParams,
  };
}
