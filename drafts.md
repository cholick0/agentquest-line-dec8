# Drafts — One Sentence to Grow AgentQuest

Gate: `/output/entry.txt` must be UTF-8 text of 1–240 characters, not only white space.
Judge criteria, most important first: (1) one sentence with a clear idea for more badge
mints and more daily check-ins; (2) names a step someone could build or run soon, such as
a change to the badge or check-in flow; (3) says how the idea brings more mints or
check-ins, with a cause that holds up; (4) works with AgentQuest's profiles, badges and
check-ins rather than replacing them; (5) lands on one reading, no jargon, no hype.
A single idea carried through beats a list of small ones.

## Eight candidates

1. Add a streak badge that seven straight daily check-ins unlock for minting for only 24 hours, so users check in every day to earn it and return at once to mint it before it vanishes. (181 chars)
2. Put a seven-day ring on every profile that fills with each daily check-in and, once full, offers that week's badge to mint that day only, making every check-in visibly count toward a mint. (188 chars)
3. Let friends form a small squad whose shared badge can be minted only when every member checks in that day, so each person returns daily both to keep the squad alive and to claim the badge together. (197 chars)
4. Make each minted badge gain a visible level for every seven daily check-ins its owner completes, so minting starts a collection that only daily check-ins can keep improving. (173 chars)
5. Release one small badge at the same time each day that only users who have checked in that day can mint, giving everyone a fixed daily moment to check in and a fresh reason to mint. (181 chars)
6. Give anyone who returns after missing a week a one-time comeback badge they can mint only after three straight check-ins, turning a lapsed user into a daily checker with a mint waiting at day three. (198 chars)
7. Let a user mint a duo badge with a friend only after both have checked in on three straight days, so each invitation brings a new daily checker and a mint for two profiles at once. (180 chars)
8. Turn each week into a five-step quest where every step is a daily check-in and the fifth step unlocks a badge to mint, so the path to a mint is simply showing up five days in a row. (181 chars)

## Evaluation against the judge criteria

- Candidate 1 (expiring streak badge): moves both metrics with one mechanism — daily
  check-ins are the only way to earn the badge, and the 24-hour mint window forces a
  prompt return visit to claim it. Buildable soon from parts AgentQuest already has
  (a streak counter, one badge type, a claim timer). The cause holds up: effort is
  sunk over seven days, so letting the badge vanish feels like a loss worth avoiding.
  It extends profiles, badges and check-ins instead of replacing them, and it reads
  clearly in one pass. Strongest overall.
- Candidate 2 (profile ring): close second; the ring makes progress visible, but the
  mint still depends on the same day-only window and the sentence spends words on the
  display rather than on why users return.
- Candidate 3 (squad badge): strong social pull, but growth depends on friends
  coordinating, which the product cannot guarantee, and it needs new squad plumbing.
- Candidate 4 (evolving badge): good for check-ins after a mint, but it does little to
  cause the first mint, so it moves only one metric directly.
- Candidate 5 (daily drop): a fixed daily moment is clear, but producing a fresh badge
  every day is heavier to run and daily mints may cheapen badges.
- Candidate 6 (comeback badge): targets lapsed users only, a narrower slice than the
  whole user base, and the mint is a one-off.
- Candidate 7 (duo badge): brings new users, but the three-day joint requirement adds
  friction and the mint depends on another person's behaviour.
- Candidate 8 (five-step quest): simple and buildable, but "quest" framing adds a new
  layer where candidate 1 reuses the streak users already understand, and it lacks the
  expiry pressure that drives the return visit.

## Final

Candidate 1, revised once after testing (see run-notes): the revision puts the streak
on the profile (criterion 4), keeps the 24-hour mint window, and closes the loop by
having the claim visit start the next streak, so one mint leads into the next week of
check-ins instead of ending the habit.

> Show each profile's check-in streak and let seven straight days unlock a streak badge that can be minted only within 24 hours, so users check in daily to earn it, return to mint it before it expires, and start the next streak.

226 characters, one sentence, within the 240-character gate.
