/* Pit & Quarry Roundtable app: settings shared by the page and the service worker. */
const APP_VERSION = "2026.12.17.3";

/* Firebase (shared announcements and push): web app "P&Q Roundtable" in the NCM Summit
   project lpgsummittest-3ea64, with its own database instance pq-roundtable-2026.
   Push is sent by pqPushQueue in ~/Documents/Claude/Projects/Summit Push Server.
   Local previews (localhost) always run in demo mode, where announcements stay on
   this device, unless the address ends in ?live=1. */
const FIREBASE = {
  config: {
    apiKey: "AIzaSyBJqKXfi7Eko-hBZ3D15I8a1ZA8cirXRI8",
    authDomain: "lpgsummittest-3ea64.firebaseapp.com",
    databaseURL: "https://pq-roundtable-2026.firebaseio.com",
    projectId: "lpgsummittest-3ea64",
    storageBucket: "lpgsummittest-3ea64.firebasestorage.app",
    messagingSenderId: "352075229471",
    appId: "1:352075229471:web:ee8fa525e2ee4010b7682a"
  },
  vapidKey: "BNF5yMIsbXIx4cvIF9_2-8Jj2M71VQHYqz0_IJ-MODX6D5eZsBcRjJXPGMhKZXvjX2fpqjKtavWwQz_nOttVNTQ"
};
/* Proof of concept only: the 2026 event is over, so with this on the app opens as if it were
   mid-event (see the Preview clock). Set it to false for a real event; the app then follows the
   real date and switches to the after-event screen a week after the last day. */
const DEMO_PAST_EVENT = true;
/* iPhone tap haptics (see haptic() in app.js). Unofficial: set to false if it ever misbehaves. */
const IOS_HAPTICS = true;
const PUSH_TITLE = "P&Q Roundtable";

/* P&Q staff enter a code once per device before sending an announcement.
   Only its SHA-256 hash is kept here. */
/* The staff code. false = off: anyone signed in under a P&Q staff name can send announcements, open the
   staff reports and download or remove photos. Set to true to ask for the code again. */
const STAFF_CODE_ON = false;
const STAFF_CODE_HASH = "a0c91c5601b6b5349aa35096f12e185b95a029e5fb484184810cbd3344c0ddc2";
