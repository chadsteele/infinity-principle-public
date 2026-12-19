const key = process.env.INDEXNOW_KEY;
const location = process.env.INDEXNOW_KEY_LOCATION;
if (!key || !location) {
  console.log('IndexNow dry run: INDEXNOW_KEY and INDEXNOW_KEY_LOCATION are not configured.');
  process.exit(0);
}
console.log(`IndexNow configured for key location ${location}. Submission implementation requires the changed URL list.`);
