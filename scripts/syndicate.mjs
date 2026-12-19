import fs from 'node:fs';

const dryRun = process.argv.includes('--dry-run');
const targets = {
 devto: { enabled: process.env.DEVTO_PUBLISH_ENABLED === 'true', key: process.env.DEVTO_API_KEY },
 hashnode: { enabled: process.env.HASHNODE_PUBLISH_ENABLED === 'true', key: process.env.HASHNODE_API_KEY },
 wordpress: { enabled: process.env.WORDPRESS_PUBLISH_ENABLED === 'true', key: process.env.WORDPRESS_APP_PASSWORD },
 youtube: { enabled: process.env.YOUTUBE_UPLOAD_ENABLED === 'true', key: process.env.YOUTUBE_REFRESH_TOKEN }
};
const enabled = Object.entries(targets).filter(([, value]) => value.enabled && value.key);
if (dryRun || enabled.length === 0) {
  console.log('Syndication dry run: no credentials enabled; no content published.');
  process.exit(0);
}
console.error('Syndication adapters require explicit platform-specific implementation and approval.');
process.exit(1);
