// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';
import { path as __scalarPath } from '../internal/utils/path';
import type * as Shared from './shared';

export class ScalarDocs extends APIResource {
  /**
   * List all guide projects.
   *
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScalarDocListGuidesResponse>} Default Response
   *
   * @example
   * ```ts
   * const scalarDoc = await client.scalarDocs.listGuides();
   * ```
   */
  listGuides(options?: RequestOptions): APIPromise<ScalarDocListGuidesResponse> {
    return this._client.get('/v1/guides', options);
  }

  /**
   * Create a guide project.
   *
   * @param {ScalarDocCreateGuideParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScalarDocCreateGuideResponse>} Default Response
   *
   * @example
   * ```ts
   * const scalarDoc = await client.scalarDocs.createGuide({
   *   name: 'Acme Documentation',
   *   isPrivate: false,
   *   allowedUsers: [],
   *   allowedDomains: [],
   * });
   * ```
   */
  createGuide(
    body: ScalarDocCreateGuideParams,
    options?: RequestOptions,
  ): APIPromise<ScalarDocCreateGuideResponse> {
    return this._client.post('/v1/guides', { body, ...options });
  }

  /**
   * Start a new publish process.
   *
   * @param {string} slug
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScalarDocPublishGuideResponse>} Default Response
   *
   * @example
   * ```ts
   * const scalarDoc = await client.scalarDocs.publishGuide('acme-docs');
   * ```
   */
  publishGuide(slug: string, options?: RequestOptions): APIPromise<ScalarDocPublishGuideResponse> {
    return this._client.post(__scalarPath`/v1/guides/${slug}/publish`, options);
  }

  /**
   * List the docs projects on the team, a page of 50 at a time unless `limit` says otherwise: send the `nextCursor` of a page as `cursor` to get the next one.
   *
   * @param {ScalarDocListProjectsParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScalarDocListProjectsResponse>} Default Response
   *
   * @example
   * ```ts
   * const scalarDoc = await client.scalarDocs.listProjects();
   * ```
   */
  listProjects(
    query: ScalarDocListProjectsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ScalarDocListProjectsResponse> {
    return this._client.get('/v1/docs', { query, ...options });
  }

  /**
   * Create a docs project. Omit `provider` to have Scalar host the repository.
   *
   * @param {ScalarDocCreateProjectParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<DocsProject>} Default Response
   *
   * @example
   * ```ts
   * const docsProject = await client.scalarDocs.createProject({
   *   name: 'Acme Documentation',
   *   provider: 'forgejo',
   * });
   * ```
   */
  createProject(body: ScalarDocCreateProjectParams, options?: RequestOptions): APIPromise<DocsProject> {
    return this._client.post('/v1/docs', { body, ...options });
  }

  /**
   * Get a single docs project by its slug.
   *
   * @param {string} slug
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<DocsProject>} Default Response
   *
   * @example
   * ```ts
   * const docsProject = await client.scalarDocs.retrieveProject('acme-docs');
   * ```
   */
  retrieveProject(slug: string, options?: RequestOptions): APIPromise<DocsProject> {
    return this._client.get(__scalarPath`/v1/docs/${slug}`, options);
  }

  /**
   * Update project settings. Set `isPrivate` with `accessGroups` to put the site behind a login.
   *
   * @param {string} slug
   * @param {ScalarDocUpdateProjectParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScalarDocUpdateProjectResponse>} Default Response
   *
   * @example
   * ```ts
   * await client.scalarDocs.updateProject('acme-docs', {});
   * ```
   */
  updateProject(
    slug: string,
    body: ScalarDocUpdateProjectParams,
    options?: RequestOptions,
  ): APIPromise<ScalarDocUpdateProjectResponse> {
    return this._client.patch(__scalarPath`/v1/docs/${slug}`, { body, ...options });
  }

  /**
   * Delete a docs project, its deploys, its publish records and its cached builds.
   *
   * @param {string} slug
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScalarDocDeleteProjectResponse>} Default Response
   *
   * @example
   * ```ts
   * await client.scalarDocs.deleteProject('acme-docs');
   * ```
   */
  deleteProject(slug: string, options?: RequestOptions): APIPromise<ScalarDocDeleteProjectResponse> {
    return this._client.delete(__scalarPath`/v1/docs/${slug}`, options);
  }

  /**
   * Start a build and deploy of the tracked branch, of `commitSha`, or of the archive uploaded as `uploadUid`. The returned `publishUid` identifies the publish record.
   *
   * @param {string} slug
   * @param {ScalarDocPublishProjectParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScalarDocPublishProjectResponse>} Default Response
   *
   * @example
   * ```ts
   * const scalarDoc = await client.scalarDocs.publishProject('acme-docs', {});
   * ```
   */
  publishProject(
    slug: string,
    body: ScalarDocPublishProjectParams,
    options?: RequestOptions,
  ): APIPromise<ScalarDocPublishProjectResponse> {
    return this._client.post(__scalarPath`/v1/docs/${slug}/publish`, { body, ...options });
  }

  /**
   * Read `scalar.config.json` straight from the project repository, without cloning it. `baseToken` is the compare-and-swap handle for a later write.
   *
   * @param {string} slug
   * @param {ScalarDocListProjectConfigParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScalarDocListProjectConfigResponse>} Default Response
   *
   * @example
   * ```ts
   * const scalarDoc = await client.scalarDocs.listProjectConfig('acme-docs');
   * ```
   */
  listProjectConfig(
    slug: string,
    query: ScalarDocListProjectConfigParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ScalarDocListProjectConfigResponse> {
    return this._client.get(__scalarPath`/v1/docs/${slug}/config`, { query, ...options });
  }

  /**
   * Commit `scalar.config.json` straight to the project repository. Pass the `baseToken` from the read this edit was based on; a conflict means the file moved underneath it.
   *
   * @param {string} slug
   * @param {ScalarDocUpdateProjectConfigParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScalarDocUpdateProjectConfigResponse>} Default Response
   *
   * @example
   * ```ts
   * const scalarDoc = await client.scalarDocs.updateProjectConfig('acme-docs', {
   *   content: '{"name":"Acme Documentation"}',
   * });
   * ```
   */
  updateProjectConfig(
    slug: string,
    body: ScalarDocUpdateProjectConfigParams,
    options?: RequestOptions,
  ): APIPromise<ScalarDocUpdateProjectConfigResponse> {
    return this._client.put(__scalarPath`/v1/docs/${slug}/config`, { body, ...options });
  }

  /**
   * The domains the project serves on — the Scalar-hosted one and the custom one, when set.
   *
   * @param {string} slug
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScalarDocListProjectDomainResponse>} Default Response
   *
   * @example
   * ```ts
   * const scalarDoc = await client.scalarDocs.listProjectDomain('acme-docs');
   * ```
   */
  listProjectDomain(slug: string, options?: RequestOptions): APIPromise<ScalarDocListProjectDomainResponse> {
    return this._client.get(__scalarPath`/v1/docs/${slug}/domain`, options);
  }

  /**
   * Whether the project custom domain points at Scalar yet. `expected` is the CNAME record to create; `found` is what resolves today. A project with no custom domain reports `verified` with no expected record, because Scalar serves its own subdomain directly.
   *
   * @param {string} slug
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScalarDocListProjectDomainStatusResponse>} Default Response
   *
   * @example
   * ```ts
   * const scalarDoc = await client.scalarDocs.listProjectDomainStatus('acme-docs');
   * ```
   */
  listProjectDomainStatus(
    slug: string,
    options?: RequestOptions,
  ): APIPromise<ScalarDocListProjectDomainStatusResponse> {
    return this._client.get(__scalarPath`/v1/docs/${slug}/domain/status`, options);
  }
}

export interface GithubProject {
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
  name: string;
  activeDeployment: ActiveDeployment | null;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  lastPublished: Shared.Timestamp | null;
  lastPublishedUid: string | null;
  loginPortalUid: string;
  userInfoHookUrl: string;
  activeThemeId: string;
  isPrivate: boolean;
  agentEnabled: boolean;
  analyticsEnabled: boolean;
  chatInsightsEnabled: boolean;
  accessGroups: unknown;
  /**
   * @minLength 1
   * @maxLength 60
   * @pattern ^[a-z](?:[a-z0-9-]*[a-z0-9])?$
   */
  slug: Slug;
  publishStatus: string;
  publishMessage: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  privacyRevision?: string;
  /**
   * @minLength 5
   */
  userInfoHookSecretUid?: Shared.Nanoid | null;
  typesenseId?: number;
  /**
   * @maximum 15552000
   * @exclusiveMinimum 0
   */
  signInExpirySeconds?: number | null;
  repository?: GithubProjectRepository | null;
}

export interface DocsProject {
  /**
   * @minLength 5
   */
  uid: Shared.Nanoid;
  name: string;
  /**
   * @minLength 1
   * @maxLength 60
   * @pattern ^[a-z](?:[a-z0-9-]*[a-z0-9])?$
   */
  slug: Slug;
  isPrivate: boolean;
  accessGroups: unknown;
  loginPortalUid: string;
  activeThemeId: string;
  agentEnabled: boolean;
  analyticsEnabled: boolean;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  lastPublished: Shared.Timestamp | null;
  publishStatus: string;
  /**
   * When a build a dependency caused goes live: the project's own setting, else the team's policy for production. `manual` holds it until `rollbackDocsPublish` sets it live.
   */
  promotion?: 'automatic' | 'manual';
}

export interface ActiveDeployment {
  uid: string;
  domain: string;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  publishedAt: Shared.Timestamp;
  searchForAgentsEnabled?: boolean;
}

export type Slug = string;

export interface GithubProjectRepository {
  linkedBy: string;
  id: number;
  /**
   * @minLength 2
   */
  name: string;
  configPath: string;
  branch: string;
  publishOnMerge: boolean;
  publishPreviews: boolean;
  prComments: boolean;
  expired: boolean;
}

export type ScalarDocListGuidesResponse = Array<GithubProject>;

export interface ScalarDocCreateGuideParams {
  name: string;
  isPrivate: boolean;
  allowedUsers: Array<string>;
  allowedDomains: Array<string>;
  /**
   * @minLength 1
   * @maxLength 60
   * @pattern ^[a-z](?:[a-z0-9-]*[a-z0-9])?$
   */
  slug?: Slug;
}

export interface ScalarDocCreateGuideResponse {
  uid: string;
  slug: string;
}

export interface ScalarDocPublishGuideResponse {
  publishUid: string;
}

export interface ScalarDocListProjectsParams {
  /**
   * The `nextCursor` of the previous page, to continue after it.
   */
  cursor?: string;
  /**
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
}

export interface ScalarDocListProjectsResponse {
  data: Array<DocsProject>;
  hasMore: boolean;
  /**
   * Send as `cursor` to get the next page. Null when this is the last page.
   */
  nextCursor: string | null;
}

export interface ScalarDocCreateProjectParams {
  name: string;
  provider: 'forgejo' | 'github' | 'bitbucket' | 'gitlab';
  /**
   * @minLength 1
   * @maxLength 60
   * @pattern ^[a-z](?:[a-z0-9-]*[a-z0-9])?$
   */
  slug?: Slug;
  isPrivate?: boolean;
  blank?: boolean;
  githubRepository?: ScalarDocCreateProjectParams.GithubRepository;
  bitbucketRepository?: ScalarDocCreateProjectParams.BitbucketRepository;
  gitlabRepository?: ScalarDocCreateProjectParams.GitlabRepository;
}

export namespace ScalarDocCreateProjectParams {
  export interface GithubRepository {
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    installationId: number;
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    repoId: number;
  }

  export interface BitbucketRepository {
    workspaceUuid: string;
    repoUuid: string;
  }

  export interface GitlabRepository {
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    id: number;
  }
}

export interface ScalarDocUpdateProjectParams {
  name?: string;
  isPrivate?: boolean;
  /**
   * @maxItems 50
   */
  accessGroups?: Array<Shared.Nanoid>;
  loginPortalUid?: '' | (string & {});
  /**
   * @minLength 5
   */
  activeThemeId?: Shared.Nanoid;
  agentEnabled?: boolean;
  analyticsEnabled?: boolean;
  /**
   * When a build a dependency caused goes live: `automatic` on its own, `manual` when `rollbackDocsPublish` sets it live. A value equal to the team's policy for production is not stored, so the project keeps following the team.
   */
  promotion?: 'automatic' | 'manual';
}

export type ScalarDocUpdateProjectResponse = null;

export type ScalarDocDeleteProjectResponse = null;

export interface ScalarDocPublishProjectParams {
  commitSha?: '' | (string & {});
  /**
   * Build the archive of an upload from `createDocsUpload` instead of the repository. An upload is published once, and sending the same request again returns the same publish, unless it failed or was cancelled. To publish again, open a new upload. When Scalar hosts the repository, a production publish also replaces the content of the tracked branch with the archive, and a preview leaves the branch alone. Not together with `commitSha`.
   * @minLength 1
   */
  uploadUid?: string;
  preview?: boolean;
  /**
   * The config file to build from, relative to the root of the repository or of the archive. For a repository it defaults to the path saved in the project's settings, otherwise to `scalar.config.json`.
   */
  configPath?: string;
}

export interface ScalarDocPublishProjectResponse {
  /**
   * @minLength 5
   */
  publishUid: Shared.Nanoid;
}

export interface ScalarDocListProjectConfigParams {
  ref?: string;
}

export interface ScalarDocListProjectConfigResponse {
  path: string;
  content: string;
  ref: string;
  baseToken: string;
}

export interface ScalarDocUpdateProjectConfigParams {
  content: string;
  ref?: string;
  baseToken?: string;
  message?: string;
  path?: string;
}

export interface ScalarDocUpdateProjectConfigResponse {
  commitSha: string | null;
  ref: string;
  baseToken: string;
}

export interface ScalarDocListProjectDomainResponse {
  scalarDomain: string | null;
  customDomain: string | null;
}

export interface ScalarDocListProjectDomainStatusResponse {
  domain: string | null;
  status: 'verified' | 'pending' | 'misconfigured';
  expected: ScalarDocListProjectDomainStatusResponse.Expected | null;
  found: Array<string>;
}

export namespace ScalarDocListProjectDomainStatusResponse {
  export interface Expected {
    type: 'CNAME';
    target: string;
  }
}
export declare namespace ScalarDocs {
  export {
    type GithubProject as GithubProject,
    type DocsProject as DocsProject,
    type ActiveDeployment as ActiveDeployment,
    type Slug as Slug,
    type GithubProjectRepository as GithubProjectRepository,
    type ScalarDocListGuidesResponse as ScalarDocListGuidesResponse,
    type ScalarDocCreateGuideResponse as ScalarDocCreateGuideResponse,
    type ScalarDocPublishGuideResponse as ScalarDocPublishGuideResponse,
    type ScalarDocListProjectsResponse as ScalarDocListProjectsResponse,
    type ScalarDocUpdateProjectResponse as ScalarDocUpdateProjectResponse,
    type ScalarDocDeleteProjectResponse as ScalarDocDeleteProjectResponse,
    type ScalarDocPublishProjectResponse as ScalarDocPublishProjectResponse,
    type ScalarDocListProjectConfigResponse as ScalarDocListProjectConfigResponse,
    type ScalarDocUpdateProjectConfigResponse as ScalarDocUpdateProjectConfigResponse,
    type ScalarDocListProjectDomainResponse as ScalarDocListProjectDomainResponse,
    type ScalarDocListProjectDomainStatusResponse as ScalarDocListProjectDomainStatusResponse,
    type ScalarDocCreateGuideParams as ScalarDocCreateGuideParams,
    type ScalarDocListProjectsParams as ScalarDocListProjectsParams,
    type ScalarDocCreateProjectParams as ScalarDocCreateProjectParams,
    type ScalarDocUpdateProjectParams as ScalarDocUpdateProjectParams,
    type ScalarDocPublishProjectParams as ScalarDocPublishProjectParams,
    type ScalarDocListProjectConfigParams as ScalarDocListProjectConfigParams,
    type ScalarDocUpdateProjectConfigParams as ScalarDocUpdateProjectConfigParams,
  };
}
