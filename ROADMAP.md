# BarToBar development roadmap

Current release: **v0.1.1** — gameplay balance.

Design principles: fast, fun arcade hockey inspired by the genre; keep assisted shot aiming, two-handed controls (WASD, left Shift, J pass/switch, Space shoot, L check), touch controls, momentum-based skating, and comparable core physics for both teams. Test every release and increment the visible version and commit message.

## Release history

- v0.1: playable 5-on-5 foundation; pause controls, shared pass/switch, scaled rink, skating momentum and coordinated defense.
- v0.1.1: timing-based faceoffs (J at DROP), possession protection and assisted receiving, impact-based checks with cooldown and stamina costs, slightly stronger glide braking, tactical player cycling, defensive commitment and recovery, and goalie tracking/reaction/depth/rebounds. Shot aim assist unchanged.

## Planned feature waves

| Version | Focus |
| --- | --- |
| v0.2 | Dekes, stickhandling, puck protection and poke checks; low-risk defensive alternatives. |
| v0.3 | Elevated puck physics, saucer passes, wrist/slapshot differentiation, deflections, rebound heights; keep aim assist. |
| v0.4 | Tactical AI: breakouts, offensive cycling, forechecks, rushes, defensive gaps and open passing lanes. |
| v0.5 | Player attributes and distinct teams: speed, acceleration, agility, shooting, passing, strength, stickhandling, defense. |
| v0.6 | Penalties, power plays, line changes and stamina. |
| v0.7 | Graphics, animation, skating poses, presentation and sound overhaul. |
| v0.8 | Tournaments and playoffs. |
| v0.9 | Roguelite campaign: roster building, progressively harder opponents, abilities and upgrades. |
| v1.0 | Polish, performance, accessibility and release testing. |

## Balance watchlist

Six scripted matches before and after v0.1.1: loose-puck time roughly 66% to 30%; successful checks about 135 to 102 per game. All six updated matches finished without invalid physics states. Difficulty results: Rookie 2/2 wins, Pro 2/2, All-Star 0/2. Higher scoring, rising turnover counts and lower pass-completion rate in this particular scripted sample remain areas to refine. Scripted tests are not a substitute for manual playtesting; faceoff reaction windows and goaltender tuning particularly need human feedback.

## Development practice

Keep future feature waves separate. Reuse existing systems, avoid unnecessary dependencies, audit and test both teams, preserve responsive controls and performance. Do not implement planned features until requested.
