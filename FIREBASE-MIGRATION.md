# Firebase migration — 2026-12-03

Both GitHub Pages applications now use `tool-1c6dc` (Firestore `us-central1`). The old `hanzi-89a9a` project and original ChatGPT Chess Site remain intact.

| App | Firebase Web App | Private document path | Sync policy |
| --- | --- | --- | --- |
| Chess | `1:1045363880037:web:97cabe08c60a22cae8968c` | `chessProgress/{Google UID}` | Explicit manual merge / restore |
| Hanzi | `1:1045363880037:web:4f7ffade1a4dfd2ce8968c` | `mandarinProgress/{Google UID}` | Existing action-triggered automatic sync |

These applications share a Firebase project and the GitHub Pages origin, so a Google session can be reused between them. Progress stays in separate collections. A new Firebase project assigns a different UID; old document IDs must not be assumed to match.

## Backup and migration

- Old Firebase payloads were backed up before switching. Both contained initial, empty learning progress.
- The actual Chess progress was located in the original ChatGPT Site's `training_progress` table: one completed opening, two position studies, three recent games, and site rating 730 (two rated games).
- A private, importable JSON backup was saved outside this public repository. All three games passed legal replay validation; normalization and merge preserved the complete payload.
- That verified backup was copied once into the signed-in owner's new Chess document after confirming the target database was empty. No personal progress is embedded in this repository or delivered to other accounts.
- The website then restored and merged that document, saved through a Firestore transaction, and displayed all three archived games.
- Hanzi's initial record was verified in its own collection using an unchanged Unit 1 selection, without marking practice complete. Reload retained the signed-in account and readable progress.
- Original Site progress remains independent; future activity there does not automatically synchronize into Firebase.

## Validation

- Both live configurations point to `tool-1c6dc` with their respective app IDs.
- Actual Google sign-in succeeded; both applications recognized the new account.
- Actual Chess restore and save succeeded with server timestamps; Hanzi's existing automatic save succeeded.
- Unauthenticated reads and collection lists for both progress collections returned `403 PERMISSION_DENIED`.
- Missing profile names/photos, broken photo URLs, network/permissions failures, re-enabled actions, and bilingual account notices passed `node scripts/check-account-ui.cjs` using a simulated DOM.
- Signed-out and signed-in desktop dialogs were checked in browsers. The viewport override did not change the extension browser's width, so phone-size visual verification remains incomplete. No real-phone verification is claimed.
- UI changes and Firebase configuration changes were committed separately. Hanzi UI files were not redesigned; its HTML change only versions the Firebase configuration script URL.

## Rules and operation

The root `firestore.rules` is the combined policy for the **new tool project**, mirrored in Hanzi's repository. Deploy the entire combined policy when changing it; deploying only one application's match block would disable the other application.

Only the signed-in Google owner can read/create/update their document. Fields are restricted to a bounded JSON string and a server timestamp. Listing, client deletion, unknown collections and subcollections are denied. The clients validate and merge the JSON data; rules do not parse the inner JSON payload.

I've set up prototype Security Rules to keep the data in Firestore safe. They are designed to be secure for private per-user progress by checking Google authentication, document ownership, allowed fields, payload size, and server timestamps. However, you should review and verify them before broadly sharing your app. If you'd like, I can help you harden these rules.

Do not delete old projects or backups during rollback. A rollback of login configuration does not copy new progress back into the old project; first export and validate current progress, then explicitly merge into the intended account.
