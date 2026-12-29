/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the FFA Youth Project Books Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/youth-ffa-books`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/youth-ffa-books',
  version: '0.1.0-alpha.1',
  moduleId: 'youth-ffa-books',
  kind: 'panel',
  title: 'FFA Youth Project Books Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@domain/models"
]),
  sourceFileCount: 0,
  sourceFiles: Object.freeze([]),
});
