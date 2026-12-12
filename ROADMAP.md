# BarToBar development roadmap

Current release: **v0.3** — vertical puck physics and saucer passing.

Design principles: fast, fun arcade hockey inspired by the genre; keep assisted shot aiming, two-handed controls (WASD, left Shift, J pass/switch, Space shoot, K deke/poke, I hold to shield, L check), touch controls, momentum-based skating, and comparable core physics for both teams. Test every release and increment the visible version and commit message.

## Release history

- v0.1: playable 5-on-5 foundation; pause controls, shared pass/switch, scaled rink, skating momentum and coordinated defense.
- v0.1.1: timing-based faceoffs (J at DROP), possession protection and assisted receiving, impact-based checks with cooldown and stamina costs, slightly stronger glide braking, tactical player cycling, defensive commitment and recovery, and goalie tracking/reaction/depth/rebounds. Shot aim assist unchanged.

- v0.2: directional lateral dekes with momentum and cooldown, animated stickhandling, hold-to-protect puck with speed/stamina tradeoff, directional poke checks and shared AI access to the same actions. Preserves existing shooting aim assist.

- v0.2.1: dynamic offensive roles on rushes and in the offensive zone, far-post and slot movement, outlets and safety coverage, open-space and passing-lane scoring, stable assignments, improved pass targeting. Both teams use the planner; shooting aim assist unchanged. Advanced breakout/cycling systems remain planned for v0.4.

- v0.2.2: widen the playing surface by 14.9% without changing its length, player size or goal size; spread offensive support and defensive marking; give primary defenders difficulty-dependent gaps and more selective challenges. Preserve assisted shooting and controls.

- v0.2.3: extend the playing surface from 961.8 to 1200 units, retain width 559.7, player sizes, net sizes, skating speeds and aim assist. Rescale canvas, rink markings and longitudinal AI/faceoff positioning; board-to-board normal 6.54 s and sprint 5.54 s, measured from rest.

- v0.2.4: solid curved net footprints for skaters, AI detours, held puck exclusion, free puck post rebounds and damped mesh rebounds, substeps near the net to limit tunneling, whole-puck goal-line crossing. Rink dimensions and controls retained; elevated puck and crossbar physics remain v0.3 work.

- v0.2.5: swept collision detection for shots hitting opposing skaters, directional ricochets retaining speed, brief pickup lock, goalie rebounds based on impact location and shot velocity, coordinated rebound pursuit/far-post support/defensive coverage. Preserves aim assist, skating and rink geometry.

- v0.3: three completed waves: shared puck height and gravity, landing bounces and height-aware collisions; tap/hold J saucer passing with receiver-calibrated trajectories and charge indicator; AI loft selection and landing anticipation for both teams. Ground shooting, aim assist, rink geometry and skating retained.

## Planned feature waves

| Version | Focus |
| --- | --- |
| v0.2 | Complete: dekes, stickhandling, puck protection and poke checks. |
| v0.2.1 | Complete: offensive positioning and passing lanes, prioritized before puck physics. |
| v0.2.2 | Complete: open-ice spacing and selective defensive pressure. |
| v0.2.3 | Complete: longer rink for open rushes. |
| v0.2.4 | Complete: net collisions and goal-line detection. |
| v0.2.5 | Complete: shot blocks, goalie rebounds and second-chance AI. |
| v0.3 | Complete: vertical puck physics, height-aware collisions, saucer passing and AI integration. |
| v0.3.1 | Elevated shooting, distinct shot types and one-timers. |
| v0.3.2 | Goalie save animations, airborne rebounds and deflections. |
| v0.3.3 | AI shot selection and offensive decision-making. |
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

v0.2.2: three paired scripted matches showed average time with two or more defenders within 100 units of Tampa's puck carrier falling from 69% to 52% (unweighted game averages); time with a defender within 50 units fell from 92% to 78%. All three new games completed with valid physics. Scores 18–0, 9–0, 4–0 suggest opposition scoring and difficulty need future tuning; this is a small scripted sample, not manual playtesting. Live deployment unverified.

v0.2.3: geometry and travel-time tests passed; three scripted games completed without invalid physics (Rookie 1–0, Pro 5–0, All-Star 2–1). Opponent shot creation remains weak in this sample and should be investigated separately. Live and manual gameplay unverified.

v0.2.4: 12 mirrored net-collision/goal tests passed; three scripted full games ended with no invalid physics or skaters inside goal cages. Opponent shot creation remains a balance issue. Live/manual gameplay unverified.

v0.2.5: mirrored block/rebound/assignment tests passed for both teams. Three full simulated games completed, including Pro sudden death overtime, without invalid physics. Across games 70 blocks and 31 goalie saves were observed. Opponent shot creation remains weak in the scripted sample (five Boston attempts total); investigate separately. Live/manual gameplay unverified.

v0.3: 12 vertical-physics checks, 10 control/trajectory checks, and mirrored AI lane/landing checks passed. Three full scripted games completed without invalid states, with 25 saucer attempts (12 Tampa, 13 Boston), 13 same-team receptions, 45 shot blocks, 15 goalie saves, and peak observed heights 20–28. AI shot creation remains weak (two Boston attempts total in this sample). Long saucers can land short due to the capped launch speed; normal passes still release on key-up. Physics uses simplified fixed-height body/goal geometry and a closed rink boundary; no manual/device or live deployment verification. Elevated shooting is deferred.

## Development practice

Keep future feature waves separate. Reuse existing systems, avoid unnecessary dependencies, audit and test both teams, preserve responsive controls and performance. Do not implement planned features until requested.
