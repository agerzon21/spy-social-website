// What the legal pages (Privacy, Terms, Community Rules, Delete Account) say
// depends on what SpySocial does today. Each switch turns on the text for one
// piece of the app when that piece is live: its branch merged, its server
// side deployed, and (for app pieces) the store build that has it released.
// Flip a switch in the same change that ships the piece, check the text it
// turns on against the shipped code, and update LEGAL_LAST_UPDATED.
//
// The 2.1.1 store app stays in use for a while after 2.2: oldAppsInUse keeps
// the lines about what older versions do (profile photos, where Account is)
// until 2.1.1 can no longer connect. 2.1.1 (396be1f) has no chat and never
// calls MyMemory: the phone called MyMemory only in development builds of
// main from 2026-10-02 until feature/small-compliance.
//
// AT THE 2.2 LAUNCH (the hour 2.2 is out on both stores), flip, after
// checking each one's condition in its comment: avatarCreator,
// ageGateEveryone, birthMonth, under13Deletion, storeAgeSignals, crashReports,
// notifications, socialSignIn, purchases, onDeviceTranslation,
// storedQuestions, qrScanner, playOnline (before the play_online switch goes
// 'on', runbook 3.8c), onePool, messageReports, passwordless (legal audit 1111: every 2.2 build since beta ios-34 /
// android-19, u60 and u61 signs in with Supabase email codes, not passwords; check its comment's Oct 28 notes first); oldAppsInUse to false once the lockdown (DB3) shuts 2.1.1 out, and
// photosRemoved once no photo file is left. myMemory is already 'off' (the
// translate function's MyMemory backup is off from the 2.2 submissions, owner
// 2026-10-07): it stays 'off' unless the backup comes back. Not at launch unless its own
// condition holds by then: drawingCheck (the game itself checks drawings;
// deploying check-drawing is not enough). revenueCatDeletion is on already
// (2026-10-22: the delete flow deletes the RevenueCat customer). Then set LEGAL_LAST_UPDATED to the
// launch day. drawingCheckTesters goes off in the same change as drawingCheck goes on (it only adds "for now,
// only in testers' games" to drawingCheck's text). The Terms gain material sections at launch (buying, Restore
// Purchases moving purchases between accounts, and the automated drawing
// check once it's on), so they're published again: set TERMS_PUBLISHED to
// the launch day, TERMS_EFFECTIVE_FOR_EXISTING to 30 days after it and
// TERMS_PREVIOUS to ['October 4, 2026', 'May 1, 2026'], and raise
// app_config.terms_version so the app asks everyone to agree again.
//
// Check the text each setting turns on before launch day: render the four
// pages with the settings of each website update (the runbook's Update 1 and
// Update 2 columns), not only with everything on. The Safety page
// (src/pages/Safety.tsx) and the Terms' UK online safety section
// (components/legal/UkOnlineSafety.tsx) follow the same switches.
//
// THE PRIVACY POLICY CAN GO FIRST (PRIVACY_AHEAD, below LIVE). Store reviewers
// compare the Privacy Policy with the App Store privacy labels and Google Play's
// Data safety form, so it describes the 2.2 build from the day 2.2 is submitted,
// while the Terms and the Community Rules wait for the launch hour (publishing the
// Terms again makes everyone agree again). The pages that share the Privacy
// Policy's data facts read PRIVACY = LIVE with PRIVACY_AHEAD on top: Privacy,
// Delete Account, components/legal/AfterDeletion and lib/legalText. The Terms,
// the Community Rules, the Terms' UK online safety section and the Safety page
// keep reading LIVE (the Safety page's switch lines say what the app offers
// players and parents, not what data we process). While a switch runs ahead,
// 2.1.1 is still the store version, so what a 2.1.1 player would take for their
// own app's behavior says "from version 2.2" while oldAppsInUse (Privacy.tsx).
// Merging this branch into main before the launch would also publish the UK
// online safety text in the Terms and the Rules, and the Safety page:
// ONLINE_SAFETY_TEXT (below LEGAL_LAST_UPDATED) holds it back until LIVE.launchSite. At the
// launch, flip the same switches in LIVE, empty PRIVACY_AHEAD, set
// PRIVACY_LAST_UPDATED back to LEGAL_LAST_UPDATED; ONLINE_SAFETY_TEXT follows LIVE.launchSite on its own.

export const LIVE = {
  /**
   * SpySocial LLC runs SpySocial (owner 2026-11-02; plan .claude/handoff/scratchpad/llc/FLIP-DAY.md in the app repo).
   * OFF (false): the pages name Aleksandr Gerzon as the operator. ON: set it to the day Pennsylvania approves the
   * LLC and the assignment of SpySocial to it is signed, as a "Month D, YYYY" string (e.g. 'November 9, 2026'),
   * which is the whole flip: Terms' "we" and Apple and contact lines, Privacy's controller and contact, the
   * DMCA notice line (the agent stays Aleksandr Gerzon, named for SpySocial LLC), Child Safety's maker and contact
   * (the person stays the point of contact), the UK online safety "who is responsible" (the LLC, with the person
   * accountable), the footer's copyright in 10 languages, a dated change line on the Terms and the Privacy Policy,
   * Privacy's "If SpySocial Changes Hands", and both Last Updated dates (to this day). Same address, phone and email.
   */
  llcOperator: 'November 9, 2026' as false | string,
  /**
   * Both store accounts show SpySocial LLC (FLIP-DAY.md, gate G6). While false and llcOperator is on, the Terms' and the
   * Privacy Policy's change lines also say the stores may still show Aleksandr Gerzon (LLC_STORE_NOTE). That keeps the
   * person a store shows and the company the policies name tied together during review (Google Play's User Data policy:
   * the entity in the listing appears in the privacy policy). Set true only when BOTH stores show the LLC.
   */
  llcStoresMoved: false,
  /**
   * IP vault (owner 2026-10-31; app repo feat/ipvault, server file 20261203750000_ipvault, live 20261031070824): the
   * real IP address of each sign-up (the Auth hook's payload) and of each sign-in / app start (note_device, Cloudflare's
   * address; at most one row per account and network every 6 hours), with the time and the account, SEALED on write
   * with an OpenPGP public key (pgcrypto); the private key is only on the owner's Mac, so the database can't open
   * them. Opened offline only (tools/ipvault/decrypt) for an NCMEC report, serious rule breaking, market manipulation
   * or a law-enforcement request; every export audited (who, why, case, time). Next to each, the integrity system's
   * keyed network code (/24, /48). Deleted after 90 days; kept up to 1 year for an NCMEC report, an open case, a
   * child-safety case or an owner hold (law enforcement). Turns on: the IP Address item's sentences, a Data Retention
   * sentence, the Legitimate Interests clause and an AfterDeletionList bullet. POLICY WITH CAPTURE: the site went up
   * with it on the day the key was set (capture starts then). A server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  ipVault: true,
  /**
   * Beta 2's paid playtest (owner 2026-10-31): the /beta sign-up form asks for a PayPal email to send the $10, and
   * Privacy's Test Versions item says so (used only for that payment, deleted once paid). The site went up with it on
   * October 31, 2026.
   */
  playtestPayPal: true,
  /**
   * The playtests' exit survey (legal-1113, coordinator Nov 13): after a session a Google Form survey asks for the
   * player's SpySocial username and PayPal email (the thank-you), seats are confirmed by an @username post in Discord or
   * an email reply, survey answers are kept without identifiers, sign-ups are deleted after the test with one possible
   * invite to the next test, and a "no more tests" list is kept. Beta 2's list still goes on November 19, 2026; Beta 3's
   * by December 1, 2026. Turns on Privacy's new Test Versions wording. A website fact: set in LIVE, never in
   * PRIVACY_AHEAD. Went up with it on PLAYTEST_SURVEY_DAY.
   */
  playtestSurvey: true,
  /**
   * The playtests' retention, said plainly before the Beta 3 invites (legal-batch-1113): sign-ups and survey answers
   * deleted within a week after the test (Beta 2's by November 19, 2026, Beta 3's by December 1, 2026); no sign-up kept
   * for a later test (Beta 3's "Beta 1/2 testers first" is told from the new form's answer, the Beta Pin / tester title on
   * the account, or the Discord tester role: app repo .claude/handoff/scratchpad/beta3/recruit/SELECTION.md); deletion
   * sooner on request (seat given up); and the Beta 3 form's optional clip consent (FORM.md Q21: in-game name and
   * drawings, never the voice). Matches the form's consent line (FORM.md Q23). A website fact: set in LIVE, never in
   * PRIVACY_AHEAD. Went up with it on PLAYTEST_RETENTION_DAY.
   */
  playtestRetention: true,
  /**
   * Creator invites (app repo server file 20261231999966_creator_invites_1112, slot A3; legal-1113): owner-made invites
   * keyed by a hashed email (unkeyed SHA-256 of the normalised address: never say it can't be reversed) + a hint; the
   * username, its look-alikes and the display name held against every player while open; the account set up at once on
   * a Google / Apple sign-up or a sign-up's first confirmation, matched for the owner otherwise; mod_actions records.
   * No account FK: not in the export, and the row stays after a deletion (the app README's before-launch follow-ups).
   * Turns on Privacy's "Accounts We Set Up for Creators" item, its How We Use / Legitimate Interests / Data Retention
   * lines, the AfterDeletion bullet and Terms 8's held-names clause (not material). Flip the hour A3 is applied live,
   * with CREATOR_INVITES_DAY set to that day. A server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  creatorInvites: true,
  /**
   * creator-invite-data-1113 (app repo server file 20270101000010_creator_invite_data_1113; draft
   * .claude/handoff/scratchpad/legal-1113/CREATOR-INVITE-DATA.md): a data export lists the account's creator invites
   * (never the coded email); account deletion deletes or unlinks them; an unused invite expires after 60 days (the
   * coordinator's window, Nov 13), a removed or expired one is deleted 90 days after it ends, a used one's coded email +
   * hint go 90 days after use. With it on, Privacy's creator-invite retention sentence, Data Retention line and the
   * AfterDeletion bullet change and "A copy of your data" names the invites (AUDIT.md 1a-1d's interim wording goes).
   * Flip on the day the server file is applied (after LIVE.creatorInvites), with CREATOR_INVITE_DATA_DAY set to that
   * day: node scripts/flip-switch.mjs creatorInviteData --day "<day>". If the sweep's 60 / 90 change, change the text
   * the same day. Off again if the file is rolled back. A server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  creatorInviteData: true,
  /**
   * help-u61-1113: the Help center's answers for Beta 3's role reveal and Poker Face (app repo int/rr-u62; owner picks
   * Nov 13: B Spotlight, the red SPY tag, Same Sound for Every Role; Poker Face entered from "Where Are You Playing?",
   * Online | Same Room). Turns on Help's #role-reveal and #poker-face and #voice-chat's line for a call (10 languages;
   * rewritten by help-beta3-1116 against u62.13). Help text only: no legal page reads
   * it, no Last Updated date. Flip on Beta 3 day (Tue Nov 24), the hour the u62 update is on testers' phones and
   * app_config role_reveal_online is 'everyone': node scripts/flip-switch.mjs helpRoleReveal. Off again if the reveal
   * is rolled back (role_reveal_online 'off' or 'owner_testers').
   */
  helpRoleReveal: true,
  /**
   * help-new-1117: Help's Game Night rewards (app server 20261231999848_gamenight_rewards_1117, NEXT-BATCH row 83; client
   * feat/gn-rewards-client-1117b in app update 62.15; spec gamenight-rewards-1116/FINAL-SPEC.md): #game-night-rewards
   * (Game Night Intel 500 a win / 200 a loss, 0 for a leave, idle, late, a spybot table or a voided walk-out; the
   * four ★ counter titles; untradeable; the pre-launch reset line), #game-night-intercepts (Tier 1 / 2 / 3 at 400 / 800 /
   * 10,000, the After Hours set) and #game-night's PRIZES line. Help text only, no Last Updated date. Flip once row 83 is
   * applied live AND 62.15 is on phones: node scripts/flip-switch.mjs helpGameNightRewards. Off again if row 83 is rolled back.
   * The Enigma per Game Night win ends with row 83 (FINAL-SPEC 9.1 default; coordinator Nov 17: no winner Intercept prize):
   * with this on, #earn-intercepts' Game Night line points at Game Night Intel instead (howto-truth-1117).
   */
  helpGameNightRewards: true,
  /**
   * howto-truth-1117: the Game Night Rules page (/game-night-rules, pages/GameNightRules) for the Game Night rewards that
   * replace the per-night titles (app server 20261231999848_gamenight_rewards_1117, NEXT-BATCH row 83): Game Night Intel
   * (500 a win, 200 any other finished game; 0 for a leave, removal, idle, a game started after the night closed, a
   * flagged game, a spybot table or a walk-out ending), the four untradeable ★ counter titles, the three Game Night
   * Intercepts (400 / 800 / 10,000, the After Hours set), no developer's bonus title and no winner's Enigma; and the
   * page's search description (src/i18n meta.descriptions.gameNightRulesRewards). Off: the per-night titles' rules, true
   * until row 83 runs. The rules state what the server does, so flip it the day row 83 is applied live (not waiting for
   * 62.15, unlike helpGameNightRewards), with GN_REWARDS_RULES_DAY set to that day:
   * node scripts/flip-switch.mjs gnRewardsRules --day "<day>". Off again if row 83 is rolled back.
   * legal-gn-1117: the same switch flips the legal lines with the Rules page. Terms 5's Game Night sentence (what it pays,
   * not its titles); Terms 9: Game Night Intel in the list of virtual items, the Intercepts item (no winner's Enigma; Game
   * Night Intercepts are the one kind got for something spent, Game Night Intel; the odds shown before buying), a new
   * item for Game Night Intel and the four ★ titles (earn-only, untradeable, not minted, no cash value; the beta titles
   * turned into counts; the reset's Game Night lines), the collectibles item (no Game Night titles among the minted
   * collectibles), Trades' never-tradable list (+ the ★ titles and Game Night Intel) and the U0 gifts line (no
   * developer's bonus title). Privacy: the Game Night item (Game Night Intel's history, the counts, who sees them), the
   * Intercepts item (bought with Game Night Intel instead of a Game Night win) and the collectibles item. The Ledger
   * page's list of minted items. Not a material change (no new duty or penalty: an event's rewards change, which Terms 5
   * and 9 and the Rules already allow), so no TERMS_PUBLISHED or terms_version raise; GN_REWARDS_RULES_DAY moves
   * LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED too. A server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  gnRewardsRules: true,
  /**
   * help-new-1117: Help's Monthly <-> Yearly upgrades in the app ("Upgrade to Elite" / "Upgrade to Spymaster", "Switch to
   * Monthly") and the two-memberships warning (app server 20261231999846_membership_switch_1117, NEXT-BATCH row 85; client
   * feat/membership-switch-1117 in 62.15): #membership-switch and #two-memberships. Flip once row 85 is
   * applied AND 62.15 is on phones: node scripts/flip-switch.mjs helpMembershipSwitch.
   * audit-live-1118: it also turns on Terms 3's "How to cancel" lines on switching plans in the app (never charged twice;
   * Google Play at once, the App Store at Apple's time) and the two-memberships warning, and one sentence in Privacy's
   * Purchases item (the purchase records also tell you when you pay for two memberships). Not material (it describes a
   * switch the stores already allowed, no new duty): MEMBERSHIP_SWITCH_DAY in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED.
   */
  helpMembershipSwitch: true,
  /**
   * help-new-1117: Google Play memberships stop renewing by themselves beside a Lifetime (row 85's pass-cancel edge
   * function deployed AND app_config google_pass_cancel {"enabled": true}; owner Nov 17 "android cancel"). Turns on
   * #membership-switch's Lifetime line, #two-memberships' Stop Renewal line and #cancel-membership's Lifetime sentence.
   * Needs helpMembershipSwitch for the first two. Flip the hour the app_config switch goes on: node scripts/flip-switch.mjs
   * helpGooglePassStop --day "<that day>". Off again if google_pass_cancel goes back to false.
   * legal-coverage-1119: it also turns on Terms 9's How to cancel lines (a Google Play membership stops renewing by
   * itself when Lifetime is bought, Stop Google Play Renewal on the two-memberships warning; never an App Store one;
   * nothing refunded) and Privacy's Purchases lines (pass-cancel asks RevenueCat to stop the renewal by the Google order
   * id, then reads the record back; public.pass_cancel_requests kept with the account, ON DELETE CASCADE). Not material
   * (we stop a charge the player would have had to stop: no new duty), so no TERMS_PUBLISHED or terms_version raise;
   * GOOGLE_PASS_STOP_DAY moves both Last Updated dates (latestOf). A server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  helpGooglePassStop: false,
  /**
   * help-new-1117: Help's Spy Talk Question Rounds (app server 20261231999861_question_rounds_1116, NEXT-BATCH row 70, owner
   * pick 19A; client pick/rounds-1116 in 62.15): #question-rounds. Help text only. Flip once row 70 is applied AND 62.15
   * is on phones: node scripts/flip-switch.mjs helpQuestionRounds.
   */
  helpQuestionRounds: true,
  /**
   * codename-1118: Help's lines for app update 62.15.2 (int/u62-15-prep 363c1445e: showcase-press-1118, words-c-1118,
   * np-save-gameover-1118, unique-codename-1118): the new #showcase-items (a Showcase item opens its item page; View in
   * the Archive / View on the Market), #intercept-tiers' codename line (a Unique's codename is its name, its Legendary
   * and number under it), #guest-or-saved's Save Your Account card on Game Over, and #play-online's Members only line
   * (its (i) sheet, See Membership). Help text only, no Last Updated date. Flip the hour 62.15.2 is on phones:
   * node scripts/flip-switch.mjs helpU6152. Off again if 62.15.2 is rolled back.
   */
  helpU6152: true,
  /**
   * App update 62.15 round 5 (help-u6153-1118): Help's Blackout line (the Game Night Legendary, formerly The Back Room, rest
   * scene Rain Window), the Membership cards entry, the language-switch loader line and the tablet keyboard entry. Help text
   * only, no Last Updated date. Flip the hour round 5 is on phones: node scripts/flip-switch.mjs helpU6153.
   */
  helpU6153: true,
  /**
   * Integrity's sign-up network code (app repo feat/integrity, server files 20261031060528_integrity_core_20261203600000
   * and 20261031060529_integrity_console_20261203610000, live 2026-10-31 06:05 UTC; owner Oct 31: the salted network
   * hash and the network block). The Supabase Auth "Before User Created" hook (public.integrity_before_user_created)
   * keeps, for each new account (email, Apple / Google or guest), an HMAC-SHA256 of its network (the /24 of an IPv4
   * address, the /48 of an IPv6 one) under a secret salt that never leaves the database (table
   * integrity_signup_networks), never the address; deleted after 30 days. The owner can block a network that is used
   * for abuse (with a case): new accounts and guests from it are refused for 30 days (renewable); existing accounts are
   * never affected. Turns on one passage in Privacy's IP Address item. Flip it the same hour the hook is switched on in
   * the Supabase dashboard (until then nothing is recorded), and set its PRIVACY_LAST_UPDATED date (below) to that day.
   * A server switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD. No Terms or Rules text reads it.
   */
  integritySignupNetwork: true,
  /**
   * fix/account-photo-cleanup's housekeeping migration (20261004132500) applied: chat, translations,
   * usage events and security logs are deleted on a clock, not only when traffic happens to prune.
   */
  scheduledRetention: true,
  /** fix/account-photo-cleanup deployed (migration 20261004132000 and purge-avatars): a deleted account's photo file is deleted. */
  photoCleanup: true,
  /**
   * The avatar creator in the released app (2.2): players design an avatar from the parts the app offers, and
   * 2.2 can't add a profile photo. On from the 2.2 launch (Update 1), while the photos uploaded before 2.2 are
   * still stored and 2.1.1 can still add one; photosRemoved comes later and implies it (see avatarsLive below).
   */
  avatarCreator: false,
  /**
   * Profile photos are gone: the photos uploaded before 2.2 have been deleted from storage (after DB3 shuts
   * 2.1.1 out and the purge has finished; implies avatarCreator). While oldAppsInUse, the pages still
   * describe the photo that versions before 2.2 let a player add (see photosInUse below).
   */
  photosRemoved: false,
  /**
   * Profile photos are private and can't be added any more (server, every app version at once): the storage bucket
   * 'avatars' went private on 2026-10-20 at 18:44 UTC (20261103000000_avatars_bucket_private, the record of that
   * change), so a photo's public link no longer opens and 2.1.1, which shows photos only by that link, shows none,
   * not even its owner's; and 20261103300000_avatars_no_client_writes (live 2026-10-20) dropped the upload and
   * update policies, so no app can add or change a photo (2.1.1's upload now fails). The photos already uploaded
   * (49 on 2026-10-20) stay in the bucket: only their owner's own account can still read or delete its file
   * through the storage API (the two kept policies), and the server's photo purge (purge-avatars, service role)
   * deletes a deleted account's file. On, it turns on: no photo shown to other players anywhere (Privacy's Data
   * Sharing, Child Safety, the Terms' summary, the Community Rules), no photo uploads, no cached-photo line after a
   * deletion, and Privacy's Account Information says photos could be added until October 20, 2026 (photosShown
   * below). The photos themselves are still data we hold (photosInUse). Off only if photos come back. A server
   * switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   */
  photosPrivate: true,
  /** feature/age-terms-gate in the released app: everyone gives a birth year before their first game. */
  ageGateEveryone: false,
  /**
   * Migration 20261005100200_birth_month applied with the 2.2 app: only a player born in this year less 13
   * (the one year where the year alone can't tell 12 from 13) is asked the month too, and only then is it kept.
   * Widened by 20261030900000_birth_month_16 (live with the website change of 2026-10-15): set_birth_year keeps
   * the month for a player turning 13 to 16 in the year they answer (born this year less 16 to less 13), and the
   * app asks those players for it (app c7af0733). The Privacy Age item and the Terms' section 2 say "13 to 16".
   */
  birthMonth: false,
  /**
   * Migration 20261005100100_under_13_account_removal applied: a birth year under 13 deletes the account at
   * once (set_birth_year runs the player's own deletion), and the phone keeps refusing every room.
   */
  under13Deletion: false,
  /**
   * The native age signals in the released app: Apple's Declared Age Range, Google Play Age Signals. A range
   * under 13 stops the app without asking and deletes nothing (lib/entryGate.ts; the range never leaves the
   * phone), and Privacy's Children section says so. If the app starts deleting the account on that signal,
   * change that sentence.
   */
  storeAgeSignals: false,
  /**
   * Crash reports go to Sentry (the 2.2 native build). Flip only once the Sentry project's
   * "Prevent Storing of IP Addresses" is on (owner setup); the text says Sentry doesn't keep the IP address.
   * Every report carries an installation ID the native SDKs add whatever sendDefaultPii says (sentry-android's
   * contexts.device.id = Installation.id; sentry-cocoa's contexts.app.device_app_hash, a SHA-1 of
   * identifierForVendor, the model and the bundle id), and the text says so.
   */
  crashReports: false,
  /**
   * Sentry keeps an approximate location with each crash report. Read by the Crash Reports text (with crashReports).
   * Sentry looks up the sender's IP address as a report arrives and stores what it finds as user.geo (country code,
   * region and city) even with "Prevent Storing of IP Addresses" on (on for the org and the project, read through the
   * API 2026-10-15): the re-test sweep's probe event ac56eb8a (web, 2026-10-15 13:24 UTC) has ip_address null and
   * geo {country_code US, region, city}. The IP is dropped after the lookup, so the IP sentence stays true. Our own
   * scrubbing can't stop it (the lookup is Sentry's, from the connection, after beforeSend; the SDK already sends
   * infer_ip 'never'). Set false once an Advanced Data Scrubbing rule in the Sentry project removes $user.geo and a
   * fresh labelled test event read back through the API has no geo (the owner adds the rule; QA F1158), and set
   * PRIVACY_LAST_UPDATED to that day. A Sentry-side fact for every app version at once: set in LIVE, never in
   * PRIVACY_AHEAD. While it's true, the store forms should declare an approximate location for crash reports (Google
   * Data safety: Approximate location; Apple: Coarse Location's reason), so the owner's rule is the better fix.
   * Off 2026-10-24: the org-level rule (Remove, Anything, $user.geo.**) is in place, and the owner's test crash of
   * 2026-10-24 10:01 UTC reads back through the API with geo {} and ip_address null.
   */
  crashReportLocation: false,
  /**
   * The 2.2 notifications (expo-notifications in the build): Remind Me on a game night schedules a notification on
   * the phone; Play Online's "Match found!" push (lib/matchPush.ts, the match-push Edge Function): the first FIND A
   * GAME asks for permission, and where notifications are allowed a saved player's Expo push token goes to
   * push_tokens (token, platform, app version, session_id since 20261007400000_push_token_sessions: pushes only while
   * that sign-in stands), refreshed at most daily, removed at sign-out, when permission is gone (next open) and with the
   * account; match_push_queue rows kept a day; guests never register. The owner's report alerts use the same table.
   * Ahead-safe: the push-token text reads this switch (not onePool), so the Privacy pages declare the token from the
   * submission day, as the store forms do.
   */
  notifications: false,
  /**
   * Shown with notifications: true says the Android build registers every phone with Firebase Cloud Messaging when
   * the app starts. expo-notifications brings firebase-messaging 24.0.1, whose component is always eager and whose
   * auto-init (on unless the manifest says otherwise) fetches a token at launch once google-services.json is in
   * the build, so Google gets a Firebase installation ID and app and device details from every Android player.
   * false: the build turns auto-init off (meta-data firebase_messaging_auto_init_enabled=false, app commit 44bdde6e,
   * plugins/withFcmAutoInitOff.js), so a token is fetched only when the app asks for one (match notifications, the
   * owner's report alerts), and the text says Google hears from the phone only then. 44bdde6e is in bb1a1ca2 (builds
   * iOS 27 / Android 10) and every later build. 2.1.1 has no Firebase at all, so this switch describes only 2.2 and is
   * set here (never in PRIVACY_AHEAD) to match the submitted Android build (runbook 1K step 2).
   */
  fcmAutoInit: false,
  /**
   * Sign in with Apple and Google (feature/social-sign-in). Apple's access is revoked (apple-revoke) only when the
   * account is deleted in the app on an Apple device and Apple's sheet confirms it, and the text says only that.
   */
  socialSignIn: false,
  /**
   * Buying packs and memberships through the App Store and Google Play, checked with RevenueCat
   * (feature/buying). Guests can buy, and Restore Purchases moves purchases to the account in use from any
   * other account, a deleted one included (RevenueCat's restore behavior "Transfer to new App User ID").
   * Once a phone has opened a buy screen, RevenueCat starts at every launch there and logs in whoever signs
   * in; purchases-ios sends identifierForVendor (X-Apple-Device-Identifier) with every request, and both SDKs
   * send the model, locales and storefront. The text names "an ID linked to your account", which stays true
   * if RevenueCat's app user id becomes a random per-account id (SEC-08).
   */
  purchases: true,
  /**
   * Deleting an account also deletes the player's RevenueCat customer record within 30 days (a server-side
   * call to RevenueCat's DELETE /v1/subscribers in the delete flow). Built and live since 2026-10-04: migration
   * 20261006140000_revenuecat_customer_deletion queues every deleted account (a BEFORE DELETE trigger) and
   * pg_cron's revenuecat-purge-tick runs purge-revenuecat, which retries until RevenueCat answers 200 or 404.
   * It can only work once REVENUECAT_SECRET_KEY is set in the function secrets (owner setup prompt 4): flip
   * when it is and one test deletion has emptied its revenuecat_purges row. Until then the pages say
   * RevenueCat keeps its record and that we have it deleted on request. On since 2026-10-22: the key is set,
   * and a throwaway guest made and deleted on live through the app's own calls (signInAnonymously, then
   * delete_guest_user, as Sign Out does) was queued at 08:52:38 UTC and its row emptied by the 08:55 tick
   * (purge-revenuecat 200 {"purged":1,"absent":1,"failed":0}; a wrong key would have stopped the run, 401/403);
   * every purge run in the logs since 2026-10-21 finished the same way. A server switch for every app version
   * at once: set in LIVE.
   */
  revenueCatDeletion: true,
  /**
   * The drawing check is live in the game, not only deployed. feature/drawing-check's check-drawing (31a1820)
   * is the engine alone: the game doesn't call it (a committed turn answers 501 not_wired), it stores nothing
   * about a turn, and the app has no Report a drawing. Flip only when the released app and the server do all
   * of this:
   *   - check every public-room drawing turn when it's committed, and a private-room drawing when it's
   *     reported (Report a drawing in the store build), sending OpenAI the picture, the secret word and the
   *     hashed drawer id (safety_identifier);
   *   - carry out the verdicts as the texts say: in public rooms a strike takes the turn's strokes off with a
   *     warning and counts on the strike ladder (pauses, then a permanent online-play ban); flagrant (hate
   *     symbol, slur, hate aimed at someone) removes the player and bans them from online play for good, in
   *     any room; a sexualized child's drawing comes off in any room and a person takes it from there; in a
   *     private room a strike does nothing by itself;
   *   - store each check's result and the strokes it took off, with a retention the Privacy text then states.
   * Nov 3, 2026: no page says "every" turn. Each public turn is queued, but one goes unchecked if the checks can't run
   * (an outage, or past the day's caps). Name no cap on a page.
   * Check the Drawing Checks text (Privacy) and the automated-tools text (Terms section 8, Rules) against the
   * wiring that shipped before flipping.
   */
  drawingCheck: true,
  /**
   * The drawing check runs for the testers only: app_config drawing_check.enabled is "testers" on the live server
   * (since 2026-10-05, 20261006300100_drawing_check_testers; public_every_turn true). A room is checked only when
   * every member of it (room_players, its Play Online seats and every player of its running game) is a tester
   * (match_testers: the QA accounts and the saved accounts that used a 2.2 test build) or an admin, and a check is
   * sent only when every player of its game is one; nobody else's drawing ever goes to OpenAI, Spy Sketch stays
   * closed in public rooms for everyone else, and report_user answers drawing_check 'none' for them. Spy Sketch is
   * 2.2 only (2.1.1 has none). In those testers' games the check does everything drawingCheck's text says: every
   * public turn and every reported drawing, strikes and the ladder (_drawing_ladder: a warning, 3, 7 and 30 days,
   * then for good), flagrant removals with a second check, the child-safety path. On (and drawingCheck off), the
   * Terms (section 8, Automated tools), the Community Rules and Child Safety show drawingCheck's approved text with
   * one more sentence: for now, while we test it, only in games where every player is one of our testers
   * (drawingCheckLive, drawingCheckTestersOnly below). The Privacy pages describe the check through drawingCheck
   * (PRIVACY_AHEAD) and don't read this. At the launch (drawing_check.enabled true for everyone, runbook 3.5) flip
   * drawingCheck on and this off. Off also if the switch goes back to false. A server switch: set in LIVE, never in
   * PRIVACY_AHEAD.
   */
  drawingCheckTesters: false,
  /** The phone translates by itself when our service can't (feature/on-device-translation). */
  onDeviceTranslation: false,
  /**
   * Where the current app's backup translation goes when Microsoft can't answer:
   * 'device'  the phone calls MyMemory (main before feature/small-compliance)
   * 'server'  the translate function calls MyMemory (feature/small-compliance, TRANSLATE_BACKUP=mymemory)
   * 'off'     no backup: the translate function's MyMemory backup is off (app fix/mymemory-off: off unless
   *           TRANSLATE_BACKUP=mymemory; live TRANSLATE_BACKUP=off), so the text goes only to Microsoft, and
   *           with onDeviceTranslation the phone translates by itself when our service can't
   * 'off' from the 2.2 submission day (owner, 2026-10-07: Google Play's Data safety keeps "No data shared with
   * third parties"). The server switch covers every app version at once (2.1.1 never calls MyMemory), so 'off'
   * is true for everyone as soon as the backup is off live: set it in LIVE, on the Terms too (section 10).
   */
  myMemory: 'off' as 'device' | 'server' | 'off',
  /**
   * Automatic translation in the released app (app feat/auto-translate): a chat line (lobby, game, spy, out players)
   * or an interrogation question or answer written in another language than the reader's app language is translated
   * without a tap. Settings' "Translate messages automatically" (on by default) turns it off; off is the old
   * tap-to-translate. Lines in the reader's language and the app's own text are never sent to be translated, and the
   * 24-hour cache still serves only the players of the same chat. The same update lets the phone translate before
   * asking our service (app_config.translation_engine 'device_first') and lets the Android app download a language's
   * files ahead of time in a room's lobby when players at the table use other languages (on Wi-Fi; mobile data only
   * after asking; never ahead of time on iPhone); during a game, only when the player taps "Download <Language>".
   * On, it turns on: Privacy's Translations (automatic unless turned off in Settings, tap wording otherwise; the
   * phone may translate first; Android's downloads ahead of time), the Microsoft provider line and the Legal Basis
   * line; the Terms' section 10 and the FAQ's languages answer (they read LIVE). Flip when the app update that has it
   * is out to players (the store build released, or the OTA published), and set PRIVACY_LAST_UPDATED and
   * LEGAL_LAST_UPDATED (the Terms change too) to that day. Ahead-safe: the text only adds (the tap wording stays for
   * players who turn it off, and for older apps); see AHEAD_SAFE.
   */
  autoTranslation: true,
  /**
   * The translate function can use OpenAI: app_config.translation_engine is 'openai' on the live server ('microsoft'
   * is the default; 'device_first' asks the phone first and the server, through Microsoft, only when the phone
   * can't). With 'openai', our translate function (on the server, never the phone; only for apps whose one-time note
   * named OpenAI, the request's consent: others go to Microsoft) sends OpenAI's Responses API, with store: false, no
   * safety_identifier and a fixed prompt_cache_key: the text of the line(s) being translated; as context, up to three
   * lines of the same chat (those said just before, else its latest three; text only, not who said them); the names
   * not to translate (the table's seat names: display names, or the username where there's none, in private rooms;
   * agent names at public tables; plus the fixed "Agent <Colour>" list); and the languages. Never the account, user
   * id or a code made from it, email, IP address, device details, the secret word or location, or anyone's role. The
   * text quotes OpenAI's data page (developers.openai.com/api/docs/guides/your-data, read 2026-10-15): no training
   * on API data unless opted in (our organization's data sharing is off), abuse-monitoring logs up to 30 days with
   * its exceptions, and extended prompt caching's encrypted cache up to 24 hours (every query of an organization
   * without Zero Data Retention). Check that page again before flipping. Only lines whose authors all declared 16 or
   * older at the age gate go to OpenAI (app_config.translation_openai_min_author_age, 16; the rest, unknown ages
   * included, go to Microsoft), and the context lines and private-room names are only of such players: if the owner
   * changes that number, change "16" in Privacy's Translations, Microsoft and OpenAI items. And only lines whose
   * authors all agreed themselves (server 20261031100000_translate_author_consent, app feat/auto-translate
   * lib/translationConsent.ts: TRANSLATE on the note naming OpenAI; NOT NOW, or automatic translation turned off,
   * takes it back; older apps never agree), so Privacy's three items say "who agreed in the app" and that we keep
   * the answer (the note's version and when) until it changes or the account is deleted (translation_consents, rows
   * deleted with the profile). Flip only once that migration is live. On, it turns on: Privacy's
   * Translations names OpenAI ("Microsoft Translator (Azure AI Translator) or OpenAI, depending on which our service
   * uses") and says that only 16+ players' lines go to OpenAI and what it receives, the OpenAI provider item adds
   * translation (it shows with drawingCheck or this), the Microsoft line says "rather than OpenAI, and always for
   * messages from players under 16 or who haven't told us their age", the Age item adds choosing the translator to
   * what the age is used for, and OpenAI joins the contracts sentence; the Terms' section 10 names OpenAI too. Flip in the same change as the engine goes
   * 'openai' on the live server, or before it (the "or" wording stays true under 'microsoft' and 'device_first'),
   * never after, and set PRIVACY_LAST_UPDATED and LEGAL_LAST_UPDATED (the Terms change too) to that day. Keep it on
   * while the engine might go back to 'openai'; off only once OpenAI is out of the translate function for good. A
   * server switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD (see AHEAD_SAFE).
   */
  openAiTranslation: true,
  /**
   * Translation v3, send time (server 20261201999000_translate_send_time + the translate-send function, owner
   * 2026-10-30): a chat, lobby or Q&A line is translated by OpenAI when it is SENT (app_config translation_send
   * {"enabled": true}: the database asks translate-send for the app languages of the line's other readers who agreed
   * to OpenAI's note), before any reader's app asks; the same text, context lines, names, languages, age (16+) and
   * own-yes rule per line, the same 24-hour cache, nothing sent that a reader's request wouldn't send. On, it turns on
   * Privacy's Translations sentence on send time and the OpenAI item's "usually as soon as they're sent". Flip when
   * translation_send goes {"enabled": true} live (not for a rooms-only test), and set PRIVACY_LAST_UPDATED's entry to
   * that day. Off again if send time goes off for good. A server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  translateSendTime: true,
  /**
   * Money talk in chat, the middle path (app server 20261204160000_money_chat_middle + 20261204161000_money_offer_tuning,
   * live 2026-11-01): a chat line that offers to trade items, Intel or accounts for real money is refused, and each such
   * refusal (and, with a minor there, a refusal of payment words) is an Integrity signal F3 on the sender's account:
   * when, which kind of words (a payment app, "real money" or a price; a sell word or an account, item or Intel word),
   * the surface, room and game, whether a minor was there; never the message. Kept with the other Integrity evidence
   * (pruned after 400 days). Turns on one sentence in Privacy's Chat Messages item. A server fact for every app version
   * at once: set in LIVE, never in PRIVACY_AHEAD. The Terms' rule (rmtGambling) is already live.
   */
  moneyChatSignals: true,
  /**
   * Translation v3, Microsoft off for messages (app_config translation_secrets_engine "none" or no row, with the
   * translate function of feat/translate-v3 deployed; owner 2026-10-30, option (a)): a message OpenAI may not take
   * (an author under 16, with no declared age, or who didn't agree; an app that never named OpenAI; OpenAI's limits)
   * is sent to no translation service and is translated only on the readers' devices (the app's phone backup in every
   * room, lib/phoneBackup, on-device Apple / ML Kit), or not at all. Packs keep translate-pack's own rule (OpenAI,
   * Microsoft only as its fallback) until that changes. On, it turns on: Privacy's Translations ("never sent to OpenAI
   * or to any other translation service" instead of "go to Microsoft Translator"; OpenAI the only server translator
   * of messages; the device's own translation shown when our service has none), the Microsoft provider item without
   * messages, and the Age item's wording. Flip when the ship's bridge rows (translation_secrets_engine "microsoft",
   * translation_openai_age_rule "table") are deleted live, and set PRIVACY_LAST_UPDATED's entry to that day. OFF
   * again whenever translation_secrets_engine goes back to "microsoft". The Terms (section 10: "Microsoft Translator
   * or OpenAI ... or translated on your device") stay true either way. A server switch: set in LIVE, never in
   * PRIVACY_AHEAD.
   */
  messagesOnDeviceOnly: true,
  /**
   * Translation v3 + AI spend guards, the bridge drop (app server ship/translate-v3: translate-pack v10, which uses
   * Microsoft only while app_config translation_secrets_engine says "microsoft"; the drop sets it to "none"): Microsoft
   * translates nothing at all, chat or packs. A pack OpenAI can't translate at that moment waits for its next try and
   * plays in its own language meanwhile. On (only together with messagesOnDeviceOnly: Privacy reads both), it removes
   * the Microsoft provider item, Custom Packs' "or, only when OpenAI can't translate it at that moment, Microsoft
   * Translator" (both sentences) and "Microsoft" in the contracts sentence; and in the Terms (section 10,
   * Translations) "sent to Microsoft Translator or OpenAI" becomes "sent to OpenAI" (fewer recipients, not a material
   * change: LEGAL_LAST_UPDATED moves, no new TERMS_PUBLISHED or terms_version). Flip with messagesOnDeviceOnly on the
   * drop day, and set PRIVACY_LAST_UPDATED's and LEGAL_LAST_UPDATED's entries to that day. OFF again (with
   * messagesOnDeviceOnly) whenever translation_secrets_engine goes back to "microsoft". A server switch: set in LIVE,
   * never in PRIVACY_AHEAD.
   */
  microsoftOff: true,
  /** Typed interrogation questions and answers go through the server and are stored like chat (M7 send_interrogation_line). */
  storedQuestions: false,
  /** The in-app QR scanner (camera). */
  qrScanner: false,
  /**
   * Play Online (feature/play-online-server, migrations 20261006160000 to 160500): FIND A GAME seats saved
   * accounts at standard tables. The server keeps match_searches (what was asked for: Spy Talk / Spy Sketch /
   * either, the table size, when; deleted with the account, finished ones after 30 days), match_seats (the
   * table, last seen, Ready taps; gone when the seat is), match_penalties (breaks: not_ready, declined, absent,
   * unseen_card 5 minutes, left_game 5 / 15 / 60 within 24 hours, the first absence in 24 hours free; deleted
   * with the account, otherwise after 90 days) and match_events (the matchmaking log, with the user id and no
   * link to the profile, so it outlives a deletion; deleted after 90 days). Breaks cover Play Online's standard
   * tables (and, before onePool, players' public rooms), never private rooms or game nights. Same requirements
   * as public rooms (_public_gate).
   * Flip before app_config.play_online goes 'on' for everyone (runbook 3.8c), in website update 1.
   */
  playOnline: true,
  /**
   * One pool (owner decision 2026-10-05; app feat/one-pool, migrations 20261006340000_one_pool_private_rooms and
   * 20261006340100_one_pool_languages): players make private rooms only (create_room and set_room_visibility refuse
   * public), so public rooms are Play Online's standard tables (standard rules, the free packs, and the members'
   * packs when a member sits at the table; no host) and the game nights we schedule and host. A room has no
   * language: every player sees the game (the secret and its description, the spy's list, the hints) in their own
   * app language (profiles.preferred_language, read by the server), chat stays as typed with Translate, and the
   * Globetrotter achievement counts the app languages at a table. 2.1.1 never made public rooms, but its rooms
   * have a host-picked game language, which the FAQ describes until this is on. Flip at the launch, with the
   * migrations live and the released app built from feat/one-pool or later. Not ahead-safe, and the Privacy pages
   * don't read it: their data facts from one pool (the server shows the game in each player's app language and
   * counts it for Globetrotter; list_rooms lists private rooms and game nights with their hosts) are live since
   * 2026-10-05 and stated without a switch, and the Play Online push token follows notifications.
   */
  onePool: false,
  /**
   * The teen pool (app repo W-TEENPOOL-SUN, Sun Dec 13; TEEN-POOL-1210; PRIVACY-DATAFLOW-AUDIT-1212 P3, wording RULING
   * KITS-SECURITY-1212 F5): Play Online seats teens and adults at separate tables, by birth year (a player who turns 18
   * this year plays at teen tables until January 1). Private rooms and parties stay mixed; the Game Night exception keeps
   * Game Night mixed. Turns on Privacy's Age and Play Online sentences and the Terms' UK online safety line (section 22:
   * "teens play in the same rooms as adults" goes). Flip only after `W CLOSED W-TEENPOOL-SUN ... clean` (readback all
   * `t`): node scripts/flip-switch.mjs teenPool --day "<push day>". Not a material Terms change (standing legal-text
   * OK): no TERMS_PUBLISHED or terms_version. Off again (--undo) if the teen pool is rolled back. A server switch: set in
   * LIVE, never in PRIVACY_AHEAD.
   */
  teenPool: true,
  /**
   * Report Message in the released app (2.2): a long-press on a chat line, a question or an answer opens the report
   * sheet on it (lib/messageReport), and report_user attaches the server's copy of that line and the chat around it
   * (20 before, 10 after; 20261006120100_report_user_message_evidence, live since 2026-10-04). The Terms (section 8)
   * and the Community Rules say so when it's on; the Privacy pages describe the evidence without it (a server fact).
   * Flip at the launch with the rest (Update 1).
   */
  messageReports: false,
  /**
   * Account emails (sign-up confirmations, password resets, email changes) go out through Resend (Supabase Auth's
   * SMTP, smtp.resend.com, sender noreply@mail.spysocial.app) instead of ImprovMX: live since 2026-10-07. ImprovMX
   * still forwards mail sent to support@.
   */
  resendAccountEmail: true,
  /**
   * Agent Colours phase 2 (app feat/agent-colours-2, migration 20261021000000_agent_colours_phase2): at Play Online
   * tables and game nights the server stops sending other players' display names and pre-2.2 profile photos. Another
   * player there gets your agent name, your username (in play too, and so do watchers: owner D1) and your drawn
   * avatar, never your profile photo (get_my_game_view / get_watch_view send a photo only to its owner; profiles
   * aren't readable there); watchers are nameless to the players (a count, the "Agent <colour> is watching" line); a
   * game night's stand-in host is listed (list_rooms) and named on its page (_event_json) by agent name, with no
   * photo. Private rooms are unchanged. Flip when 20261021000000 is applied live (it ships after the launch batch,
   * whose 20261020000200 profiles read rule it narrows) and app_config.public_names isn't "display" (that setting
   * reverts phase 2 too: flip back if it's ever set), and set PRIVACY_LAST_UPDATED to the day it goes up. A server
   * switch for every app version at once (what the server sends, whatever app reads it): set in LIVE, never in
   * PRIVACY_AHEAD.
   */
  agentColoursPhase2: true,
  /**
   * The browser version (play.spysocial.app, the app repo's web branch) open to everyone for an account: anyone can
   * sign in or make a guest there and use the account side (Account, the agent, colours, settings, language, Delete
   * Account, How to Play, the Shop, the rules). Playing in it (rooms, Play Online, game nights, watching) is a separate
   * gate: invite-only while the server's web_beta gate is on (app lib/webBeta, components/web/WebPlayGuard; everyone
   * else sees "Browser Play Coming Soon"). Turns on the legal text: Privacy (the browser version named in the
   * introduction, the browser's storage, platform "web", the browser's own speech recognition when someone plays in
   * the browser, crash reports from a browser, the microphone permission in the browser's settings, Vercel hosting
   * play.spysocial.app) and the Terms (a guest account in a browser, the browser's speech recognition when someone
   * plays in the browser). The browser version keeps the sign-in and the device's choices (language, the tour, tips)
   * in localStorage, and while signed in some game data (recent room codes, other players' avatars, drafts, notices
   * seen); sign-out removes the session and that game data (app lib/webPlatform BROWSER_ACCOUNT_KEYS), the choices
   * stay. Requests say platform=web (lib/clientInfo). On since 2026-10-10 (the account side opened to everyone that
   * day; LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED set to it). Off only if the browser version closes to players
   * again. Not ahead-safe: it changes the Terms too.
   */
  browserLegal: true,
  /**
   * The site's ways into the browser version: Play in Your Browser on /join/<code> on a computer, the home page's
   * badge on a computer, and the footer link (lib/playUrl, components/Hero, components/Footer, pages/Join). Off while
   * playing in the browser is invite-only (owner 2026-10-10: the links wait until browser play opens to everyone).
   * Flip when the server's web_beta gate goes off (every account can play in a browser). No legal text reads it, so
   * flipping it alone changes no Last Updated date; check that the Privacy and Terms text under browserLegal still
   * fits open play then. VITE_PLAY_URL (Vercel env) can point the links elsewhere (a preview); unset, they go to
   * https://play.spysocial.app.
   */
  browserLinks: true,
  /**
   * Playing in the browser is closed (owner Dec 3: no web play at launch; the browser keeps sign-up and the account side).
   * WEBPLAY-COPY-1204: the site's browser links say "Your account in the browser" instead of "Play in your browser", the
   * Creator Short's "Play free in your browser" button goes, and /join/<code> offers no browser room (the stores only).
   * Flip with (right after) the server's web_beta gate: Mon Dec 7 00:00 ET sitting. No legal text reads it.
   */
  webPlayClosed: true,
  /**
   * "Sign in" on the site (header, footer, home hero), to the app's /login on play.spysocial.app (lib/playUrl).
   * Separate from browserLinks, so the "Play in Browser" invitations stay off. Launch: flip at the web release on
   * Dec 8 (web = sign-in, Vault, Black Market, trading; no web play). No legal text reads it.
   */
  webSignIn: false,
  /**
   * The fair-play network codes recorded (migration 20261006480200_web_fair_play_signals, app_config
   * fair_play.record true): a keyed, daily-rotated code of the network, never the address.
   */
  fairPlaySignals: false,
  /**
   * Player Stats (app fix/player-stats, migrations 20261028000000_game_stats_context and 20261028000100_get_my_stats):
   * the server keeps each game's secret location or word and the kind of room with the game's record, and works out a
   * player's own stats from their game records for the app's Stats screen (games, wins, roles, votes, calls, answers,
   * guesses, time played, games per week). Members (Monthly or Yearly Membership, or Lifetime, 13 and over) also get their most-played
   * locations and words and a playstyle label worked out from their stats. Each player's stats go only to that player:
   * never to other players, on player cards or in any list. Flip when the two migrations are applied live (the
   * processing starts then, whatever app_config.player_stats says) and set PRIVACY_LAST_UPDATED to the day it goes up.
   * A server switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   */
  playerStats: true,
  /**
   * The merch shop at shop.spysocial.app (lib/shop SHOP_URL): SpySocial merch sold and fulfilled by Fourthwall, the
   * seller of record (it takes payment through its processors such as Stripe and PayPal, collects sales tax and VAT,
   * and handles returns under its own terms). On, it shows a "Shop" link in the header (every page but Home, which has
   * no header) and the footer (every page), both to shop.spysocial.app in the same tab, and turns on the legal text:
   * Privacy (the shop named in the introduction, the Merch Shop section, Fourthwall in the providers list) and the
   * Terms (section 10's Merch line). Off, the site renders exactly as before this switch existed.
   * Flip when the owner says "open the shop" (planned for the 2.2 launch, Tuesday December 8, 2026), and only once the
   * shop is connected and approved: Fourthwall's custom domain serves shop.spysocial.app over HTTPS, the owner has
   * approved the sample, and the shop's password page is off. Check the Merch Shop text against the live shop then:
   * what it collects and who gets it (Fourthwall's privacy policy, https://fourthwall.com/privacy-policy, last read
   * 2026-10-15, Last Updated October 1, 2025: it handles shoppers' data "as a data processor and service provider on
   * our Customers' behalf", names Stripe and PayPal, and gives no fixed retention period, only "no longer necessary"
   * and "mandatory retention periods provided by law"), that orders still aren't linked to SpySocial accounts (no
   * creator codes, member discounts or account sign-in at the shop), and that the shop's footer links to
   * spysocial.app/privacy. In the same change, set PRIVACY_LAST_UPDATED and LEGAL_LAST_UPDATED (the Terms change too)
   * to that day; if it flips with the launch, the launch's dates and the Terms' new publication cover it. The Terms
   * line adds no duty for players, so it needs no new app_config.terms_version by itself. A website fact for every app
   * version at once: set in LIVE, never in PRIVACY_AHEAD.
   */
  merchShop: true,
  /**
   * Creator codes and reward codes (app feat/creator-codes, migration 20261031900000_creator_codes, owner 2026-10-17):
   * an account (never a guest) enters a code in Settings > Enter a Code. The server records which code it entered and
   * when (creator_redemptions, reward_code_redemptions), and grants the code's title and item. A creator code (one per
   * account, for good) links the account to that content creator: from then on each payment it makes through the
   * app (and each refund of one) goes on the creator's ledger (creator_sales: the store, our product id, RevenueCat's
   * price in USD, the store's tax / commission / take-home percentages, the date, the creator's share rate, and an MD5
   * of the store's transaction ids to match a refund; no user id, no country), so the owner can work out the creator's
   * share (a percentage of the proceeds; the player pays nothing extra). A deleted account leaves its redemption and
   * the ledger rows without anything that leads to it. A creator's own attached account shows a CONTENT CREATOR badge
   * to the players who see it by name (get_content_creators: _co_player_ids, private rooms only while public play uses
   * agent names). The creator sees totals only, from the owner. Turns on the Privacy text: Creator and Reward Codes
   * (Information We Collect), how we use it, the legal bases, Data Retention, Data Sharing (the badge, totals for the
   * creator) and AfterDeletion. Flip in LIVE when the migration is applied live (processing can start then, whatever
   * build a player has); ahead-safe (PRIVACY_AHEAD) from the day the build or the migration that has it is submitted
   * or applied, and set PRIVACY_LAST_UPDATED that day. No Terms text reads it. On in LIVE since 2026-10-21 (the
   * migration has been live since 2026-10-18; before that the text ran ahead).
   */
  creatorCodes: true,
  /**
   * The roadmap page (/roadmap, pages/Roadmap.tsx; owner 2026-10-21): what 2.2 brings on the launch day and what's
   * planned next (ranked, seasons, tournaments), with no dates beyond the launch. Its route works either way, so the
   * owner can read it before it goes up. On, the page is announced: the footer links to it (components/Footer),
   * search engines may index it (components/SiteHead) and the build adds it to sitemap.xml (vite.config.ts reads
   * this switch). Off until the owner approves the text. No legal text reads it, so flipping it changes no Last
   * Updated date. A website fact for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   */
  roadmap: true,
  /**
   * The launch Game Nights' days and hours (owner Nov 17: no Game Night on launch day Tue Dec 8; Opening Night, Spy
   * Talk, runs the first Friday and again the first Saturday after the full launch, the same night twice, Fri 8 to 10 PM ET and Sat 2 to 4 PM ET;
   * after launch one Game Night a week, played Friday and repeated Saturday; Owner Console > Game Night). On, the Roadmap's Game nights card and What's New's 2.2 Game
   * nights line name them (src/i18n: roadmap.now.launchWeek; What's New has no launchWeek line yet). Off until the owner OKs the
   * schedule and the nights are published (app_config.events_enabled on); if a day or hour changes, change those
   * lines in all 10 languages first. No legal text reads it. A website fact: set in LIVE, never in PRIVACY_AHEAD.
   */
  launchGameNights: false,
  /**
   * A creator's YouTube Short in the home page's hero (components/home/HeroShort; Levvis's sponsored Short
   * "Spot The MUTED Drawing Imposter!", owner Dec 9, 2026: "front and center"): the Short in YouTube's
   * privacy-enhanced player (youtube-nocookie.com, 9:16) behind our own poster, so nothing loads from YouTube until
   * the visitor presses play, a heading naming the creator and the credit linking to the creator's channel (HeroShort's
   * HERO_SHORT_VARIANT picks what stands under it). Shown only while enabled with an 11-character youtubeId and an https
   * channelUrl (creatorShortLive). Turns on the Privacy text: YouTube in Third-Party Service Providers; set
   * CREATOR_SHORT_DAY to the deploy day when flipping. No Terms text reads it. A website fact: set in LIVE, never in
   * PRIVACY_AHEAD.
   */
  creatorShort: { enabled: true, youtubeId: 'IeQwaLlyplU', creator: 'Levvis', channelUrl: 'https://www.youtube.com/@levvisRL' },
  /**
   * The grooming flag (app repo feat/child-safety-flag, migration 20261105200000_grooming_flag; owner-approved plan item
   * 10, 2026-10-22): every minute, the server's scan (pg_cron grooming-flags) reads the chat lines just written, and in a
   * room or game with anyone under 18 or without a birth year (members, seats, running watchers: the contact block's
   * rule), an adult's line (game chat, the lobby, spy chat, the out chat, a typed question or answer) with a phrase that
   * can be part of grooming (its age or school, secrecy, moving elsewhere, meeting, photos, gifts; the app's ten
   * languages) gets a tag on the owner's Moderation Console: public.chat_flags keeps the case, the line's id and the
   * kinds of phrase, nothing else; the line itself stays in chat_messages for chat's own retention. It blocks, hides and
   * reports nothing and is shown to no player; it opens or joins the player's case like a report, kept as reports are.
   * Turns on the Privacy text: Safety Information (the flag, what it keeps, how long), the Age item's pointer to it, and
   * Legitimate Interests. POLICY FIRST: deploy the site with it on before the migration is applied (the policy rule),
   * and set PRIVACY_LAST_UPDATED to that day. Off only if the migration is rolled back. A server switch for every app
   * version at once: set in LIVE, never in PRIVACY_AHEAD. No Terms or Rules text reads it.
   */
  groomingFlag: true,
  /**
   * The grooming flag's wider scope (app repo fix/sec-oct23, server file 20261106200000_grooming_flag_fixes, findings 3
   * and 4 of the Oct 23 security review): the scan also reads the lines of senders without a birth year (guests, a
   * skipped question); every sender but a declared minor is read, and a line counts only for someone else's age
   * (_minor_present_besides). New table public.chat_minor_lines (the line's id only, deleted with the line; RLS on, no
   * policy, service_role SELECT; never in chat_messages.meta, which players get) stamps, at the send, each player's
   * line sent while someone else in the room or game was under 18 or without a birth year, so the scan still reads it
   * after the minor leaves. Nothing leaves the server, no new provider, nothing new shown to players. Turns on the
   * Privacy text inside groomingFlag's: Safety Information (who is read, the record, kept as long as the line) and the
   * Age item's pointer. Needs groomingFlag (its text sits inside groomingFlag's). POLICY FIRST: deploy the site with it
   * on before the server file is applied; flipping it also moves PRIVACY_LAST_UPDATED (below) to its date: set that
   * date to the deploy day if later. Off only if the server file is rolled back. A server switch for every app version
   * at once: set in LIVE, never in PRIVACY_AHEAD. No Terms or Rules text reads it.
   */
  groomingScope: true,
  /**
   * The developer's visible watch (app repo: the DEV watcher at Play Online tables and game nights): SpySocial's
   * developer can join a live public table as a watcher. The table's chat says "The developer has joined.", he counts
   * among its watchers and gets only the watch view (public names, the questions, answers and general chat, what the
   * game shows everyone; never a role, the word or location, votes before the reveal, or the spy or out chats). His
   * lines show as "DEV Developer" and go through the same chat filters and safety checks, including the grooming flag's
   * review in rooms with players under 18. The moderation log records each watch (the table, the game, the time). He
   * never takes a seat. Since the app repo's 20261121600000_owner_live_moderation (feat/owner-live-moderation), he may
   * act from the watch for safety or a broken rule (owner_table_action, owner_end_game): mute a player for the rest of
   * that game (their general-chat lines there deleted, new ones refused), remove a player (out of the game and the
   * room, no win from it), ban the account (24 hours, 7 days or permanent), or end the game for everyone with no result
   * (cancel_reason 'developer'). A removal or an ending puts a gold line in the table's chat with no name in it; a mute
   * tells the table nothing. Each action files a case and the developer's report with the server's evidence (the
   * game's last 50 general-chat, system and Q&A lines and the player's own general-chat and Q&A lines there; never the
   * spies' or out players' chat), kept as reports are, and a mod_actions row. The Privacy passage says so, dated
   * PRIVACY_LAST_UPDATED's October 25, 2026 (no new data type, provider or purpose: the Safety Information already
   * covers reports, removals, mutes and bans). Turns on one passage in Privacy's Data Sharing (after the watchers). POLICY
   * FIRST: deploy the site with it on before the feature goes live; flipping it also moves PRIVACY_LAST_UPDATED (below)
   * to its date: set that date to the deploy day if later. A server switch for every app version at once: set in LIVE,
   * never in PRIVACY_AHEAD. No Terms or Rules text reads it.
   */
  developerWatch: true,
  /**
   * Game Night v2 (app repo feat/gamenight-v2, server files 20261106100000-150000; QA 110, integrate/postlaunch steps 3-8):
   * each night's titles (the night's, the Local winner's, the Spy winner's) and the developer's bonus title are recorded
   * with the account: which week, each Game Night seat's outcome (whether the game counted, and why not), the game a
   * title came from (if any: the close's last-table rule gives one with no game) and when (public.gamenight_prizes,
   * gamenight_results, gamenight_bonus; ON DELETE CASCADE with the profile). Seating is Play Online's: a Game Night
   * search is a match_searches row with the night's event_id (kept as Play Online searches are; a search the night's
   * close ends, 'gn_over', gives no break), and the tables are Play Online tables. The developer's bonus title is
   * announced at the table by the gold chat line "DEV Developer granted <the seat's name> <the title>." (_grant_chat_line),
   * so the item says the table's chat names who got it. Cosmetic only, no new provider; nothing else leaves our servers.
   * Turns on Privacy's Game Night item (after Play Online). The developer's watch at these tables is developerWatch's
   * text (20261106130000): flip both in the same deploy. POLICY FIRST: deploy the site with it on before the server
   * files are applied (QA 110 step 3), even though app_config gamenight.enabled stays false until the owner turns the
   * launch Game Nights on (owner Nov 17: no night on launch day; Opening Night the first Fri + Sat after the full launch); flipping it also moves PRIVACY_LAST_UPDATED (below) to its date: set
   * that date to the deploy day. Off only if the Game Night v2 files are rolled back. A server switch for every app
   * version at once: set in LIVE, never in PRIVACY_AHEAD.
   */
  gameNightPrizes: true,
  /**
   * The Game Night rules page (/game-night-rules, src/pages/GameNightRules.tsx): the weekly Game Night's official
   * rules (no purchase, up to four cosmetic titles a night with no cash value, each once per account per night, the
   * developer's bonus title). The page says it is part of the Terms, so on, the Terms' section 5 (Events) also points
   * to it (one sentence: Game Night, its titles, the rules page), and flipping it moves LEGAL_LAST_UPDATED (below) to
   * its date. That sentence adds no duty or penalty a player didn't already have (Game Night tables are Play Online
   * tables, and the titles are virtual items under section 9), so it isn't a material change: no new TERMS_PUBLISHED,
   * no app_config.terms_version raise by itself.
   * Off: the route doesn't exist (the 404 page), nothing links to it and it isn't in the sitemap. On: the route, the
   * footer's link and the sitemap entry (vite.config.ts SWITCHED_PAGES), and the Terms' sentence. Turn it on with
   * gameNightPrizes (the same deploy), and in any case before the owner turns the first night on. If the night's day
   * or hours change, change the page first. No Privacy text reads it: set in LIVE, never in PRIVACY_AHEAD.
   */
  gameNightRules: true,
  /**
   * Intel, the earned shop currency, and the daily streak (app repo feat/coins-streak c79e29ed, server file
   * 20261121000000_coins_streak, switched on by 20261121100000_release_switches: QA 110, integrate/postlaunch steps 9
   * and 11). Players see "Intel"; the server says "coins". Once app_config.coins.enabled is true, the xp_awards trigger
   * (_coins_on_award) pays Intel for every paid XP award (xp > 0, no zero reason: nothing for a left / removed / absent
   * seat, no result, too short, flagged, alone, idle or farm game), whatever app the player has: 5 a game for the first
   * 10 of the stats day (UTC), 20 for the day's first, a streak bonus 5 x days up to 35, a streak freeze every 7 days
   * (at most 1). It stores, per account: coin_wallets (balance, earned and spent totals, streak days, best streak, the
   * last stats day with a paid game, freezes) and coin_ledger (one row per paid game: game id, day, the amount and its
   * parts, the balance after; one row per item bought: item, price, day; kept while the account exists). buy_with_coins
   * spends it on the items coin_prices lists (never Lifetime's, a membership's, an item sold for money, secret or
   * default ones) and adds an unlock row (source 'grant', ref 'coins:<ledger id>'). Every coin table cascades with the
   * profile. Shown only to the player (get_my_coins, get_my_game_coins: Home's streak, the Shop, the Locker, Game Over);
   * the owner's console shows totals across players and logs his config changes (mod_actions 'coins_config'). Intel is
   * never sold (no store product; if it ever is, the stores' virtual-currency rules and a new Terms section apply) and
   * no provider gets anything. Turns on: Privacy's "Intel and Daily Streak" item (after Game Night), How We Use, the
   * contract legal basis, Data Retention, and deletedSummary (lib/legalText: Delete Account too); the Terms' section 9
   * (Intel by name: earned only, no cash value, can't be bought, sold or moved, prices and earning can change, balances
   * corrected or reset). The Terms line only names Intel under section 9's existing rules for virtual items (no money
   * value, no transfer, "we may change how they work", removal for cheating, lost with the account), so it is not a
   * material change: LEGAL_LAST_UPDATED moves (below), no new TERMS_PUBLISHED or terms_version by itself; the 2.2
   * launch's re-publication (TERMS_PUBLISHED, 30 days' notice) carries it anyway if it's on by then. POLICY FIRST:
   * deploy the site with it on before 20261121000000_coins_streak is applied (QA 110 step 9; the processing starts at
   * step 11, coins.enabled true), and set PRIVACY_LAST_UPDATED's and LEGAL_LAST_UPDATED's intel dates to the deploy day.
   * Off only if the file is rolled back (an item bought with Intel stays the player's, as a grant). A server switch for
   * every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   */
  intel: true,
  /**
   * Ranked v2 (app repo feat/ranked-v2 06584ff7, server files 20261120000000_ranked_schema, 20261120100000_ranked_matcher,
   * 20261120200000_ranked_scoring; NOT in QA 110: owner 2026-10-24, a later release). HELD: off until those files are
   * applied live. Stores, per account and ladder (Spy Talk 4, Spy Sketch 4) and season: ranked_ratings (the visible
   * skill rating, MMR, with its uncertainty; games, wins, leaves, placements left, the rank shown and the season's peak,
   * wins at each reward level), ranked_results (one row per seat per ranked game: the outcome, whether it counted and
   * why not, the rating and rank before and after, the points shown), ranked_penalties (Ranked's own breaks: declining
   * 5 / 15 / 60 min within 24 h, leaving 15 min / 2 h / 24 h within 24 h, 3 leaves in 20 ranked games 3 days, or the
   * owner's), ranked_rewards (each season's titles and borders), ranked_public (the leaderboard choice: @username, or
   * "Agent <Colour>" by default), and a Ranked search's ladders in match_searches. Every table cascades with the profile.
   * Only the result moves the rating (never questions, chat, drawings or votes); a farm, flagged or parallel seat isn't
   * counted. get_ranked_leaderboard: the top 100 of a ladder's season with rank and MMR, adults only (a birth year 18+;
   * under 18 or unknown never on a public board), @username only for accounts that chose it, else "Agent <Colour>";
   * opens at 200 placed. Players see their own MMR, points and rank; Game Over shows each player their own change. No
   * provider. Turns on: Privacy's Ranked item, Data Sharing's leaderboard sentence, Data Retention, deletedSummary;
   * the Terms' Ranked paragraph in section 5 (its breaks, seasons, the soft reset, placement, rewards; ranks have no
   * cash value). That Terms paragraph adds penalties (Ranked's breaks), so it IS material for existing players: flip it
   * in a Terms re-publication (TERMS_PUBLISHED the deploy day, TERMS_EFFECTIVE_FOR_EXISTING 30 days later, the version
   * it replaces first in TERMS_PREVIOUS, app_config.terms_version raised so everyone agrees again in the app); players
   * who accept in the app are bound at once, so Ranked can open to them the same day. Before flipping, check the text
   * against the files that ship (they were reworked once already: v1 -> v2), and the Privacy draft in
   * migrations_pending/README.md ("Ranked v2"). POLICY FIRST: deploy before the files are applied, and set the ranked
   * dates (PRIVACY_LAST_UPDATED, LEGAL_LAST_UPDATED) to the deploy day. A server switch: set in LIVE, never in
   * PRIVACY_AHEAD.
   */
  ranked: false,
  /**
   * Tournaments v1 (app repo feat/tournaments-v1 992471d3, server files 20261121000000_tournaments_schema and
   * 20261121100000_tournaments_engine: NOTE those numbers collide with Intel's 20261121000000_coins_streak and
   * 20261121100000_release_switches, so one pair gets renumbered before either ships; the text here doesn't depend on
   * the numbers). HELD: needs Ranked (ranked must be on first); off until the files are applied live. 4-seat cups by
   * Ranked rank bracket: sign-up, check-in, three pod stages (a new table every game, everyone the spy once a stage),
   * the top half advance, byes; stores per account: tournament_entries (signed up, checked in, status: reserve,
   * playing, out, winner, no-show, left, withdrawn, disqualified; the rank at sign-up, the stage reached, wins,
   * points, place, tokens and title given), tournament_stage_players, tournament_tables, tournament_points (per game:
   * spy win 3, Locals' win 1, bye 1, leave or no-show 0), tournament_tokens (the Tournament Tokens ledger: earned by
   * placement, rank bracket and wins, spent in the shop, the owner's adjustments; never sold), tournament_purchases
   * (the season's shop, bought directly, never random). The 48-hour fair-play hold before results are final (the owner
   * can hold, disqualify or release). 2 no-shows in 60 days: no tournaments for 30 days. get_tournament: standings
   * between stages (never live) and the winners show @username for adults and "Agent <Colour>" for players under 18
   * (or without a birth year), with points and place, to any signed-in player who opens that tournament in the app
   * (get_tournament checks only that tournaments are open to the viewer); never anyone's spy game. Every table cascades with the profile (created_by SET NULL). No
   * provider. Turns on: Privacy's Tournaments item, Data Sharing's standings sentence, Data Retention, deletedSummary;
   * the Terms' Tournaments section in section 9 and the tokens' line (free entry, eligibility, check-in, no-shows and
   * their 30-day pause, leaving, byes, the fair-play hold, disqualification, titles and tokens with no cash value, not
   * transferable, can't be bought, shop items and prices can change, we may change, move or cancel a tournament). Material
   * (new rules and a penalty): flip it in a Terms re-publication, as ranked says (the same one if they ship together).
   * Before flipping, check the text against the files that ship and the README's draft line ("Tournaments v1"). POLICY
   * FIRST: deploy before the files are applied; set the tournaments dates to the deploy day. A server switch: set in
   * LIVE, never in PRIVACY_AHEAD.
   */
  tournaments: false,
  /**
   * Money buys only memberships (owner 2026-10-25, top priority for 2.2; final rules the same day): Agent (the Monthly
   * Membership), Elite (the Yearly Membership) and Spymaster (Lifetime) are the only products for sale; the owner may also
   * gift a membership (the Terms say so). The other 19 (the six packs
   * spysocial.pack.*, spysocial.all_packs, the bundles Grand Tour and Night In, the Masquerade Mask and the nine
   * celebrations spysocial.cosmetic.*) are off sale: never live in store_products, removed from sale in App Store
   * Connect and deactivated on Google Play (app repo .claude/handoff/scratchpad/store-pack/review-v8.md). The free packs
   * stay free; every other pack comes with any membership. Nothing was ever bought (store_purchases had 0 rows on
   * 2026-10-25), so nobody loses anything. Turns on: the Terms' buying section as "Buying a membership" (only
   * memberships are sold, what one unlocks; no "a pack you buy" or "an avatar item you buy"), section 3's guest line and
   * section 9's celebrations bullet (no "sold one by one"); Privacy's Purchases item and deletedSummary (memberships
   * only); the Safety page's parents line; the Game Night rules' no-purchase line. (The Roadmap's Shop card and the home
   * page's closing line, no legal text, say memberships only already: fix/membership-only, 2026-10-30.) The Terms' and the Safety page's text sits inside LIVE.purchases (and the celebrations bullet
   * inside avatarsLive), so before the launch only Privacy, the Game Night rules and the Roadmap show it. On since
   * 2026-10-30 (fix/membership-only; owner's standing OK for policy updates, coordinator's decision): no item is sold
   * for money today (the released app has no buying, LIVE.purchases is off) and from the launch only the three
   * memberships are, so "only memberships are sold" is true now; it no longer waits for the v8 Window W switches (Mon
   * Dec 7). PRIVACY_LAST_UPDATED and the Game Night rules' UPDATED moved to October 30, 2026; LEGAL_LAST_UPDATED moves
   * only when LIVE.purchases goes on (the Terms' and the Safety page's memberships text is inside it). Not ahead-safe
   * (it says we sell less): a server fact for every app version at once, set in LIVE, never in PRIVACY_AHEAD.
   */
  membershipsOnly: true,
  /**
   * The Terms' membership section ("Buying a membership", section 9) shown before LIVE.purchases (PRESUBMIT-AUDIT B4,
   * 2026-11-02; owner's standing OK for policy updates): the 2.2 paywall links Terms of Use here and App Review opens it
   * from Nov 10 (memberships go to review with the build), weeks before the launch hour. With LIVE.purchases off it adds
   * a first bullet: memberships go on sale with version 2.2, nothing is sold before, and review / tester test
   * purchases are taken back. Everything else in the section (auto-renewal, cancelling on each store, no free trial
   * today, Lifetime, price changes, Family Sharing off for all three products, no cash value, refunds, deletion,
   * Restore) describes how the 2.2 memberships work and stays true while nothing is sold. The other purchase lines
   * (section 3's guests, section 9's Restore exception and after-deletion line) still wait for LIVE.purchases.
   * Facts checked 2026-11-02: three products only (spysocial.pass.monthly / spysocial.pass.yearly /
   * spysocial.lifetime), Family Sharing off (apple-forms), no intro offer or trial (lib/purchases.ts has no offer
   * handling, none configured). Server-independent: set in LIVE.
   */
  membershipTerms: true,
  /**
   * Intercepts (app repo feat/crates-server, server file 20261127000000_crates.sql, "crates" in code; app
   * feat/intercepts-client; owner 2026-10-25): sealed containers earned only by playing, each opening into one random
   * item (an avatar item, celebrations among them, or a title). Final rules (owner 2026-10-25): every 10 counted wins
   * at Play Online tables give 5 (4 of a random tier + 1 Secret or better; Game Night tables count; never a private
   * room, never a game that pays no Intel: farm, idle, alt-farm, left or removed, no result; no daily cap since owner
   * 2026-10-25, app 20261129000000_crates_no_daily_cap: was 20 wins a day); a
   * daily Intercept for the stats day's first counted Play Online game, on top of daily Intel (its tier rolled from
   * the tier odds; every 7th day of a streak: +1 Secret or better on top; every 30th day of a streak: +1 Enigma on top (20261201690000; was days-played weekly + day 14 Top Secret, then days 30, 60, 90
   * and every 30 days after Enigma, once each per account; rules v2, live 2026-10-25 18:16 EDT,
   * 20261127700000_crates_rules_v2); a Game Night winner (Local or Spy) 1 Enigma, once a night; a free creator code
   * the fan title + 5 Intercepts, one of each tier (Restricted to Enigma), once per account (rules v2; was 1 Secret
   * or better); a code tied to a purchase (merch: creators.gives_intercept false) gives the title only, and reward
   * codes never give one; the owner's gifts (a tier or
   * Secret or better, with a reason; never a pool item directly). Never a featured pack's creator (that's the bound
   * Featured Creator title and border). Spare copies are kept and can be shredded for Intel (never a Unique);
   * trade-ups (owner, later Oct 25): 5 spare copies of one rarity -> 1 random item of the next rarity, 5 Legendary
   * spares -> 1 Unique, odds shown, earned copies only (NOT in feat/crates-server f9138fa8 yet: check the file that
   * ships). REQUISITIONS REMOVED for 2.2 (owner, later Oct 25): Intel is earn-only (games, daily / streak, shredding)
   * with nothing to spend it on until trading; Intel the owner adds is locked (never tradable). At the 2.2 release (20261127190000_crates_reset) every pool item given out before is
   * taken back from every account except the Beta Pin, with a crate_revocations record (cascades). Five tiers
   * (Restricted, Confidential, Secret, Top Secret, Enigma), each rolled when the Intercept is earned and capping the
   * best rarity inside; seven rarities
   * (Common, Uncommon, Rare, Epic, Mythic, Legendary, Unique: a Unique is a one-of-one copy of a Legendary item, with a
   * colour that never repeats for that item and a serial number). Opening rolls a rarity from the tier's published
   * odds, then an item; a guarantee may decide it; a duplicate is kept as a spare copy, shreddable for Intel at a fixed
   * amount per rarity. Never sold:
   * no store product, no Intel price, no keys, re-rolls or speed-ups, an unopened one never moves to another account,
   * and a membership gives none extra. The odds are the server's own tables, the ones the roll uses (get_crate_odds,
   * readable without an account), shown in the app before opening. Stored per account: each Intercept (tier, when, how,
   * the game that completed its set of wins), each opening (rarity, item, duplicate and its Intel, a Unique's serial and
   * colour, the guarantee that decided it, when), the Uniques held, progress toward the next set and the guarantee
   * counters; every row cascades with the profile; shown only to the player (get_my_crates), totals to the owner. No
   * provider. Turns on: Privacy's Intercepts item (after Intel), How We Use, the contract basis, Data Retention and
   * deletedSummary; the Terms' section 9 (Intercepts by name: earned only, never bought with money or Intel, no cash
   * value, no trading or transfer, odds shown before opening and changed only between series after notice in the app,
   * the sources and their numbers, creator codes, gifts, spare copies shredded for Intel, Uniques, the 2.2 reset,
   * trade-ups, corrections), the Intel bullet as an earned currency with nothing to spend it on yet (locked Intel),
   * and its celebrations bullet (only from Intercepts); Privacy's Intel item (shredding, locked, no spending), How We
   * Use and the contract basis without "items you unlock with Intel"; the Safety page's parents line; the Game Night rules' Intercepts
   * paragraph (a winner's Enigma Intercept). Like LIVE.intel, the Terms text names Intercepts under section
   * 9's existing rules for virtual items and adds a promise (odds change only between series), no duty or penalty;
   * but its reset sentence takes back items players hold (section 9 already lets us "retire an item"), so carry it in
   * the 2.2 launch's re-publication rather than as a silent edit (owner's call if it ships separately). Check
   * every line against the server file that ships (the sources, the guarantee, the duplicate rule, what other players
   * see of a Unique) and the app's own word for Intercepts in each language. POLICY FIRST: deploy the site with it on
   * before 20261127000000 is applied live, and set the intercepts dates (PRIVACY_LAST_UPDATED, LEGAL_LAST_UPDATED, the
   * Game Night rules' UPDATED) to the deploy day. A server switch for every app version at once: set in LIVE, never in
   * PRIVACY_AHEAD.
   * ON 2026-10-28 (owner's standing OK of 2026-10-28 for Terms / Privacy changes; F2 / F21: before the Oct 29 beta's
   * outside testers), with the text re-checked against integrate/2.2 2ef01a2e and the live files: codes give what each
   * code is set to (crate_rewards / creators.intercept_tiers: a free creator code 5 by default, one of each tier;
   * LEVVIS is set to Enigmas; the SPOTTED reward code 1 Restricted; the review code 5), held until the first counted
   * Play Online game (20261129600000_code_intercept_hold); purchase-linked codes none; the daily is claimed in the app
   * and never expires (20261201080000_daily_claim); milestones 14 -> Top Secret, every 30 -> Enigma; the odds sheet
   * (OddsSheet, get_crate_odds) lists tier and rarity odds, any guarantee, the shred values and "Odds updated <date>",
   * but NO item list (owner 2026-10-27), so the Terms no longer say "the items each can give"; the drafted promise
   * "odds change only between series" (never an owner decision) is replaced by "the app always shows the odds every
   * opening uses, with the date they last changed"; trade-ups as 20261128800000 ships them (5 spares of one rarity,
   * the next rarity, unowned first; 5 Legendary -> a Unique of one of the five; 10 since LIVE.uniquesRarer); the reset (pending
   * 20261127190000_crates_reset, Window W) wipes every pre-release Intercept, copy and trade-up, testers' included,
   * and takes back every pool item except the Beta Pin and anything bought; Intel stays.
   */
  intercepts: true,
  /**
   * Minted collectibles and the public ledger (app repo feat/minting: 20261202200000_mint_ledger, genesis
   * 20261202300000 at the launch hour; owner 2026-10-29 / 30). Every Game Night title, the Beta Pin, Field Tester and
   * every Intercept item is minted: a copy with its own number (every copy, commons too), the rule it was earned under
   * and its evidence (the night and game, the tester list, the Intercept or trade-up); the database refuses a copy
   * outside its window or without its evidence, whoever asks, and a closed collectible never mints again. Every mint,
   * burn (shred, trade-up, a correction for cheating or an error, a revoke) and retirement (account deleted) is a row
   * of a hash chain; the 00:00 UTC checkpoint's hash (supply + the rules' fingerprint) is the day's head, committed to
   * this repository (public/ledger/heads.csv, by .github/workflows/ledger-heads.yml) and saved to the Wayback Machine;
   * spysocial.app/ledger shows the supply and recomputes the chain. Holders are per-copy tags (HMAC of the copy id
   * under a random secret per account, deleted with it): never an account id or a name. Stored per copy (with the
   * account, private): the account, the tag, the age band when held (under 18 / adult / unknown, from the declared birth
   * year), earned and minted times, the evidence ids (game, night, Intercept, trade-up, the tester list's reasons),
   * burns with their reason and evidence; the ledger rows are kept for good (a deleted account's tags then point at
   * nobody). No new provider: GitHub and the Internet Archive get only the day's head hash (no personal data). Turns
   * on: the /ledger route; the Terms' section 9 collectibles bullet; Privacy's Collectibles item and its retention
   * line. Not ahead-safe (a server fact from genesis): set in LIVE at the launch hour, with both dates moved (below).
   * ON since November 1, 2026: the BETA TEST CHAIN (app 20261202295000) has been live since Oct 31 21:17 UTC (minting,
   * the public ledger function, transfers for trades and Black Market sales), so the text says so: Privacy's
   * Collectibles item, the Game Night and Intercepts items' ledger clause, the Trades item's ledger clause, Terms 9's
   * bullet, all naming the beta chain and its wipe before launch. At the launch (the real genesis) drop the beta-chain
   * sentences and set both dates.
   */
  mintedCollectibles: true,
  /**
   * Uniques rarer (owner 2026-10-30; app server 20261202450000_unique_rarity, app branch fix/unique-rarity, pending):
   * no Unique from Top Secret (Legendary 3%, Mythic 18%), Enigma's Unique 0.5% (Legendary 10%, Mythic 24.5%), and the
   * Legendary -> Unique trade-up takes 10 spare Legendaries (was 5; every other rarity 5). Turns on: Terms 9's
   * trade-up sentence ("10 spare Legendary copies ... one of those ten items") and the transparency page's rule
   * changes (src/lib/transparency.ts). Not a material change (section 9's existing rules: the app shows the odds in
   * use and the day they changed): LEGAL_LAST_UPDATED moves (below), no TERMS_PUBLISHED or terms_version. Deploy the
   * site with it on the same hour the server file is applied (the app shows the new odds from the server at once);
   * off only if the file is rolled back (the old text: 5 Legendaries).
   */
  uniquesRarer: true,
  /**
   * No real-money trading and no gambling (owner's standing OK; trading spec section 12, published ahead of trading on
   * Oct 31, 2026): Terms 9 gains two lines. Selling items or Intel for money was already refused by section 9 ("You can't
   * sell or trade them ... or exchange them for money"); these name accounts, other sites and gambling, and what we may do.
   * Not a material change (it restates a ban already in force): LEGAL_LAST_UPDATED moves (below), no TERMS_PUBLISHED or
   * terms_version. A website fact: set in LIVE, never in PRIVACY_AHEAD. The rest of trading's Terms waits for its switch-on.
   */
  rmtGambling: true,
  /**
   * Membership codes (app repo feat/membership-codes, server file 20261203440000_membership_codes, owner 2026-10-31:
   * codes that give a month, a year or Lifetime, for giveaways, creators and apologies; granted as the owner's gifts
   * already are). Terms 3's gift line names codes and says how a gifted month or year counts (it adds to the time held,
   * never renews; after Lifetime a code adds no time); Privacy's Creator and Reward Codes item names membership among a
   * code's rewards. Not a material change (gifts were already in the Terms): LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED
   * move (below), no TERMS_PUBLISHED or terms_version. Deploy the site with it on in the update that ships the app's
   * Membership field (update 12); off only if the server file is rolled back.
   * Goes OFF (with codesNoMembership on) the day app server 20261231900000_codes_no_membership_1110 is applied (Apple
   * 3.1.1, coordinator decision 2026-11-10): our codes no longer give membership. See codesNoMembership. Still ON until
   * then (friday-flips-1111: the Friday Nov 13 apply, step 11S).
   */
  membershipCodes: false,
  /**
   * Codes give no membership (Apple 3.1.1, coordinator 2026-11-10; app server 20261231900000_codes_no_membership_1110,
   * app branch fix/codes-no-membership-1110). Terms 3's gift line says a code entered in the app never gives a
   * membership, and that an offer code or promo code for one is redeemed on the App Store or Google Play under their
   * terms; individuals still get a gifted membership (the Owner Grant). Privacy's Creator and Reward Codes item already
   * reads membershipCodes (now off: a title or an avatar item). Not a material change (it narrows what we give):
   * LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED move to CODES_NO_MEMBERSHIP_DAY, no TERMS_PUBLISHED or terms_version.
   * OFF until the server file is applied (friday-flips-1111: flip it with membershipCodes false, step 11S).
   */
  codesNoMembership: true,
  /**
   * Volunteer community moderators (app repo feat/moderator, server 20261202460000_moderator_role: moderators, scopes,
   * moderator_agreements, mod_actions; owner 2026-10-30/31; first test moderator granted on live 2026-10-31). Terms 8
   * says trusted volunteers may act on reports (warn, mute, pause up to 7 days, remove from a Play Online table) and
   * that bans are confirmed by SpySocial; Privacy's Data Sharing says what they see (the report, the chat and account
   * details a case needs), that they sign a confidentiality agreement, that child safety goes to the developer only,
   * and that every action is logged. Not a material change (moderation was already in the Terms): LEGAL_LAST_UPDATED
   * and PRIVACY_LAST_UPDATED move (below), no TERMS_PUBLISHED or terms_version. A website fact: set in LIVE, never in
   * PRIVACY_AHEAD. Off only if the moderator role is removed.
   */
  volunteerModerators: true,
  /**
   * The username's 30 days (app repo feat/username-limit, server 20261204120000_username_limit, live 2026-11-01 03:21
   * UTC as 20261101032151; owner 2026-10-31): one username change every 30 days, a name you stop using reserved for 14
   * days (Terms' Rules for accounts), and the past usernames kept with when they changed, deleted with the account
   * (Privacy's Account Information). Not a material change: LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED move (below),
   * no TERMS_PUBLISHED or terms_version. A server fact for every app version at once: set in LIVE, never in
   * PRIVACY_AHEAD. Off only if the server file is rolled back.
   */
  usernameLimit: true,
  /**
   * Economy Integrity E0 (app repo feat/economy-integrity, server file 20261202020000_intel_ledger_lock, applied live by
   * the owner): no free-form Adjust Intel (owner_coins_adjust answers retired); the Intel ledger is append-only (no line
   * edited or deleted, not even by us; the wallet is the ledger's sum); every line names its cause; an erased account's
   * lines stay with no account (the profiles FK is ON DELETE SET NULL) and each line's client part (app api, build,
   * platform) is dropped after 2 years; test Intel (test_grant) goes only to our own test accounts, locked. Turns on:
   * Terms 9's Intel line (no Intel by hand, the ledger kept whole) and the Intercepts line's launch-reset sentence
   * (shredding Intel from before the reset taken back, Intel spent on taken-back items refunded: WI, incident I-1;
   * owner 2026-10-28), Privacy's Intel item (the ledger's client part and actor, kept for good without the account,
   * the locked part), Data Retention, the deletion summary and After Deletion. POLICY FIRST: on the day E0 is applied;
   * set its dates below to that day. A server switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   * On 2026-10-30: E0 live since ~02:45 ET (intel_ledger_lock_20261202020000).
   */
  intelLedger: true,
  /**
   * Economy Integrity E1 (server file 20261202030000_intel_corrections + Edge Function economy-mail): Intel is
   * corrected only by reversing one ledger line, refunding a published bug incident, or a clawback a closed fair-play
   * case covers (plus a make-good, the same locked amount to everyone an announced outage lists); over 500 Intel or 5
   * players a correction waits 24 h; a clawback may leave a debt (below 0, paid back by what is earned next, nothing
   * spent meanwhile); 30 days to appeal a reversal or a clawback; Uniques burned only for a published incident or a
   * closed fair-play case (24 h wait, the number stays used, restored on an upheld appeal within 30 days), frozen during
   * a case; every correction e-mailed to support@ through Resend (the account's username in it); a daily digest with
   * each correction's blinded reference (HMAC of the line under the account's secret) and the monthly report on
   * /transparency. Turns on: Terms 9's Intel corrections line and the Intercepts line's take-back sentence, Privacy's
   * Intel Corrections item, the Resend item, Data Retention and After Deletion. POLICY FIRST: the day E1 is applied;
   * set its dates below. A server switch: set in LIVE, never in PRIVACY_AHEAD.
   * On 2026-10-30: E1 live since ~03:40 ET (intel_corrections_20261202030000) and economy-mail deployed.
   */
  intelCorrections: true,
  /**
   * The owner's support tools (app server 20261208350000_owner_support_tools): a ban's notice is emailed to the account's
   * address (reference, reason, how to appeal, Terms 8; Privacy's Resend item), a banned account can read it in the app with a
   * code sent there, the owner can change an account's email and tell the old address, and the fourth Intel correction:
   * one player's bug refund with no public incident (Terms 9, Privacy's Intel Corrections). The Terms' "three ways" is false
   * from the day that tool is used on a real player, so this goes up with the server. A server switch: set in LIVE.
   */
  accountNotices: true,
  /**
   * Legal audit 2026-11-03 (app repo .claude/handoff/scratchpad/nov03/legal-audit-1103.md): the text for things already live
   * on the server that the pages missed or had wrong. A trading pause by us or our email change closes the account's open
   * Black Market offers and listings (owner_support_2, 20261208640000; a correction to under 18: market_minor_close,
   * 20261208610000); sign-out, theft cases and the support record (owner_support_tools, 20261208350000); trade and market
   * pushes, push receipts and the 120-day token prune (push_audit_1102, 20261207430000); the account mail queue's 30 days;
   * Discord's extra posts (discord_wire). A server fact for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   * Describes what's in force and adds no duty for players, so no TERMS_PUBLISHED or terms_version raise. Dates: Nov 3 by
   * accountNotices in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED.
   */
  audit1103: true,
  /**
   * Second legal audit 2026-11-03 (app repo .claude/handoff/scratchpad/nov03/legal-audit-1103b.md): the day's server changes against the
   * pages. Text already true of live was edited in place; this switch only shows the Transparency rule change for counted games
   * (decided_t7_1103, live). A server fact: set in LIVE, never in PRIVACY_AHEAD. Describes what's in force and adds no duty, so no
   * TERMS_PUBLISHED or terms_version raise. Dates stay November 3 through accountNotices.
   */
  audit1103b: true,
  /**
   * Drawing-check wording 2026-11-04 (app repo .claude/handoff/scratchpad/nov03/drawing-check-wording.md): no page implies
   * every drawing is caught. Short notes say drawing turns "may be" checked; the check acts on what it finds; Privacy says a
   * drawing the first check flags as sexual content involving a child gets no second check and goes to a person. Describes
   * what's in force and adds no duty, so no TERMS_PUBLISHED or terms_version raise. Dates: November 4 by this switch in
   * LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED. Name no cap, rate or threshold on a page.
   */
  drawingWording1104: true,
  /**
   * Help truth 4, 2026-11-05 (app repo .claude/handoff/scratchpad/nov03/help-truth-4.md): server facts live since Nov 4-5 that
   * the pages missed. Terms 9's Trades: what's in an open trade is held for it (trade_intel_held, live 20261104215602; items
   * were already held by _trade_copy_problem). Privacy's Reminders and Notifications: a player under 18 gets our answer about
   * a Community pack only from 7 AM to 10 PM local time, and none while we don't know their time zone (push_sendtime_1105,
   * live 20261105023708). Describes what's in force and adds no duty, so no TERMS_PUBLISHED or terms_version raise. Dates:
   * November 5 by this switch in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED. A server fact: set in LIVE, never in PRIVACY_AHEAD.
   */
  helpTruth1105: true,
  /**
   * Membership words, 2026-11-05 (app repo .claude/handoff/scratchpad/nov03/site-membership-1105.md, after store-text-1105):
   * the hold on friends, follows, parties, trading and social pushes for players under 18 keys on platform 'ios', so it
   * covers iPad too (_social_on, ios_minor_hold). Terms 4 and 9 and Privacy's Reminders and Notifications say "iPhone and
   * iPad". Describes what's in force and adds no duty, so no TERMS_PUBLISHED or terms_version raise. Dates: November 5 by
   * this switch in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED. A server fact: set in LIVE, never in PRIVACY_AHEAD.
   */
  membershipWords1105: true,
  /**
   * Beta 2's open Black Market for testers (owner `open`, Nov 3; app repo .claude/handoff/scratchpad/nov03/beta2-market-open.md
   * and site-nov12-prep.md). false: before the switch file runs. 'open': from Mon Nov 9, 2026 (the server opened it early, Nov 9 12:23 UTC;
   * set on Nov 10 by launch-gaps-1110): adult testers buy and sell for Intel for real, and every
   * sale is undone by Nov 16 (WP). 'closed': from Mon Nov 16, once the undo file and WP have run (the market is look-only
   * for testers again). The Terms' Black Market bullet names Beta 2's dates at any setting (legal-1106); 'open' turns on the help center's line that
   * testers trade there now, in place of "until then, you can look around" ('closed' brings that line back). Describes
   * what's in force and adds no duty, so no TERMS_PUBLISHED or terms_version raise. Dates: November 10 by this switch in
   * LEGAL_LAST_UPDATED (Terms, Rules, Safety); Privacy has no line about it, so PRIVACY_LAST_UPDATED doesn't move.
   * A server fact: set in LIVE, never in PRIVACY_AHEAD.
   */
  testerMarket: 'closed' as false | 'open' | 'closed',
  /**
   * Retention audit 2026-11-03 (app repo .claude/handoff/scratchpad/nov03/retention-1103.md). Off: the pages say what happens today: room exits, unblocks, the
   * coded email and sign-up records, push receipts and sent notices are cleared by a later action, not on a clock, and the note that a trade or market code
   * was sent stays with the account. On: flip the day supabase/migrations_pending/20261231999700_retention_sweep_1111.sql is live (an hourly job; owner
   * "sweep yes" Nov 11; it replaces the never-applied 20261209970000_retention_sweep_1103): the pages then state the plain periods, and Data Retention
   * adds that only an aggregate daily count of these records is kept (retention_daily_counts: day, kind, count; no user). A server switch: set in LIVE, never in PRIVACY_AHEAD.
   * Set RETENTION_SWEEP_DAY (its PRIVACY_LAST_UPDATED entry, added by legal-integration-1111: before it, the flip moved no date) to that day.
   */
  retentionSweep: true,
  /**
   * mild-swear-mask-1111 (owner Nov 11; app repo server file supabase/migrations_pending/20261231999920_mild_swear_mask_1111.sql):
   * at Play Online tables and game nights the shit / crap level of swearing is no longer refused: it goes out censored for
   * everyone (first letter, then asterisks); damn / hell as typed; strong swears, slurs, sexual words and contact details
   * refused as before; private rooms unchanged. Turns on the Safety page's sentence after the chat filter's (filterMild, ten
   * languages) and the Terms' UK online safety Word filter sentence. Flip the day the server file is applied and set
   * CHAT_MILD_MASK_DAY to it (LEGAL_LAST_UPDATED: Terms, Safety). Not a material change (it relaxes a refusal into a mask;
   * no new duty): no TERMS_PUBLISHED or terms_version. Privacy: nothing new is collected or kept, so it doesn't move.
   * A server switch: set in LIVE, never in PRIVACY_AHEAD. ON Nov 11 (server file live 2026-11-11 07:00 UTC, version
   * 20261111070033, main 9ab75f740).
   */
  chatMildMask: true,
  /**
   * Unopened Intercepts inside a friend trade. The server takes them (trade_set_intercepts), and the app offers it since
   * update 48 (November 7, 2026); Terms 9, Privacy's Intercepts item, Transparency, help and Safety say so.
   */
  interceptsInTrades: true,
  /**
   * The launch reset's Intel (WI, 20261201950000, Window W) ran: incident I-1 "Pre-launch Intercept Intel" is published
   * (its summary is the database's economy_incidents row I-1, copied in src/lib/transparency.ts). Turns on I-1 in the
   * transparency page's incidents. Set the day WI runs.
   */
  launchResetIncident: true, // THU-SITE-TEXT-1202 M2 (a): on with resetDone, after the post-GREEN economy_incidents read shows I-1
  /**
   * The transparency page (/transparency): what the monthly report covers and when the first one comes, the incidents
   * published so far, the rule changes. A skeleton until the first report (owner 2026-10-30: the first one on the 1st
   * of the month after launch). Its route, footer link and sitemap entry exist only while this is on.
   */
  transparencyPage: true,
  /**
   * The AI players ("spybots", the owner's own tool: .claude/handoff/scratchpad/tools/spybots, a Node program on the
   * developer's Mac that signs in as bot accounts and plays through the normal app server). Owner rule (launch-rule.mjs):
   * a bot plays only at a table where the owner is seated (his private rooms, and Play Online tables he sits at);
   * at Play Online, anyone but the owner and the adults on friends.json makes the bots leave (the pre-launch
   * exception, PRELAUNCH_UNTIL, was removed on 2026-10-28). For a bot's move the program sends OpenAI's Responses API (store: false, no
   * safety_identifier; gpt-5.5 / gpt-5.4-mini / gpt-5.4-nano) the table's transcript as the bot's seat sees it: names as
   * the table shows them (display names in private rooms, agent names at Play Online), the questions, answers and
   * chat (the spies' chat for a spy bot), game events, Spy Sketch drawings as pictures, and the bot's own secret; no
   * user id, username, email, age or IP address. Bots show like any other seat (no label). The program keeps its own
   * logs of every game (run/spybots-*.log, run/games.jsonl: the table's lines) on the developer's computer, with no
   * deletion schedule. Turns on Privacy's "AI Players" item and the OpenAI provider line (usesOpenAi). On since
   * 2026-10-28 (the tool has played at tables with real people since Oct 21). Off only once the bots stop playing at
   * tables with anyone but our own test accounts. An owner-side fact for every app version at once: set in LIVE, never
   * in PRIVACY_AHEAD. No Terms text reads it.
   */
  spybots: true,
  /**
   * The Practice Game's AI rating (app repo feat/practice-rate-live; server 20261202022000_practice_rate +
   * 20261202022100_practice_rate_spend_watch, live 2026-11-01; the practice-rate edge function; owner 2026-10-30: "the
   * phone rates everyone; OpenAI re-rates for 16+ players who agree"). The phone rates every practice line; for a saved
   * account (never a guest) that declared 16 or older (app_config.practice_openai_min_age, counted the careful way) and
   * chose Try It on the one-time "Rate with AI?" note naming OpenAI (practice_rate_consents: the note's version and
   * when, until answered again or the account is deleted; Not Now keeps the phone's rating), our server also sends
   * OpenAI's Responses API (store: false, no safety_identifier, a fixed prompt_cache_key) the line (at most 160
   * characters), what it is (answer, question, follow-up), the practice role (Local or spy), the game's secret location
   * and the pack's location names, the app's own question or answer it replies to, and its language; never a name,
   * account, user id, age or IP address. A line our public chat filter refuses is never sent. Kept on our side: counts
   * only (rated lines per account per UTC day, deleted after 14 days; the app's daily totals with no user). On, it
   * turns on Privacy's "Practice Games" item, the OpenAI provider line, the Age item's use and How We Use's line. POLICY
   * FIRST: flip it and deploy the site the same day as app_config.practice_rate_enabled goes true, before that UPDATE,
   * and set its PRIVACY_LAST_UPDATED date (below) to that day. A server switch for every app version at once: set in
   * LIVE, never in PRIVACY_AHEAD. No Terms text reads it. If the owner changes practice_openai_min_age, change "16" in
   * the Practice Games item.
   * (legal/coverage-1110) Before flipping it: (1) set PRACTICE_AI_DAY (top of PRIVACY_LAST_UPDATED); (2) the app has no way
   * to take back a TRY IT once given (RateWithAiNote is one-time, nothing in Settings calls set_practice_rate_consent):
   * a consent must be as easy to withdraw as to give, so ship a Settings switch (or an "ask again") first, and name it in
   * the Practice Games item and the Consent / Objecting lines. DONE (s95-practice-1118, Nov 18): app update 62.15 (on phones
   * Nov 18 13:14 ET) has Settings > Language > Rate My Practice Lines with AI (components/settings/PracticeAiSetting, off =
   * set_practice_rate_consent(false)); Privacy's Practice Games item, Consent and Objecting lines name it. Spy Sketch practice never calls OpenAI
   * (PracticeHost: sketchGame returns early); the month's cap (app_config practice_rate_monthly_usd_cap, $150 on
   * Nov 10) falls back to the phone's rating.
   */
  practiceAi: true,
  /**
   * (practice-members-1117, owner Tue Nov 17) Practice Games become MEMBERS ONLY: an active membership (Monthly, Yearly or
   * Lifetime; a membership we give, testers' included, counts), included with every membership since Dec 1, 2026 (first at most 5 a day, the UTC day), with the AI rating turned
   * on (app server 20261231999836_practice_members_1117, NEXT-BATCH row 95: start_practice_game counts the practice games
   * each account starts per UTC day in practice_game_days, deleted after 14 days; practice-rate refuses a non-member's
   * line, not_member). The tutorials stay free for everyone and still open Play Online. On, it adds to Privacy's Practice
   * Games item (members only, the per-day count, the tutorial as Play Online's step) and to Terms (the membership list,
   * Play Online's tutorial line). POLICY FIRST, as practiceAi: flip BOTH (practiceAi + practiceMembers) and deploy the
   * site the same day row 95 is applied, before it, with PRACTICE_AI_DAY set to that day. A server switch: set in LIVE,
   * never in PRIVACY_AHEAD.
   */
  practiceMembers: true,
  /**
   * Custom Packs (app repo feat/custom-packs-server and feat/custom-packs-client; owner 2026-10-25): a member (Monthly
   * or Yearly Membership, or Lifetime: Agent, Elite, Spymaster) makes their own pack (a name, Spy Talk or Spy Sketch, its language, an optional description and at
   * least 30 entries) and plays it in their private rooms, where the room's players see its name and what the game deals
   * and shows from it (the location or word, the spy's list, the hints). Names and entries go through the word filter
   * when saved, and every pack's text through OpenAI's moderation model (check-pack, omni-moderation-latest; only the
   * texts) before anyone but the creator and the owner plays or sees it; the result and flags are kept with the pack,
   * a change checks again, a sexual/minors flag logs a child-safety record with a snapshot. Kept with the account (cascade) until the creator deletes the pack; a pack stays on the account if the
   * membership ends. Turns on: Privacy's Custom Packs item, How We Use, the contract basis, Data Retention and
   * deletedSummary; the Terms' section 6 (custom packs in "your content", the Custom packs paragraph), section 7 (the
   * rules cover packs) and section 8 (the word filter covers packs; removing a pack, stopping someone from making or
   * sharing packs); the Community Rules' "5. Custom packs" section; the Safety page's parents line; the Child Safety
   * Standards' scope line. The Terms lines
   * extend the content licence and the rules to a new, optional member feature: the app's pack editor should link the
   * Terms where a pack is saved or shared, so they bind whoever uses it. Check against the files that ship: the entry
   * minimum, what's stored, the filter on entries, what a room's players see, what happens to packs when a membership
   * ends. POLICY FIRST: deploy before the custom packs server file is applied live, and set the custom packs dates to
   * the deploy day. A server switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   * [Oct 27, the owner's pack lifecycle; policy/packs-lifecycle] Drafts (any size, private, never played) -> Create a pack
   * (5 to 200 entries; the automated check runs then: a pack that breaks the Terms isn't created; ordinary swearing is
   * fine in private) -> Ready packs play in the creator's private rooms. The Terms' Custom packs paragraph and section 8's
   * automated-tools line, Privacy's Custom Packs item and deletedSummary say so. Check against the lifecycle server file.
   */
  customPacks: true,
  /**
   * Community Packs (the same branches; needs customPacks): a member submits a custom pack, and a person on our team
   * reviews it before anyone else can see it (72-hour target, review_hours; approved, sent back for changes, rejected,
   * removed or held, with a reason; who reviewed it and when are recorded with a snapshot). An approved pack is shown to
   * every player, under-18s included (owner 2026-10-25: Community is the same for every age): its name, description,
   * game, language and entries, its creator's username (never the display name; every age; owner 2026-10-25, fix/packs-show-username), when it was added, the average
   * and number of its 1 to 5 star ratings, and how many players added it (downloads). Players search the packs (the
   * search also matches the creator's username, never the display name: the Safety page's "no player search" means people,
   * not packs), browse our collections, add a pack to their collection and rate it (one rating per account and pack, kept with the account; other players and the creator see only totals).
   * A Community Pack can be reported: the report keeps the pack as it was, the reason and the reporter's text, and a
   * person reads it within 24 hours like any report; a removed pack's copy stays in the moderation log as long as
   * reports are kept. The creator can take a pack out of Community Packs or delete it; deleting the account removes the
   * creator's packs from Community Packs and deletes the account's ratings and added packs. Creators get the bound
   * "Pack Maker" title (counts approved packs). Turns on: Privacy's
   * Community Packs paragraph (in Custom Packs), Data Sharing's sentence, Data Retention, the legitimate-interests line
   * (the review) and deletedSummary; the Terms' Community Packs sentences (the licence to show, list and translate an
   * approved pack and let players add, rate and play it; review, removal with a reason, appeal) and section 8's "report
   * a Community Pack"; the Community Rules' Community Packs line; the Safety page's parents line; the Child Safety
   * Standards' Community Packs line. Check against the
   * files that ship: the creator name shown (and for players under 18), what can be searched, ratings and counts, what a
   * deletion removes (from other players' packs too). POLICY FIRST: deploy before the server file is applied; set the
   * community packs dates to the deploy day. A server switch: set in LIVE, never in PRIVACY_AHEAD.
   * [Oct 27, the owner's pack lifecycle; policy/packs-lifecycle] Publish (from a created pack only; the app asks the
   * player to agree to the Terms and Community Rules again) -> a person's stricter 13+ review -> approved or turned down
   * with a reason. A published pack is frozen (no edit, no delete by the creator; a new version is a separate pack);
   * the licence for published packs is perpetual; the creator can remove their name (Anonymous; undo by them or the owner
   * within 7 days, then final; every removal and undo logged); deleting the account anonymises published packs at once
   * and deletes drafts and unpublished packs. Players can copy a Community Pack into a draft of their own. This replaces
   * the earlier "take it out or delete it at any time" and "deleting the account removes the creator's packs" above.
   * [Oct 28, Packs Studio 20261201530000 + Post Anonymously / Show My Name 20261201680000, both live] Submit to Community
   * sends a frozen copy of the draft as a new listing (the draft stays editable; again later = "<title> v2", linked);
   * Cancel Submission deletes the copy in review. Drafts hold up to 200 entries (at most 50 drafts). The 7-day undo is
   * gone: Post Anonymously can be chosen at Submit, and the creator can switch between Anonymous and Show My Name on a
   * listing in review or live as often as they like, each switch locking the next for 24 hours; each switch is logged
   * (custom_pack_reviews: pack, account, when); the owner can put a name back any time; only account deletion is for
   * good. An anonymous pack is off the Pack Maker / Featured Creator counts and out of username search. Approve/reject
   * tells the creator in the app (custom_pack_notices) and by push. A refused Create keeps a snapshot in the log
   * (create_refused). Players of a pack's recent games can open it with its entries (_readable_pack_ids).
   */
  communityPacks: true,
  /**
   * Featured Community Packs (owner 2026-10-25; needs communityPacks): we may feature an approved Community Pack. It then
   * plays at Play Online tables and events (where players see its name and creator as Community Packs shows them), and
   * its name, description and entries are translated into the app's ten languages by our translation service (only the
   * pack's text and the languages go to OpenAI or Microsoft Translator, never the creator's account, name or age; the
   * translations are kept with the pack; OpenAI only for a creator 16+ who agreed, else Microsoft). We may edit a
   * featured pack (spelling, an entry that doesn't fit). Its creator gets the bound "Featured Creator" title and border,
   * which count featured packs (owner 2026-10-25, final: never Intercepts, never a Unique). Turns on: Privacy's featured
   * sentences (Community Packs) and the OpenAI and Microsoft provider lines; the Terms' Play Online line (featured packs
   * at tables), the licence's featuring clause (edit, translate, play online) and the Featured Creator sentence (bound
   * title and border, never money or other rewards). Before flipping, check which translator the pack translation uses and whether a pack by
   * a player under 16 goes to OpenAI (chat sends only 16+ authors' lines there), and that the app's Submit step names
   * the translator (Apple 5.1.2(i)). POLICY FIRST: deploy before the first pack is featured; set the featured dates to
   * that day. A server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  featuredPacks: true,
  /**
   * Every custom pack translated automatically (owner 2026-10-27; app repo fix/pack-auto-translate, server file
   * 20261201475000_pack_auto_translate; needs customPacks): no language to pick. When a member creates a pack (and its
   * automated check passes), our translation service detects the pack's language from its text and translates its
   * name, description and entries into the app's other nine languages, so every player sees it in their own language
   * (private rooms included, not only featured packs). Only the pack's text and the languages go to OpenAI (only for a
   * creator 16+ who agreed to translation by OpenAI in the app: chat's author rule; the language detection too) or else
   * Microsoft Translator, never the creator's account, name or age; store false; each translation goes through OpenAI's
   * moderation model and the word filter before it is stored; the translations are kept with the pack and deleted with
   * it; an edit translates only the changed text again. Turns on: Privacy's Custom Packs sentences (detected language,
   * the translation), How We Use, the Microsoft and OpenAI provider lines (custom packs, not only featured ones). The
   * Terms need nothing: section 6's content licence already covers translating a player's content to run the app.
   * POLICY FIRST: deploy the site with it on BEFORE the server file is applied live, and set its PRIVACY_LAST_UPDATED
   * date (below) to the deploy day. A server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  packAutoTranslate: true,
  /**
   * Sanctions survive account deletion (app repo fix/ban-tombstone, server file 20261130100000_ban_tombstone; owner
   * 2026-10-26: mode reapply, 12 months (36 for child safety), no Gmail folding). When an account is deleted with a
   * ban, pause or mute still running, or a strike from the last 90 days, the server keeps one tombstone per sanction:
   * its type, reason key, appeal right, ladder level, child-safety flag and dates, plus keyed one-way digests
   * (HMAC-SHA256, the key in Vault) of the confirmed email and each Apple / Google subject id (and the email the
   * provider gave); no email, name, username, provider id, note or chat in clear. A new account (or a newly connected
   * sign-in) that matches gets what is still running re-applied until the same end, and a "Returning sanctioned
   * player" case opens for the owner. Kept 12 months after the sanction's end or its 90-day window; a permanent ban 12
   * months after the deletion (36 for child safety), extended by each matching attempt; purged daily. Turns on one
   * sentence in Privacy's Safety Information, the deletedSummary clause, a bullet in AfterDeletionList (Privacy and
   * /delete-account), a Data Retention sentence and the Legitimate Interests clause. POLICY FIRST: flip it, deploy the
   * site, then apply the file (Window W, Mon Dec 7, 2026); set PRIVACY_LAST_UPDATED's date for it to the deploy day. A server
   * switch: set in LIVE, never in PRIVACY_AHEAD. No Terms or Rules text reads it.
   */
  banTombstone: true,
  /**
   * Passwordless sign-in (app repo feat/email-code-signin): passwords go away; a saved account with an email signs in
   * with a one-time code we email (Apple / Google sign-in unchanged). Turns the password lines into code lines:
   * deletedSummary's first item, Privacy's Rate Limits, Data Retention's and AfterDeletionList's security-log
   * examples, the Resend item, the Rate Limits sentence about sign-in codes, and the Terms' "save your account" and
   * "Keeping your account safe" text. Checked against the app branch (2026-10-26): the codes come from the
   * email-code Edge Function and go out through Resend; a code lasts 10 minutes and stops after 5 wrong tries; the
   * function keeps only HMACs of the code and the address (table email_codes), deleted on use, expired ones within a
   * day. Old passwords keep working for 2.1.1 until the passwords_off migration (Phase B); flip this before the app
   * update with the code screens ships. It also turns /reset-password into a short "Passwords are gone: sign in with a
   * one-time code in the app" page with Open SpySocial and the store badges (pages/ResetPassword.tsx; ?preview=gone
   * shows it now; strings resetPassword.gone* in all ten languages). POLICY FIRST: flip and deploy before the
   * app or server drops passwords; set PRIVACY_LAST_UPDATED's (and LEGAL_LAST_UPDATED's) date to that day. A server /
   * app switch: set in LIVE, never in PRIVACY_AHEAD.
   * [Oct 28 audit] What SHIPPED in integrate/2.2 (cloud/email-code-signin, d9764beb) is NOT the email-code Edge Function
   * described above: lib/emailCode.ts uses Supabase Auth's own email OTP (signInWithOtp / verifyOtp; 6 digits, 3600 s,
   * a 60 s resend cooldown; the 5-wrong-tries limit is the app's), and there is no email_codes table. The Rate Limits
   * sentence is rewritten to that; before flipping, also check whether our own account-email records
   * (auth_attempts) see code requests at all, and every other line here, against the passwords-off dashboard step.
   */
  passwordless: false,
  /**
   * Version 2.2 signs in with emailed codes, older versions with a password (legal audit 1111, coordinator ruling Nov 11).
   * Every 2.2 build (beta ios-34 / android-19 on, updates 60 and 61: app lib/emailCode.ts) signs in, saves a guest and
   * re-checks before Delete Account with a 6-digit code from Supabase Auth (signInWithOtp / verifyOtp, sent through Resend's
   * SMTP from noreply@mail.spysocial.app; 6 digits, 3600 s, one code a minute per address: docs/auth-dashboard-steps.md),
   * or with Apple / Google; only the App Review accounts keep a password step. 2.1.1 still signs in with a password, and its
   * sign-ups, new links and resets still go through the signup function (auth_email_sends). While passwordless is off, this
   * makes the pages say both, by app version: Terms 3 (saving an account, keeping it safe), Privacy's Rate Limits, Data
   * Retention's and AfterDeletionList's security-log examples, the deletion summary and Resend's item. passwordless
   * (passwords gone for every version) still wins where both are read. A fact of the apps in use: set in LIVE.
   */
  emailCodes22: true,
  /**
   * Social Phase 1 for everyone (app repo feat/social-switchon; server social files live Oct 31, 2026 for testers:
   * social graph 20261031024235, presence / invites / profile 024240, report contexts 024242, followers list 024244,
   * party 024246, Social Watch 033922, social push 053549, Following feed 055059, Report Party 062014, iOS minors' hold
   * 065014, Social Watch push 090125). Friends (two-way; paths by age band: Friend Code in person for everyone, a private
   * game in the last 24 h except adult with 13-15, a public table and @username adults with adults only), follows and
   * public profiles (adults only, with a showcase; the one-time "your profile is public" notice), the Following feed,
   * online status for friends, room and party invites, Ask to Join, parties (the leader a member; a private room plays
   * the host's packs; members-only matchmaking needs every member to be a member), party chat (the room chat's filters,
   * kept 30 days), social push notices (a switch each, the sender's display name, none 10 PM-7 AM for under-18s, deleted
   * after 7 days), Social Watch and Party Watch, Report Party, and the iOS minors' hold (social off for under-18s on the
   * iPhone app until the in-app parental consent build). Turns on: Privacy's Friends, Follows and Profiles, Party and
   * Party Chat and Social Notifications items, Presence, Safety Information, How We Use, Legitimate Interests, Data
   * Retention, Data Sharing, Children's Privacy and the deletion summary; the Terms' section 4 "Friends, follows and
   * parties", fair play in parties and section 8's Report Party. Trading is NOT in this switch (Phase 2). PUBLISH WITH
   * THE SWITCH-ON (spy-social .claude/handoff/scratchpad/oct31/SOCIAL-SWITCH-ON.md step 2.5): flip it the same hour
   * app_config.social goes 'on', and set its two dates (LEGAL_LAST_UPDATED, PRIVACY_LAST_UPDATED) to that day. A server
   * switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD. BEFORE FLIPPING, check: the social log
   * (social_events) has its 1-year purge live (Data Retention says 1 year; on Oct 31 nothing deleted it), and
   * app_config.social.ios_minor_hold is still true (the iOS sentence says so).
   */
  socialFeatures: true,
  /**
   * Trading for everyone (owner 2026-11-01: app_config.trading enabled 'testers' -> 'on', so players try it before the
   * launch and store reviewers see it; server trading files live since Oct 31, 2026, with gifted items tradable after 3
   * real games, 20261204140000). Trades between friends of 3+ days (both accounts 14+ days old, email confirmed, level
   * 20); 13-17s items for items only, with Friend Code friends, 3 trades a day; Intel only adult with adult (and on the
   * beta chain only the test fleet, so for players from the 2.2 release); 7-day protection and one self-reversal per 90
   * days (all protected trades back, trading paused 30 days); an emailed code for big trades; locks after an email /
   * sign-in change, a new device, or a self-lock; Trade Watch (shadow, flags for a person). Turns on: Terms 9's
   * virtual-items line, the Intel and Intercepts lines' trading words and the "Trades" H3; Privacy's Trades item, Safety
   * Information's Trade Watch sentence, How We Use, Data Retention, Resend's trade codes and the deletion summary; the
   * UK online-safety row on fraud. A server switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   * Off only if app_config.trading goes back to 'testers' (the old text: nothing can be traded).
   */
  trading: true,
  /**
   * The Black Market (app repo feat/black-market-server, server file 20261205100000_black_market, live as
   * 20261101121549; app_config.market 'on' Nov 1, 2026; the Vault's fourth tab). Two markets, Intel only (earned, never
   * money): Items, an order book for tradable plain collectibles (buy and sell offers, price-time matching, partial
   * fills, a 2% fee burned, max 5,000 a copy), and Rare Finds, each Unique copy listed on its own (price, optional
   * offers, 3-day protection with reversal). Adults only, the trading gates (level 20, email confirmed, account 14 days
   * old, no trade lock), an emailed code for big actions; on the beta chain only the test fleet and admins move Intel,
   * so players can look until the 2.2 release. Other players see only anonymous prices, quantities, times and a Unique's
   * number and colour, never who. Kept: offers, listings, offers on listings, fills and sales, escrow lines on the Intel
   * ledger, market events; on deletion the account is taken out (ON DELETE SET NULL), codes deleted. Market Watch
   * (Integrity family E, shadow): linked-account fills (same phone or sign-up network), round trips, far-from-guide
   * prices, spoofing, concentration. Turns on: Privacy's Black Market item, the Intel item's spending line, the
   * Intercepts item's "who sees" line, Safety Information's Market Watch sentence, How We Use, Data Retention, Resend's
   * market codes, Data Sharing's market line, the deletion list; Terms 9's virtual-items line and Intel line and the
   * "Black Market" H3. A server switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD. Not a
   * material change (an opt-in feature under the existing virtual-items, trading and fair-play rules; no terms_version).
   */
  blackMarket: true,
  /**
   * Social spam limits (app repo fix/friends-owner-1101, server file 20261204150000_social_follow_fixes, STAGED, not
   * applied yet; owner 2026-11-01: generous limits, stop only rapid-fire spam): a slow-down after 10 follows, unfollows
   * or friend requests in 10 seconds or 4 follow changes toward one player in a minute (read from the social safety
   * log's times, nothing new kept), and a shadow count of daily-limit hits (follows 200 a day, friend requests 200 a
   * day): the account, which limit, the UTC day and how many times, for the team to spot spam, deleted after 90 days
   * (daily pg_cron) and with the account. Turns on: Privacy's Rate Limits sentence and Data Retention's line. Flip to
   * true when the server file is applied live (and set PRIVACY_LAST_UPDATED's date for it to that day). A server
   * fact for every app version at once: set in LIVE, never in PRIVACY_AHEAD. Not a material change.
   */
  socialLimits: true,
  /**
   * Gifted copies tradable now (owner 2026-11-01; app server 20261101213455_market_rules_1101 + 1101b, live; switch
   * app_config.economy.gift_copies_tradable true): copies we give (owner gifts) and the code / Beta copies that were
   * waiting for 3 real games are tradable at once, each flip written to the public ledger with its evidence; while
   * the switch is on, new ones mint tradable. Switching it off binds FUTURE copies only (a flipped or traded copy is
   * never bound again). Turns on: Terms 9 Trades' tradable-items line. Off in website U0 (Dec 6) for WG (Dec 7, owner
   * 2026-11-06: "tethered to that account", and 2026-11-08, gift-rules-1108: Developer's Picks and anything the owner, a
   * dev or a moderator grants count like code rewards; Intel is never bound; the Beta set trades at once, no games rule):
   * what comes from a code or a gift stays with the account for good (Terms 9, transparency's GIFTS_BOUND_DEC7, Game
   * Night Rules' bonus title); Intel we add (a refund, a make-good) is ordinary Intel (Terms 9's never-tradable list, the
   * corrections section); set LEGAL_LAST_UPDATED's entry to that day. A server switch for every app version at once:
   * set in LIVE.
   */
  giftsTradable: false,
  /**
   * The 2.2 testers' thank-you Intercepts (owner 2026-11-11; app server tester_gift_game_1111, staged): every account on
   * the 2.2 tester list gets the Beta Pin and the Beta Tester title; only one with at least one counted game (played to
   * the end, shown in its Stats, any room) before December 7, 2026 also gets the Field Tester title, 10 Intercepts of
   * each tier and 1 month of membership. This switch follows the server's app_config tester_gift.intercepts_tradable
   * (default false since the owner's word of Nov 11, "untradeable"): 'bound' (false) = they stay with the account, like
   * other gifts (opened as usual); 'tradable' (true) = those Intercepts trade like anything earned. Turns on: Terms 9's
   * tester-rewards sentence, the help center's tester-rewards answer and the /beta page's line. Flip it in the same change
   * as the server switch, and set TESTER_GIFT_GAME_DAY (below) to that day. A server switch: set in LIVE.
   */
  testerIntercepts: 'bound' as 'tradable' | 'bound',
  /**
   * The party's size in the Terms and the Privacy Policy, corrected (November 3, 2026): they said a leader and up to 3
   * friends; the app server's rule is up to 21 people in all (live app_config.party.max_size 21, checked that day), the
   * leader a member, at most half a table at Play Online and Game Night (2 at 4, 4 at 8; party_search), bigger parties
   * in a private room, as the help center's #parties says. Not a material change (it describes a limit already in force
   * and adds no duty or penalty): LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED move (below), no TERMS_PUBLISHED or
   * terms_version. Only those dates read it; the corrected text is unconditional.
   */
  partySizeCorrected: true,
  /**
   * A leader whose membership ends closes the party (owner 2026-11-11; app server 20261231999870_party_leader_lapse_1111,
   * STAGED, NOT APPLIED; app branch feat/party-lapse-1111 for update 61): the party is disbanded for everyone, never handed
   * on; a game it is playing goes on to its end and after it each player searches alone. Turns on Terms' party bullet
   * sentence and the help center's #parties line (10 languages; non-English agent-written). Flip it to true in the change
   * that goes up after the server file is applied, and set PARTY_LEADER_LAPSE_DAY (below) to that day. A server rule for
   * every app version at once: set in LIVE.
   */
  partyLeaderLapse: true,
  /**
   * party-no-member-1118 (app server row 107, 20261231999818_party_no_member_1117): a party is members-only, so when its leader goes and
   * nobody left in it has a membership, the party closes for everyone (the lead no longer goes to a non-member who has been in it
   * longest). Turns on Terms' party bullet wording and the help center's #parties line (10 languages; non-English agent-written).
   * Flip it to true in the change that goes up the same hour the server row is applied (node scripts/flip-switch.mjs partyNoMember
   * --day "<that day>"); off again (--undo) if row 107 is rolled back. A server rule for every app version at once: set in LIVE.
   */
  partyNoMember: true,
  /**
   * Trading's gates (owner 2026-11-02, live on the app server: app_config.trading.min_friend_days 0 and
   * 20261102002603_trade_games_not_level): friends can trade right away (no 3 days as friends; the 7-day protection and
   * reversal stay; under-18s still only with Friend Code friends), an account 7 days old (was 14), 3 counted games
   * (player_stats.games_eligible: finished games that count toward stats and that the fair-play checks don't flag) in
   * place of level 20; email confirmed, trade locks and the new-device wait unchanged. Turns on: Terms 9 Trades' who-
   * can-trade line and the Black Market's, Privacy's Trades item (counted games and account age decide), and the
   * Transparency Report's November 2 rule changes; LEGAL_LAST_UPDATED / PRIVACY_LAST_UPDATED November 2, 2026. A
   * server switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD. Off only if those values go back.
   */
  tradeGatesNov2: true,
  /**
   * No trade volume limits (owner 2026-11-02 ~04:30 UTC: "we target bots and cheaters, never make the game worse for
   * real players"; live on the app server: app_config.trading daily_trades, daily_trades_minor, weekly_copies_in and
   * intel_weekly_in effectively unlimited, and 0 means no limit from 20261207640000): nobody, adult or under 18, has a
   * daily or weekly limit on trades or on the items and Intel they receive. Under-18s keep their rules that aren't
   * volume limits: items for items only, only with friends added in person by Friend Code, no gifts, no Intel, never
   * unopened Intercepts. Per-trade size (10 items a side) and the emailed code for big trades stay. Turns on: Terms 9
   * Trades (the 3-a-day line and the weekly-limits line go), Child Safety's and the parents' page trading line, the
   * Transparency Report's November 2 rule changes. A server switch for every app version at once: set in LIVE.
   */
  tradeNoLimits: true,
  /**
   * Same-device checks on the app server (owner 2026-11-02; 20261207670000 same_device_now, 20261207690000
   * counted_games_device, 20261207695000 device_records_prune): the coded install code of the device each sign-in
   * session is on, each Play Online search was made from and each game was played from, so two accounts on one device
   * at the same moment aren't seated at one Play Online table or put in one party, and counted games for trading are
   * played by different people. Kept 90 days (daily cleanup), deleted with the account. Turns on: Privacy's Trades item
   * and Device Information, and the retention line; PRIVACY_LAST_UPDATED stays November 2, 2026. A server switch: set
   * in LIVE, never in PRIVACY_AHEAD.
   */
  gameDeviceChecks: true,
  /**
   * Volunteer moderators' room and pack actions (live functions mod_watch_table, mod_table_help, mod_end_game,
   * mod_end_night, mod_remove_message, mod_review_pack; each behind the moderator's own permission and the owner's
   * moderator_settings): a moderator with the permission may watch a Game Night table, help at it, end a Game Night
   * game or the night (with a written note), remove a reported message, and approve or reject Community Packs in the
   * review queue. Turns on: Terms 8's Community moderators paragraph and Privacy's community-moderator sentence. A
   * server fact: set in LIVE.
   */
  moderatorRoomActions: true,
  /**
   * Public live stats (app repo feat/public-stats, 20261101124400_public_stats + Edge Function public-stats v1, live
   * Nov 1, 2026): aggregate counts only (online now, games in progress by mode, games ended today / this week, saved
   * accounts rounded down to 10; any count under 5 reads "<5"), for the website and the Discord stats channels.
   * Turns on: Privacy's Information Sharing line on published totals. A server fact: set in LIVE.
   */
  publicStats: true,
  /**
   * Unopened Intercepts tradable and listable (app repo feat/intercepts-market, IN PROGRESS, no server file yet).
   * When it ships: adults (the trading gates) can trade an unopened Intercept with a friend and buy or sell one on the
   * Black Market for Intel; players 13-17 never (items for items only, and no Black Market). It changes Terms 9's
   * "You can't buy an Intercept ... with Intel" and "can't be ... traded ... unopened" lines, Privacy's Intercepts
   * item and the parents' Safety line, and the store listing must keep "never sold for money". BEFORE FLIPPING,
   * check against the shipped server: an Intercept received in a trade or a market sale can't be opened while
   * protected (or a reversal takes the opened copies back); gifted and code Intercepts keep the gift switch's and the
   * 3-games rule's status; no Intercept given with a purchase is ever tradable (Terms: purchase-linked codes give
   * none). Set LEGAL_LAST_UPDATED's and PRIVACY_LAST_UPDATED's entries to the day. Records v2.2 G35 (re-read fraud and
   * gambling first). A server switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   * ON November 2, 2026 (legal audit 1102): the server went live 2026-11-01 23:33 UTC (20261101233357_intercepts_market,
   * app_config.economy.intercepts_tradable unset = on; the update-22 app lists unopened Intercepts on the Black Market;
   * no app offers them in a friend trade yet). Checked: open_crate refuses in_market / in_trade / protected; a traded
   * one is sealed for the protection; deletion returns protected ones (20261102011736); bound (gift/code) ones never
   * move. Known server gap (reported, not in the text): trade_set_intercepts doesn't refuse a trade with a minor,
   * so the "never unopened Intercepts" rule for 13-17 is held by the app only until the server fix.
   */
  interceptsMarket: true,
  /**
   * Home's Discord pill (app repo feat/home-discord, update 23+, server 20261207900000_home_discord, applied after the
   * OTA): a link out to the official Discord invite; get_home_discord answers per caller: under 16 or no birth year,
   * never; 16-17 a one-time safety note first (none on iOS while social.ios_minor_hold); adults. The text says "can
   * show", so it is true before the server file is applied. Turns on: the parents' Safety line, Child Safety's line,
   * Privacy's Links to Other Services and the Terms' Other services example. Off only if the pill is dropped.
   */
  homeDiscord: true,
  /**
   * Data rights on the server (app server 20261102112834_data_rights_20261207881000, live 2026-11-02 11:28 UTC): the
   * privacy-request log kept 24 months after each answer (data_rights_requests, cron data-rights-prune), the JSON copy
   * of an account's data (_data_export), the birth-year correction (_correct_birth_year) and the fair-play score
   * deleted with the account (zz_profiles_integrity_gone). Turns on Privacy's Your Rights detail and record line and
   * the Data Retention lines. A server fact for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   */
  dataRights: true,
  /**
   * Fair-play notes of requests the app never makes (app server 20261102132446_integrity_rings_probes_20261207910000,
   * live 2026-11-02 13:24 UTC): which account, what kind of request, the UTC day and how many, kept 90 days and deleted
   * with the account (integrity_probe_hits). Turns on one sentence in Privacy's Safety Information (fair play) and one
   * in Data Retention. Never name the requests anywhere public. A server fact for every app version at once: set in
   * LIVE, never in PRIVACY_AHEAD.
   */
  integrityProbes: true,
  /**
   * Child-safety holds (child-safety audit 2026-11-03; app server 20261208340000_child_safety_holds): a flagged message and
   * the chat before it are copied with the flag and kept with its case; party chat is flagged as room chat is; sexual
   * talk is refused in a room or party with a player under 18 and at public tables, and an adult's refused line there is
   * flagged with its words; deleting an account that is part of a child-safety case first keeps a restricted copy of its
   * details and messages for 1 year, with its sealed IP addresses. Turns on Privacy's lines and a bullet in Child Safety's
   * chat filter. POLICY WITH CAPTURE: the site goes up with it just before the server file is applied. A server fact for
   * every app version at once: set in LIVE, never in PRIVACY_AHEAD. Never publish the phrases the check reads.
   */
  childSafetyHolds: true,
  /**
   * The owner's child-safety answers of 2026-11-06 (app repo nov03/safety-answers-1106; server 20261212150000_safety_answers_1106):
   * personal info (a home address, where someone lives, their school, their real name) is refused like contact details, at
   * public tables for everyone and in any room or party with a player under 18 or without a birth year; reports of a minor
   * sharing personal info go to the developer only, never to community moderators; Translations' Not Now line says "never
   * sent to OpenAI to be translated"; and the chat safety check (the minor reader, 20261211400000, built and OFF until the
   * owner's OpenAI key): what adults write beside a player who said they're under 18 MAY be read after it's sent by OpenAI's
   * models, and flagged for a person, never blocked (worded "may" so it is true while the reader is off and when it is on).
   * POLICY FIRST: the site goes up with it just before the server file is applied. A server fact for every app version at
   * once: set in LIVE, never in PRIVACY_AHEAD. Never publish the phrases the filter or the reader read.
   */
  safetyAnswers1106: true,
  /**
   * mod-translate-1106: the Mod Console translates what a moderator may already read of a report or a pack in review, beside
   * the original: the game's translation when there is one; otherwise OpenAI under chat's rule (16+ and the author's own
   * yes), a pack's text as Custom Packs already says; everything else only on the moderator's own device, or not at all.
   * Kept for 30 days (app server 20261216100000, pg_cron mod-translate-prune), never shown to a player.
   * POLICY FIRST: the site goes up with it before the server file. A server fact for every app version: set in LIVE.
   */
  modTranslate1106: true,
  /**
   * The launch version of the public site (2.2 out on both stores; flip Tuesday, December 8, 2026, 10 AM ET; steps in
   * the app repo's .claude/handoff/scratchpad/nov02/website-launch.md). On: the hero says 2.2 is out, the home page's
   * New in 2.2 section (the store screenshots in the page's language, Spy Sketch, Play Online, Game Night, the Black
   * Market and membership) and its Discord + press/creator strip, What's New's 2.2.0 entry, the Roadmap's 2.2 stage
   * reads "Out now", the Contact page's press line, /beta goes to the home page (and leaves the sitemap and search),
   * and the build gives every page the launch link-preview card (public/images/og-launch.jpg, large) and the app's
   * structured data (vite.config.ts reads this switch). The browser link stays on LIVE.browserLinks (play.spysocial.app
   * is invite-only while the server's web_beta gate is on). It also turns on ONLINE_SAFETY_TEXT (below LEGAL_LAST_UPDATED:
   * the Safety page, its links and the Terms' and Rules' UK online safety text), which the launch publishes with the Terms
   * again (LEGAL_LAST_UPDATED and TERMS_PUBLISHED set to the launch day, top of this file). Help's odds line and the
   * Terms' and Game Night rules' odds sentence say "open or buy" with it (the offer sheet's odds, Nov 10 store build).
   * A website fact: set in LIVE, never in PRIVACY_AHEAD.
   */
  launchSite: true,
  /**
   * Store buttons switch (website only; no legal or Help text, no Last Updated date). Off: the home page, /join, /join/e,
   * the password page, Support and Press show the launch reminder; the page description and structured data omit the stores.
   * On: STORES_OPEN, so the App Store and Google Play buttons and links appear and /hello goes home.
   * Release day, after both stores show the app publicly: set this to true (one line), npm run build (exit 0), commit, safe_push.
   * Off again the same way if a store pulls the app.
   */
  storesLive: true,
  /**
   * reset-done-1128 (ported onto main, thu-site-resetdone-1202): the economy reset has run (Friday, December 4, 2026, after RESET GREEN; moved from Thu Dec 3, SITE-REDATE-FRI-1203): the Help questions,
   * the Game Night Rules, Terms, Privacy, Transparency I-3 and the News reset entry tell the reset in the past tense now, not at the full launch
   * (LIVE.launchSite still does it too: RESET_DONE below). Legal text, so RESET_DONE_DAY moves both Last Updated dates. OFF until the reset is green;
   * then node scripts/flip-switch.mjs resetDone --day "December 4, 2026". Off again the same way if the reset is rolled back.
   * THU-SITE-TEXT-1202 (M1): that flip (and its --undo) also sets intelZero1117, so Terms and Privacy say Intel from games went to 0.
   */
  resetDone: true,
  /**
   * The launch reminder form on /hello (RPC launch_reminder_signup, owner Nov 7): Privacy's Launch Reminder section, Resend's item, a Data
   * Retention sentence and Consent. Stays on until the launch email is sent and the addresses are deleted; then off with its own Last Updated.
   */
  launchReminder: true,
  /** site-full-1106: Terms 9 and help say the Dec 7 rule for what comes from a code or a gift, Privacy's market lines follow Nov 6's locks: Last Updated November 7. Text already in force or dated; no TERMS_PUBLISHED or terms_version raise (the launch republishes). */
  siteFull1107: true,
  /** delete-account-1108 (account-flows-1108): /delete-account's steps as the app does them (Send Code, then the 6-digit code; a guest's row is Delete Account, Sign Out in earlier versions) and "within one month" as Privacy says. That page's Last Updated (PRIVACY_LAST_UPDATED) November 8; no Privacy text changed. */
  deleteSteps1108: true,
  /**
   * store-privacy-1108 (app repo nov03/store-privacy-1108.md), two facts already live, read from the code:
   *   - dictation: in every game composer (chat, Questions, the out players' chat) the app asks the phone's speech
   *     recognizer to listen for the players' names at the table and the agent colors (lib/dictationHints.ts
   *     dictationPhrases via components/game/useSpeechToText.ts recognizerOptions: contextualStrings on iOS,
   *     EXTRA_BIASING_STRINGS on Android 13+; live since 2026-10-17/26), so Apple or Google can receive those names
   *     with the recording. The old text said iPhone only, questions and answers only;
   *   - the IP Address item now says our host's request logs keep IP addresses for a short time (Supabase, our plan's
   *     log retention, at most 7 days), which the Launch Reminder paragraph already points to.
   * Privacy's Last Updated November 8, 2026. Not a material change.
   */
  storePrivacy1108: true,
  /**
   * srv-security-1108 (app repo nov03/srv-security-1108.md, server file 20261220400000_reminder_network_cap; owner "reminder
   * cap", Nov 8): the reminder form takes at most 300 sign-ups an hour from one network. Privacy's Launch Reminder paragraph
   * says what that keeps: a one-way code of the network (the IP address, or for IPv6 its first half) made with a secret key,
   * counted per hour and deleted after about two hours, never the address itself and never with an email address. Push the
   * site the same day the server file is applied (never before), with PRIVACY_LAST_UPDATED's entry below set to that day.
   * Off only if that file is rolled back.
   */
  reminderNetworkCap1108: true,
  /**
   * policy-1108: the drawing check's AGREE kept on the server (app server 20261219200000_sketch_consent, table
   * drawing_check_consents: account, the note's version, when; deleted with the account; NOT NOW writes nothing), sent by
   * the app (fix/sketch-consent-app-1108, own-tap in u53) only for the account that tapped AGREE (coordinator 2026-11-08);
   * the matchers can seat only agreed players at public Spy Sketch tables (app_config.sketch_consent_required), and a party's
   * leader is told which member hasn't agreed. Turns on a passage in Privacy's Drawing Checks item and a Data Retention
   * sentence. POLICY FIRST: flip it, and set SKETCH_CONSENT_RECORD_DAY (below) to the deploy day, when the server file is
   * applied live (before any app can write a row). A server fact for every app version at once: set in LIVE, never in
   * PRIVACY_AHEAD. Name no rate limit on a page.
   * ON since 2026-11-09: server 20261109065729_sketch_consent_20261219200000 applied live Nov 9 01:57 ET (srv-apply-1109);
   * the switch itself (app_config.sketch_consent_required) stays off until the owner turns it on. Off only if that file is
   * rolled back.
   */
  sketchConsentRecord: true,
  /**
   * privacy-reports-1109 (app repo nov03/practice-log-1109.md, update 57; server file 20261224610000_problem_reports):
   * the device keeps the last three practice games; Report a Problem sends the last one to our servers (table
   * problem_reports: account, transcript, version/phone/language line; deleted after 90 days and with the account) only
   * when the player leaves "Include my last Practice game" ticked (unticked by default for under-18s and unknown ages). Turns on a passage
   * in Privacy's Practice Games item (shown even while practiceAi is off), the ImprovMX and Google exception, a Data
   * Retention sentence and a deletedSummary line. POLICY FIRST: on from 2026-11-10, before update 57 and the server file.
   * A fact for every app version at once: set in LIVE, never in PRIVACY_AHEAD. Off only if the feature is removed.
   */
  practiceReportLog: true,
  /**
   * rarefinds-page-1110 (app repo nov03/rarefinds-page-1110.md; server file 20261225300000_mint_unique_public and the
   * ledger function's ops uniques / unique): the Archive (archive.spysocial.app: /, /uniques, /u/<item>/<serial>, lib/siteHost;
   * the app's "View in the Archive" opens it; www's /archive sends there). Turns on its routes (with mintedCollectibles)
   * and a passage in Privacy's "Collectibles and the public ledger": each Unique's page shows its Black Market sales'
   * dates and prices in Intel, its holders only as numbers. Push the site with it on only after the server file is
   * applied and the ledger function redeployed, and set its PRIVACY_LAST_UPDATED day (below) to that day.
   */
  uniqueArchive: true,
  /**
   * market-site-1110 (app repo: server file 20261231990000_market_public_1110, the ledger function's ops market /
   * market_item on fix/market-site-1110): the Market (market.spysocial.app: /, /movers/<list>, /catalogue[/<shelf>],
   * /item/<code>; www's /market sends there), the Black Market's prices for every item that isn't a Unique, for anyone without an account.
   * Aggregates only (an item's price, its changes, trades and Intel traded per window, each day's trades, middle price and
   * price), a price only with at least five counted trades; never a player, an order or a single trade. Turns on its
   * routes, its footer link and a sentence in Privacy's Data Sharing. Before the server file and the ledger version are
   * live, the pages say "Market opens at full launch" (the function answers 400 for an op it doesn't know), so the site may
   * go up first; set MARKET_SITE_DAY (below) to the push day.
   */
  marketSite: true,
  /**
   * market-median-1111 (app repo: server file 20261231999984_market_public_median_1111; economy audit Nov 11, coordinator
   * ruling): the Market's prices are the MEDIAN of recent trades, a pair of accounts counted once a day, and a price needs
   * at least five trades between at least three different pairs (was the average: one wash sale could set it). Turns
   * Privacy's Data Sharing sentence from "an average of its recent trades" to the median. On only once the server file is
   * live (the site goes up after it); set MARKET_MEDIAN_DAY (below) to that day.
   */
  marketMedian: true,
  /**
   * archive-holder-1110 (owner Nov 10; app repo server file 20261231997000_archive_holder_1110, mint_unique_public's
   * holder_handle / profile_url): a Unique's Archive page names its holder today, "Held by @username" linked to
   * spysocial.app/profile/<username> (pages/Profile: the way into the app's profile), or says "Held privately". The
   * server names only an adult (by birth year) whose profile is public, never a minor, an account with no birth year, a
   * guest, a banned or paused account or the test fleet. Turns on the page's holder line and Privacy's sentence in
   * "Collectibles and the public ledger". Push the site with it on only after the server file is applied (no ledger
   * function redeploy: it passes the answer through), and set ARCHIVE_HOLDERS_DAY to that day. ON Nov 11 (owner GO,
   * site first: until the server file is live the key is absent and the page keeps its old line, holderOf unknown).
   */
  archiveHolders: true,
  /**
   * archive-holder-uniques-1113 (owner Nov 13; app repo server file 20261231999975_archive_holder_uniques_1113:
   * mint_unique_public op 'uniques' gains holder_handle / profile_url on each copy, by the SAME rule as op 'unique'): the
   * Archive's list of all Uniques (archive.spysocial.app/uniques) names each card's holder too, "Held by @username" or
   * "Held privately" (site/archive-held-by-1113 reads the keys once they come). Turns on Privacy's sentences that the
   * username shows on that list as well as on the Unique's own page. Push the site with it on right after the server
   * file is applied (the ledger edge function passes the answer through, no redeploy), and set
   * ARCHIVE_HOLDERS_LIST_DAY to that day.
   */
  archiveHoldersList: true,
  /**
   * archive-origins-1119 (readiness R18b / B12; the app's Origins seal, look 43C, app c465682ae): a Season 1 copy (set
   * s1.intercepts) shows the red wax seal "(S1) ORIGINS" on its Archive card and its own page, in place of the set's
   * words (pages/archive/origins.ts, OriginsSeal). The set code already comes from mint_unique_public (no server file).
   * No Terms or Privacy text reads it, no date. Flip on Dec 6 (website commit A), before the Dec 8 genesis makes the
   * first S1 copy: node scripts/flip-switch.mjs archiveOrigins. Before any S1 copy exists it changes nothing.
   */
  archiveOrigins: false,
  /**
   * archive-item-plus-1202 (owner Wed Dec 2): an Intercepted Unique's Vault effect ("the fifth number", app
   * lib/unique/vaultEffect) on its Archive page: the gold "5" under the hue, the VAULT EFFECT certificate row with its
   * scale, and the Origin row's words about it (pages/archive/plusRules originMeans.interceptedFx). Owner approved the
   * effects (Dec 2). OFF until the app's stack-20 (ORIGIN_EFFECTS_ON=true) is published to phones; ON in the first site
   * push after that: node scripts/flip-switch.mjs archiveVaultEffect. The row also needs the origin read
   * (unique_origin_public, live after launch_watch) and shows only for an Intercepted copy.
   */
  archiveVaultEffect: true,
  /**
   * archive-beta-banner-1202 (coordinator Dec 2): the Archive's "Beta test chain" banner (pages/archive/ArchiveBits
   * BetaNotice: home, all Uniques, a Unique's page). ON until the Dec 3 reset; OFF in Thursday's post-reset site push:
   * node scripts/flip-switch.mjs archiveBetaBanner.
   */
  archiveBetaBanner: false,
  /**
   * archive-item-plus-1202 (live QA Dec 2): the Archive's Unique page asks the server for the copy's origin
   * (unique_origin_public, ARCHIVE-ORIGIN-RPC-1202) for its Origin row and fifth number. OFF until that function is live
   * (planned Fri Dec 4): before it every page logged a 404. Flip once a POST to it answers {ok:true}:
   * node scripts/flip-switch.mjs archiveOriginRead.
   */
  archiveOriginRead: false,
  /**
   * ledger-reasons-1111 (owner Nov 11; app repo server file 20261231999988_ledger_reasons_1111): when SpySocial takes a
   * minted copy away for integrity (a bot farm, cheating, a fraud refund, a glitch or duplicate, a correction of ours),
   * the ledger says so plainly: the original lines stay, a new burn line's note reads "burn:<reason> case:<ref>", and the
   * number is never used again. Turns on: a Unique's Archive page "Removed: <reason>, <date>" with its case, its
   * history line, and the item's supply as minted / removed / in circulation (src/lib/ledgerReasons.ts, ten languages);
   * the Ledger page's Supply column gains "removed". No personal data (a case number, never a player), no policy text.
   * OFF until the server file is applied (until then the answers carry no removal keys and the pages stay as they are).
   */
  ledgerReasons: true,
  /**
   * ledger-uniques-1111 (owner Nov 11, firm; app repo server file 20261231999989_ledger_uniques_1111): the public ledger
   * carries UNIQUES ONLY. Regular Intercept items, Game Night titles, the Beta Pin and Field Tester are still minted and
   * numbered, and kept in our own records exactly as before (copies, serials, trades, the transparency report), but they
   * get no ledger line. On the 1st of each month the ledger also writes a snapshot line (a 'checkpoint' whose note reads
   * snapshot:YYYY-MM;upto:N;state:<sha256>;rows:N;format:u1): the SHA-256 of every Unique's state as the ledger's own
   * lines leave it (copy, number, held / burned / retired, holder code), so a check can start there. Turns on: the Terms'
   * collectibles bullet, Privacy's Collectibles item and the ledger clauses of its Game Night, Intercepts and Trades items
   * and its retention line, Delete Account's after-deletion line, the Ledger page's opening paragraphs, the ledger page's
   * search description and the Archive's "Traded up" card (src/lib/ledgerScope.ts, ten languages). Same data, less of it
   * public: no new data, no new sharing. OFF until the server file is applied; then set LEDGER_UNIQUES_DAY (below) to
   * that day (both Last Updated dates move with it).
   */
  ledgerUniquesOnly: true,
  /**
   * drawing-minor-rooms-1111 (app repo: server file 20261231999100_drawing_minor_rooms_1111, owner Nov 11 "drawings:
   * check"): in a private room where anyone who can see the drawing is under 18 or has no birth year, drawing turns get
   * the public check (OpenAI moderation every turn, the smart check by the drawer's tier), except a drawer who declared an
   * age under 18 (an ageless drawer is checked: security review 1111 #1); the path has its own daily share of the budget
   * (#4); there the app doesn't ask AGREE first; a strike there goes to a person.
   * Turns on a paragraph in Privacy's Drawing Checks and a clause in Age. POLICY FIRST: flip it when the server file is
   * applied live, and set DRAWING_MINOR_ROOMS_DAY (below) to the push day. A server fact for every app version at once:
   * set in LIVE, never in PRIVACY_AHEAD.
   */
  drawingMinorRooms: true,
  /**
   * Member loyalty (owner Nov 11; app repo feat/member-loyalty-1111, server file member_loyalty_1111 in
   * supabase/migrations_pending, STAGED): "Member since" and the time as a member, milestone stamps at 1, 3 and 6 months,
   * 1, 2 and 3 years, then yearly. Earned by staying: the day a membership is no longer active (after the store's own
   * grace period; a gap of under a day while a renewal goes through isn't a break), the time and the stamps are gone and
   * start again from zero on a return. Lifetime counts from the first day as a member and keeps growing. Cosmetic only.
   * Other players see the time and the stamp on the player sheet (never the date or a price) unless Settings' "Show my
   * membership time" is off; never an under-13 account's. The price stays while a monthly or yearly membership renews without a break.
   * Turns on: Terms 3's Member time and price lines, Privacy's membership-period record (Purchases) and Data Sharing
   * line, and the help's member-time, price and cancel answers. Flip the day the server file is live AND the app update
   * that shows it is out; set MEMBER_LOYALTY_DAY to that day. Not a material Terms change (it adds a benefit and states
   * what the stores already do for the price): no TERMS_PUBLISHED or terms_version raise. A server + app fact: set in
   * LIVE, never in PRIVACY_AHEAD.
   */
  memberLoyalty: true,
  /**
   * export-reports-1110 (app repo nov03/export-reports-1110.md; server file 20261226710000_data_export_testers): the
   * data export (Your Rights, "A copy of your data") names the problem reports a player sent (with any practice game
   * included; problem_reports was already in it since 20261224610000) and their entry on a beta tester list (beta_testers,
   * linked or matched by the account's email), and says it leaves out the coded copies (sha256) of the emails a tester
   * gave us. Push the site with it on only after the server file is applied, and set EXPORT_TESTERS_DAY (below) to the
   * push day. A server fact for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   */
  exportTesters: true,
  /**
   * legal/coverage-1110 (app repo nov03/legal-coverage-1110.md): five facts already live, read from the server files:
   *   - Test-phase Intel (20261109110058 + sweep 20261109122429): incident I-2 "Test-phase Intel", published Nov 9; every
   *     saved account that signs in to a 2.2 build before 2026-11-13 01:30 UTC gets 50,000 unlocked Intel once, the
   *     developer's accounts what he sets; all of it taken back on Dec 7 (Window W's WK), never below 0. Terms 9 (Intel,
   *     Trades' never-tradable list), Privacy's Intel item, the transparency page's incident (word for word the DB row).
   *   - Beta testers' list (20261109233158 + 20261110043032): beta_testers (name, Discord name, phone platform, sha256 of
   *     each email given, the account link), owner-only, deleted on Nov 19 (20261228100000_beta_testers_wipe_1119, GO
   *     CLEANUP). Privacy's Test Versions item and Data Retention.
   *   - How to Play progress and practice grades (tutorial_progress, record_tutorial_step's best letter; the Play Online
   *     gate 20261030223654 + pass_c 20261031005753, switch app_config play_online_gate) and the owner's per-game "mark
   *     complete" (play_online_gate_skips, mod_actions practice_marked). Privacy's Practice Games item, deletedSummary,
   *     Terms 5 ("may": true with the gate off or on).
   *   - The Arcade (arcade_scores 20261201995000, arcade_secrets 20261201997000): best score, runs and times for Night
   *     Glide, Safecracker and Rooftop Run, outside games too; the secret titles and Player Two (bound). Privacy's
   *     Mini-Game item, Terms 9's never-tradable list.
   *   - Paper Trail (spy_rules 20261101153018): get_paper_trail answers watchers too, so a watcher can see how a caught
   *     spy voted once their role is public. Privacy's Data Sharing (the watcher sentence).
   * Not a material change (no new duty or penalty): no TERMS_PUBLISHED or terms_version raise. Set COVERAGE_1110_DAY
   * (below) to the push day. Off only if the site must go back to the text before it.
   */
  coverage1110: true,
  /**
   * The launch email to the 2.2 testers (app repo nov03/launch-comms: testers.sql + send_launch.py, "M1"; store-privacy-1108):
   * on launch day, one email through Resend to the account email of each saved account on beta_testers_2_2, adults only by
   * birth year, none under a running ban, saying 2.2 is out and what the account got for testing; "Reply stop and we won't send
   * you news like this again" (stop.txt, honoured within 10 business days). Turns on: a Test Versions sentence, a How We Use
   * line, Legitimate Interests and Resend's item. NOT LIVE: flip it (and set PRIVACY_LAST_UPDATED's entry to that day) when the
   * site goes up just before the send, never after. The store forms declare the matching purpose (Apple: Email Address,
   * Developer's Advertising or Marketing; Google: Email address, Developer communications). A website fact: set in LIVE.
   */
  launchTesterMail: false,
  /**
   * News email to account holders (app repo .claude/handoff/scratchpad/launch-1208/EMAIL-UNSUB-1209.md, WINBACK-EMAIL-1209.md,
   * ONIGHT-EMAIL-1209.md and PRIVACY-NEWS-EMAIL-1209.md): now and then an email of news about SpySocial (a Game Night or another
   * big event), through Resend, to the address on a saved account (never to accounts known to be under 18, or under a ban).
   * Opt-out as it is TODAY: reply "stop", the mail's mailto List-Unsubscribe header (the email app's unsubscribe option), or
   * Discord; the sender's stop list (COMMS/email/stop.txt) keeps the address. The one-click link and the hashed stop table
   * (email-stop, email_news_stop) are NOT live: when they go live, add them to the sentence (branch
   * privacy-news-email-1209-unsub-link has the /unsubscribe rewrite). Turns on: an Account Information sentence, a How We Use
   * line, Legitimate Interests and Resend's item. Live since NEWS_MAIL_DAY. A website fact: set in LIVE.
   */
  newsMail: true,
  /**
   * Reputation (app repo feat/reputation-1110, server file 20261231970000_reputation_1110, STAGED; spec
   * .claude/handoff/scratchpad/reputation-1110/SPEC.md in the app repo): every account has a reputation (Excellent,
   * Good, Poor, At Risk or Banned) worked out on the server from what it already keeps (account age, level and games;
   * warnings, mutes, pauses and bans; reports and whether they led to action; drawing check results; Play Online
   * penalties) plus ONE new record: a per-account daily count of the messages the chat filter stopped and their kind
   * (blocked word, link, zero-tolerance word), never the message, kept 90 days. The player sees only the tier
   * (Settings); the owner sees the score and its reasons, a moderator the tier and its reasons through a case. It sets
   * how often a player's drawings get the smart check, and Banned (by the record, or set by the owner with a note)
   * keeps them out of Play Online, public rooms, game nights, trading, gifts and the Black Market, and private rooms
   * unless the owner's switch opens them; they still sign in. Older notes fade to nothing over 90 days. Turns on:
   * Privacy's Safety Information (two sentences) and a Terms 13 paragraph. Not a material change (Terms 13 already says
   * we may limit what you can do; this names how): no TERMS_PUBLISHED or terms_version raise; LEGAL_LAST_UPDATED and
   * PRIVACY_LAST_UPDATED move to REPUTATION_DAY (below). A server switch for every app version at once: set in LIVE,
   * never in PRIVACY_AHEAD, the day the server file is applied live (apply slot 14, after Beta 2), with REPUTATION_DAY
   * set to that day. Off only if the file is rolled back.
   */
  reputation: true,
  /**
   * reputation-export-1113 (app repo server file 20261231999961_reputation_export_1113): a data export carries the
   * reputation tier, its reason and history and the chat filter counts, never the score, its points, the watched flag
   * or a pin's notes. Privacy > A copy of your data says so. Flip on the day the server file is applied (it needs
   * 20261231970000_reputation_1110 and 20261231800000_data_export_gaps first; with or after LIVE.reputation), and set
   * REPUTATION_EXPORT_DAY to that day. A server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  reputationExport: true,
  /**
   * AU22 (Decided for you, To-Do; site-full-1106): the Beta 2 page and the help center's beta rewards answer come off
   * the site before the store reviews start (Google Mon Nov 16, Apple Wed Nov 18). true: /beta goes to the home page and
   * leaves the sitemap and search, the footer link goes, and help hides #tester-rewards until LIVE.launchSite, whose
   * words ("they were added at the 2.2 launch") bring it back for the testers who got them. Terms and Privacy keep what
   * they say about Beta 2's test and its data: those stay true whatever this says. A website fact: set in LIVE only.
   * Push Sun Nov 15 (branch site/nov15-beta2-off).
   */
  beta2Off: true,
  /**
   * App versions before 2.2 still connect: they had a profile photo (added until 2026-10-20: photosPrivate), and
   * Account is the icon at the bottom right of their home screen. (They have no chat and never call MyMemory.)
   */
  oldAppsInUse: false,
  /**
   * economy-values-1110, ladder L (app repo nov03/economy-values-1110.md; server 20261225200000_economy_values): what an
   * item shreds for, which is also its lowest Black Market price, from 5 / 15 / 40 / 100 / 250 / 600 to 40 / 100 / 250 /
   * 650 / 1,800 / 5,000 Intel (Common to Legendary; a Unique's lowest price follows its Legendary). Turns on its row in
   * Transparency's rule changes. Live on the server since 20261111040938 (Nov 11 04:09 UTC = November 10 in New York).
   */
  economyValuesL: true,
  /**
   * rarefinds-offers-1111 (owner Nov 11: Rare Finds offers work like CSFloat's; app repo server file
   * 20261231999981_rarefinds_offers_1111, app branch feat/rarefinds-offers-1111): the seller picks how far below the price
   * buyers may offer (Off, 5, 10 or 15%); accept, decline or counter (a counter holds no Intel: the buyer pays on accepting
   * it, as Buy Now; the buyer buys at it, declines it or counters back); a Decline raises that listing's lowest offer for
   * everyone (the declined offer + 1% of the price); an offer ends after 24 hours (its Intel back) and can be taken back
   * only after 30 minutes; an account whose offers are declined again and again, with almost none accepted, can't make
   * offers for up to 3 days. The numbers are the server's defaults (app_config.market offer_* keys, none written): if the
   * owner changes one, change the pages too. Name no spam threshold on a page (only the "up to 3 days").
   * Turns on: Terms 9's Black Market bullets (Rare Finds, what is held, taking an offer back), Privacy's Black Market item
   * (an offer's end, counters, the Decline's minimum, the spam count) and the help center's Rare Finds offers answer.
   * OFF until the server file is applied; then push the site with it on and set RAREFINDS_OFFERS_DAY (below) to that day
   * (both Last Updated dates move with it). Not a material change (no new duty or penalty beyond the market's own
   * rules): no TERMS_PUBLISHED or terms_version raise. A server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  rarefindsOffers: true,
  /**
   * rarefinds-offer-push-1111 (app repo server file 20261231999979_rarefinds_offer_push_1111, applied after
   * 20261231999981, with the social-push function that words it): a Rare Finds buyer gets a push when the seller counters
   * their offer, and when their offer is declined or ends (Black Market switch; no item, price or name). Turns on its
   * clause in Privacy's Social Notifications and the help center's line. OFF until that file is applied; it shares
   * RAREFINDS_OFFERS_DAY (if it goes later, move that day to its push day).
   */
  rarefindsOfferPush: true,
  /**
   * unconfirmed-signups-1111 (owner Nov 11; app repo server file 20261231999800_unconfirmed_cleanup_1111): an email
   * sign-up that is never confirmed is deleted about 24 hours after the last confirmation email (the nightly
   * unconfirmed-accounts-sweep, 04:53 UTC, switched on by that file; it takes only sign-ups that never signed in or did
   * anything). Turns on its sentence in Privacy's Data Retention. Push the site with it on the day the server file is
   * applied, and set UNCONFIRMED_SIGNUPS_DAY to that day. OFF in legal-integration-1111 (Nov 11): the branch had it on,
   * but 20261231999800 is STAGED, NOT APPLIED (live schema_migrations has no unconfirmed_cleanup row; the nightly job is
   * still paused), so "is deleted about 24 hours after" would be untrue today.
   */
  unconfirmedSignups: true,
  /**
   * mod-cover-1111, the cover hold (owner Nov 11; app repo server file 20261231998700_mod_cover_1111, app feat/mod-cover-1111):
   * a child-safety, grooming, sexual-with-a-minor or self-harm case the developer hasn't opened for 15 minutes shows every
   * community moderator a stripped card (why it was reported, the reported player's own messages as text, the room or party,
   * that player's username and public name only when their birth year shows an adult; never who reported, a reporter's note,
   * a minor's details or a drawing), from which they may pause the reported account 24 h, remove it from that room or party,
   * or hide its messages; each step is logged on the case and the developer can undo it; only he decides the case or reports
   * it (NCMEC). Moderators' phones get a push for such a card (report-alert v37): "Safety case needs a hold", nothing about
   * the case. Turns on Privacy's community-moderator sentence and its push line, Terms 8's Community moderators line and
   * Child Safety's response item. Push the site with it on only after the server file is applied, and set MOD_COVER_HOLD_DAY to that day.
   * A server fact for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   */
  modCoverHold: true,
  /**
   * friday-flips-1111 (Nov 11): legal-integration-1111's tester-gift wording was unswitched (it read LIVE.testerIntercepts,
   * a string that is always set). This switch holds it until app server tester_gift_game_1111 is applied (run sheet step
   * 19, Friday Nov 13): Terms 9's thank-you sentence (the counted-game condition and whether its Intercepts trade), the
   * /beta page's lede and its two reward lists, and Help's "Where are my beta tester rewards?" (10 languages). Off: the
   * words live before (one list: the Beta Pin, both titles, 10 Intercepts of each tier, 1 month). Flip it with
   * TESTER_GIFT_GAME_DAY set to the apply day; LIVE.testerIntercepts stays 'bound'.
   */
  testerGiftGame: true,
  /**
   * friday-flips-1111 (Nov 11): legal-integration-1111's CSEA line (coordinator ruling Nov 11, legal audit 1111: we report
   * to NCMEC only, "as US law requires; NCMEC passes it to the police in the country it concerns", instead of "NCMEC and
   * other authorities as the law requires") was unswitched. Held here so the merge changes nothing visible: Terms 7, Child
   * Safety's opening section and the contacts table on Child Safety and Safety (10 languages). No server side. ON since
   * November 11, 2026 (coordinator: the owner's settled rule, NCMEC only); its chain lines sit under Friday's group.
   */
  ncmecOnly: true,
  /**
   * friday-allon-read-1112 (Nov 12): update 61 of the app (the u61 OTA, due by Sun Nov 15) is on players' phones. The
   * Friday server batch (Nov 13) goes live while phones still run 60.7, and several Friday texts describe screens only u61
   * has. This holds those lines: Terms 9's Rare Finds counters (60.7 sellers only accept or decline) and Terms 13's
   * "shown in Settings"; Privacy's "You see your tier in Settings" and the moderators' view of the tier; Help's Rare Finds
   * discount choices (5, 10 or 15%: 60.7 has one Allow Offers switch) and counters (10 languages). Off: the same answers
   * without those lines. LIVE.memberLoyalty and LIVE.modCoverHold describe u61 screens throughout (Member since, the
   * stamps, Show my membership time, Cancel Membership's facts screen; the moderators' Safety holds): flip them WITH this
   * one, not on Friday. Their chain lines sit with this one's, above Friday's group. Flip: node scripts/flip-switch.mjs
   * appU61 --day "<the day u61 ships, ET>" (and memberLoyalty, modCoverHold with the same day).
   */
  appU61: true,
  /**
   * legal-1113 (audit AUDIT-RR-u62.md items 2 and 4), on since November 13, 2026. Text only, true of the live app: the
   * Safety page's "No direct messages" (noDmsSocial, 10 languages), Child Safety's friends-and-parties item and the UK
   * Online Safety section name the spies' chat (one game only, filtered, grooming-checked, reportable); Terms 6 says
   * other players may record what you share, as well as take screenshots. Not a material change (no new duty or
   * penalty): LEGAL_LAST_UPDATED moves to SPY_CHAT_DISCLOSED_DAY, no TERMS_PUBLISHED or terms_version. The texts aren't
   * behind the switch; it only carries the date in the chain.
   */
  spyChatDisclosed: true,
  /**
   * privacy-practice-results-1112 (app repo server file practice_results_1111, Friday run sheet step 47; then
   * spy_chat_intro_backfill_1112, commit 614a73f82, right after Friday's batch): the server keeps the result of each finished
   * practice game (game, role, 4 or 8 seats, grade, score, won, when) for best grades on every device and the Practice Ace
   * title (an A in every game, role and table size), and How to Play progress includes whether the spies' chat note was
   * seen; players who played an 8+ game before the note existed are marked as having seen it from their game history.
   * Turns on the new first sentences of Privacy's Practice Games item (under LIVE.coverage1110). English only (the Privacy
   * Policy has no other languages). Not a Terms change. A server switch: set in LIVE, never in PRIVACY_AHEAD. Flip it the
   * day step 47 is applied (node scripts/flip-switch.mjs practiceResults --day "<apply day>"); the backfill sentence is
   * true once spy_chat_intro_backfill_1112 runs, right after Friday's batch.
   */
  practiceResults: true,
  /**
   * legal-coverage-1114 (app repo server file 20261231999954_integrity_hold_reputation_1114, STAGED Nov 14, runsheet
   * row 25): while an integrity (fair-play) hold is active, _reputation_refresh caps the stored tier at Good, never
   * lets the score rise, and sets watched (drawings sampled at the risky rate); on release the next refresh computes as
   * if there had been no hold. Turns on one clause and one sentence in Privacy's reputation paragraph (Privacy's
   * "uses nothing else" is no longer true once the file is live) and one sentence in Terms 13. Not a material change
   * (Terms 13 already says the record limits what you can do; this names one input): no TERMS_PUBLISHED or
   * terms_version. A server switch: set in LIVE, never in PRIVACY_AHEAD. Flip the day row 25 is applied
   * (node scripts/flip-switch.mjs reputationHoldCap --day "<apply day>"). Off only if the file is rolled back.
   */
  reputationHoldCap: true,
  /**
   * legal-coverage-1114 (app repo server file 20261127179500_trade_watch_evidence, STAGED, runsheet row 24 TWE, with the
   * secfix-1114 TRUNCATE guard): every Trade Watch flag with a case or signal adult_minor is copied, with its trade, items,
   * Intercepts, Intel lines and events, to public.trade_watch_evidence (server only, no client access, owner functions
   * only), kept until the later of 1 year and 1 year after the case's NCMEC report; a trigger refuses deletes before
   * then; Window W re-copies before the Dec 7 wipe (WE1 / WE2), so the copy outlives the reset and account deletion.
   * NOTHING DELETES IT AFTER keep_until today: the Privacy wording promises a delete once no case, report or legal
   * request needs it, so the owner (or a later purge job) must honour that. Turns on a Trades sentence and a retention
   * sentence in Privacy. Flip the day row 24 is applied (flip-switch.mjs tradeWatchEvidence --day "<apply day>").
   */
  tradeWatchEvidence: true,
  /**
   * legal-coverage-1114 (app repo server file 20261231999957_trade_minor_safety_1114, STAGED Nov 14, runsheet row 21):
   * an adult/minor trade lopsided in EITHER direction (or the pair's 3rd trade in 30 days) opens a system case with
   * child_safety = true: the safety push to the developer, triage rank 0, child-safety evidence retention. Nothing
   * blocks, reverses or slows a trade. Turns on one sentence in Privacy's Safety Information (trading) and one on the
   * Child Safety page's Trading bullet. Not a Terms change; LEGAL_LAST_UPDATED moves for Child Safety. Flip the day row
   * 21 is applied (flip-switch.mjs tradeMinorSafety --day "<apply day>").
   */
  tradeMinorSafety: true,
  /**
   * legal-coverage-1114: the practice bots are played by the app on the device and make no AI call (no client code
   * calls practice_rate or OpenAI; LIVE.practiceAi stays off). Turns on one sentence in Privacy's Practice Games item,
   * shown only while practiceAi is off. True of every shipped build today: flip at the next site publish with
   * --day "<publish day>". Off again if practiceAi (or any AI call from practice) goes live.
   */
  practiceNoAi: false,
  /**
   * legal-practice-1120: each Practice Game a member starts leaves one short-lived row (app server
   * 20261119123927_practice_start_id_1119, live Nov 19: practice_starts = game, role, seats, start time, whether a result
   * used it), cleared after 15 days; a finished game's result carries that start's id. Privacy's Practice Games item said
   * "nothing about the game itself" kept at start; this makes it true. Not a new duty (no in-app notice): only
   * PRIVACY_LAST_UPDATED moves (PRACTICE_START_DAY). Off if practice_starts is dropped.
   */
  practiceStarts1120: true,
  /**
   * dexp-1114 (app repo server file 20261231999943_data_export_policy_1114, LIVE Nov 14 as 20261114185411; _data_export
   * prosrc d6226809; PLAN B16): the data export leaves out whether another player was under 18 or had not told us their
   * age (trades.minor_rules and the settle step's copy, party_messages.minor_present, a sent report's urgency fields) and
   * the December 7, 2026 reset's server-only copies (mint_beta_archive, launch_locks_archive). Turns on the B16 wording in
   * Your Rights' "A copy of your data". A server fact for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   * Off again only if 999943 is rolled back.
   */
  exportOthersAge: true,
  /**
   * photosens-u62 (legal-1113 AUDIT-RR-u62.md item 3): update 62 of the app (int/rr-u62) brings the online role reveal
   * (B Spotlight): the room goes dark, a lamp's beam sweeps, one flicker, the spotlight slams on with a soft bloom, a red
   * neon rim strikes on, with sound and Heavy haptics. Built to at most two flash pairs in any second, nothing strobes
   * (WCAG 2.3.1; rrA11yCardU62.test.tsx counts them); under the system's Reduce Motion (prefers-reduced-motion on web,
   * read at launch by the kit's useReducedMotion) revealRunFor plays a 150 ms cross-fade, no cinematic. Turns on Terms
   * 4's "Flashing light" paragraph. Not a material change (a notice, no new duty): no TERMS_PUBLISHED or terms_version;
   * LEGAL_LAST_UPDATED moves (below). Flip the hour app_config role_reveal_online goes to 'everyone' (Beta 3, Tue Nov 24),
   * never on the preview OTA alone: node scripts/flip-switch.mjs appU62 --day "November 24, 2026". Off again if the
   * reveal goes back to 'off' or 'owner_testers' (flip-switch.mjs appU62 --undo).
   * legal-coverage-1116: it also names the spies' chat as the app does from update 62, "Spy Channel" (the reveal card's
   * button, lib/glossary/roleReveal1113.ts): Privacy's Chat Messages item and Terms 6's "your content". Same chat, same
   * table, same retention; only the name. So it moves PRIVACY_LAST_UPDATED too.
   */
  appU62: true,
  /**
   * legal-cov2-1114 (app repo server files live Sat Nov 14: 20261231999944 drawing_minor_room_strike, 999942
   * drawing_minor_prior, 999936 child_safety_review_fixes, 999931 minor_join_drawing_checks, 999940
   * minor_history_withhold v2, 999941 cover_hold_followups, 999937 minor_guards). Text true of the live server today:
   * Privacy's Drawing Checks (in a private room a minor can see: a sexual drawing comes off at once, a person decides the
   * rest; a minor's lines are left out of the grey context and such turns go to a person; turns drawn before a minor
   * arrived are checked when they arrive), Data Retention (a child-safety case's drawings kept at least 1 year), Age
   * (earlier lines that would be refused now are hidden while a minor is there), the reputation paragraph (a
   * moderator's safety hold takes nothing off until upheld; the held player's drawings get the detailed check), Accounts
   * We Set Up for Creators (only a certainly adult account is set up: no birth year waits, under 18 never); Terms 8's
   * private-room drawing line; Child Safety's chat-filter and drawing-check bullets; the Community Rules' drawings
   * paragraph (breaking.drawings(minorRooms), 10 languages). Not a material Terms change (it
   * names a removal the Community Rules already allow): no TERMS_PUBLISHED or terms_version. Off only if those files
   * are rolled back. A server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  safetyFacts1114: true,
  /**
   * legal-cov2-1114, STAGED OFF: app repo server file 20261231999925_mod_guard_1114 (NEXT-BATCH row 23, not applied).
   * The moderators' read log (mod_reads: each open of a case, a player's record, a safety-hold card or the pack list;
   * deleted after 1 year by mod-reads-prune), the burst guard (past 20 sanctions in 10 minutes or 40 in an hour a
   * moderator's writes pause until the owner resumes them; owner_mod_undo_since) and the pack recusal (a friend's or
   * another moderator's pack). Turns on one passage in Privacy's community-moderator paragraph. Flip the day row 23 is
   * applied: node scripts/flip-switch.mjs modGuard --day "<apply day>". Off again if 999925 is rolled back.
   */
  modGuard: true,
  /**
   * legal-cov2-1114, STAGED OFF: app repo server file 20261231999938_reset_archive_forget_1114 (NEXT-BATCH row AG, not
   * applied; must be live before Window W, Mon Dec 7). Deleting an account forgets it in the reset's server-only copies
   * (its own rows deleted, its id taken out of the rest; trade_watch_evidence untouched). Turns on one bullet in
   * AfterDeletion (Privacy and Delete Account). Flip the day the file is applied: node scripts/flip-switch.mjs
   * resetArchiveForget --day "<apply day>". IF IT IS NOT LIVE BY DEC 7: publish dexp-1114/POLICY-DRAFT.md D2 instead
   * (the reset copies would keep a deleted account's rows, and "we delete your account's secret" would be untrue).
   */
  resetArchiveForget: true,
  /**
   * guest-delete-1114: Privacy says a guest deletes their account with Settings > Delete Account (the app's guest row,
   * which signs out and deletes), not "by signing out"; the deletion lists name the sign-up network code (30 days) and
   * the rate-limit notes (24 hours to 2 days). Wording only; on since the site went up with it.
   */
  guestDeleteWording1114: true,
  /**
   * legal-1115, STAGED OFF: app repo server file 20261231999909_reputation_ban_market_1115 (NEXT-BATCH row 35, not
   * applied; trade-e2e-1115 R01). When an account's reputation becomes Banned, a trigger (reputation_market_close) closes
   * its open Black Market offers and listings at once (_market_close_paused 'reputation_banned'), and _market_held treats
   * Banned as a lock, so nothing of it fills while Banned; nothing reopens when the tier recovers or is lifted. Turns on
   * the Banned reputation in Terms 9's lock bullet (what closes your offers and listings) and in Privacy's Black Market
   * item (the same list). Not a material change (Terms 13 already says a Banned reputation can't use the Black Market):
   * no TERMS_PUBLISHED or terms_version. A server switch: set in LIVE, never in PRIVACY_AHEAD. Flip the day row 35 is
   * applied: node scripts/flip-switch.mjs reputationBanMarket --day "<apply day>". Off again if 999909 is rolled back.
   */
  reputationBanMarket: true,
  /**
   * legal-1115: what the website itself keeps in the visitor's browser, true of www today (public/lang.js, public/theme.js,
   * src/i18n wear(), src/theme/mode.ts, src/lib/lazyPage.ts, src/lib/appLink.ts): the language from ?lang=, then the
   * stored choice (localStorage ss-lang), then navigator.languages; the light / dark choice (ss-theme, only once the
   * visitor flips the switch); per-tab sessionStorage notes (ss-app-tried:<path>, ss-chunk-reload). Nothing of it is sent
   * to our servers. Privacy's Your Browser said only what the browser version of the game keeps. Text only: on since the
   * site goes up with it (SITE_STORAGE_1115_DAY). Not a Terms change.
   */
  siteStorage1115: true,
  /**
   * privacy-anchors-1115, ON since November 18, 2026 (audit-live-1118: 999902 LIVE Nov 17, row 44; the Settings row is in 62.15, on phones Nov 18;
   * dated the publish day): withdrawing the drawing check's agreement. ON only once BOTH (1) app server file
   * 20261231999902_sketch_consent_withdraw_1115 is applied on live (it adds withdraw_drawing_check_consent and a
   * withdrawn_at column on drawing_check_consents: a withdrawal marks the account's record withdrawn, and the server then
   * treats the account as not agreed) AND (2) the app update u62.12 with the Settings > Privacy & Safety > Drawing Checks
   * row and its Withdraw (app repo branch fix/consent-withdraw-1115) is on players' phones; the app asks again on the next
   * Spy Sketch search. Turns on, in Privacy's Drawing Checks item (after the sketchConsentRecord passage), where to
   * withdraw and what happens after, and in Data Retention, the record sentence naming the version, the time and the
   * withdrawal. Privacy only (Your Rights already says consent can be withdrawn; drawing checks rest on legitimate
   * interests): no Terms change, so no LEGAL_LAST_UPDATED. Flip: node scripts/flip-switch.mjs drawingCheckWithdraw --day
   * "<the day both hold>" (sets this true and DRAWING_CHECK_WITHDRAW_DAY, which moves PRIVACY_LAST_UPDATED). A server and
   * app fact: set in LIVE, never in PRIVACY_AHEAD. Off again if 999902 is rolled back or u62.12 is pulled.
   */
  drawingCheckWithdraw: true,
  /**
   * legal-1116, ON: Privacy's Test Versions said the PayPal address is deleted "once it's sent", one tester at a time. What
   * happens (app repo .claude/handoff/scratchpad/beta2/WIPE-1119.md): the address is in the survey's Google Form responses,
   * which are deleted all at once after the test's thank-yous are sent (Beta 2's on November 19, 2026, with the owner's
   * "paid"); an unclaimed payment's one line is kept until it's resolved. Says that: deleted once the test's thank-yous
   * are sent, with the rest of the survey. Privacy only; PAYPAL_TIMING_1116_DAY moves PRIVACY_LAST_UPDATED. A website fact:
   * set in LIVE, never in PRIVACY_AHEAD.
   */
  payPalTiming1116: true,
  /**
   * legal-1116, STAGED OFF (owner undecided, Nov 16): Beta 3's thank-yous through Tremendous (Tremendous, Inc.) instead of
   * PayPal (app repo .claude/handoff/scratchpad/beta3/payouts/PAYOUT-OPTIONS-1116.md): we upload each paid tester's name
   * (sign-up name, else @username), the email address they gave for the thank-you (the survey's "PayPal email"), the
   * amount and our own reference; Tremendous emails a claim link and the tester picks PayPal, a local wallet such as GCash,
   * a gift card or another option. Turns on, in Privacy's Test Versions item, Tremendous in place of PayPal (Beta 2's
   * PayPal sentence kept in the past tense) and the bonus through Tremendous, and adds Tremendous to the providers'
   * paragraph. Flip ONLY if the owner picks Tremendous and its first order is approved, BEFORE the Beta 3 thank-you file is
   * uploaded (Sat Nov 28): node scripts/flip-switch.mjs playtestTremendous --day "<publish day>". If PayPal stays (the
   * fallback), leave it off. A website fact: set in LIVE, never in PRIVACY_AHEAD.
   */
  playtestTremendous: false,
  /**
   * legal-1116, STAGED OFF: app repo server file 20261231999888_no_repeat_drop_1115 v2 (NEXT-BATCH row 54, Tue Nov 17
   * 09:00 batch; owner Nov 15 "as kosher as possible"): Intercepts and trade-ups give every item of the rarity the same
   * chance whatever the player owns (crate_rarities.no_repeat off for Mythic and Legendary; _crate_trade_rules
   * prefer_unowned false). Terms 9's trade-up sentence said "1 random item of the next rarity (one you don't have yet,
   * while there is one)": with it on, "1 random item of the next rarity, whatever you already own", and the Intercepts
   * bullet adds "Which item of a rarity you get never depends on what you already own." Not a material change (the odds the app shows decide, as for uniquesRarer): no
   * TERMS_PUBLISHED or terms_version; LEGAL_LAST_UPDATED moves to SAME_ODDS_DAY. Flip the day row 54 is applied: node
   * scripts/flip-switch.mjs sameOdds --day "<apply day>". Off again if 999888 is rolled back. A server switch: set in
   * LIVE, never in PRIVACY_AHEAD.
   */
  sameOdds: true,
  /**
   * legal-coverage-1116, ON (true today; app repo .claude/handoff/scratchpad/legal-1116/COVERAGE.md):
   * - Privacy, Reminders and Notifications: the developer's alerts (integrity_alerts, pushed with their body through
   *   report-alert by _integrity_alert_claim) said only "one about trades can name the account". Live alerts also name an
   *   account or room: the fair-play hold page (hold_new_page 20261209989000: "as many whole names as fit"), the drawing
   *   check's daily share page (abuse_followups_1114, live Nov 15: the top drawer and room, ID prefix). Now: some alerts
   *   can name the account or room they're about.
   * - Privacy, Data Sharing (community moderators): what a moderator sees left out two things the page says elsewhere:
   *   the reported player's reputation tier and its main reasons (Safety Information, appU61) and the Mod Console's
   *   translation of a report (Translations, modTranslate1106).
   * - Privacy, Vercel: it also hosts the Archive and Market pages, and its firewall (live on www: 403
   *   x-vercel-mitigated: challenge, websec-1115 / web-smoke-1115) can make a browser pass an automatic check and then
   *   sets a short-lived cookie; we use no Vercel analytics (no @vercel/analytics or speed-insights in either site). Your
   *   Browser's "It uses no cookies" (the browser version) becomes "The game itself uses no cookies (Vercel's security
   *   check can set one ...)".
   * - Terms 4, Fair play: the only computer-controlled players are ours (the practice game's agents, played on the device,
   *   and the developer's AI players, always tagged AI: Privacy's AI Players item, LIVE.spybots); Terms 7 forbids
   *   players' bots. A notice, not a new duty: not material, no TERMS_PUBLISHED or terms_version.
   * COVERAGE_1116_DAY moves LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED (re-date to the publish day with
   * node scripts/flip-switch.mjs coverage1116 --day "<publish day>"). A website fact: set in LIVE, never in PRIVACY_AHEAD.
   */
  coverage1116: true,
  /**
   * legal-coverage-1116, ON since November 18, 2026 (rows 62 and 68 LIVE Nov 18, audit-live-1118): app repo server files 20261231999875_heavy_reads_1116 (NEXT-BATCH row 62) and
   * 20261231999863_heavy_reads_1116b (row 68, after 62 and 24): Home / Locker / pack catalogue / avatar / titles reads and
   * the Black Market's tradables / top movers / Uniques / trade-up previews share one per-account count in rate_hits
   * (bucket heavy_read_m, 60 a minute by default, pruned after 2 days like every rate note); over it the read is refused and
   * the owner gets ONE LOAD alert a day (integrity_alerts P2) naming the first account refused. Turns on, in Privacy's Rate
   * Limits item, those reads in the list of noted actions and the one alert a day. Privacy only. Flip the day row 62 is
   * applied live: node scripts/flip-switch.mjs heavyReads --day "<apply day>". Off again if 999875 is rolled back. A
   * server switch: set in LIVE, never in PRIVACY_AHEAD.
   */
  heavyReads: true,
  /**
   * legal-coverage-1116, ON since November 18, 2026 (row 63 LIVE Nov 18, audit-live-1118): app repo server file 20261231999873_community_search_shown_language_1116 (NEXT-BATCH
   * row 63): search_community_packs also matches the pack's title, description and theme as translated into the
   * searcher's language (today: the pack's own title and description, and the creator's username). Turns on Privacy's
   * Community Packs search sentence. Privacy only. Flip the day row 63 is applied: node scripts/flip-switch.mjs
   * communitySearchShown --day "<apply day>". Off again if 999873 is rolled back. A server switch: set in LIVE, never in
   * PRIVACY_AHEAD.
   */
  communitySearchShown: true,
  /**
   * No Pack Pass, 2026-11-17 (no-pack-pass-1117, after the app's fix/no-pack-pass-1117 c0f1ce3eb): we sell only
   * memberships, so the old product name "Pack Pass" (and "pass" for the renewing plans) is gone from every page. Terms 3
   * and the short Terms, Privacy's Purchases item, the Game Night rules, the help and the site's purchase lines say
   * Agent (the Monthly Membership), Elite (the Yearly Membership) and Spymaster (Lifetime), and "a monthly or yearly
   * membership" where they meant a pass; fr "formule", pt-BR "plano" ("abonnement" / "assinatura" not used), the other
   * languages their membership word. A naming change only: no product, price, renewal or cancel rule changes, no duty is
   * added, so no TERMS_PUBLISHED or terms_version raise. Dates: NO_PACK_PASS_1117_DAY in LEGAL_LAST_UPDATED and
   * PRIVACY_LAST_UPDATED (re-date to the publish day with node scripts/flip-switch.mjs noPackPass1117 --day "<publish day>").
   * A website fact: set in LIVE, never in PRIVACY_AHEAD.
   */
  noPackPass1117: true,
  /**
   * Intel to 0 at launch (intel-zero-1117; the owner's reset answer D1 = zero, Tue Nov 17, 2026): right before 2.2 opens
   * to everyone, every account's Intel goes to 0, including the Intel earned by playing a test version (games, daily
   * rewards, streaks); streaks start again from day 0 and streak milestones can be earned again; unclaimed daily rewards
   * from before then pay no Intel. Game Night Intel is not part of it: each player gets back all the Game Night Intel they
   * earned (app server: B1 20261201958100_prelaunch_intel_zero at 09:50 ET Dec 8 under its own incident "Launch fresh
   * start"; GNIR 20261201958400_gamenight_intel_reset v3 at 00:10 ET Dec 7). Terms 9's Intel item gains the sentence;
   * Terms 9's test-phase item no longer says everyone keeps the Intel they earned. The owner asked for this Terms line
   * BEFORE Dec 7: flip it any day before then, once economy_reset_decisions holds D1 = zero on live
   * (RUNBOOK_reset_answers_1117.sql), never after B1 has run. Not a new duty or penalty on any player and it concerns
   * the test version's balances only, so no TERMS_PUBLISHED or terms_version raise; INTEL_ZERO_1117_DAY in
   * LEGAL_LAST_UPDATED (re-date to the publish day with node scripts/flip-switch.mjs intelZero1117 --day "<publish day>").
   * A website fact: set in LIVE, never in PRIVACY_AHEAD. Staged OFF (not pushed; publish on the coordinator's go).
   * legal-coverage-1119: owner answered D1 = zero on Nov 17 (app repo c7ba03113, RUNBOOK_reset_answers_1117, not yet run on
   * live). The same flip now also turns off Terms 9's I-1 line "so does the Intel you got from games... stay" (it
   * contradicted this text) and turns on one sentence in Privacy's Intel item; INTEL_ZERO_1117_DAY moves PRIVACY_LAST_UPDATED too.
   */
  intelZero1117: true,
  /**
   * legal-gn-1117: Play Online's gate is passing a game's TUTORIAL (How to Play's Step 1; app update 61 on: Practice is the
   * only tutorial, the Practice Games aren't needed), never "a grade of C or better" in a practice game: Terms 5's line and
   * Privacy's Practice Games item said C (the pass line is the app's, D or better since update 61; the server's moves with
   * 20261231999908_play_gate_pass_d_1115, so the pages name no grade). True today, whatever the gate switch says ("may").
   * The text is unconditional; this switch only carries TUTORIAL_GATE_1117_DAY in LEGAL_LAST_UPDATED and
   * PRIVACY_LAST_UPDATED (re-date to the publish day with node scripts/flip-switch.mjs tutorialGate1117 --day "<publish
   * day>"). A correction, no new duty: no TERMS_PUBLISHED or terms_version raise. A website fact: set in LIVE.
   */
  tutorialGate1117: true,
  /**
   * legal-coverage-1119, STAGED OFF: automatic beta-tester onboarding (app repo feat/tester-onboarding-1117: Edge Function
   * tester-onboard, NOT deployed; its database file 20261231999830_tester_onboard_1117 is live with app_config
   * tester_onboard {"enabled": false}). A sign-up (the Google Form's verified address, or our Discord's /beta-code) is kept
   * in tester_signups (email, its inbox key, name, platform, Google Play email, Discord name as typed, the Discord user id
   * only from a Discord-signed /beta-code with the one-time code we mail, the steps done) until the cohort's delete_after
   * (Beta 3: December 1, 2026); refused sign-ups (not 18+, no consent, an account under 18) are never stored. iPhone: App
   * Store Connect POST /v1/betaTesters (email + first name) to the external TestFlight group, Apple mails the invite.
   * Android: Cloud Identity adds the Google Play email to the Google Group that is the Play testers' list. Browser: the
   * email on web_beta_access. Discord: the tester role. Mail through Resend. Turns on one passage in Privacy's Test
   * Versions item. Flip the hour the function goes live (TESTER_ONBOARD_LIVE=1 and app_config tester_onboard enabled):
   * node scripts/flip-switch.mjs testerOnboard --day "<that day>". POLICY FIRST: publish before the first live sign-up.
   * A server fact: set in LIVE, never in PRIVACY_AHEAD. No Terms or Rules text reads it.
   */
  testerOnboard: false,
  /**
   * A drawer under 18 next to another (owner Nov 20 "safety 1 check"; app server 20261231999743_drawing_minor_peer_check_1120,
   * srv/drawing-minor-peer-check-1120, STAGED for the rig): in a private room, a drawing by a player who told us they're
   * under 18 now gets the free first check (OpenAI moderation; the second check only if that flags it) whenever anyone
   * else who can see it is under 18 or hasn't told us their age; the second check's grey context keeps the drawer's own
   * earlier lines and still leaves out other minors'. Privacy's Drawing Checks, Terms 8's drawing check line, Child
   * Safety. POLICY FIRST: published Nov 20 before the row is applied (it only adds a check). If the row is dropped:
   * node scripts/flip-switch.mjs drawingMinorPeer1120 --undo. A server fact: LIVE, never PRIVACY_AHEAD.
   */
  drawingMinorPeer1120: true,
  /**
   * Moderators and drawings (owner Nov 20 "draw adult"; app server 20261231999742_mod_drawings_adult_1120,
   * srv/mod-drawings-adult-1120, STAGED for the rig; app fix/mod-drawings-adult-1120): a drawing report goes to a
   * community moderator only when everyone in that game, its reporters and its room's members are adults by the birth
   * year they gave (the careful count; no birth year is not an adult), and the moderator then sees the reported turn as
   * the server kept it (earlier lines in grey, the lines drawn and undone), each view logged; any other drawing report is
   * the developer's only. Privacy's Data Sharing (community moderators), Terms 8's Community moderators, Child Safety.
   * POLICY FIRST: published Nov 20 before the row is applied. If the row is dropped:
   * node scripts/flip-switch.mjs modDrawingsAdult1120 --undo. A server fact: LIVE, never PRIVACY_AHEAD.
   */
  modDrawingsAdult1120: true,
  /**
   * guest-save-before-buy-1120 (owner answer "buy save first", Nov 20; app feat/guest-save-before-buy-1120, round 14): a
   * guest saves the account (Apple, Google or an email address) before buying a membership, and the purchase goes on once
   * saved. Terms' "Guests and saved accounts" and Privacy's Purchases item stop saying guests can buy; a membership
   * bought on a guest account before then stays that account's, and Restore Purchases still brings it back. Not a new
   * duty on any account or a penalty (it only asks before a purchase), so no TERMS_PUBLISHED or terms_version raise;
   * GUEST_SAVE_BEFORE_BUY_DAY moves each Last Updated date whose page shows the line (Terms: only once LIVE.purchases;
   * Privacy: PRIVACY.purchases, ahead). OFF until round 14 is PUBLISHED; the same flip also turns on Help's round 14 lines
   * (node scripts/flip-switch.mjs guestSaveBeforeBuy --day "<publish day>"). A website fact: set in LIVE,
   * never in PRIVACY_AHEAD.
   */
  guestSaveBeforeBuy: true,
  /**
   * safety-g6g8-1120 (G-8; server row 20261231999727 cs_auto_preserve_1120): a child-safety report now keeps the
   * case's restricted copy at once, when the report arrives (same data, same 1-year hold as the deletion hold).
   * Privacy's Data Retention adds one sentence; no Terms text. OFF until the row is applied LIVE (coordinator's
   * ship notes); then node scripts/flip-switch.mjs csAutoPreserve --day "<apply day>". A server fact: LIVE, never
   * PRIVACY_AHEAD. If the row is rolled back: --undo.
   */
  csAutoPreserve: true,
  /**
   * gn-recap-privacy-1124 (app server row 20261231999699 get_gamenight_recap, revised Nov 24 for SECURITY-DB-ROWS-1124
   * P2-1): the PC Home / Compete panels show the last Game Night's top five (names as the server gives them: a public
   * profile's name, else "Agent <Colour>"; wins; and each row's Game Night Intel earned that night ONLY to the players
   * who played that night). Privacy's Game Night item says so in place of "isn't shown to anyone else" alone. No Terms
   * text. OFF until the row is applied LIVE (Dec 2 batch, DEC2 #34); then node scripts/flip-switch.mjs gnRecap1124 --day
   * "<apply day>". A server fact: LIVE, never PRIVACY_AHEAD. If the row is rolled back: --undo.
   */
  gnRecap1124: false,
  /**
   * privacy-1127 (PRIVACY-COVERAGE-1127): the report triage tool (edge function report-triage, migration 20270101000510_report_triage_1127,
   * app_config.report_triage). An OpenAI model reads a redacted excerpt of a report and suggests a next step to the owner, who decides.
   * POLICY FIRST: deploy the site with it on BEFORE app_config.report_triage.enabled goes true (even in shadow); then
   * node scripts/flip-switch.mjs reportTriage1127 --day "<publish day>". Privacy only (no Terms text). Off again (--undo) if the tool is dropped.
   */
  reportTriage1127: true,
  /**
   * gn-tiers4-1120 (owner's final Game Night economy, Nov 21; app server row 20261231999719 gn_tiers4_1120 variant P + client
   * feat/gn-tiers4-1120; plan gn-tiers4-1120/PLAN.md, PRICE-OPTIONS.md): Game Night Intercepts become FOUR tiers, 400 / 800 /
   * 1,600 / 3,200 (Tier 3 Rare 45 / Epic 33 / Mythic 17.7 / Legendary 4.3, no Unique; Tier 4 Epic 58.8 / Mythic 32 /
   * Legendary 7.5 / Unique 1.7, the Unique only there); every spare After Hours item shreds for Game Night Intel, however it was
   * got (normal values 40 / 100 / 250 / 650 / 1,800 / 5,000); and a game pays Game Night Intel for a WIN only (500, loss and
   * no winner 0), only if you took at least half of your own turns (server rows 999714 turn share + win-only pay: flip with them).
   * Turns on the Game Night Rules' Intel and Intercepts paragraphs, Terms 9's Intercepts, Game Night Intel and Intel items, Privacy's
   * Intel and Game Night items, the transparency change log and Help's pay / Game Night Intercepts / duplicates / reset lines in
   * all 10 languages. A change of what an event's rewards cost and what a copy shreds for (Terms 5 and 9 and the Rules already
   * allow it), so no TERMS_PUBLISHED or terms_version raise.
   * OFF until the row is applied live (client OTA first, then the row, then this flip the same day):
   * node scripts/flip-switch.mjs gnTiers4_1120 --day "<apply day>". Off again (--undo) if the row is rolled back.
   * A server switch for every app version at once: set in LIVE, never in PRIVACY_AHEAD.
   */
  gnTiers4_1120: true,
  /**
   * legal-1120 (legal audit Nov 20, scratchpad legal-audit-1120/REPORT.md): the Game Night Rules publish the exact Game Night
   * Intercept odds (each tier's rarities; the Unique Blackout's details and the Eclipse's ~1 in 100), and Terms 9 says a
   * Unique's look is drawn at random by one rule nothing changes. Facts already true (the app shows the same odds); no
   * terms_version raise (it adds no duty and takes no right). Publish with or after gnTiers4_1120 (its odds follow that
   * switch): node scripts/flip-switch.mjs oddsPublic1120 --day "<publish day>". A site-only fact: LIVE.
   */
  oddsPublic1120: true,
  /**
   * policy-sync-1122, STAGED OFF: app round 21 (62.21.x, Monday Nov 23) is published with its server rows (707 buy x1-5 +
   * open in Compete, 721 Vault "Trade protected" tag). Turns on three Help lines in ten languages (help/types r21). Help
   * only: no legal date moves. Flip when the round's OTA is out.
   */
  helpR21_1123: true,
  /**
   * help-launch-1122, STAGED OFF: the app's PASTE CODE button (otp-easy-1122, baf358d02) is in the released 2.2.1 build. Turns on
   * #code-not-arriving's "Tap Paste Code" line in ten languages (help/types pasteCode). Help only: no legal date moves. Flip
   * when 2.2.1 with the button is public.
   */
  helpPasteCode: true,
  /**
   * policy-sync-1122, STAGED OFF, OWNER DECIDES: the playtest's one $50 bonus is sent by PayPal (the Beta 3 form and day
   * card say PayPal) instead of "a gift card" (Privacy's playtest paragraph). ON only if the owner picks PayPal; then
   * also bump PRIVACY_LAST_UPDATED.
   */
  bonusByPayPal1122: true,
  /**
   * privacy-a40-1124 (OPEN-FINDINGS-1124 A40, NEW-TABLES-PRIVACY-1122): Your Look B's saved looks (app server row
   * 20261231999689 player_saved_looks_1122: up to 5 per player, a name of up to 24 characters and item codes, owner-only,
   * exported by the FK walk, cascade-deleted). Privacy's Account Information adds one sentence. OFF until the row is
   * applied LIVE; then node scripts/flip-switch.mjs savedLooks1122 --day "<apply day>". A server fact: LIVE, never
   * PRIVACY_AHEAD. If the row is rolled back: --undo.
   */
  savedLooks1122: false,
  /**
   * privacy-a40-1124 (A40): Black Market B's starred items (app server row 20261231999692 market_desk_1122:
   * market_watch = the collectible code and when it was starred, up to 50 (app_config watch_max), only ever read for
   * the owner's own rows, never counted per item; exported, cascade-deleted). Privacy's Black Market item adds one
   * sentence. OFF until the row is applied LIVE; then node scripts/flip-switch.mjs marketWatch1122 --day "<apply day>".
   * A server fact: LIVE, never PRIVACY_AHEAD.
   */
  marketWatch1122: false,
  /**
   * privacy-a40-1124 (A40; NEW-TABLES-PRIVACY-1122 fix 1): drawing_minor_left (app server row 20261231999688
   * drawcheck_hardening_1122, H1): when a player under 18 or of unknown age leaves a private Spy Sketch game, the
   * server keeps account, game and time for 2 days (cron drawing-minor-left-prune) so the turn they watched is still
   * checked; cascade-deleted with the account. Privacy's Drawing Checks adds one sentence. OFF until the row is applied
   * LIVE (it must go up in the same deploy); then node scripts/flip-switch.mjs drawingMinorLeft1122 --day "<apply day>".
   * A server fact: LIVE, never PRIVACY_AHEAD.
   */
  drawingMinorLeft1122: false,
  /**
   * privacy-a40-1124 (A40; NEW-TABLES-PRIVACY-1122 LOW consistency): the data export WITHHOLDS drawing_minor_left
   * like the other safety records. True only once a re-creation of _data_export adds 'drawing_minor_left' to
   * c_skip_tables and to c_withheld's "safety and moderation case records" (no such server file is staged on Nov 24:
   * until then the export lists the rows, and this stays false). Privacy's A copy of your data adds the note to what it
   * leaves out; needs drawingMinorLeft1122 too. Then node scripts/flip-switch.mjs exportMinorLeftSkip --day "<apply day>".
   * A server fact: LIVE, never PRIVACY_AHEAD.
   */
  exportMinorLeftSkip: false,
  /**
   * auto-suspend-1128 (AUTO-SUSPEND-PLAN-1128, app repo; owner ruling Sat Nov 28): when several players report the same
   * player within a day for a serious reason (hate, sexual content, an offensive name or picture, spam, personal
   * information, real-money trading; never child safety or self-harm), the server pauses that player from public rooms
   * and events for 24 hours, until a person reviews the reports (app_config.auto_suspend, step B; step A = server file
   * 20270101000650_auto_suspend_guard_1128). Terms 8 then says so: its "Other decisions on reports and penalties are
   * made by a person" is no longer the whole truth. The text says "may", so it is true before the switch too: flip it
   * on in the site push BEFORE step B goes live (owner's standing OK for policy updates), never after:
   *   node scripts/flip-switch.mjs autoSuspend1128 --day "<publish day>"
   * A new kind of penalty decision, but no new duty on any player, so no TERMS_PUBLISHED or terms_version raise;
   * AUTO_SUSPEND_1128_DAY moves LEGAL_LAST_UPDATED. No new data (reports are already kept): Privacy unchanged.
   * A website fact: set in LIVE, never in PRIVACY_AHEAD. Off again only if step B is rolled back for good.
   */
  autoSuspend1128: true,
  /**
   * anticheat-terms-1203 (ANTI-CHEAT-LOOP-1203, app repo, section 5; owner card `anticheat ok`): Terms 9's take-back
   * item (cheated Intel and items followed to the cheater's other accounts; an innocent buyer's item removed and its
   * Intel refunded; the checks apply to everyone and keep changing) and the Community Rules' fairPlay line (bots,
   * farming, alt accounts; 10 languages). A wider reach of an existing remedy, no new duty on a player: no
   * TERMS_PUBLISHED or terms_version raise. ANTI_CHEAT_1203_DAY moves LEGAL_LAST_UPDATED: set it to the publish day
   *   node scripts/flip-switch.mjs antiCheat1203 --day "<publish day>"
   * Must be live before Dec 8 08:00Z (real holds start). A website fact: LIVE, never PRIVACY_AHEAD.
   */
  antiCheat1203: true,
  /**
   * site-origin-faq-1202, STAGED OFF: every item copy records its origin from Thursday's reset (app stack-19, UNIQUE-ORIGIN-1202):
   * Intercepted / Forged / Commissioned / Earned, the app's own names in ten languages (localization/translations/uniqueOrigin.ts).
   * Turns on Help #item-origin (help/types originFaq). Help only: no legal date moves. Flip on Thursday after the reset, once
   * stack-19 is on phones: node scripts/flip-switch.mjs originFaq.
   */
  originFaq: true,
  /**
   * help-web-steam-1212, OFF: Help's "Playing in your browser" topic (#browser): #browser-play (replaces the old
   * #browser-play answer, same anchor, so no "closed" or invite-only line is left), #browser-start, #safari-guest
   * (Safari's 7-day deletion; save the guest, or the Home Screen app with its own storage) and #home-screen (iPhone
   * Safari, Android Chrome, Chrome/Edge Install). Flip with the browser open for everyone, private rooms first (app_config
   * web_beta.gate false, webmatch still "private"; WEB-PLAY-OPEN-1211 s.5 step 1), in the same site push as
   * browser-play-copy-1211's open commit: node scripts/flip-switch.mjs helpWebOpen --day "December 21, 2026".
   * Help only: no legal date moves (HELP_WEB_OPEN_DAY is the record). #home-screen needs the app's Home Screen manifest
   * (web-manifest-1212) live on play.spysocial.app first.
   */
  helpWebOpen: false,
  /**
   * help-web-steam-1212, OFF: Play Online and Game Night in the browser (app_config webmatch "public"; WEB-PLAY-OPEN-1211
   * s.5 step 2). With helpWebOpen: #browser-start's "private rooms only for now" line becomes the Play Online line. Flip the
   * hour webmatch goes "public": node scripts/flip-switch.mjs helpWebPublic --day "January 4, 2027". Help only.
   */
  helpWebPublic: false,
  /**
   * help-web-steam-1212, OFF: Help's #browser-translate (a browser's own translator for non-members; nothing sent to us).
   * With helpWebOpen, the hour app_config web_beta.browser_translate goes true (WEB-BROWSER-TRANSLATE-1212):
   * node scripts/flip-switch.mjs helpBrowserTranslate. Help only, no date.
   */
  helpBrowserTranslate: false,
  /**
   * help-web-steam-1212, OFF: Help's "SpySocial on Steam" topic (#steam: #steam-help, #steam-account, #steam-different),
   * the support URL for the Steam listing: https://www.spysocial.app/support#steam (email: the page's EMAIL). Flip before the
   * Steam page is submitted for review (STEAM-STORE-PAGE-1212): node scripts/flip-switch.mjs helpSteam. Help only, no date.
   * Independent of the browser switches.
   */
  helpSteam: false,
  /**
   * site-news-releases-1202, OFF: the News entry 'app-222' (App update 2.2.2 is in the stores). Flip on the day the stores show 2.2.2
   * (after approval): node scripts/flip-switch.mjs news222, and set that entry's date to the day. News only; no legal date moves.
   */
  news222: false,
}

/** help-web-steam-1212: the day LIVE.helpWebOpen goes on (browser open to everyone, private rooms first). Not shown in any text. */
export const HELP_WEB_OPEN_DAY = 'December 21, 2026'
/** help-web-steam-1212: the day LIVE.helpWebPublic goes on (Play Online and Game Night in the browser). Not shown in any text. */
export const HELP_WEB_PUBLIC_DAY = 'January 4, 2027'

/**
 * legal-coverage-1119: unconditional text (Terms 9's membership benefits: more XP, Play Online's Members only, leading a
 * party, 8 Black Market offers; Terms 9's I-1 line agreeing with LIVE.intelZero1117; Privacy: the developer's alerts by
 * e-mail when no phone gets them (owner_alert_mail_1117, live Nov 20 batch F18), content creators recording games).
 * Both Last Updated dates are never earlier than this day: set it to the publish day.
 */
export const COVERAGE_1119_DAY = 'November 19, 2026'
/**
 * legal-np-1119 (owner's New Player Review, Nov 19): Terms 3 (Play Online and Game Night need a saved account, guests keep
 * the tutorial and private rooms; the display name made from the username at setup), Terms 9 (the welcome Intercept from
 * Dec 8; every giveaway and what comes out of it stays with the account; held shred Intel ported from U0 6bc271f behind
 * !giftsTradable), Privacy Account Information (setup: username + one color, what Settings changes; Apple's name is not the
 * display name). Both Last Updated dates are never earlier than this day.
 */
export const NP_1119_DAY = 'November 19, 2026'
/** LIVE.helpGooglePassStop's day in both Last Updated dates (legal-coverage-1119; set by flip-switch --day). */
export const GOOGLE_PASS_STOP_DAY = 'November 21, 2026'
/** LIVE.drawingMinorPeer1120's and LIVE.modDrawingsAdult1120's day in both Last Updated dates (set by flip-switch --day). */
export const DRAWINGS_1120_DAY = 'November 20, 2026'
/** LIVE.testerOnboard's day in PRIVACY_LAST_UPDATED (legal-coverage-1119; set by flip-switch --day). */
export const TESTER_ONBOARD_DAY = 'November 21, 2026'
/** LIVE.guestSaveBeforeBuy's day in both Last Updated dates: the day round 14 (app guest-save-before-buy-1120) is published and the site goes up with it (set by flip-switch --day). */
export const GUEST_SAVE_BEFORE_BUY_DAY = 'November 20, 2026'
/** LIVE.csAutoPreserve's day in PRIVACY_LAST_UPDATED only: the day 20261231999727 is applied and the site goes up with it (set by flip-switch --day). */
export const CS_AUTO_PRESERVE_DAY = 'November 20, 2026'
/** LIVE.savedLooks1122's day in PRIVACY_LAST_UPDATED only: the day 20261231999689 is applied and the site goes up with it (set by flip-switch --day). */
export const SAVED_LOOKS_1122_DAY = 'November 24, 2026'
/** LIVE.marketWatch1122's day in PRIVACY_LAST_UPDATED only: the day 20261231999692 is applied and the site goes up with it (set by flip-switch --day). */
export const MARKET_WATCH_1122_DAY = 'November 24, 2026'
/** LIVE.drawingMinorLeft1122's day in PRIVACY_LAST_UPDATED only: the day 20261231999688 is applied and the site goes up with it (set by flip-switch --day). */
export const DRAWING_MINOR_LEFT_1122_DAY = 'November 24, 2026'
/** LIVE.exportMinorLeftSkip's day in PRIVACY_LAST_UPDATED only: the day _data_export skips drawing_minor_left live (set by flip-switch --day). */
export const EXPORT_MINOR_LEFT_SKIP_DAY = 'November 24, 2026'
/** LIVE.gnRecap1124's day in PRIVACY_LAST_UPDATED only: the day 20261231999699 is applied and the site goes up with it (set by flip-switch --day). */
export const GN_RECAP_1124_DAY = 'December 2, 2026'
/** LIVE.reportTriage1127's day in PRIVACY_LAST_UPDATED only: the day the site goes up with it on, before the triage tool is switched on (set by flip-switch --day). */
export const REPORT_TRIAGE_1127_DAY = 'December 9, 2026'
/**
 * gn-tiers4-1120: LIVE.gnTiers4_1120's day in both Last Updated dates and the Game Night Rules' (set by flip-switch --day to the
 * day the row is applied and the site goes up with it). The placeholder is refused at build time while the switch is on.
 */
export const GN_TIERS4_1120_DAY = 'November 21, 2026'
/** LIVE.oddsPublic1120's day in LEGAL_LAST_UPDATED and the Game Night Rules' date (set by flip-switch --day). */
export const ODDS_PUBLIC_1120_DAY = 'November 21, 2026'
if (LIVE.oddsPublic1120 && !Number.isFinite(Date.parse(ODDS_PUBLIC_1120_DAY))) {
  throw new Error('LIVE.oddsPublic1120 is on but ODDS_PUBLIC_1120_DAY is not a date: node scripts/flip-switch.mjs oddsPublic1120 --day "<publish day>"')
}
if (LIVE.gnTiers4_1120 && !Number.isFinite(Date.parse(GN_TIERS4_1120_DAY))) {
  throw new Error('LIVE.gnTiers4_1120 is on but GN_TIERS4_1120_DAY is not a date: node scripts/flip-switch.mjs gnTiers4_1120 --day "<apply day>"')
}
/** The latest of several "Month D, YYYY" days (null skipped): a switch's day can then move a date whatever the chain's order. */
const latestOf = (...days: Array<string | null>): string => {
  // The latest of the days given (a null: that change isn't on). Started from the first real day, not days[0]: a
  // null first (purchases off) left the reduce at null and the Terms with an empty "Last Updated" (THU-SITE-TIPS-QA-1202).
  const real = days.filter((d): d is string => d !== null)
  return real.reduce((a, b) => (Date.parse(b) > Date.parse(a) ? b : a), real[0] ?? '')
}

/** policy-audit-1123: unconditional text (Privacy: Beta 3 survey fields and answers deleted by Dec 1, the browser version's birth year and crash reports, Creator Mode videos; Terms 6: creator videos vs our own advertising). Both Last Updated dates never earlier than this day. */
export const POLICY_AUDIT_1123_DAY = 'November 23, 2026'
export const WORDING_1125_DAY = 'November 25, 2026'
/** privacy-1201: Privacy only: AI chat translation is for members; usage events stay after an account is deleted until their 180 days end. */
export const PRIVACY_1201_DAY = 'December 1, 2026'
/** practice-included-1201: Terms 3 and Privacy's Practice Games item: included with every membership, no daily limit (owner Dec 1). */
export const PRACTICE_INCLUDED_1201_DAY = 'December 1, 2026'

/** LIVE.practiceResults's day in PRIVACY_LAST_UPDATED: the day practice_results_1111 (run sheet step 47) is applied and the site goes up with it on. Never earlier than November 13, 2026. */
export const PRACTICE_RESULTS_DAY = 'November 13, 2026'

/** legal-coverage-1114: the days LIVE.reputationHoldCap / tradeWatchEvidence / tradeMinorSafety / practiceNoAi go on (each its server file's apply day; practiceNoAi the publish day). Never earlier than November 14, 2026. */
export const REPUTATION_HOLD_CAP_DAY = 'November 14, 2026'
export const TRADE_WATCH_EVIDENCE_DAY = 'November 14, 2026'
export const TRADE_MINOR_SAFETY_DAY = 'November 14, 2026'
/** LIVE.exportOthersAge's day in PRIVACY_LAST_UPDATED: the day 20261231999943_data_export_policy_1114 went live and the site went up with it on. */
export const EXPORT_OTHERS_AGE_DAY = 'November 14, 2026'
export const PRACTICE_NO_AI_DAY = 'November 14, 2026'
/** legal-cov2-1114: LIVE.safetyFacts1114's day (the Nov 14 child-safety server files' apply day and the site's publish). */
export const SAFETY_FACTS_1114_DAY = 'November 14, 2026'
/** guest-delete-1114: LIVE.guestDeleteWording1114's day in PRIVACY_LAST_UPDATED (the site went up with it on). */
export const GUEST_DELETE_WORDING_DAY = 'November 14, 2026'
/** LIVE.modGuard's / LIVE.resetArchiveForget's days: each its server file's apply day. Set by flip-switch (--day). Never earlier than November 15, 2026. */
export const MOD_GUARD_DAY = 'November 15, 2026'
export const RESET_ARCHIVE_FORGET_DAY = 'November 15, 2026'

/** legal-1115: LIVE.reputationBanMarket's day (999909's apply day; set by flip-switch --day) and LIVE.siteStorage1115's (the publish day). Never earlier than November 15, 2026. */
export const REPUTATION_BAN_MARKET_DAY = 'November 17, 2026'
export const SITE_STORAGE_1115_DAY = 'November 15, 2026'
/** LIVE.drawingCheckWithdraw's day in PRIVACY_LAST_UPDATED: the day both its conditions hold and the site goes up with it on (set by flip-switch --day). Never earlier than November 15, 2026. */
export const DRAWING_CHECK_WITHDRAW_DAY = 'November 18, 2026'
/** legal-1116: LIVE.payPalTiming1116's day (the publish day), LIVE.playtestTremendous's and LIVE.sameOdds's (set by flip-switch --day). Never earlier than November 16, 2026. */
export const PAYPAL_TIMING_1116_DAY = 'November 16, 2026'
export const PLAYTEST_TREMENDOUS_DAY = 'November 16, 2026'
export const SAME_ODDS_DAY = 'November 17, 2026'
/** legal-coverage-1116: LIVE.coverage1116's day (the publish day), LIVE.heavyReads's and LIVE.communitySearchShown's (their apply days; set by flip-switch --day). Never earlier than November 16, 2026. */
export const COVERAGE_1116_DAY = 'November 16, 2026'
export const HEAVY_READS_DAY = 'November 18, 2026'
export const COMMUNITY_SEARCH_DAY = 'November 18, 2026'
/** intel-zero-1117: LIVE.intelZero1117's day in LEGAL_LAST_UPDATED (the publish day; set by flip-switch --day). Before December 7, 2026. */
export const INTEL_ZERO_1117_DAY = 'December 4, 2026' // THU-SITE-TEXT-1202: goes on with resetDone (flip-switch resetDone sets both)
/** reset-done-1128: LIVE.resetDone's day in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED (the day the reset ran and the site went up with the past tense; set by flip-switch --day). */
export const RESET_DONE_DAY = 'December 4, 2026'
/** privacy-bantomb-1209: LIVE.banTombstone's day in PRIVACY_LAST_UPDATED (the server keeps tombstones since about Dec 5; the site went up with the text on this day). */
export const BAN_TOMBSTONE_DAY = 'December 9, 2026'

/** LIVE.creatorShort's day in PRIVACY_LAST_UPDATED (the YouTube item): the day the site goes up with the hero's Short on (if the push slips past this day, move it). */
export const CREATOR_SHORT_DAY = 'December 9, 2026'
/** howto-truth-1117: LIVE.gnRewardsRules's day, the Game Night Rules' Last Updated (row 83's apply day; set by flip-switch --day). Never earlier than November 20, 2026. legal-gn-1117: also in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED. */
export const GN_REWARDS_RULES_DAY = 'November 18, 2026'
/** legal-gn-1117: LIVE.tutorialGate1117's day in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED (the publish day; set by flip-switch --day). Never earlier than November 18, 2026. */
export const TUTORIAL_GATE_1117_DAY = 'November 17, 2026'

/** no-pack-pass-1117: LIVE.noPackPass1117's day (the publish day; set by flip-switch --day). Never earlier than November 17, 2026. */
export const NO_PACK_PASS_1117_DAY = 'November 17, 2026'

/** LIVE.appU61's day (with LIVE.memberLoyalty's and LIVE.modCoverHold's when they go with it): the day the u61 OTA ships. Set by flip-switch. */
export const APP_U61_DAY = 'November 13, 2026'

/** LIVE.appU62's day in LEGAL_LAST_UPDATED: the day role_reveal_online goes to 'everyone' (Beta 3). Set by flip-switch (--day). Owner "reveal now" Nov 21, 2026: on since 00:29 ET that day. */
export const APP_U62_DAY = 'November 21, 2026'

/** LIVE.unconfirmedSignups's day in PRIVACY_LAST_UPDATED: the day the site goes up with it on (the day 20261231999800 is applied). Never earlier than November 12, 2026. */
export const UNCONFIRMED_SIGNUPS_DAY = 'November 13, 2026'

/** LIVE.retentionSweep's day in PRIVACY_LAST_UPDATED: the day the site goes up with it on (the day 20261231999700_retention_sweep_1111 is applied). Never earlier than November 12, 2026. */
export const RETENTION_SWEEP_DAY = 'November 13, 2026'

/** LIVE.modCoverHold's day in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED: the day the site goes up with it on (after 20261231998700 is live). Never earlier than November 11, 2026. */
export const MOD_COVER_HOLD_DAY = 'November 14, 2026'

/** LIVE.economyValuesL's day in Transparency's rule changes: the New York day 20261225200000 was applied (live 20261111040938). */
export const ECONOMY_VALUES_L_DAY = 'November 10, 2026'

/** A set of switches: LIVE, or PRIVACY on the pages that share the Privacy Policy's data facts. */
export type Switches = typeof LIVE

type BooleanSwitch = { [K in keyof Switches]: Switches[K] extends boolean ? K : never }[keyof Switches]

/**
 * The switches that may run ahead on the Privacy pages: each one only ADDS a disclosure when it's on (saying we do
 * something before every player's app does it is fine; leaving something out, or saying we stopped doing something,
 * is not). Set one ahead when the submitted 2.2 build (or, for a server piece, the live server) does what its text
 * says, by its comment in LIVE:
 *   avatarCreator, ageGateEveryone, storeAgeSignals, notifications, socialSignIn, purchases, onDeviceTranslation,
 *   qrScanner: in the submitted build;
 *   crashReports: Sentry in the submitted build and the Sentry project's "Prevent Storing of IP Addresses" on (the
 *   text says Sentry doesn't keep the IP address);
 *   birthMonth, under13Deletion, storedQuestions: their migrations live (all three since 2026-10-04) and the
 *   submitted build uses them;
 *   playOnline: its migrations live and the build has FIND A GAME (even while app_config.play_online is 'testers');
 *   revenueCatDeletion: only when its own condition holds (the key works and a test deletion emptied its row);
 *   drawingCheck: only when the build has the wiring and the check is on, or will be switched on at the launch
 *   (runbook 3.5) and the store forms declare drawings sent to OpenAI;
 *   autoTranslation: in the submitted build that has it (the store review compares the policy with the app), or
 *   from the day before an OTA with it goes out; the Terms' section 10 and the FAQ keep the tap wording until LIVE;
 *   creatorCodes: in the submitted build (Settings > Enter a Code) or once its migration (20261031900000) is live.
 * Never ahead (and not in AHEAD_SAFE): onePool and messageReports (the Privacy pages don't read them; they change the
 * Terms, the Rules and the FAQ, which wait for the launch), photosRemoved (says the photos are deleted), oldAppsInUse
 * (false drops what versions before 2.2 do while 2.1.1 is the store version), myMemory (a server switch for every
 * app version at once: set in LIVE to what the translate function does, 'off' since the submission day),
 * openAiTranslation (a server switch for every app version at once, which the Terms read too: set in LIVE, and its
 * "or" wording lets it go on before the engine does), fcmAutoInit (false drops the Firebase text; set it in LIVE to match the build), agentColoursPhase2
 * (says other players no longer see things; a server switch, set in LIVE), browserLegal (changes the Terms too; set
 * in LIVE), browserLinks (the site's links to the browser version, no legal text), roadmap (the roadmap page's link,
 * indexing and sitemap entry, no legal text), launchGameNights (the game nights' days on the Roadmap and What's New, no
 * legal text), creatorShort (the home page's YouTube Short; not a boolean, set in LIVE), merchShop (the shop links and
 * the shop's text, which the Terms read too; set in LIVE), fairPlaySignals and playerStats (server switches),
 * crashReportLocation (a Sentry-side fact, set in LIVE to what Sentry stores), photosPrivate and drawingCheckTesters
 * (server switches for every app version at once, which the Terms and Rules read too: set in LIVE), groomingFlag,
 * groomingScope, developerWatch, gameNightPrizes, intel, ranked and tournaments (server switches for every app version at
 * once: set in LIVE), membershipsOnly (says we sell less; a server fact, set in LIVE), intercepts, customPacks,
 * communityPacks and featuredPacks (server switches for every app version at once, which the Terms read too: set in
 * LIVE), spybots (the developer's AI players, an owner-side fact: set in LIVE), gameNightRules (the Game Night rules
 * page and the Terms' pointer to it, no Privacy text),
 * scheduledRetention,
 * photoCleanup and resendAccountEmail (already on). PRIVACY_AHEAD's type takes only these keys and only true, so anything else fails tsc
 * (npm run build); PRIVACY below also ignores anything else.
 */
const AHEAD_SAFE = [
  'avatarCreator',
  'ageGateEveryone',
  'birthMonth',
  'under13Deletion',
  'storeAgeSignals',
  'crashReports',
  'notifications',
  'socialSignIn',
  'purchases',
  'revenueCatDeletion',
  'drawingCheck',
  'onDeviceTranslation',
  'storedQuestions',
  'qrScanner',
  'playOnline',
  'autoTranslation',
  'creatorCodes',
] as const satisfies readonly BooleanSwitch[]

/**
 * Switches on for the Privacy pages before they're on in LIVE (see the top of this file and AHEAD_SAFE). All off
 * until the 2.2 submission day; emptied at the launch, once LIVE has them.
 */
export const PRIVACY_AHEAD: { readonly [K in (typeof AHEAD_SAFE)[number]]?: true } = {
  avatarCreator: true,
  ageGateEveryone: true,
  birthMonth: true,
  under13Deletion: true,
  storeAgeSignals: true,
  crashReports: true,
  notifications: true,
  socialSignIn: true,
  purchases: true,
  drawingCheck: true,
  onDeviceTranslation: true,
  storedQuestions: true,
  qrScanner: true,
  playOnline: true,
  // creatorCodes ran ahead from 2026-10-18 (site/creator-codes-policy) until LIVE turned it on (2026-10-21).
}

/** What the Privacy Policy, Delete Account, AfterDeletion and legalText read: LIVE, with PRIVACY_AHEAD on top. */
export const PRIVACY: Switches = {
  ...LIVE,
  ...Object.fromEntries(AHEAD_SAFE.filter((key) => PRIVACY_AHEAD[key] === true).map((key) => [key, true])),
}

/** Whether any player can still have a profile photo: before 2.2's avatars, or while versions before 2.2 connect. */
export const photosInUse = (s: Switches): boolean => !s.photosRemoved || s.oldAppsInUse

/**
 * Whether profile photos still show to other players and can still be added: photos in use and not private
 * (photosPrivate, 2026-10-20). Where a page says what other players see, what players can add or upload, or what the
 * rules cover, it reads this; where it says what data we hold or delete, photosInUse.
 */
export const photosShown = (s: Switches): boolean => photosInUse(s) && !s.photosPrivate

/** Whether the drawing check runs for anyone: for everyone (drawingCheck) or for the testers only (drawingCheckTesters). */
export const drawingCheckLive = (s: Switches): boolean => s.drawingCheck || s.drawingCheckTesters

/** Whether the drawing check runs for the testers only, so its text says so. */
export const drawingCheckTestersOnly = (s: Switches): boolean => !s.drawingCheck && s.drawingCheckTesters

/** Whether the released app has the avatar creator (from the 2.2 launch; the photo removal implies it). */
export const avatarsLive = (s: Switches): boolean => s.avatarCreator || s.photosRemoved

/**
 * Whether the Android app uses Google's ML Kit: it translates on the phone (onDeviceTranslation) and reads
 * QR codes (qrScanner). On iPhones, Apple's own frameworks do both.
 */
export const usesMlKit = (s: Switches): boolean => s.onDeviceTranslation || s.qrScanner

/** Whether the home page shows the creator's Short: switched on, with a YouTube video id and the channel's https link. */
export const creatorShortLive = ({ creatorShort: c }: Switches): boolean =>
  c.enabled && /^[\w-]{11}$/.test(c.youtubeId) && /^https:\/\/\S+$/.test(c.channelUrl)

/** The day SpySocial LLC took over SpySocial (LIVE.llcOperator), or null while Aleksandr Gerzon runs it himself. */
export const LLC_SINCE: string | null = typeof LIVE.llcOperator === 'string' ? LIVE.llcOperator : null

/** Said on the Terms and the Privacy Policy between the flip and the day both store accounts show the LLC. */
export const LLC_STORE_NOTE: string | null =
  LLC_SINCE && !LIVE.llcStoresMoved
    ? "Until Apple and Google finish moving our store accounts to the company, the App Store and Google Play may still show Aleksandr Gerzon as the seller or developer. It's the same SpySocial, and purchases and refunds work as before."
    : null

/** LIVE.teenPool's day in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED (PRIVACY-DATAFLOW-AUDIT-1212 P3): the day the site goes up with it on, after W-TEENPOOL-SUN closes clean (flip-switch.mjs --day sets it). */
export const TEEN_POOL_DAY = 'December 13, 2026'

/**
 * The later of the flip day and a page's own date, so a legal change after the flip still moves "Last Updated".
 * Only the Terms' and the Privacy Policy's Last Updated go through it, so it also carries TEEN_POOL_DAY while
 * LIVE.teenPool is on (both pages change with it; kept here, away from the two chains' heads, so the switch's commit
 * merges cleanly with branches that add heads there).
 */
const sinceLlc = (day: string): string =>
  latestOf(LLC_SINCE && Date.parse(LLC_SINCE) > Date.parse(day) ? LLC_SINCE : day, LIVE.teenPool ? TEEN_POOL_DAY : null)

/**
 * Who runs SpySocial: the legal name and a postal address, shown on the
 * Privacy Policy (the data controller) and the Terms (the contracting party,
 * Apple's minimum end-user terms). `name` is the short form used in sentences,
 * `legalName` the first mention ("SpySocial LLC, a Pennsylvania limited
 * liability company"), `person` the individual the law or a store wants named
 * (the DMCA designated agent, the child safety point of contact, the UK online
 * safety accountable person), `isCompany` picks "which" over "who".
 */
export const OPERATOR: {
  name: string | null
  legalName: string | null
  address: string | null
  phone: string
  person: string
  isCompany: boolean
} = {
  name: LLC_SINCE ? 'SpySocial LLC' : 'Aleksandr Gerzon',
  legalName: LLC_SINCE ? 'SpySocial LLC, a Pennsylvania limited liability company' : 'Aleksandr Gerzon',
  address: '55 Ash Gap Road, Clifton Township, PA 18424-7702, United States',
  phone: '(570) 445-3516',
  person: 'Aleksandr Gerzon',
  isCompany: LLC_SINCE !== null,
}

/**
 * "Last Updated" on the Terms, the Community Rules and the Safety page, and (through PRIVACY_LAST_UPDATED) on the
 * Privacy Policy and Delete Account: the day a change is published. Like PRIVACY_LAST_UPDATED below, a switch prepared
 * before its feature goes live carries its date here (newest first), so its one-line flip in LIVE moves the date too;
 * set each date to its deploy day when flipping. The first switch that's on wins, so a later change that isn't one of
 * these switches (the 2.2 launch's, for one) must fold the chain back to a plain string first, then set it.
 * ORDER (legal-integration-1111, re-ordered by friday-flips-1111): the switch flipped LAST must be the first one that's
 * on. Both chains run: the December flips (tournaments, !giftsTradable here; tournaments, launchTesterMail, practiceAi
 * in PRIVACY_LAST_UPDATED) first, then the Friday Nov 13 group (all set to the same apply day, so their order among
 * themselves doesn't matter), then the switches already on. A switch flipped on a later day than Friday's group moves
 * its two lines above that group. Nov 13 (u61-flips-1113): update 61 shipped Nov 13, so appU61 and memberLoyalty went on
 * with Friday's group; creatorInvites, drawingMinorRooms and modCoverHold (Saturday or later) now sit at the top of the
 * non-December entries in both chains so their flips move the dates.
 * Friday's flips: FRIDAY-SITE-FLIPS.md (app repo handoff) and scripts/flip-switch.mjs.
 */
/**
 * The day unopened Intercepts in friend trades go up (LIVE.interceptsInTrades; app branch fix/intercept-trades-1106): Terms' and
 * Privacy's Last Updated and Transparency's list. Update 48 offered it on November 7, 2026, and the site went up that day.
 */
export const INTERCEPTS_IN_TRADES_DAY = 'November 7, 2026'

/** LIVE.exportTesters's day in PRIVACY_LAST_UPDATED: the day the site goes up with it on (after 20261226710000 is live). Never earlier than November 10, 2026 (Last Updated never moves back). */
export const EXPORT_TESTERS_DAY = 'November 10, 2026'

/** LIVE.sketchConsentRecord's day in PRIVACY_LAST_UPDATED: the day the site went up with it on (server 20261109065729 = Nov 9 01:57 ET). */
export const SKETCH_CONSENT_RECORD_DAY = 'November 9, 2026'

/** LIVE.marketSite's day in PRIVACY_LAST_UPDATED: the day the site goes up with it on. Never earlier than November 10, 2026. */
export const MARKET_SITE_DAY = 'November 10, 2026'
/** LIVE.marketMedian's day in PRIVACY_LAST_UPDATED: the day the site goes up with it on (after 20261231999984 is live). Never earlier than November 11, 2026. */
export const MARKET_MEDIAN_DAY = 'November 11, 2026'
/** LIVE.archiveHolders's day in PRIVACY_LAST_UPDATED: the day the site goes up with it on (after 20261231997000 is live). Never earlier than November 10, 2026. */
export const ARCHIVE_HOLDERS_DAY = 'November 11, 2026'
/** LIVE.archiveHoldersList's day in PRIVACY_LAST_UPDATED: the day the server file 20261231999975_archive_holder_uniques_1113 is applied and the site goes up with it on. Never earlier than November 13, 2026. */
export const ARCHIVE_HOLDERS_LIST_DAY = 'November 13, 2026'
/** LIVE.ledgerUniquesOnly's day in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED: the day the server file 20261231999989_ledger_uniques_1111 is applied and the site goes up with it on. Never earlier than November 11, 2026. */
export const LEDGER_UNIQUES_DAY = 'November 13, 2026'
/** LIVE.chatMildMask's day in LEGAL_LAST_UPDATED: the day the server file 20261231999920_mild_swear_mask_1111 is applied and the site goes up with it on. Never earlier than November 11, 2026. */
export const CHAT_MILD_MASK_DAY = 'November 11, 2026'

/** LIVE.rarefindsOffers's (and LIVE.rarefindsOfferPush's) day in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED: the day the server file 20261231999981_rarefinds_offers_1111 is applied and the site goes up with it on. Never earlier than November 11, 2026. */
export const RAREFINDS_OFFERS_DAY = 'November 13, 2026'
/** LIVE.drawingMinorRooms's day in PRIVACY_LAST_UPDATED: the day the site goes up with it on. Never earlier than November 11, 2026. */
export const DRAWING_MINOR_ROOMS_DAY = 'November 14, 2026'

/** LIVE.memberLoyalty's day in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED: the day the site goes up with it on (after member_loyalty_1111 is live and the app update shows it). Never earlier than November 11, 2026. */
export const MEMBER_LOYALTY_DAY = 'November 13, 2026'

/** LIVE.reputation's day (Terms 13, Privacy's Safety Information): the day the server file is applied and the site goes up with it on. Never earlier than November 13, 2026. */
export const REPUTATION_DAY = 'November 13, 2026'
/** LIVE.reputationExport's day in PRIVACY_LAST_UPDATED: the day 20261231999961_reputation_export_1113 is applied live. Never earlier than REPUTATION_DAY. */
export const REPUTATION_EXPORT_DAY = 'November 13, 2026'

/** LIVE.coverage1110's day (Terms, Privacy, Delete Account, Transparency): the day the site goes up with it on. Never earlier than November 10, 2026. */
export const COVERAGE_1110_DAY = 'November 10, 2026'

/** LIVE.testerIntercepts's day (Terms 9's tester-rewards sentence, the counted-game condition): the day the site goes up with it, or with a flip of it. Never earlier than November 11, 2026. Since friday-flips-1111 it heads LEGAL_LAST_UPDATED only while LIVE.testerGiftGame is on (the NCMEC wording has its own LIVE.ncmecOnly / NCMEC_ONLY_DAY). SET IT TO THE APPLY DAY of tester_gift_game_1111 (Friday Nov 13). */
export const TESTER_GIFT_GAME_DAY = 'November 13, 2026'

/** LIVE.ncmecOnly's day (Terms 7, Child Safety, the Safety page's contacts): the day the site goes up with it on. Never earlier than November 11, 2026. */
export const NCMEC_ONLY_DAY = 'November 11, 2026'

/** LIVE.codesNoMembership's day (Terms, Privacy): the day the site goes up with it on. Never earlier than November 10, 2026. */
export const CODES_NO_MEMBERSHIP_DAY = 'November 13, 2026'

/**
 * LIVE.practiceAi's day in PRIVACY_LAST_UPDATED (it sits at the top of the chain so its flip moves the date): the day the
 * site goes up with it on, the same day as app_config.practice_rate_enabled goes true (the key is due by December 6).
 */
export const PRACTICE_AI_DAY = 'November 18, 2026'

/** LIVE.practiceStarts1120's day in PRIVACY_LAST_UPDATED: the day the site goes up with the practice_starts line (legal-practice-1120). */
export const PRACTICE_START_DAY = 'November 20, 2026'

/** bonusByPayPal1122: the day the playtest's $50 bonus is paid by PayPal in Privacy (owner picked PayPal, Nov 22). */
export const BONUS_BY_PAYPAL_DAY = 'November 22, 2026'

/** LIVE.partyLeaderLapse's day (Terms' party bullet): the day the site goes up with it on, after the server file is applied. Never earlier than November 11, 2026. */
export const PARTY_LEADER_LAPSE_DAY = 'November 13, 2026'

/** LIVE.partyNoMember's day (Terms' party bullet): the day the site goes up with it on, the same hour server row 107 is applied (set by flip-switch --day). Never earlier than November 18, 2026. */
export const PARTY_NO_MEMBER_DAY = 'November 18, 2026'
/** LIVE.helpMembershipSwitch's day in LEGAL_LAST_UPDATED and PRIVACY_LAST_UPDATED (audit-live-1118): the day Terms 3 and Privacy's Purchases item went up with it (row 85 applied and 62.15 on phones Nov 18). */
export const MEMBERSHIP_SWITCH_DAY = 'November 18, 2026'

/** LIVE.giftsTradable going false (website U0, owner's gift rules of Nov 6 and Nov 8: Terms 9, Intel corrections): its day in LEGAL_LAST_UPDATED (added by legal-integration-1111: before it, the flip moved no date). Set it to the day the site goes up with giftsTradable false. */
export const GIFTS_BOUND_DAY = 'November 26, 2026'
export const ONEDEVICE_DAY = 'November 30, 2026'

/** LIVE.launchTesterMail's day in PRIVACY_LAST_UPDATED (store-privacy-1108): the day the site goes up with it on, just before the launch email to the 2.2 testers, never after. */
export const LAUNCH_TESTER_MAIL_DAY = 'November 30, 2026' // set to the push day when launchTesterMail goes on

/** LIVE.newsMail's day in PRIVACY_LAST_UPDATED (EMAIL-UNSUB-1209): the day the site goes up with it on, before the first news email, never after (flip-switch.mjs --day sets it). */
export const NEWS_MAIL_DAY = 'December 13, 2026'

/** LIVE.emailCodes22's day (Terms 3, Privacy's sign-in lines): the day the site went up with it on. */
export const EMAIL_CODES_22_DAY = 'November 11, 2026'

/** LIVE.playtestSurvey's day in PRIVACY_LAST_UPDATED (legal-1113): the day the site went up with it on. */
export const PLAYTEST_SURVEY_DAY = 'November 13, 2026'

/** LIVE.playtestRetention's day in PRIVACY_LAST_UPDATED (legal-batch-1113): the day the site went up with it on. */
export const PLAYTEST_RETENTION_DAY = 'November 13, 2026'

/** LIVE.spyChatDisclosed's day in LEGAL_LAST_UPDATED (legal-1113): the day the site went up with the spies' chat named on Safety, Child Safety and the UK section, and Terms 6's recording line. */
export const SPY_CHAT_DISCLOSED_DAY = 'November 13, 2026'

/** LIVE.creatorInvites's day (Privacy and Terms 8): the day A3 (20261231999966_creator_invites_1112) is applied live. */
export const CREATOR_INVITES_DAY = 'November 14, 2026'

/** LIVE.creatorInviteData's day in PRIVACY_LAST_UPDATED: the day 20270101000010_creator_invite_data_1113 is applied live. Never earlier than CREATOR_INVITES_DAY. */
export const CREATOR_INVITE_DATA_DAY = 'November 14, 2026'

/** Your Browser's invite-list retention and launch-scope sentences (policy-1123): the day the site goes up with them. */
export const BROWSER_LIST_1123_DAY = 'November 23, 2026'

/** auto-suspend-1128: LIVE.autoSuspend1128's day in LEGAL_LAST_UPDATED (the publish day; set by flip-switch --day). Before step B goes live. */
export const AUTO_SUSPEND_1128_DAY = 'November 30, 2026'

/** SITE-PURCHASES-FLIP-1202 (MEMBERSHIP-COPY-AUDIT-1201 MUST 3): the day memberships go on sale (LIVE.purchases on, right after buying-on call 2); Terms' Last Updated. Privacy unchanged (PRIVACY.purchases already on). */
export const PURCHASES_ON_DAY = 'December 2, 2026'

/** anticheat-terms-1203: LIVE.antiCheat1203's day in LEGAL_LAST_UPDATED (the publish day; set by flip-switch --day). */
export const ANTI_CHEAT_1203_DAY = 'December 6, 2026'

/** site-sweep-1209 (owner's standing legal-text OK; not a material change: no TERMS_PUBLISHED or terms_version): Terms 4's party line drops '6 at a Game Night table of 12' (Game Night tables are 4 seats). Unconditional text; Last Updated never earlier than this day. */
export const TERMS_PARTY_GN_1209_DAY = 'December 9, 2026'
/** membership-promise-audit-1211 #4 (Terms fix; owner word 'terms fix ok'; not a material change: no TERMS_PUBLISHED or terms_version): Terms 3's two membership items drop the forward promise 'new ones included' (no new premium packs planned; every pack that isn't free stays unlocked). Unconditional text; Last Updated never earlier than this day. The publish day: re-date if the site goes up another day. */
export const TERMS_PACKS_1211_DAY = 'December 13, 2026'
export const LEGAL_LAST_UPDATED: string = latestOf(LIVE.membershipsOnly && LIVE.purchases ? PURCHASES_ON_DAY : null, sinceLlc(
  LIVE.tournaments
  ? 'December 4, 2026' // tournaments' Terms section: set to the day the site goes up with it on
  : LIVE.intelZero1117
    ? INTEL_ZERO_1117_DAY // Terms 9's Intel: every account's Intel to 0 right before launch, Game Night Intel earned given back (intel-zero-1117, D1 zero)
  : LIVE.appU62
    ? APP_U62_DAY // Terms 4's Flashing light notice: the role reveal on for everyone (photosens-u62)
  : LIVE.helpMembershipSwitch
    ? MEMBERSHIP_SWITCH_DAY // Terms 3's How to cancel: switching plans in the app, the two-memberships warning (audit-live-1118, row 85 + 62.15)
  : LIVE.partyNoMember
    ? PARTY_NO_MEMBER_DAY // Terms' party bullet: a party whose leader goes with no member left closes for everyone (party-no-member-1118, server row 107)
  : LIVE.practiceMembers
    ? PRACTICE_AI_DAY // Terms 3's membership item (practice games, included with every membership) and Terms 5's Play Online tutorial line (practice-members-1117, row 95)
  : LIVE.gnRewardsRules
    ? GN_REWARDS_RULES_DAY // Terms 5 and 9: Game Night pays Game Night Intel, the ★ titles and Game Night Intercepts; no night's titles, no winner's Enigma (legal-gn-1117, row 83, Fri Nov 20). If row 95 is applied BEFORE row 83, move these two lines above practiceMembers
  : LIVE.sameOdds
    ? SAME_ODDS_DAY // Terms 9's trade-up: every item of the next rarity with the same chance, whatever you own (legal-1116, 999888)
  : LIVE.tutorialGate1117
    ? TUTORIAL_GATE_1117_DAY // Terms 5: Play Online may ask you to pass a game's tutorial, not a C in its practice game (legal-gn-1117; on, re-date to the publish day)
  : LIVE.noPackPass1117
    ? NO_PACK_PASS_1117_DAY // Terms 3 and the short Terms: Monthly / Yearly Membership instead of the old name Pack Pass (no-pack-pass-1117)
  : LIVE.reputationBanMarket
    ? REPUTATION_BAN_MARKET_DAY // Terms 9: a reputation that becomes Banned closes your Black Market offers and listings (legal-1115, 999909)
  : LIVE.coverage1116
    ? COVERAGE_1116_DAY // Terms 4's Fair play: the only computer-controlled players are ours, tagged AI (legal-coverage-1116)
  : LIVE.safetyFacts1114
    ? SAFETY_FACTS_1114_DAY // Terms 8's private-room drawing line, the Community Rules' drawings paragraph and Child Safety's chat and drawing bullets (legal-cov2-1114)
  : LIVE.reputationHoldCap
    ? REPUTATION_HOLD_CAP_DAY // Terms 13: a fair-play hold caps the reputation at Good (legal-coverage-1114)
  : LIVE.tradeMinorSafety
    ? TRADE_MINOR_SAFETY_DAY // Child Safety's Trading bullet: an adult/minor lopsided trade either way is a child-safety case (legal-coverage-1114)
  : !LIVE.giftsTradable
    ? GIFTS_BOUND_DAY // U0: Terms 9's codes and gifts stay with the account, Intel we add is ordinary Intel (gift-rules-1108)
  : LIVE.creatorInvites
    ? CREATOR_INVITES_DAY // Terms 8: names held for someone we've invited (creator invites, legal-1113)
  : LIVE.drawingMinorRooms
    ? DRAWING_MINOR_ROOMS_DAY // Terms 8's automated tools: adults' drawings checked in private rooms where a minor can see them (drawing-minor-rooms-1111; added to Terms by friday-allon-read-1112)
  : LIVE.modCoverHold
    ? MOD_COVER_HOLD_DAY // Terms 8 and Child Safety: community moderators may hold a safety report the developer hasn't opened for 15 minutes (mod-cover-1111)
  : LIVE.appU61
    ? APP_U61_DAY // update 61 on phones: Terms 9's Rare Finds counters, Terms 13's Settings row (friday-allon-read-1112); the u61 group goes above Friday's
  : LIVE.reputation
    ? REPUTATION_DAY // legal/reputation-1110: Terms 13's reputation paragraph (moved up by legal-batch-1113: below the Nov 13 entries it never moved the date)
  : LIVE.spyChatDisclosed
    ? SPY_CHAT_DISCLOSED_DAY // legal-1113: the spies' chat named on Safety, Child Safety and Terms 22 (UK); Terms 6 "and record". On since Nov 13, above Friday's group (same day)
  : LIVE.memberLoyalty
    ? MEMBER_LOYALTY_DAY // Terms 3: member time and its stamps (reset when a membership ends, Lifetime the exception) and the price kept while a monthly or yearly membership renews (member-loyalty-1111)
  : LIVE.rarefindsOffers
    ? RAREFINDS_OFFERS_DAY // Terms 9's Rare Finds offers: the seller's discount, counters, a Decline's minimum, 24 h ends, the 30-minute take-back, the offer pause (rarefinds-offers-1111)
  : LIVE.ledgerUniquesOnly
    ? LEDGER_UNIQUES_DAY // Terms 9's collectibles bullet: the public ledger carries Uniques only (ledger-uniques-1111)
  : LIVE.partyLeaderLapse
    ? PARTY_LEADER_LAPSE_DAY // party-leader-lapse-1111: Terms' party bullet says a leader's membership ending closes the party
  : LIVE.codesNoMembership
    ? CODES_NO_MEMBERSHIP_DAY // Terms 3: codes never give a membership; store offer and promo codes
  : LIVE.testerGiftGame
    ? TESTER_GIFT_GAME_DAY // tester-gift-game-1111: Terms 9 names the testers' thank-you, its counted-game condition and whether its Intercepts trade (LIVE.testerGiftGame since friday-flips-1111)
  : LIVE.ncmecOnly
    ? NCMEC_ONLY_DAY // Terms 7, Child Safety and Safety's contacts: CSEA reported to NCMEC only (legal audit 1111); on since November 11, 2026, so it sits under Friday's group
  : LIVE.emailCodes22
    ? EMAIL_CODES_22_DAY // Terms 3: 2.2 signs in with an emailed code, older versions with a password (legal audit 1111)
  : LIVE.chatMildMask
    ? CHAT_MILD_MASK_DAY // mild-swear-mask-1111: Safety and the Terms' UK section say public tables censor everyday swear words
  : LIVE.coverage1110
    ? COVERAGE_1110_DAY // legal/coverage-1110: Terms 5's practice gate, Terms 9's test-phase Intel and never-tradable list
  : LIVE.testerMarket
    ? 'November 10, 2026' // Terms 9's Black Market bullet: "except during testing" (Beta 2's open market): the server opened it Nov 9 (app_config market.beta_players, 12:23 UTC); the site went up with it on Nov 10 UTC (launch-gaps-1110; Last Updated never moves back)
  : LIVE.interceptsInTrades
    ? INTERCEPTS_IN_TRADES_DAY // Terms 9: adults trade unopened Intercepts with friends (the app update that offers it)
  : LIVE.siteFull1107
    ? 'November 7, 2026' // site-full-1106: the site went up with it on
  : LIVE.safetyAnswers1106
    ? 'November 6, 2026' // the owner's child-safety answers (Child Safety: personal info refused with a minor, the chat safety check): the site went up with it on
  : LIVE.membershipWords1105
    ? 'November 5, 2026' // membership words (Terms 4 and 9: the under-18 hold is on iPhone and iPad): the site went up with it on
  : LIVE.helpTruth1105
    ? 'November 5, 2026' // help truth 4 (Terms 9: what's in an open trade is held; Community Rules: Game Nights, not events): the site went up with it on
  : LIVE.drawingWording1104
    ? 'November 4, 2026' // drawing-check wording (no page implies every drawing is caught): the site went up with it on
  : LIVE.accountNotices
    ? 'November 3, 2026' // the owner's support tools (20261208350000): set to the day the site goes up with it on
  : LIVE.partySizeCorrected
    ? 'November 3, 2026' // Terms 4: a party's size corrected to the live rule (up to 21 people, half a table, bigger parties in a private room): the site went up with it on
  : LIVE.membershipTerms
    ? 'November 2, 2026' // Terms 9: Buying a membership shown before the launch (B4): the site went up with it on
  : LIVE.tradeNoLimits
    ? 'November 2, 2026' // Terms 9: no daily or weekly trade limits for anyone (owner 2026-11-02): the site went up with it on
  : LIVE.tradeGatesNov2
    ? 'November 2, 2026' // Terms 9: friends trade right away, a 7-day-old account and 3 counted games (no level): the site went up with it on
  : LIVE.interceptsMarket
    ? 'November 2, 2026' // Terms 9: unopened Intercepts tradable and on the Black Market (feat/intercepts-market): set to the day the site goes up with it on
  : LIVE.mintedCollectibles
    ? 'November 1, 2026' // minted collectibles (Terms 9), the beta test chain live since Oct 31: the site went up with it on
  : LIVE.ranked
    ? 'December 4, 2026' // ranked's Terms paragraph: set to the day the site goes up with it on
    : LIVE.passwordless
    ? 'December 7, 2026' // sign-in codes instead of passwords (Terms 2): set to the day the site goes up with it on
    : LIVE.membershipsOnly && LIVE.purchases
      ? PURCHASES_ON_DAY // memberships only (Terms 3, 9; Safety; membershipsOnly on since October 30, 2026), visible once LIVE.purchases is on: set to the day purchases goes on
      : LIVE.blackMarket
      ? 'November 1, 2026' // Terms 9: the Black Market H3, the virtual-items and Intel lines (20261205100000): the site went up with it on
      : LIVE.messagesOnDeviceOnly && LIVE.microsoftOff
      ? 'November 1, 2026' // Terms 10: translation v3's bridge drop, messages sent to OpenAI only (Microsoft translates nothing): set to the day the site goes up with it on
      : LIVE.trading
      ? 'November 1, 2026' // Terms 9: trading between friends (Trades H3, the virtual-items line): the site went up with it on (trading switch-on day)
      : LIVE.usernameLimit
      ? 'October 31, 2026' // Terms' Rules for accounts: one username change every 30 days, an old name reserved 14 days (20261204120000): the site went up with it on
      : LIVE.socialFeatures
      ? 'October 31, 2026' // Terms 4's Friends, follows and parties, fair play in parties, section 8's Report Party: the site went up with it on (social switch-on day)
      : LIVE.volunteerModerators
      ? 'October 31, 2026' // Terms 8: volunteer community moderators (20261202460000): the site went up with it on
      : LIVE.membershipCodes
      ? 'October 31, 2026' // Terms 3: memberships given with a code (20261203440000): set to the day the site goes up with it on
      : LIVE.rmtGambling
      ? 'October 31, 2026' // Terms 9: no real-money trading, no gambling: set to the day the site goes up with it on
      : LIVE.uniquesRarer
      ? 'October 31, 2026' // Terms 9: 10 spare Legendaries for a Unique (app server 20261202450000_unique_rarity): set to the day the site goes up with it on
      : LIVE.intelCorrections
      ? 'October 30, 2026' // Terms 9's Intel corrections and the Intercepts take-back line (E1), and Terms 9's no-Intel-by-hand line and the reset's Intel (E0, WI): the site went up with both on
      : LIVE.intelLedger
      ? 'October 30, 2026' // Terms 9: no Intel by hand, the ledger kept whole, the launch reset's Intel (E0, WI): set to the day the site goes up with it on
      : 'October 28, 2026' // Intercepts on (Terms 9; Safety; Game Night rules) and Terms 6's Post Anonymously / Show My Name (20261201680000) and Packs Studio wording; the Community Rules' swearing line (section 5: fine in private packs, censored in Community, 20261201790000), Terms 6's reviewer edits to a Community submission (a mild swear hidden, an entry taken out, the theme changed; told to the creator; 20261201860000); before it, October 27, 2026 (Custom, Community and featured Packs), October 25 (section 5: no votes at Play Online tables), October 24 (QA 110)
), POLICY_AUDIT_1123_DAY, PRACTICE_INCLUDED_1201_DAY, WORDING_1125_DAY, !LIVE.giftsTradable ? GIFTS_BOUND_DAY : null, COVERAGE_1119_DAY, NP_1119_DAY, LIVE.helpGooglePassStop ? GOOGLE_PASS_STOP_DAY : null, LIVE.drawingMinorPeer1120 || LIVE.modDrawingsAdult1120 ? DRAWINGS_1120_DAY : null, LIVE.guestSaveBeforeBuy && LIVE.purchases ? GUEST_SAVE_BEFORE_BUY_DAY : null, LIVE.gnTiers4_1120 ? GN_TIERS4_1120_DAY : null, LIVE.oddsPublic1120 ? ODDS_PUBLIC_1120_DAY : null, LIVE.autoSuspend1128 ? AUTO_SUSPEND_1128_DAY : null, LIVE.resetDone ? RESET_DONE_DAY : null, LIVE.antiCheat1203 ? ANTI_CHEAT_1203_DAY : null, TERMS_PARTY_GN_1209_DAY, TERMS_PACKS_1211_DAY)

/**
 * "Last Updated" on the Privacy Policy and Delete Account, which can run ahead of the Terms (PRIVACY_AHEAD): the
 * day the ahead text goes up. Back to LEGAL_LAST_UPDATED at the launch. A switch prepared before its server side
 * goes live can carry its date here (LIVE.<switch> ? its day : the current date), so the one-line flip in LIVE moves
 * the date too; once the switch is on for good, fold this back to a plain string.
 */
/** sentry-1119: the Crash Reports item (and Sentry's line) now also describe release-health sessions, which go with the OTA that carries app commit c328d2ef5. Unconditional text; Last Updated never earlier than this day. */
export const SENTRY_SESSIONS_1119_DAY = 'November 19, 2026'
/** idle-line-1124: the sign-in item says you stay signed in until you sign out or go a long time without use (owner yes Nov 24; no number named, none is set in the app's config). Unconditional text; Last Updated never earlier than this day. */
export const IDLE_LINE_1124_DAY = 'November 24, 2026'

export const PRIVACY_LAST_UPDATED: string = latestOf(sinceLlc(
  LIVE.newsMail
    ? NEWS_MAIL_DAY // Account Information: news email to account holders, opt out by a "stop" reply or the unsubscribe option (PRIVACY-NEWS-EMAIL-1209)
  : LIVE.tournaments
  ? 'December 4, 2026' // the Tournaments item: set to the day the site goes up with it on
  : LIVE.bonusByPayPal1122
    ? BONUS_BY_PAYPAL_DAY // Test Versions: the one $50 bonus is sent by PayPal, not a gift card (policy-sync-1122, owner pick Nov 22)
  : LIVE.practiceStarts1120
    ? PRACTICE_START_DAY // Practice Games: each started game's row (game, role, seats, time), kept 15 days (legal-practice-1120)
  : LIVE.playtestTremendous
    ? PLAYTEST_TREMENDOUS_DAY // Test Versions: Beta 3's thank-yous through Tremendous; providers' paragraph (legal-1116)
  : LIVE.appU62
    ? APP_U62_DAY // Chat Messages: the spies' chat named "Spy Channel", as update 62 names it (legal-coverage-1116; Beta 3, Nov 24)
  : LIVE.helpMembershipSwitch
    ? MEMBERSHIP_SWITCH_DAY // Purchases: the records also tell you when you pay for two memberships at once (audit-live-1118, row 85 + 62.15)
  : LIVE.practiceMembers
    ? PRACTICE_AI_DAY // Practice Games: members only, the per-UTC-day count, the tutorial as Play Online's step, the AI rating for members (practice-members-1117, row 95)
  : LIVE.gnRewardsRules
    ? GN_REWARDS_RULES_DAY // Game Night: Game Night Intel's history, the ★ counts; Intercepts bought with Game Night Intel; no Game Night titles minted (legal-gn-1117, row 83). If row 95 is applied BEFORE row 83, move these two lines above practiceMembers
  : LIVE.drawingCheckWithdraw
    ? DRAWING_CHECK_WITHDRAW_DAY // Drawing Checks: withdrawing the agreement in Settings, and its Data Retention line (privacy-anchors-1115, 999902 + u62.12)
  : LIVE.heavyReads
    ? HEAVY_READS_DAY // Rate Limits: the heavy reads' per-account count and the one alert a day (legal-coverage-1116, 999875)
  : LIVE.communitySearchShown
    ? COMMUNITY_SEARCH_DAY // Community Packs: search also reads the translated name, description and theme (legal-coverage-1116, 999873)
  : LIVE.tutorialGate1117
    ? TUTORIAL_GATE_1117_DAY // Practice Games: Play Online opens a game once you've passed its tutorial, not a C in its practice game (legal-gn-1117; on, re-date to the publish day)
  : LIVE.noPackPass1117
    ? NO_PACK_PASS_1117_DAY // Purchases: Monthly / Yearly Membership instead of the old name Pack Pass (no-pack-pass-1117)
  : LIVE.reputationBanMarket
    ? REPUTATION_BAN_MARKET_DAY // the Black Market item: a reputation that becomes Banned closes the account's offers and listings (legal-1115, 999909)
  : LIVE.coverage1116
    ? COVERAGE_1116_DAY // the developer's alerts, the moderators' view, Vercel's firewall and Your Browser's cookie line (legal-coverage-1116)
  : LIVE.payPalTiming1116
    ? PAYPAL_TIMING_1116_DAY // Test Versions: the PayPal address is deleted once the test's thank-yous are sent, with the survey (legal-1116)
  : LIVE.siteStorage1115
    ? SITE_STORAGE_1115_DAY // Your Browser: what the website keeps in the browser (language, light or dark, per-visit notes) (legal-1115)
  : LIVE.modGuard
    ? MOD_GUARD_DAY // the community moderators' read log, burst pause and pack recusal (legal-cov2-1114, 999925)
  : LIVE.resetArchiveForget
    ? RESET_ARCHIVE_FORGET_DAY // AfterDeletion: a deletion forgets the account in the Dec 7 reset copies (legal-cov2-1114, 999938)
  : LIVE.guestDeleteWording1114
    ? GUEST_DELETE_WORDING_DAY // Privacy's guest Delete Account wording, AfterDeletion's network code and rate-limit notes (guest-delete-1114)
  : LIVE.safetyFacts1114
    ? SAFETY_FACTS_1114_DAY // Drawing Checks, Data Retention, Age, reputation and creator invites: the Nov 14 child-safety files (legal-cov2-1114)
  : LIVE.reputationHoldCap
    ? REPUTATION_HOLD_CAP_DAY // Safety Information's reputation: a fair-play hold caps it at Good (legal-coverage-1114)
  : LIVE.exportOthersAge
    ? EXPORT_OTHERS_AGE_DAY // A copy of your data: other players' under-18 marks and the Dec 7 reset copies left out (dexp-1114, PLAN B16)
  : LIVE.tradeWatchEvidence
    ? TRADE_WATCH_EVIDENCE_DAY // Trades + retention: child-safety trade evidence kept at least 1 year (legal-coverage-1114)
  : LIVE.tradeMinorSafety
    ? TRADE_MINOR_SAFETY_DAY // Safety Information: an adult/minor lopsided trade either way is a child-safety case (legal-coverage-1114)
  : LIVE.practiceNoAi
    ? PRACTICE_NO_AI_DAY // Practice Games: the practice bots run on the device, no AI (legal-coverage-1114)
  : LIVE.launchTesterMail
    ? LAUNCH_TESTER_MAIL_DAY // the launch email to the 2.2 testers (store-privacy-1108): the day the site goes up with it on, before the send
  : LIVE.practiceAi
    ? PRACTICE_AI_DAY // the Practice Games item's OpenAI rating (was low in the chain, where its flip moved nothing)
  : LIVE.creatorInviteData
    ? CREATOR_INVITE_DATA_DAY // creator invites in A copy of your data, deleted with the account, unused ones expire after 60 days, ended ones deleted after 90 (creator-invite-data-1113)
  : LIVE.creatorInvites
    ? CREATOR_INVITES_DAY // Accounts We Set Up for Creators, its retention and deletion lines (legal-1113)
  : LIVE.drawingMinorRooms
    ? DRAWING_MINOR_ROOMS_DAY // Drawing Checks: adults' drawings checked in private rooms where a minor sits (drawing-minor-rooms-1111)
  : LIVE.modCoverHold
    ? MOD_COVER_HOLD_DAY // Data Sharing: what community moderators see of a safety report the developer hasn't opened for 15 minutes (mod-cover-1111)
  : LIVE.archiveHoldersList
    ? ARCHIVE_HOLDERS_LIST_DAY // the Archive's list of all Uniques names each holder too, by a Unique's page's rule (archive-holder-uniques-1113)
  : LIVE.appU61
    ? APP_U61_DAY // update 61 on phones: Safety Information's Settings row and the moderators' view of a tier (friday-allon-read-1112); the u61 group goes above Friday's
  : LIVE.reputationExport
    ? REPUTATION_EXPORT_DAY // A copy of your data: the reputation tier, reason and history are in it, the score and its points aren't (reputation-export-1113)
  : LIVE.reputation
    ? REPUTATION_DAY // legal/reputation-1110: Safety Information's reputation and the chat filter's daily count (moved up by legal-batch-1113: below the Nov 13 entries it never moved the date)
  : LIVE.playtestRetention
    ? PLAYTEST_RETENTION_DAY // Test Versions: sign-ups deleted within a week after the test (Beta 2's Nov 19, Beta 3's Dec 1), none kept for a later test, deletion on request, the clip consent (legal-batch-1113)
  : LIVE.playtestSurvey
    ? PLAYTEST_SURVEY_DAY // Test Versions: the playtest exit survey (username + PayPal), seat confirms, survey answers kept without identifiers, one invite to the next test (legal-1113)
  : LIVE.memberLoyalty
    ? MEMBER_LOYALTY_DAY // Purchases: the membership-period record; Data Sharing: the member time on the player sheet (member-loyalty-1111)
  : LIVE.practiceResults
    ? PRACTICE_RESULTS_DAY // Practice Games: each finished practice game's result, best grades, the Practice Ace title, the spies' chat note (privacy-practice-results-1112; Friday group, step 47)
  : LIVE.rarefindsOffers || LIVE.rarefindsOfferPush
    ? RAREFINDS_OFFERS_DAY // the Black Market item's offer ends, counters and offer pause; Social Notifications' Rare Finds buyer pushes (rarefinds-offers-1111)
  : LIVE.ledgerUniquesOnly
    ? LEDGER_UNIQUES_DAY // Collectibles and the public ledger: Uniques only on it, the monthly snapshot (ledger-uniques-1111)
  : LIVE.retentionSweep
    ? RETENTION_SWEEP_DAY // Data Retention: the short-lived records deleted on the clock by the hourly sweep, and only a daily count kept (retention-sweep-1111)
  : LIVE.unconfirmedSignups
    ? UNCONFIRMED_SIGNUPS_DAY // Data Retention: never-confirmed email sign-ups deleted about 24 hours after the last confirmation email (unconfirmed-signups-1111)
  : LIVE.codesNoMembership
    ? CODES_NO_MEMBERSHIP_DAY // Creator and Reward Codes: membership no longer among a code's rewards
  : LIVE.marketMedian
    ? MARKET_MEDIAN_DAY // the Market's prices as medians, three pairs of players (market-median-1111)
  : LIVE.emailCodes22
    ? EMAIL_CODES_22_DAY // Rate Limits, security logs, Resend, the deletion summary: 2.2's sign-in codes beside older versions' passwords (legal audit 1111)
  : LIVE.archiveHolders
    ? ARCHIVE_HOLDERS_DAY // the Archive names a Unique's holder today when their profile is public (archive-holder-1110)
  : LIVE.marketSite
    ? MARKET_SITE_DAY // the Market (market-site-1110): the Black Market's public prices, aggregates only (Data Sharing)
  : LIVE.coverage1110
    ? COVERAGE_1110_DAY // legal/coverage-1110: test-phase Intel, the testers' list, practice progress, the Arcade, Paper Trail for watchers
  : LIVE.exportTesters
    ? EXPORT_TESTERS_DAY // Your Rights' data export: problem reports and the beta tester list in, testers' email hashes out (export-reports-1110)
  : LIVE.uniqueArchive
    ? 'November 10, 2026' // the Archive: each Unique's sales and prices on its own page (rarefinds-page-1110). The site went up with it on Nov 9, 2026 (srv-apply-1110a: server 20261109195256, ledger v5), but the page already said November 10 (practiceReportLog, eadaffb) and Last Updated never moves back, so it stays November 10
  : LIVE.practiceReportLog
    ? 'November 10, 2026' // Practice Games: the last practice game sent with Report a Problem when left ticked (privacy-reports-1109)
  : LIVE.sketchConsentRecord
    ? SKETCH_CONSENT_RECORD_DAY // Drawing Checks: the AGREE kept with the account (policy-1108): the day the site goes up with it on
  : LIVE.reminderNetworkCap1108
    ? 'November 8, 2026' // the reminder form's per-network count (srv-security-1108): the site went up with it on (server 20261109023637 = Nov 8 21:36 ET)
  : LIVE.storePrivacy1108
    ? 'November 8, 2026' // store-privacy-1108: dictation's listen-for words, the host's request logs (IP Address): the site went up with it on
  : LIVE.deleteSteps1108
    ? 'November 8, 2026' // Delete Account's steps and "within one month" (delete-account-1108): the site went up with it on
  : LIVE.interceptsInTrades
    ? INTERCEPTS_IN_TRADES_DAY // the Intercepts item: an unopened one offered in a trade (the app update that offers it)
  : LIVE.launchReminder
    ? 'November 7, 2026' // Launch Reminder, the form on /hello: set to the day the site goes up with it on
  : LIVE.siteFull1107
    ? 'November 7, 2026' // site-full-1106: the site went up with it on
  : LIVE.safetyAnswers1106
    ? 'November 6, 2026' // the owner's child-safety answers: personal info refused with a minor, Chat Safety Checks, "never sent to OpenAI to be translated": the site went up with it on
  : LIVE.membershipWords1105
    ? 'November 5, 2026' // membership words (Reminders and Notifications: the under-18 hold is on iPhone and iPad): the site went up with it on
  : LIVE.helpTruth1105
    ? 'November 5, 2026' // help truth 4 (a minor's Community pack answer waits for 7 AM; Spy Talk's Questions; Game Nights, not events): the site went up with it on
  : LIVE.drawingWording1104
    ? 'November 4, 2026' // drawing-check wording (no page implies every drawing is caught): the site went up with it on
  : LIVE.accountNotices
    ? 'November 3, 2026' // the owner's support tools (20261208350000): set to the day the site goes up with it on
  : LIVE.partySizeCorrected
    ? 'November 3, 2026' // the Party and Party Chat item: a party's size corrected to the live rule (up to 21 people): the site went up with it on
  : LIVE.childSafetyHolds
    ? 'November 3, 2026' // child-safety holds: flagged lines kept with the case, party chat flagged, the hold on deletion
  : LIVE.integrityProbes
    ? 'November 2, 2026' // fair play: notes of requests the app never makes (90 days): the site went up with it on
  : LIVE.dataRights
    ? 'November 2, 2026' // Your Rights (how each right is met, the request record), California (no selling or sharing), Children's Privacy (parents' requests), fair-play retention: the site went up with it on
  : LIVE.gameDeviceChecks
    ? 'November 2, 2026' // the Trades item and Device Information: the device each game is played from, 90 days: the site went up with it on
  : LIVE.tradeGatesNov2
    ? 'November 2, 2026' // the Trades item: counted games and the account's age decide who can trade: the site went up with it on; also If SpySocial Changes Hands (business transfers), added November 2, 2026
  : LIVE.interceptsMarket
    ? 'November 2, 2026' // the Intercepts item: unopened Intercepts traded and sold for Intel (feat/intercepts-market): set to the day the site goes up with it on
  : LIVE.mintedCollectibles
    ? 'November 1, 2026' // the Collectibles item (beta test chain live since Oct 31): the site went up with it on
  : LIVE.ranked
    ? 'December 4, 2026' // the Ranked item: set to the day the site goes up with it on
    : creatorShortLive(LIVE)
      ? CREATOR_SHORT_DAY // the YouTube item (the home page's creator Short): the day the site goes up with it on
    : LIVE.passwordless
    ? 'December 7, 2026' // sign-in codes instead of passwords: set to the day the site goes up with it on
    : LIVE.banTombstone
    ? 'December 7, 2026' // sanction records kept after a deletion (ban tombstone): set to the day the site goes up with it on
    : LIVE.blackMarket
    ? 'November 1, 2026' // the Black Market item, Market Watch, market codes by Resend, the Intel and Intercepts lines (20261205100000): the site went up with it on
    : LIVE.moneyChatSignals
    ? 'November 1, 2026' // Chat Messages: the record of a refused real-money offer (Integrity F3, 20261204160000): set to the day the site goes up with it on
    : LIVE.messagesOnDeviceOnly && LIVE.microsoftOff
    ? 'November 1, 2026' // Translation v3's bridge drop: Microsoft translates nothing (its provider item and the packs' fallback gone): set to the day the site goes up with it on
    : LIVE.messagesOnDeviceOnly
    ? 'November 1, 2026' // Translation v3: Microsoft off for messages (under-16, undeclared and not-agreed lines only on the readers' devices): set to the day the site goes up with it on
    : LIVE.translateSendTime
    ? 'November 1, 2026' // Translation v3: messages translated by OpenAI when they're sent: set to the day the site goes up with it on
    : LIVE.socialLimits
    ? 'November 1, 2026' // social spam limits' count of daily-limit hits (20261204150000): set to the day the site goes up with it on
    : LIVE.trading
    ? 'November 1, 2026' // the Trades item, Trade Watch, device codes, trade codes by Resend: the site went up with it on (trading switch-on day)
    : LIVE.usernameLimit
    ? 'October 31, 2026' // Account Information: past usernames and when they changed, for the 30-day limit (20261204120000): the site went up with it on
    : LIVE.socialFeatures
    ? 'October 31, 2026' // friends, follows, profiles, party and party chat, social notifications, Social Watch: the site went up with it on (social switch-on day)
    : LIVE.volunteerModerators
    ? 'October 31, 2026' // Data Sharing: volunteer moderators, what they see, their confidentiality agreement (20261202460000): the site went up with it on
    : LIVE.integritySignupNetwork
    ? 'October 31, 2026' // the sign-up network code and network blocks (Integrity): set to the day the site goes up with it on
    : LIVE.ipVault
    ? 'October 31, 2026' // IP Address: sign-up and sign-in IP addresses kept encrypted (IP vault): the site went up with it on
    : LIVE.membershipCodes
    ? 'October 31, 2026' // Creator and Reward Codes: membership among a code's rewards (20261203440000): set to the day the site goes up with it on
    : LIVE.playtestPayPal
    ? 'October 31, 2026' // Test Versions: the paid playtest's sign-up form and its PayPal email (deleted once paid): the site went up with it on
    : LIVE.membershipsOnly
      ? 'October 30, 2026' // Purchases and the deletion summary: memberships only (Privacy shows purchases ahead): the site went up with it on
      : LIVE.intelCorrections
      ? 'October 30, 2026' // Intel Corrections, Resend's copies to support@, the public digest (E1), and the Intel ledger kept for good without the account (E0): the site went up with both on; the same day, Usage Data's Beta Pin dates moved with the launch (December 8, 2026; accounts created before December 7, 2026)
      : LIVE.intelLedger
      ? 'October 30, 2026' // the Intel ledger kept for good without the account, its client part 2 years (E0): set to the day the site goes up with it on
      : 'October 28, 2026' // the Intercepts item, AI Players (spybots), Test Versions, the packs' Post Anonymously / Show My Name and Studio facts, the pack review notices' push, child-safety preservation, every pack translated by OpenAI (Microsoft only as the fallback: translate-pack v4), the AI pre-review of Community submissions and the reviewer's edits told to the creator (app server 20261201860000; policy first, the same day); before it, October 27, 2026 (Custom, Community and featured Packs, pack auto-translate), October 25 (owner live moderation), October 24 (QA 110)
), POLICY_AUDIT_1123_DAY, PRACTICE_INCLUDED_1201_DAY, WORDING_1125_DAY, !LIVE.giftsTradable ? GIFTS_BOUND_DAY : null, SENTRY_SESSIONS_1119_DAY, IDLE_LINE_1124_DAY, COVERAGE_1119_DAY, NP_1119_DAY, LIVE.helpGooglePassStop ? GOOGLE_PASS_STOP_DAY : null, LIVE.testerOnboard ? TESTER_ONBOARD_DAY : null, LIVE.intelZero1117 ? INTEL_ZERO_1117_DAY : null, LIVE.drawingMinorPeer1120 || LIVE.modDrawingsAdult1120 ? DRAWINGS_1120_DAY : null, LIVE.guestSaveBeforeBuy && PRIVACY.purchases ? GUEST_SAVE_BEFORE_BUY_DAY : null, LIVE.csAutoPreserve ? CS_AUTO_PRESERVE_DAY : null, LIVE.browserLegal ? BROWSER_LIST_1123_DAY : null, LIVE.appU62 ? APP_U62_DAY : null, LIVE.gnTiers4_1120 ? GN_TIERS4_1120_DAY : null, LIVE.savedLooks1122 ? SAVED_LOOKS_1122_DAY : null, LIVE.marketWatch1122 ? MARKET_WATCH_1122_DAY : null, LIVE.drawingMinorLeft1122 ? DRAWING_MINOR_LEFT_1122_DAY : null, LIVE.drawingMinorLeft1122 && LIVE.exportMinorLeftSkip ? EXPORT_MINOR_LEFT_SKIP_DAY : null, LIVE.gnRecap1124 ? GN_RECAP_1124_DAY : null, LIVE.gameDeviceChecks ? ONEDEVICE_DAY : null, PRIVACY_1201_DAY, LIVE.resetDone ? RESET_DONE_DAY : null, LIVE.banTombstone ? BAN_TOMBSTONE_DAY : null, LIVE.reportTriage1127 ? REPORT_TRIAGE_1127_DAY : null, creatorShortLive(LIVE) ? CREATOR_SHORT_DAY : null)

/**
 * The launch text that no feature switch covers: the UK online safety text (Terms section 7's line on suicide,
 * self-harm, eating disorders and dangerous challenges, section 8's pointer to section 22, section 22 itself
 * (components/legal/UkOnlineSafety), and the Community Rules' matching line) and the Safety page (/safety, its route
 * and its footer link; it points to section 22). false holds all of it back, so the Terms, the Rules and the site
 * render as on the website's main before this branch. It follows LIVE.launchSite (website-check-1103: on its own, a
 * launch flip of launchSite left /safety a 404 while the app's Safety Tips link points there once safety_page_live is
 * on), so the launch flip turns it on in the same change, when the Terms are published again. Its own text follows the
 * feature switches in LIVE, like the rest of the Terms.
 */
export const ONLINE_SAFETY_TEXT: boolean = LIVE.launchSite

/**
 * Whether the site sends people to the stores (owner Nov 7). Until the launch the stores hold the old 2.1.1, so the home page,
 * /join, /join/e, the password page and Contact show the launch date and the reminder instead (components/ui/LaunchReminder).
 * It follows LIVE.launchSite: the launch flip brings every store button and line back, with nothing else to change.
 */
export const STORES_OPEN: boolean = LIVE.launchSite || LIVE.storesLive

/** The reset at the store release has run, or the launch has (reset-done-1128): the reset text is told in the past tense. */
export const RESET_DONE: boolean = LIVE.launchSite || LIVE.resetDone

/**
 * The May 1, 2026 Terms promised at least 30 days' notice before material new terms take effect.
 * People who used SpySocial before these Terms were published are bound by them from TERMS_EFFECTIVE_FOR_EXISTING,
 * or earlier if they accept them in the app; everyone else from their first use or acceptance. Whenever the Terms
 * gain material sections (the 2.2 launch does: see the top of this file), publish them again: TERMS_PUBLISHED the
 * day they go up, TERMS_EFFECTIVE_FOR_EXISTING 30 days later, and the version they replace first in TERMS_PREVIOUS
 * (newest first; the page names each one).
 */
export const TERMS_PUBLISHED = 'October 4, 2026'
export const TERMS_EFFECTIVE_FOR_EXISTING = 'November 3, 2026'
export const TERMS_PREVIOUS: readonly string[] = ['May 1, 2026']
