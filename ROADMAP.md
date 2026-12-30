# BarToBar development roadmap

Current release **v0.5.12**, with dump-and-chase forechecking.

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

- v0.3.1: deliberate AI carrier choices, safer passing/receiving, stick interceptions, contextual switching, performance cleanup, hit feedback and deterministic AI-vs-AI testing.
- v0.3.2: reduce repetitive AI passes, improve forward progression and shot selection, first touches, ground snap/wrist/slap shot releases, one-timer logic and height-sensitive goalie coverage/poses.
- v0.4: elevated shot types, backhands, tip-ins, goalie screens, goal celebrations, improved skating visuals.
- v0.5: six selectable clubs and six skater archetypes; tactical presets, match-length selection, three-game cup and branching campaign with upgrades.
- v0.5.1: campaign recruitment, bounded instant goal replays with skip, team colors, reusable deterministic smoke tests.

- v0.5.2: direction-prioritized human pass targeting with aim latch and preview, stronger ground pass speed/steering, receiver interception assistance, higher/faster saucers and more forgiving intended-receiver catches. AI launch tuning remains unchanged; opponent stick/body collisions retained.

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
| v0.3.1 | Complete: core mechanics repair and attack decisions. |
| v0.3.2 | Complete: balance, shot releases and goalie coverage. |
| v0.4 | Complete: elevated shots, tips and screens; further tactical refinement remains. |
| v0.5 | Complete: clubs, archetypes, tactical presets, cup and campaign foundations. |
| v0.5.1 | Complete: recruitment, replay and regression suite. |
| v0.5.13–v0.5.16 | Skating, puck reception, board battles and puck placement. |
| v0.6.0 | Tactics Update. See the detailed scope below. |
| v0.7 | Graphics, animation, skating poses, presentation and sound overhaul. |
| v0.8 | Expand cup into full brackets/playoffs; optional local multiplayer if feasible. |
| v0.9 | Expand the existing three-game campaign into longer, varied runs, abilities, deeper recruitment and progression. |
| v1.0 | Polish, performance, accessibility and release testing. |

## Mechanics roadmap

| Release | Change | Playtest |
| --- | --- | --- |
| v0.5.13 | Separate facing from travel direction. Add backward skating, lateral movement and pivots. Tune stops and turns around existing momentum. | A defender matches the rush while facing the carrier and pivots when beaten wide. |
| v0.5.14 | Make puck reception depend on blade access, approach angle and relative speed. Keep clean receptions responsive. | A winger takes a breakout pass in stride, while a pass behind them forces an adjustment. |
| v0.5.15 | Use the visible blade for stick contact. Let skaters shield the puck and use inside body position in board battles. | A skater can win a puck through positioning or a timed poke. |
| v0.5.16 | Refine passes into stride and add a soft chip alongside the hard dump. Keep pickups contestable. | A well-placed chip rewards a teammate with a step, while a defender with inside position can win a careless dump. |

## v0.6.0 Tactics Update

| Priority | Change | Gameplay guardrail |
| --- | --- | --- |
| 1 | Stable outlets and breakouts | Give the carrier a short option and a second option at a different depth or angle. On a wall breakout, offer middle support and preserve weak-side width. Keep viable roles stable while the player aims. |
| 2 | Conditional net drive | When the carrier has control, is advancing and has an open far-post lane, send one forward to the back post and leave one trailing high. If the carrier is pinned or the lane closes, keep a nearby outlet and use width. |
| 3 | Forecheck through retrieval | The first forward angles the retriever outside, the second reads the first outlet, and the third stays high. The puck-side defenseman holds the wall while the other protects the middle from deeper ice. |
| 4 | Backcheck and settled coverage | Switch to rush defense when the puck carrier breaks pressure or completes an outlet beyond it. Recover through the middle, with one skater closing the gap and another protecting the slot and cross-ice lane. Once settled, keep stable checks, hand off crossing attackers where needed, and keep net-front coverage. |
| 5 | Give-and-go and resets | After passing, cut for a return only when the lane is open and unoccupied. Otherwise offer support underneath. Use a corner, behind-net outlet or point reset when the slot closes. Keep cycling limited on the compact rink. |
| 6 | Tactical presets | Balanced uses one forechecker with support. Aggressive Rush commits the second forward sooner when a turnover is available. Conservative keeps support higher and more depth behind the puck. |

Build stable outlets, the conditional drive and the forecheck-to-backcheck handoff before tuning give-and-go and cycling. Preserve existing controls and aim assist. Offside is deferred because of the compact rink and continuous play. Icing is a separate future decision. Penalties, power plays and line changes remain future work.

### Release checks

- Run the same corner dump both ways in Quick Play and Spectator. Check an attacking recovery with a pass available, a defending recovery under pressure with an outlet, and a clean breakout that triggers a backcheck.
- Test a wall breakout into a rush. Look for stable pass targeting, a timed far-post run and a high trailer. Close the middle and verify a safe reset remains available.
- Compare the three presets in the same situation. Check both teams, keyboard and touch controls, and the existing smoke suite. Use hands-on playtesting to judge timing, readability and feel.

### Coaching references

- [Red Gendron, Developing Defensive Tactics](https://cdn1.sportngin.com/attachments/document/b7a5-1638688/USA_Hockey_-_Developing_Defensive_Tactics.pdf)
- [IIHF Coach Development Program Level I, Tactical](https://www.functionalhockey.com/files/cc_IIHF_CoachDevelopment_Tactical.pdf)

## Balance watchlist

Six scripted matches before and after v0.1.1: loose-puck time roughly 66% to 30%; successful checks about 135 to 102 per game. All six updated matches finished without invalid physics states. Difficulty results: Rookie 2/2 wins, Pro 2/2, All-Star 0/2. Higher scoring, rising turnover counts and lower pass-completion rate in this particular scripted sample remain areas to refine. Scripted tests are not a substitute for manual playtesting; faceoff reaction windows and goaltender tuning particularly need human feedback.

v0.2: ten targeted mechanic assertions passed; three scripted matches (Rookie 11–0, Pro 8–1, All-Star 5–8) completed with no invalid physics states. Player/AI successful dekes: 97/14, 100/24, 87/45; successful pokes: 35/12, 31/23, 31/17. Human playtesting needed to tune frequent dekes, guard effectiveness, and Rookie/Pro difficulty. No physical-device or live deployment verification.

v0.2.1: six mirrored positioning scenarios passed (rush, deep zone, behind the net for both teams); four distinct support roles per scenario and minimum target separation 88–149 units. Three scripted games finished without invalid physics states (Rookie 18–0, Pro 4–0, All-Star 2–6); the spread suggests difficulty and scoring still need manual tuning. Scripted pass samples were small for Tampa. No live deployment or physical-device verification.

v0.2.2: three paired scripted matches showed average time with two or more defenders within 100 units of Tampa's puck carrier falling from 69% to 52% (unweighted game averages); time with a defender within 50 units fell from 92% to 78%. All three new games completed with valid physics. Scores 18–0, 9–0, 4–0 suggest opposition scoring and difficulty need future tuning; this is a small scripted sample, not manual playtesting. Live deployment unverified.

v0.2.3: geometry and travel-time tests passed; three scripted games completed without invalid physics (Rookie 1–0, Pro 5–0, All-Star 2–1). Opponent shot creation remains weak in this sample and should be investigated separately. Live and manual gameplay unverified.

v0.2.4: 12 mirrored net-collision/goal tests passed; three scripted full games ended with no invalid physics or skaters inside goal cages. Opponent shot creation remains a balance issue. Live/manual gameplay unverified.

v0.2.5: mirrored block/rebound/assignment tests passed for both teams. Three full simulated games completed, including Pro sudden death overtime, without invalid physics. Across games 70 blocks and 31 goalie saves were observed. Opponent shot creation remains weak in the scripted sample (five Boston attempts total); investigate separately. Live/manual gameplay unverified.

v0.3: 12 vertical-physics checks, 10 control/trajectory checks, and mirrored AI lane/landing checks passed. Three full scripted games completed without invalid states, with 25 saucer attempts (12 Tampa, 13 Boston), 13 same-team receptions, 45 shot blocks, 15 goalie saves, and peak observed heights 20–28. AI shot creation remains weak (two Boston attempts total in this sample). Long saucers can land short due to the capped launch speed; normal passes still release on key-up. Physics uses simplified fixed-height body/goal geometry and a closed rink boundary; no manual/device or live deployment verification. Elevated shooting is deferred.

## Fun-first priority backlog (ranked, v0.3 review)

These are priorities, not authorization to implement or a renumbering of the release history. Keep current rink dimensions and skating feel; keep aim assist. Prioritize quick-play quality before major modes.

| Rank | Improvement | Intended payoff |
| --- | --- | --- |
| 1 | Threatening offensive AI and shot selection | Breakouts, pressure escapes, attack lanes, deliberate passes, timely shots, rebounds and one-timers; opponents should threaten rather than merely defend. |
| 2 | Shooting variety and skill expression | Snap/wrist/slap shots, height and directional aim, one-timers, backhands, better release feedback; retain aim assist. |
| 3 | Responsive puck control and passing | Predictable receiver selection, useful saucers, stick interception geometry, clean first touches and reliable player switching. |
| 4 | Goaltending and net-front battles | Readable save types, goalie movement, lateral chances, screens, tips and second-chance goals; balanced save rates. |
| 5 | Physicality and hit feedback | Momentum-based checks with clear contact, stumbling/fall and recovery animations, fair protection and cooldowns. |
| 6 | Individual skater attributes and team identities | Distinct snipers, playmakers, speedsters, power forwards, defensive players and goalies; meaningful tradeoffs and roster choices. |
| 7 | Moment-to-moment presentation | Skating/stick animations, distinct impact sounds, crowd/goal horn, celebrations and short skippable replay/slow motion. |
| 8 | Tactical variety and situational hockey | Controlled breakouts, cycling, odd-man rushes, forechecking and optional simplified special teams; avoid rule-heavy interruptions by default. |
| 9 | More teams, quick-play formats and tournament progression | Match variety, selectable teams, brackets, difficulty options and local two-player if input support is feasible. |
| 10 | Roguelite campaign and progression | Branching opponents, recruitment, upgrades and playstyle-changing abilities; build after quick play is consistently enjoyable. |

## Existing mechanics audit (v0.3)

Code review and saved scripted test evidence, not a fresh manual playtest. Priorities P0 = address next, P1 = refine soon, P2 = polish. No gameplay changes in this review.

| Priority | Existing system | Finding / proposed work |
| --- | --- | --- |
| P0 | Opponent attack and difficulty | v0.3 scripted games: Tampa 72 shot attempts vs Boston 2. Carrier AI drives toward a narrow fixed destination, only randomly shoots within 260 units, and passes primarily under close pressure. Evaluate lane quality, pressure, shot value, pass options and transition play before increasing defensive difficulty. Measure possession, zone entries, chances, attempts and goals in balanced AI-vs-AI and human tests. |
| P0 | Shooting and one-timers | Every shot uses ground-level release and the same aim function, with charge primarily increasing speed. One-timers currently depend on holding Space during the pass. Add clear shot types, timing, contextual aim and release feedback; preserve assisted aiming. |
| P0 | Receiving and saucers | v0.3 sample 13/25 same-team saucer receptions; launch speed cap can cause long passes to land short. Receiver lead and direction should match the chosen pass trajectory; tune first-touch control, air/ground transitions and target prediction. |
| P1 | Stick interception and puck collisions | Ground passes use proximity-based pickup, while high passes use body collision and height gates; the AI estimates blade geometry that does not yet correspond to a dedicated passive physical stick collision. Make stick geometry consistent, tune collision order near goalies/posts, test deflections and loose-puck recovery. |
| P1 | Player switching and input | J switches through a history of skaters when loose; it can eventually select a distant player rather than the best defender. Tap/hold passing now releases on key-up. Improve contextual selection, targeting cues, input cancellation and touch/controller ergonomics without adding unnecessary buttons. |
| P1 | Goalie saves and rebounds | Goalie positioning, reaction and directional rebounds exist, but saves use a largely fixed proximity box and height gate. Introduce coverage-based shot evaluation, readable save poses, lateral movement and appropriate rebounds. |
| P1 | Offensive support, defense and rebound roles | Roles and open-space search exist; fixed slot templates, close marking and rebound assignments can still cause congestion or role switching. Tune spacing, off-puck movement, controlled entries and box-outs without enlarging the rink again. |
| P1 | Checking, dekes and puck protection | Existing momentum hits, lateral impulse dekes and stamina/cooldowns need manual balance; add clearer contact/recovery feedback and prevent repetitive exploitation. |
| P2 | Skating and stamina | Current 1200 x 559.7 surface and tested skating speeds are approved; keep them. Verify turns, stops, sprint recovery, net detours and touch feel; change only demonstrated issues. |
| P2 | Faceoffs and match flow | Timing-based J faceoffs and one-minute periods exist. Test reaction windows, fairness, faceoff indicators, overtime duration and skippable goal stoppages with real players. |
| P2 | Audio, rendering and performance | Synthesized sounds, particles and cached rink already exist. Improve visual readability and sound variety; stats currently update DOM on each physics step, so move unchanged scoreboard writes out of the hot loop and profile on iPad/Safari before expanding effects. |
| P2 | Regression and quality testing | Add reusable deterministic scenario tests, symmetric AI-vs-AI matches, human playtest checklist and device profiling. Track chance quality, pass success, turnovers, blocks, possession and frame time; no scripted result proves human fun. |

Recommended next release: v0.3.1 focused on offensive decision-making plus existing passing/receiving defects, before layering on new shot types. The existing planned release labels remain proposals; finalize scope before implementation.

## Fun-first overhaul implementation (v0.3.1–v0.5.1)

Authorized by the user's request to improve existing mechanics first, then add new features. The two mechanics waves were committed before the three feature waves. The ten categories below describe delivered scope, not every aspirational subfeature.

### Existing mechanics improved

1. Offensive decision-making: carrier evaluates skating space, shot value, passing lanes and pressure; less repeated passing.
2. Shooting: ground shot releases, differentiated snap/wrist/slap types, contextual one-timer timing and charge feedback.
3. Passing/receiving: longer saucer range, first-touch deceleration, receive cooldown and less aggressive pass homing.
4. Stick/puck collision: passive blade interception for grounded passes, existing height/body mechanics preserved.
5. Switching and input: predictive puck/landing target, momentum-aware defender ranking and goal replay skip.
6. Goaltending: height-dependent coverage and save poses, retained rebounds.
7. Off-puck tactics: stronger role continuity and preset adjustments; improved carrier progress; full dynamic cycling not finished.
8. Physicality: visible fall/stumble pose and existing checking/deking/protection retained; manual tuning pending.
9. Match flow: goal skipping and optional period lengths (45/60/90 seconds). Rink remains 1200 x 559.7. Baseline skating physics unchanged; subsequent new archetypes intentionally vary individual speed.
10. Performance/testing: scoreboard updates moved from physics steps to frames with unchanged-value checks, deterministic simulation, bounded replay buffer; device profiling not performed.

### New features delivered

1. Elevated snap/wrist/slap shooting, with automatic launch height and shared vertical physics.
2. Backhand shots and AI one-timers.
3. Stick tip-ins/deflections near the net.
4. Goalie screens and butterfly/kick/glove feedback.
5. Six skater archetypes affecting speed, shooting, passing, strength and endurance.
6. Six selectable fictional clubs with different lineups and colors.
7. Balanced/rush/conservative tactical presets.
8. Goal celebrations and skippable instant replays using a bounded frame buffer.
9. Three-game elimination cup and configurable quick play.
10. Three-game branching roguelite campaign: choose opponents, upgrades or recruit players; opponents get harder as the run progresses.

### Verification

Final v0.5.1: 15 scenario assertions and six full simulated matches passed, including three AI-vs-AI and three scripted human-input games, with zero invalid physics states. AI-vs-AI shots: 16–8, 7–20, 16–23; scripted human vs AI: 22–3, 8–13, 12–13. Scripted human scores: 3–2 OT, 1–6, 0–7. This is not a direct before/after comparison because seeds, mechanics and test policies differ. The opposition now generates considerably more shots in these tests; Pro/All-Star may be too punishing, so tune after manual feedback.

Reusable test: `node tests/smoke.cjs` (mock DOM/canvas, no dependencies). Test harness typo during the first v0.5 attempt was fixed and rerun before commit. No browser/device or deployment verification.

### Remaining scope

Full penalty/power-play/line-change systems, more advanced continuous tactical cycling and special teams, richer sound/crowd and animation assets, local multiplayer, full playoff brackets, and a longer campaign with more varied abilities/persistent progression remain future work. Current cup and campaign are playable foundations, not full versions of the longer-term designs. Do not present those deferred features as complete.

### v0.5.2 passing refinement

Human input now favors the teammate closest to the aimed direction, preserving the target if movement is released while charging. Holding J shows a target ring and line; saucer threshold 0.12s, full loft at 0.60s. Human ground pass base speed 820 (formerly 720); saucer nominal apex 24–38 units (formerly 14–32), horizontal speed cap 980 (formerly 740), both modified by player attributes. Intended human receiver range 48 vs 36 and reception height 19 vs 12. Receiver movement blends with manual input and late flight correction helps track moving teammates. Body blocks, stick interceptions and net physics remain active.

Controlled matched 48-scenario passing test: ground 24/24 both versions; saucer 8/24 before, 20/24 after. Seven targeted checks passed (direction, reverse direction, preview, aim latch, loft, landing, body block). Full regression: 15/15 scenario assertions; 6/6 completed valid matches, 0 invalid physics states. These controlled scenarios are not real human playtesting or a representative live completion rate. Device and deployment unverified.

### v0.5.3 saucer speed tuning

Human saucers previously had an approximately 0.94-second minimum flight at mid charge, including very short passes. Flight duration now scales with predicted receiver distance, using a 0.22-second minimum and target horizontal speed of 1050 units/s before player attributes. A per-flight arcade gravity adjustment preserves the selected loft; ordinary shots and AI saucer trajectories retain their original gravity. Fast saucers settle on landing rather than bouncing high. Directional pass assistance, interception and body collision rules remain.

Stationary-target mid-charge flight times (150/250/400/650/850 units): before 0.941/0.941/0.941/0.941/0.966 s; after 0.220/0.221/0.366/0.608/0.804 s. Matched controlled passing scenarios: 20/24 to 24/24 saucer receptions, ground passes 24/24 both versions. All 15 smoke scenarios and six scripted matches passed with zero invalid states. These are simulated checks, not manual gameplay; live deployment remains unverified.

### v0.5.4 spectator mode

Main-menu mode selector now includes Spectate · AI vs AI. Choose both clubs, shared AI difficulty and period length; both teams play autonomously with balanced tactics, equal difficulty settings, randomized faceoffs and no human passing assist or active player selection. Human gameplay input is disabled except pause and replay skipping; touch gameplay controls are hidden. Match results return to the menu for another pairing. Quick play, cup and campaign restore normal human controls.

Twelve targeted checks passed, covering menu selection, teams, equal difficulty, control hiding, period length, blocked human faceoff/gameplay actions, pause/resume, replay skip, match end and restoration of human mode. Three spectator matches completed on Rookie, Pro and All-Star (scores 3–4, 7–5, 2–4), with zero invalid physics states and no assisted passes. Existing 15-scenario/six-match smoke suite also passed. Club archetype differences remain intentional; equal difficulty is not a guarantee of equal team strength. Manual browser/device and live deployment verification remain outstanding.

## Development practice

Keep future feature waves separate. Reuse existing systems, avoid unnecessary dependencies, audit and test both teams, preserve responsive controls and performance. Do not implement planned features until requested.
