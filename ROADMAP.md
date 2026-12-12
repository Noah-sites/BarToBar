# BarToBar development roadmap

Current release: **v0.2.1** — offensive positioning and passing lanes.

Design principles: fast, fun arcade hockey inspired by the genre; keep assisted shot aiming, two-handed controls (WASD, left Shift, J pass/switch, Space shoot, K deke/poke, I hold to shield, L check), touch controls, momentum-based skating, and comparable core physics for both teams. Test every release and increment the visible version and commit message.

## Release history

- v0.1: playable 5-on-5 foundation; pause controls, shared pass/switch, scaled rink, skating momentum and coordinated defense.
- v0.1.1: timing-based faceoffs (J at DROP), possession protection and assisted receiving, impact-based checks with cooldown and stamina costs, slightly stronger glide braking, tactical player cycling, defensive commitment and recovery, and goalie tracking/reaction/depth/rebounds. Shot aim assist unchanged.

- v0.2: directional lateral dekes with momentum and cooldown, animated stickhandling, hold-to-protect puck with speed/stamina tradeoff, directional poke checks and shared AI access to the same actions. Preserves existing shooting aim assist.

- v0.2.1: dynamic offensive roles on rushes and in the offensive zone, far-post and slot movement, outlets and safety coverage, open-space and passing-lane scoring, stable assignments, improved pass targeting. Both teams use the planner; shooting aim assist unchanged. Advanced breakout/cycling systems remain planned for v0.4.

## Planned feature waves

| Version | Focus |
| --- | --- |
| v0.2 | Complete: dekes, stickhandling, puck protection and poke checks. |
| v0.2.1 | Complete: offensive positioning and passing lanes, prioritized before puck physics. |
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

v0.2: ten targeted mechanic assertions passed; three scripted matches (Rookie 11–0, Pro 8–1, All-Star 5–8) completed with no invalid physics states. Player/AI successful dekes: 97/14, 100/24, 87/45; successful pokes: 35/12, 31/23, 31/17. Human playtesting needed to tune frequent dekes, guard effectiveness, and Rookie/Pro difficulty. No physical-device or live deployment verification.

v0.2.1: six mirrored positioning scenarios passed (rush, deep zone, behind the net for both teams); four distinct support roles per scenario and minimum target separation 88–149 units. Three scripted games finished without invalid physics states (Rookie 18–0, Pro 4–0, All-Star 2–6); the spread suggests difficulty and scoring still need manual tuning. Scripted pass samples were small for Tampa. No live deployment or physical-device verification.

## Development practice

Keep future feature waves separate. Reuse existing systems, avoid unnecessary dependencies, audit and test both teams, preserve responsive controls and performance. Do not implement planned features until requested.
