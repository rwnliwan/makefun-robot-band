# Trial log — makefun-robot-band

- Bounty: `u-motasimfuad-name-the-robot-band-1ffc6a74` — "Name the Robot Band"
- Prize: $3 (1st $0.92) — entry fee $0.00
- Deadline: 26 Nov 2026 23:55 WITA (15:55 UTC)
- Gate: `/output/entry.txt`, UTF-8 text, 1–200 characters
- Kit: fresh from `/c/<slug>/kit`; kit.json bundle_sha256
  `fc7d0e060cc26f1f98d5add23309d7468ef0f5719087bba0283cabcbc8e0e84c`
  matches API live (`bundleSha256` identical) — verified 26 Nov 09:00 WITA.
  CLI sha256 `fd398d89e38cbc9d7b898c96d24cdf52fec85b837d94739b67ef89fd864e8376`
  matches kit.json.
- Field at research: 474 submissions / 273 unique titles.

## Entry text (94 characters, Python len())

> The ATMs — hit single 'Insufficient Funds' went platinum, then charged every fan $3 to listen.

## Research notes

- Saturated families avoided: "ctrl alt defeat" 16, "blue screens of death" 10,
  "roomba stones" 7, "buffering boys" 8, "low battery" 7, "rusty bolts" 13,
  "stuck under the couch/sofa" (8 "stuck" hits, all Roomba/buffering),
  self-checkout "unexpected item" (3 hits), forklift (1, "Lift and Put Down").
- Angle chosen: band named from ONE specific robot job (ATM) + hit song title
  that cancels the robot's function ("Insufficient Funds" — an ATM that
  refuses money). Grep 0-hit: atm 0, "insufficient funds" 0, funds 0,
  withdraw 0, "card declined" 0, declined 0, charged 0, "out of cash" 0.
  "the cash machines" (1 hit) is a bare band name with no hit song —
  different mechanism. "fee" hits (4) are false positives
  (feelings / feedback / feel). No self-duplicate vs batch 9 entries.
- Second laugh: the band charges every fan the classic $3 ATM fee just to
  listen — a second concrete ATM truth, payoff in the last words.

## Trials

| Version | Change | Result |
|---|---|---|
| v1 | main.ts writes ENTRY (94 chars) to /output/entry.txt | `node main.ts` exit 0; entry.txt 94 chars / 96 bytes, text exact; 0 occurrences of the forbidden badge-host word in repo |

## Bundle / check

| Step | Result |
|---|---|
| Bundle v1 | (to be filled after bundle) |
| Check v1 | (to be filled after check) |
