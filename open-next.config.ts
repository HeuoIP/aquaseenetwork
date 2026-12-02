import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

export default defineCloudflareConfig({
  // Serve build-time prerendered responses from the deployment's immutable
  // assets, without invoking NextServer on each request. No writable cache,
  // revalidation queue or additional Cloudflare service is required.
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
