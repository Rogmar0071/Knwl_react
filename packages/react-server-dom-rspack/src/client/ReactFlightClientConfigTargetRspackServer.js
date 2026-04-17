/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 */

import type {ImportManifestEntry} from '../shared/ReactFlightImportMetadata';

import {
  dispatchHint,
  preinitScriptForSSR,
} from 'react-client/src/ReactFlightClientConfig';

export type ModuleLoading = null | {
  prefix: string,
  crossOrigin?: 'use-credentials' | '',
};

export type OnClientReference = (
  manifestEntry: ImportManifestEntry,
  moduleLoading: ModuleLoading,
) => void;

function withPrefix(moduleLoading: ModuleLoading, file: string): string {
  return moduleLoading !== null ? moduleLoading.prefix + file : file;
}

export function prepareDestinationWithChunks(
  moduleLoading: ModuleLoading,
  // Chunks are double-indexed [..., idx, filenamex, idy, filenamey, ...]
  chunks: Array<string>,
  nonce: ?string,
) {
  if (moduleLoading !== null) {
    for (let i = 1; i < chunks.length; i += 2) {
      preinitScriptForSSR(
        moduleLoading.prefix + chunks[i],
        nonce,
        moduleLoading.crossOrigin,
      );
    }
  }
}

export function preinitClientReferenceFiles(
  moduleLoading: ModuleLoading,
  manifestEntry: ImportManifestEntry,
  nonce: ?string,
): void {
  if (moduleLoading !== null) {
    const chunks = manifestEntry.chunks;
    for (let i = 1; i < chunks.length; i += 2) {
      preinitScriptForSSR(
        moduleLoading.prefix + chunks[i],
        nonce,
        moduleLoading.crossOrigin,
      );
    }
  }

  if (manifestEntry.cssFiles) {
    const cssFiles = manifestEntry.cssFiles;
    for (let i = 0; i < cssFiles.length; i++) {
      dispatchHint('S', withPrefix(moduleLoading, cssFiles[i]));
    }
  }
}
