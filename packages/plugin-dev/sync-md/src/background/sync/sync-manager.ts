import { startFileWatcher, stopFileWatcher } from './file-watcher';
import { spToMd } from './sp-to-md';
import { mdToSp } from './md-to-sp';
import { getFileStats, readTasksFile } from '../helper/file-utils';
import {
  SP_HOOK_COOLDOWN_MS,
  SYNC_DEBOUNCE_MS,
  SYNC_DEBOUNCE_MS_MD_TO_SP,
} from '../config.const';
import { PluginHooks } from '@work-manager/plugin-api';
import { LocalUserCfg } from '../local-config';
import { logSyncVerification, verifySyncState } from './verify-sync';
import { log } from '../../shared/logger';

let syncInProgress = false;
let mdToSpDebounceTimer: ReturnType<typeof setTimeout> | null = null;
let spToMdDebounceTimer: ReturnType<typeof setTimeout> | null = null;
let isWindowFocused = document.hasFocus();
let pendingMdToSpSync: LocalUserCfg | null = null;

// Initialize to a value that ensures the cooldown is expired at startup
let lastMdToSpSyncTimestamp = -SP_HOOK_COOLDOWN_MS;

export const initSyncManager = (config: LocalUserCfg): void => {
  // Reset all internal state for a clean start
  syncInProgress = false;
  lastMdToSpSyncTimestamp = -SP_HOOK_COOLDOWN_MS;
  if (mdToSpDebounceTimer) {
    clearTimeout(mdToSpDebounceTimer);
    mdToSpDebounceTimer = null;
  }
  if (spToMdDebounceTimer) {
    clearTimeout(spToMdDebounceTimer);
    spToMdDebounceTimer = null;
  }
  pendingMdToSpSync = null;

  // Stop any existing file watcher
  stopFileWatcher();

  // Set up window focus tracking
  setupWindowFocusTracking();

  // Perform initial sync
  performInitialSync(config)
    .then(() => log.debug('SyncMD initial sync completed'))
    .catch((error) => log.error('SyncMD initial sync failed', error));

  // Set up file watcher for ongoing sync
  startFileWatcher(config.filePath, () => {
    handleFileChange(config);
  });

  // Set up hooks for WM changes
  setupSpHooks(config);
};

const performInitialSync = async (config: LocalUserCfg): Promise<void> => {
  if (syncInProgress) return;
  syncInProgress = true;

  try {
    const fileStats = await getFileStats(config.filePath);

    // Determine sync direction
    if (!fileStats) {
      await spToMd(config);
    } else {
      const content = await readTasksFile(config.filePath);
      if (content) {
        const projectId = config.projectId;

        try {
          await mdToSp(content, projectId);
        } catch (syncError) {
          console.error('[sync-md] Initial sync failed:', syncError);

          PluginAPI.showSnack({
            msg: 'Sync.md: Initial sync failed. Plugin is still active.',
            type: 'WARNING',
          });

          // Don't throw - allow plugin to continue running
        }
      }
    }

    // Verify sync state after initial sync
    const verificationResult = await verifySyncState(config);
    logSyncVerification(verificationResult, 'initial sync');
  } catch (outerError) {
    console.error('[sync-md] Fatal error in initial sync:', outerError);

    PluginAPI.showSnack({
      msg: 'Sync.md: Plugin started but sync failed. Check console.',
      type: 'ERROR',
    });
  } finally {
    syncInProgress = false;
  }
};

const handleFileChange = (config: LocalUserCfg): void => {
  if (mdToSpDebounceTimer) {
    console.log('[sync-md] Clearing existing MD to WM debounce timer');
    clearTimeout(mdToSpDebounceTimer);
  }

  // If window is focused, sync immediately without debounce
  if (isWindowFocused) {
    console.log('[sync-md] file change & window:focused => syncing immediately');
    handleMdToSpSync(config);
    return;
  }

  // Mark that we have a pending MD to WM sync
  pendingMdToSpSync = config;

  // Use 10 second debounce for MD to WM sync when window is not focused
  console.log(
    `[sync-md] file change & window:unfocused => debouncing for ${SYNC_DEBOUNCE_MS_MD_TO_SP}ms (10 seconds)`,
  );

  mdToSpDebounceTimer = setTimeout(() => {
    console.log('[sync-md] MD to WM debounce timer fired, executing sync');
    handleMdToSpSync(config);
  }, SYNC_DEBOUNCE_MS_MD_TO_SP);
};

const handleMdToSpSync = async (config: LocalUserCfg): Promise<void> => {
  if (syncInProgress) {
    console.log('[sync-md] MD to WM sync skipped - sync already in progress');
    return;
  }

  console.log('[sync-md] Starting MD to WM sync');
  syncInProgress = true;
  pendingMdToSpSync = null;
  mdToSpDebounceTimer = null;

  // Cancel any pending WM→MD debounce to prevent it from firing during/after this sync
  if (spToMdDebounceTimer) {
    clearTimeout(spToMdDebounceTimer);
    spToMdDebounceTimer = null;
    console.log('[sync-md] Cancelled pending WM→MD debounce timer');
  }

  // Stop file watcher during the entire MD→WM sync to prevent re-triggering
  // when WM→MD writes the file back (for verification/ID assignment)
  stopFileWatcher();

  // Mark the time early so WM hooks triggered by the batch update are suppressed,
  // even if the sync fails partway through
  lastMdToSpSyncTimestamp = Date.now();

  try {
    const content = await readTasksFile(config.filePath);
    if (content) {
      const projectId = config.projectId;
      console.log(`[sync-md] Executing mdToSp for project: ${projectId}`);

      try {
        await mdToSp(content, projectId);

        // Show success notification (optional, can be removed if too noisy)
        PluginAPI.showSnack({
          msg: 'Sync.md: Synced successfully',
          type: 'SUCCESS',
        });

        // Verify sync state after file change sync
        const verificationResult = await verifySyncState(config);
        logSyncVerification(verificationResult, 'MD to WM sync (file change)');

        // If there are still differences, trigger WM→MD sync to assign IDs
        if (!verificationResult.isInSync) {
          console.log(
            '[sync-md] MD to WM sync incomplete, triggering WM to MD sync to resolve remaining differences',
          );

          await spToMd(config);

          const finalVerification = await verifySyncState(config);
          logSyncVerification(finalVerification, 'WM to MD sync (resolving differences)');
        }
      } catch (syncError) {
        console.error('[sync-md] Sync failed:', syncError);

        // Error already shown by mdToSp, but add guidance
        PluginAPI.showSnack({
          msg: 'Sync.md: Check markdown file for orphaned subtasks or formatting issues',
          type: 'WARNING',
        });

        // Don't re-throw - keep plugin running
      }
    }
  } catch (fileError) {
    console.error('[sync-md] Failed to read markdown file:', fileError);

    PluginAPI.showSnack({
      msg: `Sync.md: Cannot read file ${config.filePath}. Check permissions.`,
      type: 'ERROR',
    });
  } finally {
    // Refresh the cooldown so WM hooks from the batch update are still
    // suppressed even if the sync itself took longer than SP_HOOK_COOLDOWN_MS
    lastMdToSpSyncTimestamp = Date.now();

    // Re-enable file watcher after all sync operations are complete
    startFileWatcher(config.filePath, () => {
      handleFileChange(config);
    });
    syncInProgress = false;
  }
};

const setupSpHooks = (config: LocalUserCfg): void => {
  // Listen for task changes
  PluginAPI.registerHook(PluginHooks.ANY_TASK_UPDATE, () => {
    handleSpChange(config);
  });
  PluginAPI.registerHook(PluginHooks.PROJECT_LIST_UPDATE, () => {
    handleSpChange(config);
  });
};

const handleSpChange = (config: LocalUserCfg): void => {
  // Suppress WM hooks that fire as a side-effect of a recent MD→WM sync.
  // Without this, the batch update from MD→WM triggers ANY_TASK_UPDATE,
  // which would start a WM→MD sync, write the file, and the file watcher
  // would detect the change, creating a sync oscillation loop.
  if (Date.now() - lastMdToSpSyncTimestamp < SP_HOOK_COOLDOWN_MS) {
    console.log('[sync-md] WM change suppressed - within cooldown after MD→WM sync');
    return;
  }

  if (spToMdDebounceTimer) {
    clearTimeout(spToMdDebounceTimer);
  }

  console.log(
    `[sync-md] WM change detected, debouncing for ${SYNC_DEBOUNCE_MS}ms (0.5 seconds)`,
  );

  // For WM changes, we always use the short debounce since the user is actively using WM
  spToMdDebounceTimer = setTimeout(async () => {
    if (syncInProgress) return;
    // Re-check cooldown at timer fire time — the timer may have been set before
    // an MD→WM sync started, and the cooldown prevents the resulting WM hook
    // from triggering a redundant WM→MD sync
    if (Date.now() - lastMdToSpSyncTimestamp < SP_HOOK_COOLDOWN_MS) {
      console.log('[sync-md] WM→MD debounce fired but within cooldown — skipping');
      return;
    }
    syncInProgress = true;

    console.log('[sync-md] Starting WM to MD sync (disabling file watcher)');

    // Temporarily disable file watcher to prevent triggering another MD→WM sync
    stopFileWatcher();

    try {
      await spToMd(config);

      // Verify sync state after WM change sync
      const verificationResult = await verifySyncState(config);
      logSyncVerification(verificationResult, 'WM to MD sync (WM change)');
    } finally {
      // Re-enable file watcher
      console.log('[sync-md] WM to MD sync complete, re-enabling file watcher');
      startFileWatcher(config.filePath, () => {
        handleFileChange(config);
      });

      syncInProgress = false;
    }
  }, SYNC_DEBOUNCE_MS);
};

const setupWindowFocusTracking = (): void => {
  // Check if the API is available
  if (!PluginAPI.onWindowFocusChange) {
    console.log('[sync-md] Window focus tracking not available');
    return;
  }

  PluginAPI.onWindowFocusChange((isFocused: boolean) => {
    const wasFocused = isWindowFocused;
    isWindowFocused = isFocused;
    console.log(`[sync-md] Window focus changed: ${isFocused ? 'focused' : 'unfocused'}`);

    // If window gains focus and we have a pending MD to WM sync, trigger it immediately
    if (isFocused && !wasFocused && pendingMdToSpSync && mdToSpDebounceTimer) {
      console.log(
        '[sync-md] Window gained focus, triggering pending MD to WM sync immediately',
      );
      clearTimeout(mdToSpDebounceTimer);
      mdToSpDebounceTimer = null;

      // Trigger the sync immediately with the stored config
      const configToSync = pendingMdToSpSync;
      pendingMdToSpSync = null;
      handleMdToSpSync(configToSync);
    } else {
      console.log(
        // eslint-disable-next-line max-len
        `[sync-md] Window focus conditions: focused=${isFocused}, wasFocused=${wasFocused}, pendingSync=${!!pendingMdToSpSync}, timer=${!!mdToSpDebounceTimer}`,
      );
    }
  });
};
