// Atlanta Falcons player + team data.
// Hand-curated from live research April 18, 2026. Refreshed by the
// falcons-tracker-update scheduled task.
//
// NOTE on depthRank:
//   1 = starter, 2 = primary backup, 3 = deep reserve, 4 = fringe / practice squad
//
// NOTE on status vocab:
//   active | ir | pup | nfi | suspended | questionable | holdout
//
// Stats are 2025 regular season unless noted. Zero or null where N/A.

export const PLAYERS = [
  // =========================================
  // QUARTERBACKS
  // =========================================
  {
    id: "penix-jr",
    name: "Michael Penix Jr.",
    number: 9,
    position: "QB",
    positionGroup: "offense",
    depthRank: 1,
    height: 75, weight: 216, age: 25, experience: 2,
    college: "Washington",
    acquired: "draft-2024-R1-P8",
    stats: { completions: 166, attempts: 276, passYds: 1982, passTDs: 9, ints: 3, qbRating: 88.5 },
    form: 0,
    status: "ir",
    injuryNote: "Played through the rib injury from the Oct 11 Baltimore game: started vs. Chicago (Oct 18) with no designation and went 19-of-33 for 225 yards, three TDs and no interceptions, but was sacked five times (three by Kyler Gordon) and lost a fumble on the game-ending strip. No new injury reported. Now 2-2 as a starter since returning from November 2025 ACL surgery. Wednesday (Oct 28): named NFC Offensive Player of the Week for the 29-20 win over San Francisco (Field Level Media). Sunday (Nov 1): 8-of-24 for 125 yards and a career-high four interceptions (passer rating 12.0) in the 16-0 loss in the rain at Tampa Bay, his first start at Raymond James, with 30-plus family and friends in the stands (AP, NFL.com, Heavy). No injury reported. Sunday (Nov 15): 23-of-43 for 286 yards, no touchdowns and an interception (Nohl Williams, in the end zone with 2:39 left) in the 35-13 home loss to Kansas City; Atlanta opened with four straight three-and-outs (AP via WYFF, ESPN). Stefanski: 'Confident in Mike. He'll be better, just like all of us will be better' (ESPN via Heavy). No injury reported. Sunday (Nov 29): 14-of-21 for 175 yards, no touchdowns, three interceptions and a lost fumble (a backward pass recovered by Tyrion Ingram-Dawkins) in the 28-14 loss at Minnesota; two of the four turnovers came in the fourth quarter of a 14-14 game, including Byron Murphy's pick on third-and-9 (AP, atlantafalcons.com). Stefanski said he never considered a switch to Andy Dalton (Heavy, ClutchPoints). Penix: 'That will never be the case with me. Obviously, I've got to protect the ball' (AP via WJCL). No injury reported. Friday (Dec 4), final Week 13 report (Falcons Wire): a surprise addition with a back injury, did not practice and listed QUESTIONABLE vs. Detroit. Stefanski: 'Got through (Thursday). Took all of his reps, but was feeling it (Friday) morning,' adding he was shut down after treatment at walkthrough and scheduled for an MRI Friday afternoon (atlantafalcons.com, ESPN). No MRI result had been reported as of Saturday morning. Andy Dalton took the first-team reps Friday and starts if Penix cannot. Sunday (Dec 6): active and started vs. Detroit after the back MRI cleared him (ESPN), but hurt his LEFT (throwing) shoulder on Atlanta's first offensive snap, hit by Devin White going out of bounds; he finished the three-and-out and was ruled out for the game (AP via News4JAX, ESPN, CBS Sports). Stefanski: 'We'll get an MRI on that, and I'll know more once we have those results' (Newsweek via AOL); the MRI was set for Monday (Heavy via Yahoo), with no result public as of Monday morning. Dalton starts at Cleveland if Penix is out (ESPN). Monday (Dec 7): RULED OUT for Week 14 at Cleveland. The team declined to share MRI specifics, and Penix is getting additional opinions (AJC). Stefanski: 'Going to get some other opinions on that, like you do with your players and quarterbacks, for sure. I will have more to update after we get those, but out this week. And again, further update pending' (Falcons Wire via Yahoo). Asked whether Penix could miss the rest of the season, he declined to speculate: 'No. 1, no medical degree' (AJC). No IR move as of Tuesday. Season line per ESPN: 61.2%, 1,905 yards, 10 TD, 10 INT, with nine INT and one TD over the last four games. Wednesday (Dec 9): placed on injured reserve (left shoulder), so he misses at least four games and is first eligible for Week 18 vs. Carolina (atlantafalcons.com, UPI via Yahoo). Stefanski: 'It does not require surgery,' and 'With this IR, it's four games, then we'll see' (Atlanta News First). ESPN (via TSN) reported his season could well be over because the team does not want to risk a reinjury. Status moved to ir.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4360423.png",
    contract: { years: 4, total: 22080000, guaranteed: 22080000, apy: 5520000, throughYear: 2027, cap2026: 5900000 },
    career: [
      { years: "2024–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2023", team: "Washington", type: "College · Heisman finalist" },
    ],
  },
  {
    id: "andy-dalton",
    name: "Andy Dalton",
    number: 13,
    position: "QB",
    positionGroup: "offense",
    depthRank: 2,
    height: 74, weight: 220, age: 38, experience: 15,
    college: "TCU",
    acquired: "fa-2026-in-season",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Signed Monday (Oct 19), the day after the Bears loss, as Cooper Rush was released. Philadelphia had released him Oct 9 after he won the Eagles' backup job. Expected to compete with Tua Tagovailoa for the QB2 job behind Michael Penix Jr. (The Athletic's Jonathan Jones), though Tua likely stays No. 2 against the 49ers (AP). Stefanski: 'I think at this point we're just trying to get Andy up to speed.' 84-83-2 as a starter over 16 seasons, with 254 career TD passes. Contract terms not published. Saturday (Nov 28): Tua Tagovailoa was waived, leaving Penix, Dalton and rookie Jack Strand as the three quarterbacks on the 53 (Falcons Wire roster, NBC Sports / PFT). Friday (Dec 4): took all of the first-team reps with Penix (back) held out; Stefanski said Dalton starts if Penix cannot play, with Jack Strand as his backup: 'He's ready to roll if called upon' (Falcons Wire, atlantafalcons.com). Dalton: 'And if I get a chance to play, I'll be really excited about it' (ESPN). It would be his first start since Week 8 of 2025 (Athlon). Sunday (Dec 6): replaced Penix (left shoulder) after the opening series and went 23-of-40 for 253 yards, a touchdown to Drake London and two interceptions in the 20-12 loss to Detroit, his Falcons debut (ESPN, NFL.com). Stefanski: 'Not surprised that [Dalton] was able to operate at a high level' (ESPN). Stefanski said Dalton starts at Cleveland (Dec 13) if Penix is out, with Jack Strand as backup (ESPN, Heavy). Monday (Dec 7): with Penix ruled out, Dalton is in line for his 170th career start (NFL.com). Stefanski called it 'too early for me to say on a lot of the roster stuff' when asked about the order behind him, leaving the door open for Daniel Jones to be promoted from the practice squad (AJC). Wednesday (Dec 9): with Penix on IR, Stefanski made it official: 'Andy is the starter' (atlantafalcons.com). UPI has him on track to start the next four games. Dalton: 'If you would have told me seven weeks ago that I'd be starting for the Atlanta Falcons, I'd laugh at you' (Atlanta News First). depthRank moved to 1. Sunday (Dec 13): 23-of-41 for 250 yards, two TDs (16 yards to Drake London, 1 yard to Bijan Robinson) and no interceptions in the 27-13 loss at Cleveland, his first Falcons start; sacked once (ESPN's Marc Raimondi via TSN; clevelandbrowns.com). Stefanski said afterward that Dalton is expected to start again at Washington: 'Andy, like all of our guys, was prepared,' and 'Ultimately, we've got to find a way to score more points is the bottom line' (TSN, Athlon). Monday (Dec 14): Stefanski confirmed Dalton starts at Washington, adding: 'I'd say Andy was inconsistent, just like our football team was inconsistent (Sunday).' 145 of his 250 yards at Cleveland came in the fourth quarter (AJC). Wednesday (Dec 16): Stefanski kept Dalton as the starter for Washington with Daniel Jones as the backup (Falcons Wire via Yahoo). Sunday (Dec 20): led the comeback in the 22-21 win at Washington, throwing a 29-yard fourth-down touchdown to Zachariah Branch and then converting two points for the lead (AP via FOX Sports; NFL.com). Afterward: 'This is why I'm still doing this' (atlantafalcons.com). The game also moved him past Joe Montana in the NFL record book (Yahoo Sports). Tuesday (Dec 22): the Falcons named Daniel Jones the starter for Week 16 vs. Tampa Bay (atlantafalcons.com). Dalton went 24-of-37 for 309 yards, 3 TD and 1 INT in the Washington win and 'will head back to the bench in Week 16 as the Falcons see what they have in Jones' (NBC Sports / PFT). Kept at depthRank 1 among the 53 until Jones is signed or elevated.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/14012.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2026", team: "Philadelphia Eagles", type: "NFL · released Oct 9" },
      { years: "2023–2025", team: "Carolina Panthers", type: "NFL" },
      { years: "2022", team: "New Orleans Saints", type: "NFL · 14 starts" },
      { years: "2021", team: "Chicago Bears", type: "NFL" },
      { years: "2020", team: "Dallas Cowboys", type: "NFL" },
      { years: "2011–2019", team: "Cincinnati Bengals", type: "NFL · 3x Pro Bowl · 2011 R2 pick" },
      { years: "2007–2010", team: "TCU", type: "College" },
    ],
  },
  {
    id: "jack-strand",
    name: "Jack Strand",
    number: 18,
    position: "QB",
    positionGroup: "offense",
    depthRank: 3,
    height: 77, weight: 240, age: 22, experience: 0,
    college: "Minnesota State-Moorhead",
    acquired: "fa-2026-UDFA",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Undrafted rookie who made the initial 53 on Aug 30, a rare Division II QB to stick. An engineering-physics graduate of Minnesota State-Moorhead, he threw for 212 yards with a passing and a rushing touchdown in the preseason win at Indianapolis to force his way onto the roster behind Tua, Penix and Cooper Rush. Friday (Dec 4): Stefanski said Strand, not practice-squad QB Daniel Jones, would back up Andy Dalton if Penix (back, questionable) cannot play Sunday vs. Detroit (ESPN, atlantafalcons.com). Wednesday (Dec 9): Stefanski named practice-squad QB Daniel Jones, not Strand, as Dalton's backup at Cleveland (atlantafalcons.com).",
    image: "https://static.clubs.nfl.com/image/upload/t_headshot_desktop/falcons/vhi23rd7gzuw6lwaxhi1",
    contract: { years: 3, total: 3000000, guaranteed: 0, apy: 1000000, throughYear: 2028, cap2026: 840000 },
    career: [{ years: "2026–", team: "Atlanta Falcons", type: "NFL · UDFA" }],
  },

  // =========================================
  // RUNNING BACKS
  // =========================================
  {
    id: "bijan",
    name: "Bijan Robinson",
    number: 7,
    position: "RB",
    positionGroup: "offense",
    depthRank: 1,
    height: 71, weight: 215, age: 24, experience: 3,
    college: "Texas",
    acquired: "draft-2023-R1-P8",
    stats: { rushYds: 1478, rushTDs: 14, rushAttempts: 299, receptions: 64, recYds: 820, recTDs: 2, targets: 82 },
    form: 9.2,
    status: "active",
    injuryNote: "Signed a three-year extension worth up to $75M (Aug 4) that ended a five-day hold-in and made him the highest-paid running back in NFL history: $51M guaranteed and $37M at signing, the most ever guaranteed to a back, running through 2030. Stefanski said there would be a ramp-up period rather than a full-speed return; Robinson logged his first full-team 11-on-11 reps of camp on Aug 7 and produced a wheel-route touchdown from Tua. Sunday (Nov 15): 16 carries for 71 yards and a 3-yard fourth-quarter touchdown, Atlanta's only TD, in the 35-13 loss to Kansas City (AP via WYFF). On the home crowd booing: 'So yeah, when they boo us, we deserve it' (ESPN). Sunday (Nov 29): 27 carries for 151 yards and a 3-yard TD, plus 2 catches for 32 yards, in the 28-14 loss at Minnesota; passed 1,000 rushing yards for the third straight season in the first half (AP, atlantafalcons.com). On Penix: 'Everybody on this team is going to back him' (AP via WJCL). Sunday (Dec 13): 8 carries for 31 yards plus 3 catches for 23 yards and a 1-yard TD reception at Cleveland; reached 1,500 scrimmage yards for a third straight season, the longest such streak in franchise history (clevelandbrowns.com; atlantafalcons.com). Sunday (Dec 20): left the 22-21 win at Washington with a knee injury (Yahoo Sports). Monday (Dec 21): Stefanski said the knee is 'stiff, swollen' with no structural damage and he is day-to-day; MRIs were clean (atlantafalcons.com; AJC). Status moved to questionable (day-to-day) for Week 16 vs. Tampa Bay. Wednesday (Dec 23), first Week 16 report: did not practice (knee) (buccaneers.com injury report; Adam Schefter via Wire Report). Thursday (Dec 24), second Week 16 report: did not practice (knee) for a second straight day (buccaneers.com injury report; Falcons Wire via Yahoo). Friday (Dec 25), final Week 16 report: did not practice (estimated; no on-field practice on Christmas) and ruled OUT vs. Tampa Bay, his first missed game of 2026; Brian Robinson Jr. is expected to carry most of the backfield load (atlantafalcons.com; Atlanta Falcons On SI). Status kept at questionable because the tracker schema has no single-game 'out' value. Monday (Dec 28): Stefanski still calls him day to day for Week 17 vs. New Orleans: 'I'll have a better update for you guys on Wednesday' (Falcons Wire via Yahoo). Per the AJC (Dec 28), Atlanta will not shut him down: if healthy, he plays the final two games regardless of the standings. Wednesday (Dec 30), first Week 17 report: FULL (knee), his first full practice since the injury (atlantafalcons.com). Asked whether he expects to play the Saints, he said 'Yes' (Atlanta Falcons On SI via Yahoo). Thursday (Dec 31), second Week 17 report: FULL (knee) again; Falcons Wire says he is expected to play Sunday (Falcons Wire via Yahoo; neworleanssaints.com report table). Status kept at questionable until Friday's final report. Friday (Jan 1), final Week 17 report: FULL (knee) for a third straight day with NO game designation, cleared to play vs. New Orleans (Falcons Wire via Yahoo). Status flipped to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4430807.png",
    contract: { years: 3, total: 75000000, guaranteed: 51000000, apy: 25000000, throughYear: 2030, cap2026: 9000000 },
    career: [
      { years: "2023–", team: "Atlanta Falcons", type: "NFL · 2x Pro Bowl · All-Pro" },
      { years: "2020–2022", team: "Texas", type: "College" },
    ],
  },
  {
    id: "brian-robinson",
    name: "Brian Robinson Jr.",
    number: 15,
    position: "RB",
    positionGroup: "offense",
    depthRank: 2,
    height: 73, weight: 225, age: 27, experience: 5,
    college: "Alabama",
    acquired: "fa-2026-1yr",
    stats: { rushYds: 499, rushTDs: 4, rushAttempts: 125 },
    form: 7.4,
    status: "active",
    injuryNote: "Activated from injured reserve Saturday (Dec 19) and carries no game designation for Washington, his former team (atlantafalcons.com; Falcons Wire via Yahoo). ESPN's Marc Raimondi noted Atlanta averaged 149.5 rushing yards per game over the first six games with a healthy Robinson and 99.3 since (Heavy, Dec 19). HISTORY: Hamstring. Limited on the first Week 7 injury report (Wednesday, Oct 21, atlantafalcons.com). Did not practice Thursday (Oct 22), a downgrade from limited (49ers Webzone, official report). Friday (Oct 23), final Week 7 report (atlantafalcons.com): did not practice and ruled OUT vs. San Francisco; Khalil Herbert elevated from the practice squad as the backup back. Status kept at questionable because the tracker schema has no single-game 'out' value. Wednesday (Oct 28), first Week 8 report (buccaneers.com, Falcons Wire): did not practice (hamstring). Thursday (Oct 29, atlantafalcons.com): did not practice (hamstring), his second straight missed practice; the team said it puts his availability for Sunday in question. Friday (Oct 30), final Week 8 report (atlantafalcons.com): did not practice for a third straight day and ruled OUT vs. Tampa Bay (hamstring), his second straight missed game. Wednesday (Nov 4), estimated Week 9 report after a walkthrough on arrival in Madrid (atlantafalcons.com): limited (hamstring). Thursday (Nov 5), first full practice in Madrid (atlantafalcons.com official report): limited (hamstring) again; no game designation until Friday's final report. Friday (Nov 6), final Week 9 report (atlantafalcons.com): limited (hamstring) for a third straight day and ruled OUT vs. Cincinnati, a downgrade that means he misses a third straight game (atlantafalcons.com, ClutchPoints and Falcons Wire via Yahoo). Falcons Wire expects Khalil Herbert to be elevated again; not confirmed at publish. Saturday (Nov 7): placed on injured reserve with the hamstring injury after being ruled out of the Madrid game, so he must miss at least four games; Khalil Herbert was signed from the practice squad to replace him on the 53 (atlantafalcons.com, NFL Trade Rumors, Atlanta Falcons On SI via Yahoo, Nov 7). Monday (Dec 14): still on injured reserve after being held out when first eligible to return; Stefanski expects him back this season (AP via TSN). Wednesday (Dec 16), first Week 15 report (atlantafalcons.com): DESIGNATED TO RETURN from injured reserve, opening his 21-day practice window, and limited (hamstring) in his first practice since November. The team must activate him before the window closes or his season is over; no activation date has been given. Next up is Washington, his former team. Friday (Dec 18), final Week 15 report (Falcons Wire via Yahoo; Atlanta Falcons On SI): limited (hamstring) and listed QUESTIONABLE, though he is still on injured reserve and must be activated by Saturday afternoon to play (Athlon Sports). Stefanski: 'I know he wants to go, but we will see how the weekend goes before making a final decision,' and 'So good to see him practice this week. Like any injury, you want to see how he responds' (Athlon Sports; Atlanta Falcons On SI).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4241474.png",
    contract: { years: 1, total: 2500000, guaranteed: 1500000, apy: 2500000, throughYear: 2026, cap2026: 2500000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2022–2025", team: "Washington Commanders", type: "NFL" },
    ],
  },

  // =========================================
  // WIDE RECEIVERS
  // =========================================
  {
    id: "drake-london",
    name: "Drake London",
    number: 5,
    position: "WR",
    posSlot: "X",
    positionGroup: "offense",
    depthRank: 1,
    height: 76, weight: 213, age: 24, experience: 5,
    college: "USC",
    acquired: "draft-2022-R1-P8",
    stats: { receptions: 105, recYds: 1271, recTDs: 9, targets: 145 },
    form: 9.0,
    status: "active",
    injuryNote: "Hip. Added to the Week 6 report on Friday (Oct 16) as a limited participant after not appearing earlier in the week, but carries no game designation for Chicago (atlantafalcons.com, Falcons Wire). Sunday (Oct 25): evaluated for a concussion in the third quarter vs. San Francisco, cleared and returned; finished with seven catches for 66 yards and a 21-yard TD, his first of the season (atlantafalcons.com, CBS Sports). Sunday (Nov 15): six catches for 109 yards vs. Kansas City (NBC Sports), then evaluated for a concussion late in the game and listed questionable to return; with the game decided he did not go back in (ClutchPoints via Yahoo, citing the team's Tori McElhaney). Monday (Nov 16): Stefanski said London was cleared after the in-game concussion check (ESPN, AP via Atlanta News First). Status moved back to active; the Week 11 bye gives him two weeks before Minnesota. Sunday (Dec 6): left in the first quarter vs. Detroit with a shoulder injury but returned (AP via News4JAX), and caught Andy Dalton's touchdown pass, Atlanta's only TD, in the 20-12 loss (ESPN); Ball Exclusives (via Yardbarker) lists him with 8 catches for 88 yards. Sunday (Dec 13): 8 catches for 126 yards and a 16-yard TD at Cleveland, passing 5,000 career receiving yards and 1,000 yards this season on the score (Athlon via Yahoo; atlantafalcons.com). Sunday (Dec 20): left the 22-21 win at Washington with a concussion (Yahoo Sports; Athlon Sports). Monday (Dec 21): remains in the concussion protocol (AJC). Status moved to questionable pending the protocol. Wednesday (Dec 23), first Week 16 report: limited (concussion), back on the practice field while still in the protocol (buccaneers.com injury report; Athlon Sports). Thursday (Dec 24), second Week 16 report: limited (concussion) again, still in the protocol (buccaneers.com injury report; Falcons Wire via Yahoo). Friday (Dec 25), final Week 16 report: limited (estimated) and ruled OUT vs. Tampa Bay after not clearing the concussion protocol; Jahan Dotson, Zachariah Branch and Chris Blair are expected to take on more (atlantafalcons.com; Atlanta Falcons On SI). Status kept at questionable because the tracker schema has no single-game 'out' value. Monday (Dec 28): Stefanski still calls him day to day for Week 17 vs. New Orleans, with a fuller update due Wednesday (Falcons Wire via Yahoo). Per the AJC (Dec 28), Atlanta will not shut him down: if healthy, he plays the final two games regardless of the standings. Wednesday (Dec 30), first Week 17 report: limited (concussion), still in the protocol; league rules require full participation before a player in protocol is cleared (atlantafalcons.com). Thursday (Dec 31), second Week 17 report: upgraded to FULL (concussion) (Falcons Wire via Yahoo; neworleanssaints.com report table). No clearance from the protocol has been reported yet; status kept at questionable until Friday's final report. Friday (Jan 1), final Week 17 report: FULL (concussion) with NO game designation, cleared to play vs. New Orleans (Falcons Wire via Yahoo). Status flipped to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4426502.png",
    contract: { years: 4, total: 141000000, guaranteed: 100000000, apy: 35250000, throughYear: 2030, cap2026: 16800000, note: "4yr/$141M extension agreed Jun 2, officially signed Jun 9, 2026 (up to $150M w/ incentives, $100M gtd); plays 2026 on $16.82M 5th-yr option, extension runs 2027–2030" },
    career: [
      { years: "2022–", team: "Atlanta Falcons", type: "NFL · signed through 2030" },
      { years: "2019–2021", team: "USC", type: "College" },
    ],
  },
  {
    id: "dotson",
    name: "Jahan Dotson",
    number: 4,
    position: "WR",
    posSlot: "Z",
    positionGroup: "offense",
    depthRank: 1,
    height: 71, weight: 178, age: 26, experience: 5,
    college: "Penn State",
    acquired: "fa-2026-2yr",
    stats: { receptions: 31, recYds: 366, recTDs: 2, targets: 54 },
    form: 6.6,
    status: "active",
    injuryNote: "Hamstring. Wednesday (Nov 25), first Week 12 report (atlantafalcons.com): did not practice (hamstring), a new listing. Thursday (Nov 26), second Week 12 report (atlantafalcons.com): did not practice (hamstring) for a second straight day. Friday (Nov 27), final Week 12 report (atlantafalcons.com): did not practice (hamstring) for a third straight day and ruled OUT at Minnesota. Falcons Wire expects Olamide Zaccheaus and Beaux Collins to absorb his snaps, with a possible practice-squad elevation for WR Vinny Anthony. Status set to questionable because the tracker schema has no single-game 'out' value. Wednesday (Dec 2), first Week 13 report (Atlanta Falcons On SI, Falcons Wire): did not practice (hamstring). Thursday (Dec 3): did not practice. Friday (Dec 4), final Week 13 report (Falcons Wire): did not practice and ruled OUT vs. Detroit. Wednesday (Dec 9), first Week 14 report (atlantafalcons.com, Falcons Wire): limited (hamstring), back at practice after missing Minnesota and Detroit. Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): limited (hamstring) again. Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): FULL (hamstring), no game designation. Status moved to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4361409.png",
    contract: { years: 2, total: 17000000, guaranteed: 8500000, apy: 8500000, throughYear: 2027, cap2026: 7500000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2024–2025", team: "Philadelphia Eagles", type: "NFL · Super Bowl LIX champ" },
      { years: "2022–2023", team: "Washington Commanders", type: "NFL" },
    ],
  },
  {
    id: "zaccheaus",
    name: "Olamide Zaccheaus",
    number: 14,
    position: "WR",
    posSlot: "SLOT",
        stRoles: ["PR"],
    stRank: {"PR":2},
    positionGroup: "offense",
    depthRank: 1,
    height: 70, weight: 193, age: 28, experience: 8,
    college: "Virginia",
    acquired: "fa-2026",
    stats: { receptions: 39, recYds: 313, recTDs: 2 },
    form: 6.6,
    status: "active",
    injuryNote: "Slot return · drafted by ATL 2019, back from CHI Wednesday (Oct 21), first Week 7 report: limited (shoulder) (atlantafalcons.com). Friday (Oct 23), final Week 7 report (atlantafalcons.com): limited (shoulder) and QUESTIONABLE. Sunday (Oct 25): INACTIVE vs. San Francisco (atlantafalcons.com). Watch the first Week 8 report Wednesday (Oct 28). Wednesday (Oct 28), first Week 8 report (buccaneers.com, Falcons Wire): limited (shoulder). Thursday (Oct 29, atlantafalcons.com): limited (shoulder). Friday (Oct 30), final Week 8 report (atlantafalcons.com): limited (shoulder), listed QUESTIONABLE vs. Tampa Bay. Not on the inactive lists for Week 8 at Tampa Bay or Week 9 vs. Cincinnati in Madrid (Falcons Wire, Nov 8), and not on the Week 9 injury report. Status moved to active. Wednesday (Dec 23), first Week 16 report vs. Tampa Bay: did not practice (illness), a new listing (buccaneers.com injury report). Thursday (Dec 24), second Week 16 report: FULL (illness), upgraded from Wednesday (buccaneers.com injury report; Falcons Wire via Yahoo).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3917914.png",
    contract: { years: 1, total: 2400000, guaranteed: 1000000, apy: 2400000, throughYear: 2026, cap2026: 2400000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · 2nd stint" },
      { years: "2025", team: "Chicago Bears", type: "NFL" },
      { years: "2024", team: "Washington Commanders", type: "NFL" },
      { years: "2023", team: "Philadelphia Eagles", type: "NFL" },
      { years: "2019–2022", team: "Atlanta Falcons", type: "NFL" },
    ],
  },
  {
    id: "blair-wr",
    name: "Chris Blair",
    number: 19,
    position: "WR",
    posSlot: "X",
    positionGroup: "offense",
    depthRank: 4,
    height: 75, weight: 205, age: 25, experience: 2,
    college: "LSU",
    acquired: "fa-2024-UDFA",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Camp / PS · sized X",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4369886.png",
    contract: { years: 1, total: 1010000, guaranteed: 0, apy: 1010000, throughYear: 2026, cap2026: 1010000 },
    career: [{ years: "2024–", team: "Atlanta Falcons", type: "NFL" }],
  },

  // =========================================
  // TIGHT ENDS
  // =========================================
  {
    id: "pitts",
    name: "Kyle Pitts",
    number: 8,
    position: "TE",
    positionGroup: "offense",
    depthRank: 1,
    height: 78, weight: 245, age: 25, experience: 6,
    college: "Florida",
    acquired: "draft-2021-R1-P4",
    stats: { receptions: 58, recYds: 694, recTDs: 4, targets: 92 },
    form: 7.3,
    status: "active",
    injuryNote: "Wednesday (Dec 9), first Week 14 report (atlantafalcons.com, Falcons Wire): limited (foot). Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): DOWNGRADED to did not practice (foot) after a limited Wednesday; his availability at Cleveland is uncertain (ClutchPoints). He has played all 12 games (35 catches, 333 yards, 4 TD). Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): back to limited (foot) after Thursday's DNP; listed QUESTIONABLE at Cleveland. Sunday (Dec 13): played through the foot injury at Cleveland, 4 catches for 28 yards on seven targets (Athlon). Postgame: 'We know we have a job to do. And it's up to us to put our best foot forward' (atlantafalcons.com). Wednesday (Dec 16), first Week 15 report (atlantafalcons.com): limited (foot). Friday (Dec 18), final Week 15 report (Falcons Wire via Yahoo): limited (foot) with no game designation, so he is expected to play at Washington. Status moved to active. Thursday (Dec 24), second Week 16 report: limited (foot) (Falcons Wire via Yahoo). Friday (Dec 25), final Week 16 report: limited (estimated) with no game designation, so he is expected to play (atlantafalcons.com). Wednesday (Dec 30), first Week 17 report: limited (foot) (atlantafalcons.com). Week 17 (Dec 30 - Jan 1): limited (foot) all three days; no game designation on Friday's final report, expected to play vs. New Orleans (Falcons Wire via Yahoo).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4360248.png",
    contract: { years: 3, total: 54000000, guaranteed: 36000000, apy: 18000000, throughYear: 2028, cap2026: 3060000 },
    career: [
      { years: "2021–", team: "Atlanta Falcons", type: "NFL · 3yr/$54M extension (2026)" },
      { years: "2018–2020", team: "Florida", type: "College · John Mackey Award" },
    ],
  },
  {
    id: "hooper",
    name: "Austin Hooper",
    number: 81,
    position: "TE",
    positionGroup: "offense",
    depthRank: 2,
    height: 76, weight: 254, age: 31, experience: 10,
    college: "Stanford",
    acquired: "fa-2026",
    stats: { receptions: 26, recYds: 259, recTDs: 3 },
    form: 6.5,
    status: "active",
    injuryNote: "Reunion · Falcons 2016–19, Super Bowl LI roster Wednesday (Dec 9): not on the first Week 14 injury report after being evaluated for a head injury vs. Detroit (atlantafalcons.com, Falcons Wire).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3043275.png",
    contract: { years: 1, total: 3000000, guaranteed: 1500000, apy: 3000000, throughYear: 2026, cap2026: 3000000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2023–2025", team: "New England Patriots", type: "NFL" },
      { years: "2016–2019", team: "Atlanta Falcons", type: "NFL · 2x Pro Bowl" },
    ],
  },
  {
    id: "woerner",
    name: "Charlie Woerner",
    number: 89,
    position: "TE",
    positionGroup: "offense",
    depthRank: 3,
    height: 77, weight: 243, age: 28, experience: 6,
    college: "Georgia",
    acquired: "fa-2024",
    stats: { receptions: 14, recYds: 111, recTDs: 1 },
    form: 6.4,
    status: "active",
    injuryNote: "Potential cut candidate · $4.75M 2026",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4035020.png",
    contract: { years: 3, total: 12000000, guaranteed: 6000000, apy: 4000000, throughYear: 2026, cap2026: 4750000 },
    career: [
      { years: "2024–", team: "Atlanta Falcons", type: "NFL" },
    ],
  },

  // =========================================
  // OFFENSIVE LINE
  // =========================================
  {
    id: "matthews",
    name: "Jake Matthews",
    number: 70,
    position: "OT",
    posSlot: "LT",
    positionGroup: "offense",
    depthRank: 1,
    height: 77, weight: 309, age: 33, experience: 12,
    college: "Texas A&M",
    acquired: "draft-2014-R1-P6",
    stats: {},
    form: 8.5,
    status: "active",
    injuryNote: "LT · restructured March 2026 (cleared $10.5M). Left the 45-24 win at New Orleans (Oct 5) late in the first quarter with a groin injury and was ruled out before the second half, in his 200th career game (fourth Falcon to reach 200) and with the NFL's longest active consecutive-starts streak (199) on the line. Michael Jerrell replaced him. The Week 5 depth chart (released Oct 6) was unchanged from Week 4 and still lists him at LT. Did not participate (groin) on Wednesday's estimated report (Oct 7), a walkthrough on the short week, then returned to practice as a limited participant on Thursday (Oct 8), per atlantafalcons.com. Upgraded to a full participant on Friday (Oct 9) and listed questionable for Sunday night vs. Baltimore; SportsTalkATL calls him a game-time decision, and if he plays it would be his 200th consecutive start. A full participant (groin) on Wednesday's first Week 6 report (Oct 14) ahead of Chicago, and full again on Thursday (Oct 15). Friday (Oct 23), final Week 7 report (atlantafalcons.com): limited as a rest day (not injury related) and carries no game designation vs. San Francisco. Friday (Oct 30), final Week 8 report (atlantafalcons.com): limited as a rest day (not injury related), no game designation. Thursday (Dec 24), second Week 16 report: limited (rest), a partial rest day and not injury related (buccaneers.com injury report; Falcons Wire via Yahoo).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/16713.png",
    contract: { years: 3, total: 55500000, guaranteed: 0, apy: 18500000, throughYear: 2027, cap2026: 15500000 },
    career: [
      { years: "2014–", team: "Atlanta Falcons", type: "NFL · Pro Bowl 2022" },
    ],
  },
  {
    id: "bergeron",
    name: "Matthew Bergeron",
    number: 65,
    position: "OG",
    posSlot: "LG",
    positionGroup: "offense",
    depthRank: 1,
    height: 77, weight: 322, age: 25, experience: 3,
    college: "Syracuse",
    acquired: "draft-2023-R2",
    stats: {},
    form: 7.8,
    status: "active",
    injuryNote: "LG · signed 4yr/$96M extension Aug 1, 2026 (through 2030) Wednesday (Nov 25), first Week 12 report (atlantafalcons.com): did not practice (back); Falcons Wire listed it as a hamstring, but the official report says back. Thursday (Nov 26), second Week 12 report (atlantafalcons.com): did not practice (back) for a second straight day; the team site says Kyle Hinton would back him up. Friday (Nov 27), final Week 12 report (atlantafalcons.com): did not practice (back) for a third straight day and ruled OUT at Minnesota. Stefanski on Hinton: 'Obviously, Kyle has played in there. We feel comfortable with him, if it is him' (Falcons Wire, Nov 27). Status set to questionable because the tracker schema has no single-game 'out' value. Wednesday (Dec 2), first Week 13 report (Atlanta Falcons On SI, Falcons Wire): limited (back), back on the field after missing the Minnesota game. Thursday and Friday (Dec 3-4): limited (back); listed QUESTIONABLE on the final Week 13 report (Falcons Wire). Wednesday (Dec 9), first Week 14 report (atlantafalcons.com, Falcons Wire): FULL (back), after playing through it vs. Detroit. Status moved to active. Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): back to limited (back) after a full Wednesday. Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): limited (back), no game designation.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4568510.png",
    contract: { years: 4, total: 96000000, guaranteed: 60000000, apy: 24000000, throughYear: 2030, cap2026: 7000000 },
    career: [{ years: "2023–", team: "Atlanta Falcons", type: "NFL" }],
  },
  {
    id: "lindstrom",
    name: "Chris Lindstrom",
    number: 63,
    position: "OG",
    posSlot: "RG",
    positionGroup: "offense",
    depthRank: 1,
    height: 76, weight: 310, age: 29, experience: 7,
    college: "Boston College",
    acquired: "draft-2019-R1-P14",
    stats: {},
    form: 9.3,
    status: "active",
    injuryNote: "Cleared the concussion protocol in time to start the Sept 20 home opener after leaving Week 1; played the full game vs. Carolina · RG · 2x All-Pro Friday (Oct 30), final Week 8 report (atlantafalcons.com): did not practice (personal reason, not injury related); no game designation listed. Wednesday (Dec 23), first Week 16 report vs. Tampa Bay: limited (knee), a new listing (buccaneers.com injury report). Thursday (Dec 24), second Week 16 report: FULL (knee), upgraded from Wednesday (buccaneers.com injury report; Falcons Wire via Yahoo).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3672833.png",
    contract: { years: 5, total: 102500000, guaranteed: 55000000, apy: 20500000, throughYear: 2028, cap2026: 19500000 },
    career: [
      { years: "2019–", team: "Atlanta Falcons", type: "NFL · 3x Pro Bowl, 2x All-Pro" },
    ],
  },
  {
    id: "taylor",
    name: "Jawaan Taylor",
    number: 71,
    position: "OT",
    posSlot: "RT",
    positionGroup: "offense",
    depthRank: 1,
    height: 77, weight: 325, age: 28, experience: 7,
    college: "Florida",
    acquired: "fa-2026",
    stats: {},
    form: 7.5,
    status: "active",
    injuryNote: "Took every first-team right-tackle rep at the Colts joint practice Aug 19 and said he felt good, revealing he had the knee cleaned up in March but considers himself fully healthy now. Activated off PUP Aug 10; did not play in the Aug 14 preseason opener. Ex-Chiefs, signed 4/9 after McGary retirement. Wednesday (Oct 28), first Week 8 report (buccaneers.com, Falcons Wire): limited (hamstring). Thursday (Oct 29, atlantafalcons.com): limited (hamstring). Friday (Oct 30), final Week 8 report (atlantafalcons.com): limited (hamstring), no game designation. Thursday (Nov 12, atlantafalcons.com): added to the Week 10 report, did not practice (not injury related, rest). Thursday (Nov 26), second Week 12 report (atlantafalcons.com): added to the Week 12 report, did not practice (not injury related, resting player). Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): added to the report, did not practice (not injury related, rest). Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): FULL (rest), no game designation.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4034961.png",
    contract: { years: 1, total: 5000000, guaranteed: 3000000, apy: 5000000, throughYear: 2026, cap2026: 5000000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · 1yr/$5M + $1M incentives" },
      { years: "2023–2025", team: "Kansas City Chiefs", type: "NFL · Super Bowl LVIII" },
    ],
  },
  {
    id: "hinton",
    name: "Kyle Hinton",
    number: 68,
    position: "OG",
    posSlot: "LG",
    positionGroup: "offense",
    depthRank: 2,
    height: 74, weight: 302, age: 27, experience: 5,
    college: "Washburn",
    acquired: "fa-2023",
    stats: {},
    form: 6.4,
    status: "active",
    injuryNote: null,
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4682831.png",
    contract: { years: 2, total: 3500000, guaranteed: 750000, apy: 1750000, throughYear: 2026, cap2026: 1750000 },
    career: [{ years: "2023–", team: "Atlanta Falcons", type: "NFL" }],
  },
  {
    id: "levin",
    name: "Corey Levin",
    number: 62,
    position: "C",
    positionGroup: "offense",
    depthRank: 1,
    height: 75, weight: 300, age: 30, experience: 7,
    college: "Chattanooga",
    acquired: "fa-2023",
    stats: {},
    form: 6.2,
    status: "questionable",
    injuryNote: "Projected starting center after Ryan Neuzil was traded to Baltimore at the deadline (Tuesday, Nov 10). ESPN: the Falcons 'will likely hand off their starting center job to Corey Levin,' who has played guard and center over eight NFL seasons and worked with OL coach Bill Callahan at Tennessee. Not yet confirmed by the team; watch the Week 10 depth chart. Wednesday (Nov 11): confirmed as the starting center on the team's unofficial Week 10 depth chart (atlantafalcons.com). Stefanski: 'Comfortable and feel good about Corey Levin stepping in,' adding, 'Corey has been here with us since the spring' (atlantafalcons.com). Sunday (Nov 15): made his first start of the season at center in the 35-13 loss to Kansas City; one bad snap was recovered by Penix (Atlanta Falcons On SI). 'There is no excuse for us to go out there and have the amount of penalties we had' (AP via WYFF). Wednesday (Dec 30), first Week 17 report: did not participate (ankle) (atlantafalcons.com). Thursday (Dec 31): did not participate (ankle) again; Falcons Wire says his status for Sunday 'doesn't look good' and to look for Kyle Hinton to fill in (Falcons Wire via Yahoo). Wednesday-Thursday (Dec 30-31): did not practice (ankle). Friday (Jan 1), final Week 17 report: limited and listed QUESTIONABLE vs. New Orleans; Kyle Hinton is the likely fill-in (Falcons Wire via Yahoo).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/2973637.png",
    contract: { years: 2, total: 3100000, guaranteed: 500000, apy: 1550000, throughYear: 2026, cap2026: 1550000 },
    career: [{ years: "2023–", team: "Atlanta Falcons", type: "NFL" }],
  },
  {
    id: "vorhees",
    name: "Andrew Vorhees",
    number: 74,
    position: "OG",
    posSlot: "RG",
    positionGroup: "offense",
    depthRank: 2,
    height: 78, weight: 320, age: 27, experience: 3,
    college: "USC",
    acquired: "trade-2026-BAL",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Acquired from Baltimore with a 2028 sixth-round pick for C Ryan Neuzil just before the trade deadline (Tuesday, Nov 10) (ESPN, baltimoreravens.com, Pro Football Rumors). A 2023 seventh-round Ravens pick, he started all 17 games at left guard in 2025 and was a backup guard this season (5 games, 2 starts). Jersey number per the ESPN roster; the team has not announced it. Wednesday (Nov 11): listed as Chris Lindstrom's backup at right guard on the unofficial Week 10 depth chart (atlantafalcons.com). Stefanski: 'He's a good football player' (atlantafalcons.com). Wears No. 74 per the official roster page and the ESPN roster API (Dec 14); No. 72 belongs to Michael Jerrell.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4243220.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · trade from BAL (Nov 10)" },
      { years: "2023–2026", team: "Baltimore Ravens", type: "NFL · 2023 R7 · 17 starts in 2025" },
      { years: "College", team: "USC", type: "College" },
    ],
  },
  {
    id: "norton",
    name: "Storm Norton",
    number: 77,
    position: "OT",
    posSlot: "RT",
    positionGroup: "offense",
    depthRank: 3,
    height: 80, weight: 325, age: 31, experience: 8,
    college: "Toledo",
    acquired: "fa-2024",
    stats: {},
    form: 6.1,
    status: "pup",
    injuryNote: "Placed on Reserve/PUP Jun 11, 2026. Missed all of 2025 after summer ankle surgery; designated to return Oct 22 but never activated from IR.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/2973014.png",
    contract: { years: 1, total: 1500000, guaranteed: 200000, apy: 1500000, throughYear: 2026, cap2026: 1500000 },
    career: [{ years: "2024–", team: "Atlanta Falcons", type: "NFL" }],
  },
  {
    id: "jerrell",
    name: "Michael Jerrell",
    number: 72,
    position: "OT",
    posSlot: "LT",
    positionGroup: "offense",
    depthRank: 4,
    height: 78, weight: 313, age: 25, experience: 2,
    college: "Findlay",
    acquired: "draft-2024-R7",
    stats: {},
    form: 0,
    status: "ir",
    injuryNote: "Took most of the first-team right tackle reps through the spring while Jawaan Taylor rehabbed. D-II development project who replaced Jake Matthews (groin) at left tackle for most of the 45-24 win at New Orleans (Oct 5). Limited (ankle) on the Week 5 estimated report (Wednesday, Oct 7), then a full participant on Thursday (Oct 8); he is listed behind Matthews at LT on the Week 5 depth chart. Wednesday (Oct 21), first Week 7 report: limited (bicep) (atlantafalcons.com). Week 7: limited (bicep) Wednesday (Oct 21), then did not practice Thursday (Oct 22) (official report via 49ers Webzone). Friday (Oct 23), final Week 7 report (atlantafalcons.com): did not practice and ruled OUT vs. San Francisco (bicep). Saturday (Oct 24): placed on injured reserve (bicep), so he must miss at least four games; DE Drake Jackson was signed to the 53 in the corresponding move (atlantafalcons.com).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/5209093.png",
    contract: { years: 4, total: 4150000, guaranteed: 100000, apy: 1037500, throughYear: 2027, cap2026: 920000 },
    career: [{ years: "2024–", team: "Atlanta Falcons", type: "NFL" }],
  },

  // =========================================
  // DEFENSIVE LINE
  // =========================================
  {
    id: "dorlus",
    name: "Brandon Dorlus",
    number: 54,
    position: "DT",
    posSlot: "3T",
    positionGroup: "defense",
    depthRank: 1,
    height: 75, weight: 285, age: 24, experience: 3,
    college: "Oregon",
    acquired: "draft-2024-R4",
    stats: { tackles: 52, solo: 28, tfl: 9, sacks: 8.5, qb_hits: 14 },
    form: 8.4,
    status: "active",
    injuryNote: "Breakout 2025 · 8.5 sacks. Wednesday (Dec 16), first Week 15 report (atlantafalcons.com): did not practice (illness). Thursday (Dec 17): limited, one of 13 Falcons listed as limited (atlantafalcons.com). Friday (Dec 18), final Week 15 report (Falcons Wire via Yahoo; BVM Sports): limited (illness) with no game designation and expected to play. Status moved to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4427090.png",
    contract: { years: 4, total: 4800000, guaranteed: 1900000, apy: 1200000, throughYear: 2027, cap2026: 1100000 },
    career: [{ years: "2024–", team: "Atlanta Falcons", type: "NFL" }],
  },
  {
    id: "yasir-abdullah",
    name: "Yasir Abdullah",
    number: 22,
    position: "EDGE",
    posSlot: "LEDGE",
    positionGroup: "defense",
    depthRank: 3,
    height: 73, weight: 240, age: 26, experience: 4,
    college: "Louisville",
    acquired: "waivers-2026-JAX",
    stats: {},
    form: 6.2,
    status: "active",
    injuryNote: "Placed on injured reserve (hamstring) on Saturday, Oct 10, the day before the Week 5 Sunday night game vs. Baltimore, and must miss at least four games. Had not practiced all week (DNP Oct 7, 8 and 9) and was ruled out on the final report. Claimed off waivers from Jacksonville on Sept 1, a 2023 fifth-round pick (No. 136) out of Louisville; played in all four games with two tackles and a pass defensed. S Jammie Robinson was signed to the 53 in the corresponding move. Wednesday (Nov 4), estimated Week 9 report after a walkthrough on arrival in Madrid (atlantafalcons.com): limited (hamstring), his first appearance on a practice report since going on IR. Thursday (Nov 5), first full practice in Madrid (atlantafalcons.com official report): limited (hamstring) again. NFL Trade Rumors' Nov 3 transaction log lists him as designated to return from IR, opening his practice window. Friday (Nov 6), final Week 9 report (atlantafalcons.com): upgraded to full (hamstring) and listed QUESTIONABLE; still on Reserve/Injured, so he must be activated to play. Saturday (Nov 7): activated from injured reserve ahead of Week 9 vs. Cincinnati in Madrid after finishing the week as a full participant; questionable on the final report (atlantafalcons.com, NFL Trade Rumors, Atlanta Falcons On SI via Yahoo, Nov 7).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4360807.png",
    contract: { years: 1, total: 1170000, guaranteed: 0, apy: 1170000, throughYear: 2026, cap2026: 1170000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2023–2025", team: "Jacksonville Jaguars", type: "NFL · 2023 R5 #136" },
    ],
  },
  {
    id: "cameron-williams",
    name: "Cameron Williams",
    number: 73,
    position: "OT",
    posSlot: "SWING",
    positionGroup: "offense",
    depthRank: 3,
    height: 77, weight: 317, age: 22, experience: 2,
    college: "Texas",
    acquired: "waivers-2026-PHI",
    stats: {},
    form: 6.0,
    status: "active",
    injuryNote: "Claimed off waivers from Philadelphia on Sept 1, a big (6-5, 317) developmental tackle and 2025 sixth-round pick (No. 207) who started 15 games at right tackle for a College Football Playoff Texas team, adding swing depth on a line the Falcons have prioritized all summer. Friday (Oct 23), final Week 7 report (atlantafalcons.com): limited (ankle) on Thursday and Friday (Oct 22-23) and listed QUESTIONABLE vs. San Francisco. Saturday (Oct 24): downgraded to OUT (ankle) for Sunday vs. San Francisco (atlantafalcons.com, NBC Sports / PFT). Now listed on Reserve/Injured (ankle) on the team roster (atlantafalcons.com, Oct 26), so he must miss at least four games. Wednesday (Oct 28), first Week 8 report (buccaneers.com, Falcons Wire): listed as a full participant (ankle) despite his Reserve/Injured listing. Friday (Oct 30), final Week 8 report (atlantafalcons.com): full participant (ankle) for a third straight day and listed QUESTIONABLE vs. Tampa Bay; he would need to be activated from Reserve/Injured to play. Saturday (Oct 31): not activated; downgraded to OUT vs. Tampa Bay and remains on Reserve/Injured (atlantafalcons.com, CBS Sports / RotoWire). Next chance: Week 9 vs. Cincinnati in Madrid (Nov 8). Wednesday (Nov 4), estimated Week 9 report after a walkthrough on arrival in Madrid (atlantafalcons.com): full (ankle); still on Reserve/Injured. Thursday (Nov 5), first full practice in Madrid (atlantafalcons.com official report): full (ankle); still on Reserve/Injured. Friday (Nov 6), final Week 9 report (atlantafalcons.com): full (ankle) for a third straight day and listed QUESTIONABLE; still on Reserve/Injured, so he must be activated to play. Saturday (Nov 7): downgraded from questionable to OUT for the Madrid game and was not activated from injured reserve (atlantafalcons.com, NFL Trade Rumors, Atlanta Falcons On SI via Yahoo, Nov 7). Wednesday (Nov 11): activated from Reserve/Injured (AP via Yahoo Sports, NFL transaction wire) and listed as Jake Matthews' backup at left tackle on the unofficial Week 10 depth chart (atlantafalcons.com). Status moved to active. Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): added to the report, did not practice (illness). Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): did not practice (illness) for a second day; listed QUESTIONABLE. Sunday (Dec 13): inactive at Cleveland (Falcons Wire via Yahoo). Wednesday (Dec 16), first Week 15 report (atlantafalcons.com): not listed. Status moved back to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4685590.png",
    contract: { years: 1, total: 900000, guaranteed: 0, apy: 900000, throughYear: 2026, cap2026: 900000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2025", team: "Philadelphia Eagles", type: "NFL · 2025 R6 #207" },
    ],
  },
  {
    id: "maason-smith",
    name: "Maason Smith",
    number: 92,
    position: "DT",
    posSlot: "1T",
    positionGroup: "defense",
    depthRank: 1,
    height: 77, weight: 306, age: 23, experience: 3,
    college: "LSU",
    acquired: "trade-2026-JAX",
    stats: { tackles: 32, tfl: 3, sacks: 3 },
    form: 6.8,
    status: "active",
    injuryNote: "Acquired 4/17 in DT swap for Ruke Orhorhoro",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4431567.png",
    contract: { years: 4, total: 5900000, guaranteed: 2900000, apy: 1475000, throughYear: 2027, cap2026: 1420000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2024–2025", team: "Jacksonville Jaguars", type: "NFL · 2024 R2 #48" },
    ],
  },
  {
    id: "gervon-dexter",
    name: "Gervon Dexter Sr.",
    number: 95,
    position: "DT",
    posSlot: "3T",
    positionGroup: "defense",
    depthRank: 2,
    height: 76, weight: 320, age: 24, experience: 4,
    college: "Florida",
    acquired: "trade-2026-CHI",
    stats: { tackles: 44, tfl: 5, sacks: 6 },
    form: 7.2,
    status: "questionable",
    injuryNote: "Acquired Aug 30 (cutdown day) from Chicago for CB Clark Phillips III and a 2027 fifth-round pick, reuniting with GM Ian Cunningham, who was the Bears' assistant GM when they drafted him. A 2023 second-round pick and a two-year starter in Chicago, Dexter posted 44 tackles and six sacks over 17 starts in 2025 and steps into the interior rotation alongside Maason Smith and Brandon Dorlus. On Sep 30 he agreed to a four-year, $78 million extension with $46.5 million guaranteed (agents Drew and Jason Rosenhaus via ESPN's Adam Schefter; confirmed by the team), keeping him in Atlanta through 2030. Through three games he has 15 pressures, three QB hits and half a sack, ranking eighth in the NFL in pressure rate (20.5%) per the team. 'Gervon is a young, ascending talent whose power, disruption and impact along the defensive line are difficult to find,' GM Ian Cunningham said. Friday (Oct 23), final Week 7 report (atlantafalcons.com): limited (hamstring) on Thursday and Friday (Oct 22-23) and listed QUESTIONABLE vs. San Francisco. Sunday (Oct 25): played vs. San Francisco and recovered a Kaelon Black fumble at the Atlanta 29 in the second quarter, setting up a field goal in the 29-20 win (AP). Wednesday (Nov 11), first Week 10 report (atlantafalcons.com): did not practice (illness). Thursday (Nov 12, atlantafalcons.com): limited (illness), returning to practice. Friday (Nov 13), final Week 10 report (atlantafalcons.com): limited (illness) and listed QUESTIONABLE vs. Kansas City. Wednesday (Dec 9), first Week 14 report (atlantafalcons.com, Falcons Wire): limited (knee). Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): did not practice (knee) after a limited Wednesday. Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): back to limited (knee) after Thursday's DNP; listed QUESTIONABLE. Wednesday (Dec 16), first Week 15 report (atlantafalcons.com): limited (knee). Thursday (Dec 17): limited (atlantafalcons.com). Friday (Dec 18), final Week 15 report (Falcons Wire via Yahoo; BVM Sports): limited (knee) with no game designation and expected to be available. Status moved to active. Wednesday (Dec 23), first Week 16 report vs. Tampa Bay: limited (knee) (buccaneers.com injury report). Thursday (Dec 24), second Week 16 report: FULL (knee), upgraded from Wednesday (buccaneers.com injury report; Falcons Wire via Yahoo). Wednesday (Dec 30), first Week 17 report: did not participate (knee/quad) (atlantafalcons.com). Wednesday-Thursday (Dec 30-31): did not practice (knee/quad). Friday (Jan 1), final Week 17 report: limited and listed QUESTIONABLE vs. New Orleans; Falcons Wire says LaCale London and Maason Smith would carry the load if he sits (Falcons Wire via Yahoo).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4429014.png",
    contract: { years: 4, total: 78000000, guaranteed: 46500000, apy: 19500000, throughYear: 2030, cap2026: 2140000 }, // 4-yr extension agreed 2026-09-30; cap2026 is the pre-extension rookie figure until the restructured 2026 number is published
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2023–2025", team: "Chicago Bears", type: "NFL · 2023 R2 #53" },
    ],
  },
  {
    id: "cam-thomas",
    name: "Cameron Thomas",
    number: 99,
    position: "DE",
    posSlot: "RDE",
    positionGroup: "defense",
    depthRank: 1,
    height: 76, weight: 267, age: 26, experience: 5,
    college: "San Diego State",
    acquired: "fa-2026",
    stats: { tackles: 25, sacks: 2, ff: 1 },
    form: 6.4,
    status: "active",
    injuryNote: "Ex-Browns · 1-yr deal. Added to the Week 6 injury report as a limited participant (groin) on Thursday, Oct 15, ahead of Chicago (atlantafalcons.com). Upgraded to full on Friday (Oct 16) and carries no game designation. Friday (Oct 23), final Week 7 report (atlantafalcons.com): on the Week 7 report with a groin injury: limited Thursday (Oct 22), full Friday, and listed QUESTIONABLE. Sunday (Oct 25): not on the inactive list vs. San Francisco (atlantafalcons.com). Thursday (Oct 29, atlantafalcons.com): added to the Week 8 report, limited (groin). Thursday (Nov 12, atlantafalcons.com): added to the Week 10 report, limited (groin). Friday (Nov 13): agreed to a three-year extension (atlantafalcons.com) worth up to $33 million, up to $11 million a year (ESPN's Adam Schefter via CBS Sports; AP), keeping him under contract through 2029 (CBS Sports). He arrived on a one-year deal and has a career-high 12 QB hits, two sacks and a forced fumble, plus 26 pressures per Next Gen Stats, second on the team (atlantafalcons.com, AP). Ulbrich: 'He demonstrates what we love about this game every single day.' Same day, final Week 10 report: full participant (groin), no game designation. Thursday (Nov 26), second Week 12 report (atlantafalcons.com): added to the Week 12 report, limited (groin). Thursday (Dec 3), second Week 13 report (Falcons Wire): added to the report, limited (groin). Friday (Dec 4), final Week 13 report (Falcons Wire): limited (groin), listed QUESTIONABLE vs. Detroit. Wednesday (Dec 16), first Week 15 report (atlantafalcons.com): not listed. Status moved back to active. Thursday (Dec 24), second Week 16 report: limited (groin), a new listing (buccaneers.com injury report; Falcons Wire via Yahoo).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4361510.png",
    contract: { years: 3, total: 33000000, guaranteed: null, apy: 11000000, throughYear: 2029, cap2026: 2500000 }, // 3-yr extension agreed 2026-11-13 (up to $33M per Schefter/AP); guarantees unreported; cap2026 is the original 1-yr figure until OTC/Spotrac publish the revised number
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2022–2025", team: "Arizona / Cleveland", type: "NFL" },
    ],
  },
  {
    id: "hand",
    name: "Da'Shawn Hand",
    number: 90,
    position: "DT",
    posSlot: "3T",
    positionGroup: "defense",
    depthRank: 3,
    height: 75, weight: 297, age: 30, experience: 8,
    college: "Alabama",
    acquired: "fa-2026",
    stats: { tackles: 22, tfl: 5 },
    form: 6.5,
    status: "ir",
    injuryNote: "Out for season · torn quad (Week 1 at Pittsburgh, seven snaps) · 1-yr / $3M",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3126352.png",
    contract: { years: 1, total: 3000000, guaranteed: 1500000, apy: 3000000, throughYear: 2026, cap2026: 3000000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2024–2025", team: "Los Angeles Chargers", type: "NFL" },
      { years: "2018–2023", team: "Detroit / Tennessee", type: "NFL" },
    ],
  },
  {
    id: "lacale-london",
    name: "LaCale London",
    number: 94,
    position: "DT",
    posSlot: "1T",
    positionGroup: "defense",
    depthRank: 2,
    height: 77, weight: 290, age: 25, experience: 3,
    college: "Western Illinois",
    acquired: "fa-2025",
    stats: { tackles: 14, sacks: 1 },
    form: 6.0,
    status: "active",
    injuryNote: "Wednesday (Oct 28), first Week 8 report (buccaneers.com, Falcons Wire): limited (chest). Thursday (Oct 29, atlantafalcons.com): limited (chest). Friday (Oct 30), final Week 8 report (atlantafalcons.com): limited (chest), no game designation. Wednesday (Dec 9), first Week 14 report (atlantafalcons.com, Falcons Wire): did not practice (hip). Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): did not practice (hip) for a second straight day. Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): did not practice (hip) for a third day; ruled OUT at Cleveland. Wednesday (Dec 16), first Week 15 report (atlantafalcons.com): limited (hip), back on the practice field after missing all of last week and the Cleveland game. Thursday (Dec 17): limited (atlantafalcons.com). Friday (Dec 18), final Week 15 report (Falcons Wire via Yahoo; Atlanta Falcons On SI): limited (hip); listed QUESTIONABLE at Washington. Not on the Week 17 injury report (Dec 30 - Jan 1); Falcons Wire names him as a key interior piece if Gervon Dexter sits vs. New Orleans (Falcons Wire via Yahoo). Status flipped to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4376288.png",
    contract: { years: 1, total: 1100000, guaranteed: 100000, apy: 1100000, throughYear: 2026, cap2026: 1100000 },
    career: [{ years: "2025–", team: "Atlanta Falcons", type: "NFL" }],
  },
  // =========================================
  // EDGE / OLB
  // =========================================
  {
    id: "jalon-walker",
    name: "Jalon Walker",
    number: 11,
    position: "EDGE",
    posSlot: "REDGE",
    positionGroup: "defense",
    depthRank: 5,
    height: 74, weight: 245, age: 22, experience: 2,
    college: "Georgia",
    acquired: "draft-2025-R1-P15",
    stats: { tackles: 62, tfl: 10, sacks: 5.5, ff: 1 },
    form: 0,
    status: "ir",
    injuryNote: "Season-ending torn ACL, confirmed, and placed on injured reserve (Aug 6, corresponding move added DB Keidron Smith). Went down without contact late in the Day 6 practice (Aug 4) during an 11-on-11 two-minute drill and was carted off as teammates took a knee. Tests confirmed the torn ACL on Aug 5, the team announced he will miss the 2026 season, and it moved him to IR the next day. Outside linebackers coach John Timu called it a huge loss for a defense that drafted him 15th overall in 2025 to build the edge around",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4685597.png",
    contract: { years: 4, total: 19200000, guaranteed: 19200000, apy: 4800000, throughYear: 2028, cap2026: 4400000 },
    career: [
      { years: "2025–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2022–2024", team: "Georgia", type: "College · 2x CFP champ" },
    ],
  },
  {
    id: "zadarius-smith",
    name: "Za'Darius Smith",
    number: 55,
    position: "EDGE",
    posSlot: "REDGE",
    positionGroup: "defense",
    depthRank: 1,
    height: 76, weight: 272, age: 33, experience: 11,
    college: "Kentucky",
    acquired: "fa-2026-1yr",
    stats: { tackles: 24, sacks: 9, ff: 1 },
    form: 7.4,
    status: "active",
    injuryNote: "Signed Aug 18 to a one-year deal worth $6M and up to $8M with incentives, un-retiring after leaving the game in October 2025 following five games with the Eagles. Three-time Pro Bowler, reunited with HC Kevin Stefanski (his coach in Cleveland, 2023-24), and the REDGE starter with Jalon Walker (ACL) out for the year and James Pearce Jr. serving an eight-game ban. Entered Week 4 leading the team with 2.5 sacks (SI Falcons). Left the 45-24 win at New Orleans (Oct 5) in the first quarter with a concussion and neck injury and did not return; now in the concussion protocol ahead of Sunday night vs. Baltimore and listed as did not participate (concussion, neck) on Wednesday's estimated report (Oct 7) and again in Thursday's practice (Oct 8). Returned as a limited participant on Friday (Oct 9) and was listed questionable, then downgraded to OUT on Saturday (Oct 10) after not clearing the protocol (team reporter Tori McElhaney, NFL.com). Earliest possible return is Week 6 vs. Chicago (Oct 18), and he was a limited participant (concussion, neck) in Wednesday's first Week 6 practice (Oct 14). Cleared the concussion protocol on Thursday (Oct 15) and was limited again with the neck alone listed (atlantafalcons.com); Jared Ivey, Cam Thomas and elevated DEs Bralen Trice and Drake Jackson absorb his snaps. Status kept at questionable because the tracker schema has no single-game 'out' value. Limited again Friday (Oct 16) and listed QUESTIONABLE (neck) on the final Week 6 report (atlantafalcons.com). Wednesday (Oct 21), first Week 7 report: limited (neck) (atlantafalcons.com). Friday (Oct 23), final Week 7 report (atlantafalcons.com): upgraded to FULL (neck) and listed QUESTIONABLE. Sunday (Oct 25): played vs. San Francisco and sacked Brock Purdy on fourth down to end a drive in the 29-20 win (AP). Wednesday (Oct 28), first Week 8 report (buccaneers.com, Falcons Wire): did not practice, a veteran rest day (not injury related). Thursday (Oct 29, atlantafalcons.com): limited (not injury related, rest). Friday (Oct 30), final Week 8 report (atlantafalcons.com): full participant (not injury related, rest), no game designation. Wednesday (Nov 11), first Week 10 report (atlantafalcons.com): did not practice (not injury related, rest). Thursday (Nov 12, atlantafalcons.com): full participant. Wednesday (Nov 25), first Week 12 report (atlantafalcons.com): did not practice (not injury related, rest). Thursday (Nov 26), second Week 12 report (atlantafalcons.com): limited, now listed with a knee injury (Wednesday's DNP was a rest day). Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): full participant after Wednesday's rest day. Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): did not practice (rest), no game designation. Wednesday (Dec 16), first Week 15 report (atlantafalcons.com): did not practice (not injury related, rest). Wednesday (Dec 30), first Week 17 report: did not participate (not injury related, rest) (atlantafalcons.com). Thursday (Dec 31): ESPN (Adam Schefter and Ian Rapoport, via Marc Raimondi) reported that James Pearce Jr. was released after two fights with Smith at the team facility, one on the field and one in the locker room; Smith sustained injuries and is questionable for Sunday vs. New Orleans, per sources. On Thursday's report he is listed with a knee injury (Falcons Wire via Yahoo: did not participate; the neworleanssaints.com table shows limited). Status moved to questionable ahead of Friday's final report. Thursday (Dec 31): confirmed the fight with Pearce but disputed the injury reports: 'I did not get beat up' (NBC Sports / PFT). Friday (Jan 1), final Week 17 report: FULL (knee) with NO game designation (Falcons Wire via Yahoo). Status flipped to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3043168.png",
    contract: { years: 1, total: 6000000, guaranteed: 3500000, apy: 6000000, throughYear: 2026, cap2026: 6000000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2025", team: "Philadelphia Eagles", type: "NFL" },
      { years: "2023–2024", team: "Cleveland / Detroit", type: "NFL" },
      { years: "2022", team: "Minnesota Vikings", type: "NFL · Pro Bowl" },
      { years: "2019–2021", team: "Green Bay Packers", type: "NFL · 2x Pro Bowl" },
      { years: "2015–2018", team: "Baltimore Ravens", type: "NFL" },
    ],
  },
  {
    id: "ebukam",
    name: "Samson Ebukam",
    number: 52,
    position: "EDGE",
    posSlot: "LEDGE",
    positionGroup: "defense",
    depthRank: 4,
    height: 74, weight: 245, age: 30, experience: 9,
    college: "Eastern Washington",
    acquired: "fa-2026-1yr",
    stats: { tackles: 31, sacks: 4 },
    form: 6.9,
    status: "active",
    injuryNote: "Signed March 12 on a one-year, $2.765M deal for veteran edge depth. Entering his ninth active NFL season across the Rams, 49ers and Colts; missed the 2024 season with a torn Achilles before returning in Indianapolis. Slides up to the LEDGE starter role after Atlanta's surprise cutdown-day release of Azeez Ojulari, working opposite Za'Darius Smith with Pearce serving an eight-game ban from Aug 30. Missed the Week 3 win at Green Bay (hamstring), then returned from a questionable tag to play in the 45-24 Monday-night win at New Orleans (Oct 5). Added to the Week 5 report as limited (hamstring) on Thursday (Oct 8), limited again Friday (Oct 9) and listed questionable for Sunday night vs. Baltimore. Wednesday (Oct 21), first Week 7 report: limited (hamstring) (atlantafalcons.com). Friday (Oct 23), final Week 7 report (atlantafalcons.com): limited (hamstring) and listed QUESTIONABLE. Sunday (Oct 25): active and played in the 29-20 win over San Francisco (not on the inactive list, atlantafalcons.com; quoted postgame by NFL.com). Wednesday (Oct 28), first Week 8 report (buccaneers.com, Falcons Wire): limited (hamstring). Thursday (Oct 29, atlantafalcons.com): limited (hamstring). Friday (Oct 30), final Week 8 report (atlantafalcons.com): limited (hamstring) all week, listed QUESTIONABLE vs. Tampa Bay. Sunday (Nov 1): active, but left the 16-0 loss at Tampa Bay with a hamstring injury (AP; CBS Sports listed him unlikely to return). Hamstring: re-aggravated a hamstring injury he has nursed since Week 2 and limped off in the third quarter of the 16-0 loss at Tampa Bay (Nov 1) (AJC). Ruled out for Week 9 vs. Cincinnati in Madrid by Stefanski on Monday (Nov 2), with no long-term timeline; could also miss Week 10 (AJC). Has 11 tackles and 2.5 sacks in seven games (PFT). Status kept at questionable because the tracker schema has no single-game 'out' value. Tuesday (Nov 3): placed on injured reserve (hamstring), so he must miss at least four games (atlantafalcons.com). Wednesday (Dec 9), first Week 14 report (atlantafalcons.com, Falcons Wire): designated to return from injured reserve, opening his 21-day practice window, and limited (hamstring). The team has 21 days to activate him or he reverts to season-ending IR (atlantafalcons.com, Falcons Wire). Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): limited (hamstring) for a second day; still technically on IR during the 21-day window (Falcons Wire). Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): FULL participant (hamstring) and listed QUESTIONABLE; he must be activated from IR to play. Saturday (Dec 12): ACTIVATED off injured reserve for Cleveland with no corresponding move, filling the 53rd spot after the team entered the weekend at 52 (atlantafalcons.com, Pro Football Rumors); with the activation he no longer carries a game designation.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3045527.png",
    contract: { years: 1, total: 2765000, guaranteed: 1500000, apy: 2765000, throughYear: 2026, cap2026: 2765000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2023–2025", team: "Indianapolis Colts", type: "NFL" },
      { years: "2021–2022", team: "San Francisco 49ers", type: "NFL" },
      { years: "2017–2020", team: "Los Angeles Rams", type: "NFL" },
    ],
  },
  {
    id: "turner-yell",
    name: "Delarrin Turner-Yell",
    number: 32,
    position: "S",
    posSlot: "SS",
    positionGroup: "defense",
    depthRank: 3,
    height: 71, weight: 200, age: 26, experience: 4,
    college: "Oklahoma",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "ir",
    injuryNote: "Monday (Nov 30): placed on injured reserve with the dislocated wrist, per ESPN's Marc Raimondi (CBS Sports / RotoWire; ESPN transactions). He must miss at least four games; RotoWire lists Week 17 vs. New Orleans as his earliest return. No corresponding 53-man move was announced with it. Sunday (Nov 29): dislocated his wrist covering Myles Price's 99-yard kickoff-return TD in the first quarter at Minnesota and was ruled out; Stefanski said after the game he will need surgery (RotoWire, citing ESPN; atlantafalcons.com). Saturday (Nov 28): signed from the practice squad to the 53-man roster, taking the spot opened by Tua Tagovailoa's release, with S DeMarcco Hellams and DB Billy Bowman Jr. ruled out for Minnesota (atlantafalcons.com, Atlanta Falcons On SI). Has 31 career games with two starts and 43 tackles in Denver, mostly as a special-teams contributor (atlantafalcons.com). Earlier: signed to the practice squad Tuesday (Nov 10), the day after the Jessie Bates III trade, adding safety depth (Falcons Wire via Yahoo Sports; ESPN roster). Atlanta had worked him out on Oct 14 (atlantafalcons.com). A 2022 fifth-round Broncos pick (No. 152) out of Oklahoma, he spent 2022-25 in Denver and tore an ACL late in 2023 (Wikipedia). Jersey number per the ESPN roster.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4360287.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad (Nov 10), 53-man roster (Nov 28)" },
      { years: "2022–2025", team: "Denver Broncos", type: "NFL · 2022 R5 #152" },
      { years: "2018–2021", team: "Oklahoma", type: "College" },
    ],
  },
  {
    id: "jared-ivey",
    name: "Jared Ivey",
    number: 51,
    position: "EDGE",
    posSlot: "REDGE",
    positionGroup: "defense",
    depthRank: 9,
    height: 78, weight: 274, age: 24, experience: 2,
    college: "Ole Miss",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    psNote: "Signed to PS Nov 5",
    injuryNote: "Claimed off waivers from Seattle on Sept 1 and on the 53 until he was waived Monday (Nov 2) to make room for James Pearce Jr.'s reinstatement. Signed to the final open practice-squad spot (listed as LB, No. 51) on Thursday (Nov 5), with no corresponding move needed (Falcons Wire via Yahoo; ESPN roster). An undrafted 2025 free agent out of Ole Miss (after starting at Georgia Tech) who began his career with Seattle. Practice-squad terms not published.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4605478.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · waivers (Sept 1) → practice squad (Nov 5)" },
      { years: "2025", team: "Seattle Seahawks", type: "NFL · UDFA" },
    ],
  },
  {
    id: "deangelo-malone",
    name: "DeAngelo Malone",
    number: 50,
    position: "EDGE",
    posSlot: "LEDGE",
    positionGroup: "defense",
    depthRank: 4,
    height: 75, weight: 240, age: 27, experience: 5,
    college: "Western Kentucky",
    acquired: "fa-2025",
    stats: {},
    form: 0,
    status: "pup",
    injuryNote: "Placed on Reserve/PUP Aug 10, out for the 2026 season (injury). Rotational rusher, ex-Titans",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4243457.png",
    contract: { years: 1, total: 1300000, guaranteed: 100000, apy: 1300000, throughYear: 2026, cap2026: 1300000 },
    career: [
      { years: "2025–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2022–2024", team: "Tennessee Titans", type: "NFL" },
    ],
  },

  // =========================================
  // LINEBACKERS
  // =========================================
  {
    id: "deablo",
    name: "Divine Deablo",
    number: 0,
    position: "LB",
    posSlot: "MIKE",
    positionGroup: "defense",
    depthRank: 1,
    height: 75, weight: 226, age: 27, experience: 5,
    college: "Virginia Tech",
    acquired: "fa-2026",
    stats: { tackles: 92, tfl: 7, sacks: 2, int_def: 1 },
    form: 8.0,
    status: "ir",
    injuryNote: "Arm. Injured in the first half of the 31-23 loss to Chicago (Oct 18) and ruled out late in the second quarter (atlantafalcons.com); Stefanski had no update Monday (Oct 19, AP). Had battled a hamstring issue through Weeks 4-6 practices without missing a game. MIKE · 3yr/$30M FA signing from Las Vegas. Wednesday (Oct 21), first Week 7 report: did not participate, with the injury listed as forearm (atlantafalcons.com). Did not practice Wednesday or Thursday (Oct 21-22, forearm) of 49ers week (official report via 49ers Webzone). Friday (Oct 23), final Week 7 report (atlantafalcons.com): did not practice and ruled OUT vs. San Francisco (forearm). Status kept at questionable because the tracker schema has no single-game 'out' value. Wednesday (Oct 28), first Week 8 report (buccaneers.com, Falcons Wire): did not practice (forearm). Thursday (Oct 29, atlantafalcons.com): returned to practice, limited (forearm). Friday (Oct 30), final Week 8 report (atlantafalcons.com): limited (forearm), listed QUESTIONABLE vs. Tampa Bay. Saturday (Oct 31): downgraded to OUT vs. Tampa Bay (forearm), his second straight missed game; Kendal Daniels expected to wear the green dot with Harold Perkins Jr. beside him (atlantafalcons.com). Wednesday (Nov 4), estimated Week 9 report after a walkthrough on arrival in Madrid (atlantafalcons.com): limited (forearm). Thursday (Nov 5), first full practice in Madrid (atlantafalcons.com official report): limited (forearm) again. Friday (Nov 6), final Week 9 report (atlantafalcons.com): upgraded to full (forearm) and listed QUESTIONABLE; the team left the door open for his return. Sunday (Nov 8): not on the inactive list for the 34-17 loss to Cincinnati in Madrid (Falcons Wire), so he was active for the first time since the Oct 18 forearm injury. Status moved to active. Wednesday (Nov 11), first Week 10 report (atlantafalcons.com): limited (forearm); he played with the arm wrapped in Madrid. Thursday (Nov 12, atlantafalcons.com): did not practice (forearm), a step back from Wednesday's limited session. Friday (Nov 13), final Week 10 report (atlantafalcons.com): did not practice (forearm) and listed DOUBTFUL vs. Kansas City. Saturday (Nov 14): downgraded to OUT vs. Kansas City (forearm) after one practice all week (atlantafalcons.com). Status kept at questionable because the tracker schema has no single-game 'out' value. Sunday (Nov 15): inactive vs. Kansas City (forearm); Josh Woods started in his place (AP via WYFF). Status set to questionable to match the out designation. Monday (Nov 16): AP (via Atlanta News First) reported the fractured right forearm and said the bye comes at a good time for him after he played one game in a cast; no return date given. Wednesday (Nov 25): left off the first Week 12 injury report entirely, so he is on track to play at Minnesota (atlantafalcons.com via CBS Sports / RotoWire). Status moved to active. Week 13 (Falcons Wire): limited Wednesday through Friday, listed for rest on the team's table (The Detroit News lists a hamstring), then DOUBTFUL vs. Detroit on Friday's final report (Dec 4). Saturday (Dec 5): placed on injured reserve (hamstring), so he misses at least the next four games, possibly the rest of the season (Atlanta Falcons On SI, SB Nation / The Falcoholic, NFLTradeRumors). Kendal Daniels may take the green dot, with Harold Perkins Jr. and Josh Woods in the rotation (Atlanta Falcons On SI). Status moved to ir.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4037626.png",
    contract: { years: 3, total: 30000000, guaranteed: 18000000, apy: 10000000, throughYear: 2028, cap2026: 8500000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2021–2025", team: "Las Vegas Raiders", type: "NFL" },
    ],
  },
  {
    id: "bertrand",
    name: "JD Bertrand",
    number: 40,
    position: "LB",
    posSlot: "MIKE",
        stRoles: ["PP"],
    stRank: {"PP":1},
    positionGroup: "defense",
    depthRank: 3,
    height: 73, weight: 235, age: 24, experience: 3,
    college: "Notre Dame",
    acquired: "draft-2024-R5",
    stats: { tackles: 18 },
    form: 6.2,
    status: "ir",
    injuryNote: "Placed on reserve/injured list Sep 1 (undisclosed); must miss at least four games before he can return",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4428872.png",
    contract: { years: 4, total: 4400000, guaranteed: 200000, apy: 1100000, throughYear: 2027, cap2026: 970000 },
    career: [{ years: "2024–", team: "Atlanta Falcons", type: "NFL" }],
  },
  {
    id: "josh-woods",
    name: "Josh Woods",
    number: 42,
    position: "LB",
    posSlot: "WILL",
    stRoles: ["PP", "KOR-cover"],
    stRank: { "PP": 2 },
    positionGroup: "defense",
    depthRank: 3,
    height: 73, weight: 235, age: 30, experience: 8,
    college: "Maryland",
    acquired: "fa-2024",
    stats: { tackles: 14 },
    form: 5.8,
    status: "active",
    injuryNote: "Signed off the practice squad to the 53 on Sep 1, filling JD Bertrand's roster spot; core special-teamer. Wednesday (Nov 11), first Week 10 report (atlantafalcons.com): did not practice (ankle). Thursday (Nov 12, atlantafalcons.com): limited (ankle). Friday (Nov 13), final Week 10 report (atlantafalcons.com): full participant (ankle) and listed QUESTIONABLE vs. Kansas City. Sunday (Nov 15): started at linebacker vs. Kansas City in place of the injured Divine Deablo (AP via WYFF). Wears No. 42 per the official roster page and the ESPN roster API (Dec 14). Friday (Dec 18), final Week 15 report (Falcons Wire via Yahoo): limited (back) and listed QUESTIONABLE at Washington. Not on the Week 17 injury report (Dec 30 - Jan 1) (Falcons Wire via Yahoo). Status flipped to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3128303.png",
    contract: { years: 1, total: 1300000, guaranteed: 0, apy: 1300000, throughYear: 2026, cap2026: 1300000 },
    career: [
      { years: "2024–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2023", team: "Arizona Cardinals", type: "NFL" },
      { years: "2021–2022", team: "Detroit Lions", type: "NFL" },
      { years: "2019–2021", team: "Chicago Bears", type: "NFL" },
    ],
  },

  // =========================================
  // CORNERBACKS
  // =========================================
  {
    id: "terrell",
    name: "A.J. Terrell",
    number: 24,
    position: "CB",
    posSlot: "LCB",
    positionGroup: "defense",
    depthRank: 1,
    height: 73, weight: 195, age: 27, experience: 7,
    college: "Clemson",
    acquired: "draft-2020-R1-P16",
    stats: { tackles: 68, int_def: 2, pass_def: 13 },
    form: 8.2,
    status: "active",
    injuryNote: "Placed on injured reserve Monday (Sep 22) with the groin injury that knocked him out of the Sept 20 Carolina loss in the first quarter, sidelining the CB1 for at least four games; the team signed DL Zach Harrison off the practice squad in the corresponding move. C.J. Henderson took his starting spot on the Week 4 depth chart (Sep 29), with Malcolm DeWalt IV behind him; the team also signed CB Robert Longerbeam off the Eagles' practice squad on Sep 23 · CB1 · paid like one (4yr/$81M extension in 2024) Eligible to come off IR next week; Stefanski (Oct 16): 'We'll see. I don't want to say just yet, but he's doing very well' (AJC). Monday (Oct 19), on a Week 7 return: 'It's trending that way, but let's get through the next couple of days' (AP). Wednesday (Oct 21), first Week 7 report: the team designated him for return from IR, opening a 21-day activation window (NBC Sports / PFT), and he was a limited participant (groin) in his first practice since Sept. 20 (atlantafalcons.com). Remains on IR until activated. Thursday (Oct 22): limited again (groin) on the official report (49ers Webzone); Falcons Wire described him as a full participant, so the two accounts differ. The team released CB Malcolm DeWalt IV the same day, a move both Falcons Wire and Atlanta Falcons On SI tied to a likely Terrell activation, though the team has not confirmed the link. Friday (Oct 23), final Week 7 report (atlantafalcons.com): a FULL participant (groin) and listed QUESTIONABLE. Stefanski: 'I thought he's looked better' and 'we'll see how it goes over the next 48 hours.' Must be activated to the 53 by 4 p.m. ET Saturday (Oct 24) to play Sunday. Saturday (Oct 24): activated from injured reserve with no game designation and will play Sunday vs. San Francisco, his first game since the Sept 20 Carolina loss (atlantafalcons.com, NBC Sports / PFT). Sunday (Oct 25): played in the 29-20 win over San Francisco, his first game since Sept 20. Thursday (Oct 29, atlantafalcons.com): added to the Week 8 report, limited (groin); The Falcoholic called it likely a mid-week note of caution. Friday (Oct 30), final Week 8 report (atlantafalcons.com): full participant (groin), no game designation. Sunday (Dec 13): passed Ray Buchanan for the most tackles by an Atlanta defensive back in 30 years (atlantafalcons.com). After elimination: 'This city deserves championships. Super Bowls' (atlantafalcons.com).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4239995.png",
    contract: { years: 4, total: 81000000, guaranteed: 43500000, apy: 20250000, throughYear: 2028, cap2026: 19200000 },
    career: [{ years: "2020–", team: "Atlanta Falcons", type: "NFL · Pro Bowl 2021" }],
  },
  {
    id: "hughes",
    name: "Mike Hughes",
    number: 21,
    position: "CB",
    posSlot: "RCB",
    positionGroup: "defense",
    depthRank: 1,
    height: 70, weight: 190, age: 29, experience: 8,
    college: "UCF",
    acquired: "fa-2023",
    stats: { tackles: 57, int_def: 1, pass_def: 8 },
    form: 7.0,
    status: "active",
    injuryNote: null,
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3895841.png",
    contract: { years: 2, total: 9000000, guaranteed: 3000000, apy: 4500000, throughYear: 2026, cap2026: 4200000 },
    career: [{ years: "2023–", team: "Atlanta Falcons", type: "NFL" }],
  },
  {
    id: "henderson-cb",
    name: "C.J. Henderson",
    number: 26,
    position: "CB",
    posSlot: "LCB",
    positionGroup: "defense",
    depthRank: 1,
    height: 73, weight: 200, age: 27, experience: 6,
    college: "Florida",
    acquired: "fa-2026",
    stats: { tackles: 41, pass_def: 9, ff: 1 },
    form: 6.6,
    status: "active",
    injuryNote: "Groin. Hurt in the 30-23 overtime loss to Baltimore (Oct 11) and did not practice Wednesday (Oct 14), the only Falcon held out of the first Week 6 session. Stefanski said he is 'getting better' and the team is not ruling him out for Sunday vs. Chicago (atlantafalcons.com). Did not practice again on Thursday (Oct 15), his second straight DNP; DC Jeff Ulbrich, asked about the depth behind him: 'Mike Hughes is a top-end starter in this league' and 'Avieon (Terrell) is emerging.' Rookie Avieon Terrell would likely make his first career start if Henderson sits (AJC); Avieon Terrell, Billy Bowman and Sydney Brown are next in line. Started at cornerback since the Week 4 depth chart (Sep 29) in place of A.J. Terrell (IR, groin) · Reclamation · ex-#9 overall (2020 JAX) Ruled OUT for Sunday vs. Chicago on Friday's final report (Oct 16) after a third straight DNP; rookie Avieon Terrell starts outside (AJC). Status kept at questionable because the tracker schema has no single-game 'out' value. Wednesday (Oct 21), first Week 7 report: limited (groin), his first practice action since the Baltimore game (atlantafalcons.com). Friday (Oct 23), final Week 7 report (atlantafalcons.com): upgraded to FULL (groin) and listed QUESTIONABLE. Sunday (Oct 25): active and back in the lineup from the groin injury vs. San Francisco (atlantafalcons.com inactives report). Thursday (Oct 29, atlantafalcons.com): limited (groin). Friday (Oct 30), final Week 8 report (atlantafalcons.com): full participant (groin), no game designation. Wednesday (Nov 11): listed as a starting boundary cornerback on the unofficial Week 10 depth chart, the first time this season per atlantafalcons.com. Friday (Nov 13): the team announced a two-year, $20 million extension that runs through the 2028 season (AP via Atlanta News First). In his second season with Atlanta he has 41 tackles, a forced fumble, a fumble recovery and a career-high nine passes defensed in eight games, six of them starts (AP). Sunday (Dec 13): punched the ball loose from Jerry Jeudy in the fourth quarter at Cleveland for Atlanta's only takeaway; he has 15 passes defended in his last 16 games (atlantafalcons.com; Atlanta Falcons On SI via Yahoo). Wednesday (Dec 16), first Week 15 report (atlantafalcons.com): limited (knee), a new listing. Friday (Dec 18), final Week 15 report (Falcons Wire via Yahoo; BVM Sports): full participant (knee) with no game designation. Status moved to active. Thursday (Dec 24), second Week 16 report: did not practice (ankle), a new listing (buccaneers.com injury report; Falcons Wire via Yahoo). Friday (Dec 25), final Week 16 report: limited (estimated) and listed QUESTIONABLE (ankle), the only Falcon with that designation (atlantafalcons.com). Inactive vs. Tampa Bay (Dec 27); Stefanski called him day to day on Monday (Dec 28) (AJC). Wednesday (Dec 30), first Week 17 report: FULL (ankle) (atlantafalcons.com). Thursday (Dec 31): FULL (ankle) again (Falcons Wire via Yahoo). Status kept at questionable until Friday's final report. Friday (Jan 1), final Week 17 report: FULL (ankle) with no game designation (Falcons Wire via Yahoo). Status flipped to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4240596.png",
    contract: { years: 2, total: 20000000, guaranteed: null, apy: 10000000, throughYear: 2028, cap2026: 2200000 }, // 2-yr/$20M extension announced 2026-11-13 (AP); guarantees unreported; cap2026 is the original 1-yr figure until OTC/Spotrac publish the revised number
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2021–2025", team: "Carolina Panthers", type: "NFL" },
      { years: "2020", team: "Jacksonville Jaguars", type: "NFL · 1st-round pick" },
    ],
  },
  {
    id: "ford-cb",
    name: "Mike Ford Jr.",
    number: 28,
    position: "CB",
    posSlot: "LCB",
        stRoles: ["GUNNER"],
    stRank: {"GUNNER":1},
    positionGroup: "defense",
    depthRank: 4,
    height: 71, weight: 195, age: 31, experience: 8,
    college: "Southeast Missouri State",
    acquired: "fa-2026",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "ST captain candidate. Sunday (Nov 29): hurt his ribs and ankle on Minnesota's 99-yard opening-quarter kickoff-return TD, left on the same cart as Delarrin Turner-Yell and did not return in the 28-14 loss (AP, atlantafalcons.com). No update on his status yet; the first Week 13 injury report comes Wednesday.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3050916.png",
    contract: { years: 1, total: 1300000, guaranteed: 200000, apy: 1300000, throughYear: 2026, cap2026: 1300000 },
    career: [{ years: "2026–", team: "Atlanta Falcons", type: "NFL" }],
  },
  {
    id: "longerbeam",
    name: "Robert Longerbeam",
    number: 37,
    position: "CB",
    posSlot: "RCB",
    positionGroup: "defense",
    depthRank: 4,
    height: 71, weight: 178, age: 25, experience: 1,
    college: "Rutgers",
    acquired: "ps-2026-PHI",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Signed off the Philadelphia Eagles' practice squad on Sep 23 after A.J. Terrell went to IR; added to the Week 4 depth chart (Sep 29). A 2025 sixth-round pick of the Ravens (No. 212 overall) who spent his rookie year on injured reserve after a training-camp injury, then was cut by Baltimore this summer. At Rutgers he was a captain and led the Big Ten with 11 passes defensed in 2024. Offers depth on defense and special teams.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4575860.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2026", team: "Philadelphia Eagles", type: "NFL · practice squad" },
      { years: "2025", team: "Baltimore Ravens", type: "NFL · 6th-round pick" },
      { years: "2020–2024", team: "Rutgers", type: "College" },
    ],
  },
  {
    id: "bowman",
    name: "Billy Bowman Jr.",
    number: 33,
    position: "CB",
    posSlot: "NICKEL",
    positionGroup: "defense",
    depthRank: 2,
    height: 69, weight: 192, age: 22, experience: 1,
    college: "Oklahoma",
    acquired: "draft-2025-R4",
    stats: {},
    form: 0,
    status: "ir",
    injuryNote: "Hamstring. Strained in the fourth quarter of the 31-23 loss to Chicago (Oct 18) and listed doubtful to return (atlantafalcons.com); Stefanski had no update Monday (Oct 19, AP). Returned in Week 3 from a late-Nov 2025 Achilles rupture; in the nickel/slot mix behind Avieon Terrell. Wednesday (Oct 21), first Week 7 report: did not participate (hamstring) (atlantafalcons.com). Did not practice Wednesday or Thursday (Oct 21-22, hamstring) of 49ers week (official report via 49ers Webzone). Friday (Oct 23), final Week 7 report (atlantafalcons.com): did not practice and ruled OUT vs. San Francisco (hamstring). Status kept at questionable because the tracker schema has no single-game 'out' value. Wednesday (Oct 28), first Week 8 report (buccaneers.com, Falcons Wire): did not practice (hamstring). Thursday (Oct 29, atlantafalcons.com): returned to practice, limited (hamstring). Friday (Oct 30), final Week 8 report (atlantafalcons.com): limited (hamstring), listed QUESTIONABLE vs. Tampa Bay. Saturday (Oct 31): downgraded to OUT vs. Tampa Bay (hamstring), his second straight missed game; Sydney Brown, last week's primary nickel, is the likely fill-in if Avieon Terrell cannot go (atlantafalcons.com). Wednesday (Nov 4), estimated Week 9 report after a walkthrough on arrival in Madrid (atlantafalcons.com): full (hamstring), back to full participation after missing two games (Atlanta Falcons On SI). Thursday (Nov 5), first full practice in Madrid (atlantafalcons.com official report): full (hamstring) for a second straight day. Friday (Nov 6), final Week 9 report (atlantafalcons.com): full (hamstring) for a third straight day with no game designation, cleared to play vs. Cincinnati. Wednesday (Nov 25), first Week 12 report (atlantafalcons.com): did not practice (hamstring) again. Thursday (Nov 26), second Week 12 report (atlantafalcons.com): did not practice (hamstring) for a second straight day; Falcons Wire says rookie Avieon Terrell would likely replace him if he is held out Sunday. Friday (Nov 27), final Week 12 report (atlantafalcons.com): did not practice (hamstring) for a third straight day and ruled OUT at Minnesota. Rookie Avieon Terrell is the likely nickel replacement (Falcons Wire, Atlanta Falcons On SI). Status set to questionable because the tracker schema has no single-game 'out' value. Wednesday (Dec 2), first Week 13 report (Atlanta Falcons On SI, Falcons Wire): did not practice (hamstring). Thursday (Dec 3): did not practice. Friday (Dec 4), final Week 13 report (Falcons Wire): did not practice and ruled OUT vs. Detroit. Wednesday (Dec 9), first Week 14 report (atlantafalcons.com, Falcons Wire): did not practice (hamstring). Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): did not practice (hamstring) for a second straight day. Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): did not practice (hamstring); ruled OUT at Cleveland. Wednesday (Dec 16), first Week 15 report (atlantafalcons.com): did not practice (hamstring), the injury that has cost him the last three games. Friday (Dec 18), final Week 15 report (Falcons Wire via Yahoo; Atlanta Falcons On SI): did not practice (hamstring); ruled OUT at Washington, a fourth straight missed game. Mike Hughes and rookie Avieon Terrell are expected to cover his snaps (Falcons Wire via Yahoo). Status kept at questionable because the tracker schema has no single-game 'out' value. Wednesday (Dec 23), first Week 16 report vs. Tampa Bay: FULL (hamstring), his first full practice since the injury (buccaneers.com injury report). Status kept at questionable until Friday's final report. Thursday (Dec 24), second Week 16 report: FULL (hamstring) again (buccaneers.com injury report; Falcons Wire via Yahoo). Friday (Dec 25), final Week 16 report: did not practice (estimated) and ruled OUT vs. Tampa Bay (hamstring) (atlantafalcons.com; Buccaneers Wire via Yahoo). Monday (Dec 28): day to day for Week 17, per Stefanski (AJC). Tuesday (Dec 29): placed on injured reserve, ending his season and opening the roster spot used to sign Daniel Jones to the 53 on Wednesday (NBC Sports / PFT). Listed in the reserve group of the ESPN roster API (Dec 31).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4431194.png",
    contract: { years: 4, total: 5200000, guaranteed: 950000, apy: 1300000, throughYear: 2028, cap2026: 1100000 },
    career: [{ years: "2025–", team: "Atlanta Falcons", type: "NFL" }],
  },

  // =========================================
  // SAFETIES
  // =========================================
  // S Jessie Bates III (No. 3) was traded to Jacksonville on Mon Nov 9, 2026 for a 2027 second-round
  // and a 2028 fifth-round pick (NFL.com, jaguars.com); removed from PLAYERS, logged in CAP_STATE.recentMoves.
  {
    id: "xavier-watts",
    name: "Xavier Watts",
    number: 31,
    position: "S",
    posSlot: "SS",
    positionGroup: "defense",
    depthRank: 1,
    height: 72, weight: 205, age: 23, experience: 2,
    college: "Notre Dame",
    acquired: "draft-2025-R3",
    stats: { tackles: 58, int_def: 4, pass_def: 6 },
    form: 8.2,
    status: "active",
    injuryNote: "Rookie-year impact · ballhawk",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4431005.png",
    contract: { years: 4, total: 5100000, guaranteed: 4600000, apy: 1275000, throughYear: 2028, cap2026: 1170000 },
    career: [
      { years: "2025–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2021–2024", team: "Notre Dame", type: "College · 2x Bronko Nagurski winner" },
    ],
  },
  {
    id: "sydney-brown",
    name: "Sydney Brown",
    number: 29,
    position: "S",
    posSlot: "SS",
    positionGroup: "defense",
    depthRank: 2,
    height: 70, weight: 205, age: 26, experience: 4,
    college: "Illinois",
    acquired: "trade-2026-PHI",
    stats: { tackles: 41, int_def: 1, pass_def: 3 },
    form: 7.0,
    status: "active",
    injuryNote: "Acquired Mar 20 from Philly in pick swap. Sunday (Dec 6): hurt his calf in the 20-12 loss to Detroit (AP via News4JAX); no update on his availability for Cleveland yet. Wednesday (Dec 9), first Week 14 report (atlantafalcons.com, Falcons Wire): limited (calf), back on the field four days after the injury. Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): limited (calf) again. Wednesday (Dec 9): signed a two-year contract extension worth up to $10.15 million (NFL Network's Ian Rapoport via Field Level Media; ESPN's Adam Schefter via TSN); guaranteed money not published. Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): did not practice (calf); listed QUESTIONABLE. Wednesday (Dec 16), first Week 15 report (atlantafalcons.com): not listed. Status moved back to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4360386.png",
    // Extension signed Dec 9, 2026: two years, up to $10.15M (Rapoport via FLM; Schefter via TSN). Guarantees and yearly split not published;
    // value confirmed by his agent and throughYear 2028 confirmed by the AJC (Dec 9). 2026 cap hit unchanged.
    contract: { years: 2, total: 10150000, guaranteed: null, apy: 5075000, throughYear: 2028, cap2026: 1400000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2023–2025", team: "Philadelphia Eagles", type: "NFL · Super Bowl LIX champ" },
    ],
  },
  {
    id: "hellams",
    name: "DeMarcco Hellams",
    number: 23,
    position: "S",
    posSlot: "FS",
        stRoles: ["PP"],
    stRank: {"PP":2},
    positionGroup: "defense",
    depthRank: 1,
    height: 72, weight: 205, age: 25, experience: 4,
    college: "Alabama",
    acquired: "draft-2023-R7",
    stats: { tackles: 36 },
    form: 6.6,
    status: "active",
    injuryNote: "Named the next man up at safety by Kevin Stefanski on Monday (Nov 9) after the Jessie Bates III trade (Falcons Wire). Xavier Watts and Sydney Brown are also expected to absorb Bates' snaps. Earlier: limited (shoulder) on the Week 8 reports (Oct 28-29). Wednesday (Nov 11): listed as the starting safety alongside Xavier Watts on the unofficial Week 10 depth chart, with Sydney Brown as the backup (atlantafalcons.com). Sunday (Nov 15): first start in place of the traded Jessie Bates III, with a game-high 11 tackles in the 35-13 loss to Kansas City (Atlanta Falcons On SI). Wednesday (Nov 25), first Week 12 report (atlantafalcons.com): did not practice (foot), a new listing. Thursday (Nov 26), second Week 12 report (atlantafalcons.com): did not practice (foot) for a second straight day. Per the team site, DC Jeff Ulbrich said Sydney Brown and Jammie Robinson would get the work at safety if Hellams cannot play. Friday (Nov 27), final Week 12 report (atlantafalcons.com): did not practice (foot) for a third straight day and ruled OUT at Minnesota. Sydney Brown is expected to start, with Jammie Robinson in the rotation; Ulbrich: 'Jammie and Sydney are both ready' (AJC). Status set to questionable because the tracker schema has no single-game 'out' value. Wednesday (Dec 2), first Week 13 report (Atlanta Falcons On SI, Falcons Wire): limited (foot); the AJC's Daniel Flick reported he expects to play Sunday (Atlanta Falcons On SI). Thursday and Friday (Dec 3-4): limited (foot); listed QUESTIONABLE on the final Week 13 report (Falcons Wire). Wednesday (Dec 9), first Week 14 report (atlantafalcons.com, Falcons Wire): limited (foot). Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): limited (foot) again. Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): limited (foot), no game designation. Status moved to active. Friday (Dec 18), final Week 15 report (Falcons Wire via Yahoo; Atlanta Falcons On SI): did not practice (foot) and listed QUESTIONABLE at Washington. Sunday (Dec 20): played through the questionable tag at Washington and was singled out for a big day in the team's notes from the 22-21 win (atlantafalcons.com). Status moved to active. Wednesday (Dec 23), first Week 16 report vs. Tampa Bay: limited (foot) (buccaneers.com injury report). Thursday (Dec 24), second Week 16 report: limited (foot) again (buccaneers.com injury report; Falcons Wire via Yahoo). Wednesday (Dec 30), first Week 17 report: limited (foot) (atlantafalcons.com). Week 17 (Dec 30 - Jan 1): limited (foot) all three days; no game designation on Friday's final report, expected to play vs. New Orleans (Falcons Wire via Yahoo).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4567111.png",
    contract: { years: 4, total: 3800000, guaranteed: 200000, apy: 950000, throughYear: 2026, cap2026: 1100000 },
    career: [{ years: "2023–", team: "Atlanta Falcons", type: "NFL" }],
  },

  // =========================================
  // 2026 DRAFT CLASS — rookies report May 1 / 8 for minicamp
  // =========================================
  {
    id: "avieon-terrell",
    name: "Avieon Terrell",
    number: 12,
    position: "CB",
    posSlot: "RCB",
    positionGroup: "defense",
    depthRank: 2,
    height: 71, weight: 184, age: 21, experience: 0,
    college: "Clemson",
    acquired: "draft-2026-R2-P48",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Started at outside cornerback vs. Chicago (Oct 18) with C.J. Henderson (groin) out, his third career start and first on the outside. Was evaluated for a concussion and also suffered a stinger, was listed questionable to return, and came back in the third quarter (atlantafalcons.com). AP lists the injury as his left shoulder; Stefanski had no update Monday (Oct 19). Watch the Week 7 injury report. Wednesday (Oct 21), first Week 7 report: limited, with the injury now listed as hamstring (atlantafalcons.com). Friday (Oct 23), final Week 7 report (atlantafalcons.com): limited, injury now listed as back, and QUESTIONABLE. Saturday (Oct 24): an illness was added to his listing and he remains QUESTIONABLE for Sunday (atlantafalcons.com, NBC Sports / PFT). Sunday (Oct 25): ruled out and INACTIVE vs. San Francisco (back, illness) (atlantafalcons.com). Status kept at questionable because the tracker schema has no single-game 'out' value; watch the first Week 8 report Wednesday (Oct 28). Wednesday (Oct 28), first Week 8 report (buccaneers.com, Falcons Wire): limited (illness). Thursday (Oct 29): limited, illness per atlantafalcons.com (The Falcoholic listed hamstring). Friday (Oct 30), final Week 8 report (atlantafalcons.com): limited (illness), listed QUESTIONABLE vs. Tampa Bay. Not on the inactive list for Week 9 vs. Cincinnati in Madrid (Falcons Wire, Nov 8), and not on the Week 9 injury report. Status moved to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4870988.png",
    contract: { years: 4, total: 8500000, guaranteed: 4200000, apy: 2125000, throughYear: 2029, cap2026: 1400000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · 1st known starting-CB sibling tandem" },
      { years: "2022–2025", team: "Clemson", type: "College · A.J. Terrell's brother" },
    ],
  },
  {
    id: "zachariah-branch",
    name: "Zachariah Branch",
    number: 17,
    position: "WR",
    posSlot: "SLOT",
        stRoles: ["KR","PR"],
    stRank: {"KR":1,"PR":1},
    positionGroup: "offense",
    depthRank: 3,
    height: 69, weight: 178, age: 21, experience: 0,
    college: "Georgia",
    acquired: "draft-2026-R3-P79",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Hamstring. Left the 16-0 loss at Tampa Bay (Nov 1) with a hamstring injury and did not return (AP). Ruled out for Week 9 vs. Cincinnati in Madrid by Stefanski on Monday (Nov 2), who was 'not sure, long term, how many games' the injury will cost (AJC); not ruled out of missing Week 10 vs. Kansas City as well. Jahan Dotson takes over punt returns and Olamide Zaccheaus figures to absorb slot snaps (AJC). Status kept at questionable because the tracker schema has no single-game 'out' value. Wednesday (Nov 4), estimated Week 9 report after a walkthrough on arrival in Madrid (atlantafalcons.com): did not participate (hamstring). Thursday (Nov 5), first full practice in Madrid (atlantafalcons.com official report): did not participate (hamstring); already ruled out for Sunday. Friday (Nov 6), final Week 9 report (atlantafalcons.com): did not practice (hamstring) and officially ruled OUT vs. Cincinnati. Sunday (Nov 8): INACTIVE for the 34-17 loss to Cincinnati in Madrid (Falcons Wire). Next chance: Week 10 vs. Kansas City (Nov 15); watch Wednesday's first report. Wednesday (Nov 11), first Week 10 report (atlantafalcons.com): did not practice (hamstring). Still listed at punt returner on the unofficial depth chart. Thursday (Nov 12, atlantafalcons.com): did not practice (hamstring) for a second straight day. Friday (Nov 13), final Week 10 report (atlantafalcons.com): did not practice (hamstring) and ruled OUT vs. Kansas City, his second straight missed game. Status kept at questionable because the tracker schema has no single-game 'out' value. Sunday (Nov 15): missed the Kansas City game (hamstring), his second straight absence; the Week 11 bye follows. Wednesday (Nov 25), first Week 12 report (atlantafalcons.com): did not practice (hamstring) despite going through warmups at Monday's unofficial session. Thursday (Nov 26), second Week 12 report (atlantafalcons.com): did not practice (hamstring) for a second straight day. Friday (Nov 27), final Week 12 report (atlantafalcons.com): did not practice (hamstring) for a third straight day and ruled OUT at Minnesota. It is his third straight missed game (AJC). Status set to questionable because the tracker schema has no single-game 'out' value. Wednesday (Dec 2), first Week 13 report (Atlanta Falcons On SI, Falcons Wire): FULL (hamstring), his first full practice since the Week 8 injury at Tampa Bay after missing four games. Thursday (Dec 3), second Week 13 report (Falcons Wire): listed LIMITED (hamstring), a step back from Wednesday's full session; Friday's final report will set his game status. Friday (Dec 4), final Week 13 report (Falcons Wire): limited again (hamstring), listed QUESTIONABLE vs. Detroit. Wednesday (Dec 9), first Week 14 report (atlantafalcons.com, Falcons Wire): limited (hamstring). Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): limited (hamstring) again. Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): FULL (hamstring), no game designation. Status moved to active. Sunday (Dec 20): caught Andy Dalton's 29-yard fourth-down touchdown in the final minutes at Washington to cut the deficit to 21-20 before the winning two-point conversion (NFL.com; AP).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4870612.png",
    contract: { years: 4, total: 5800000, guaranteed: 1850000, apy: 1450000, throughYear: 2029, cap2026: 1100000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2025", team: "Georgia", type: "College · transfer from USC" },
      { years: "2023–2024", team: "USC", type: "College · 2023 Jet Award winner" },
    ],
  },
  {
    id: "kendal-daniels",
    name: "Kendal Daniels",
    number: 53,
    position: "LB",
    posSlot: "WILL",
    positionGroup: "defense",
    depthRank: 1,
    height: 76, weight: 222, age: 23, experience: 0,
    college: "Oklahoma",
    acquired: "draft-2026-R4-P134",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Neck. Carted off on a stretcher in the third quarter of the 31-23 loss to Chicago (Oct 18) after his facemask hit TE Colston Loveland's knee on a tackle, and taken to Grady Memorial Hospital. The team said he was alert with movement in all extremities; The Athletic's Josh Kendall reported he was walking under his own power in the locker room. Stefanski: 'All reports so far are good.' Monday (Oct 19): was at the facility, and Stefanski said it was too early to project his status for 49ers week: 'I feel very, very fortunate that he got the treatment he got' and 'we feel really good about where he is' (AP). Earlier: limited (Achilles) on the Week 4 and Week 6 practice reports. Wednesday (Oct 21), first Week 7 report: a FULL participant (neck), and Stefanski confirmed he is not in the concussion protocol: 'Doing a lot better. He will practice today. He'll move around. But we'll see how it goes this week' (atlantafalcons.com). Thursday (Oct 22): moved from full to limited (neck) on the official report (49ers Webzone); Falcons Wire wrote he 'appears to be good to go for Week 7.' DC Jeff Ulbrich, on Daniels filling in for Divine Deablo: 'He takes a lot of pride in getting everybody on the same page' (ESPN's Marc Raimondi, via Falcons Wire). Friday (Oct 23), final Week 7 report (atlantafalcons.com): back to FULL (neck) and listed QUESTIONABLE; Daniels said he 'feels good' and could wear the green dot with Deablo out (Atlanta Falcons On SI). Sunday (Oct 25): active and started vs. San Francisco, wearing the green dot with Deablo out; led the team with 11 tackles, intercepted Brock Purdy with 2:34 left and recovered a George Kittle fumble in the final minute of the 29-20 win, earning a game ball (atlantafalcons.com, NFL.com). Thursday (Oct 29, atlantafalcons.com): limited (Achilles), a summer injury the team called a typical occurrence this year; The Falcoholic noted he was full Wednesday. Friday (Oct 30), final Week 8 report (atlantafalcons.com): full participant (Achilles), no game designation. Thursday (Nov 12, atlantafalcons.com): added to the Week 10 report, limited (Achilles). Friday (Nov 13), final Week 10 report (atlantafalcons.com): full participant (Achilles), no game designation. Thursday (Nov 26), second Week 12 report (atlantafalcons.com): added to the Week 12 report, limited (Achilles). Thursday (Dec 3), second Week 13 report (Falcons Wire): added to the report, limited (Achilles). Friday (Dec 4), final Week 13 report (Falcons Wire): upgraded to full (Achilles), no game designation. Thursday (Dec 10), second Week 14 report (Falcons Wire, Atlanta Falcons On SI): added to the Week 14 report, limited (Achilles). Friday (Dec 11), final Week 14 report (Falcons Wire via Yahoo, BVM Sports): FULL (Achilles), no game designation. Wednesday (Dec 23), first Week 16 report vs. Tampa Bay: limited (Achilles) (buccaneers.com injury report). Thursday (Dec 24), second Week 16 report: limited (Achilles) again (buccaneers.com injury report; Falcons Wire via Yahoo). Thursday (Dec 31), second Week 17 report: added as limited (Achilles) (neworleanssaints.com report table).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4595343.png",
    contract: { years: 4, total: 4750000, guaranteed: 700000, apy: 1187500, throughYear: 2029, cap2026: 900000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2025", team: "Oklahoma", type: "College · 'Cheetah' hybrid LB · 13 GS, 9 TFL" },
      { years: "2022–2024", team: "Oklahoma State", type: "College · safety" },
    ],
  },
  {
    id: "anterio-thompson",
    name: "Anterio Thompson",
    number: 98,
    position: "DT",
    posSlot: "1T",
    positionGroup: "defense",
    depthRank: 4,
    height: 74, weight: 306, age: 23, experience: 0,
    college: "Washington",
    acquired: "draft-2026-R6-P208",
    stats: {},
    form: 0,
    status: "nfi",
    injuryNote: "Placed on the Active/Non-Football Injury list Saturday Jul 25, entering camp. The sixth-rounder missed all of rookie minicamp, OTAs and mandatory minicamp with an undisclosed injury; Stefanski called it 'injury-related, but he's working through it.' The NFI tag lets him practice once healthy but makes an already-tough path to the 53 harder.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/5150660.png",
    contract: { years: 4, total: 4250000, guaranteed: 130000, apy: 1062500, throughYear: 2029, cap2026: 850000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2021–2025", team: "Washington", type: "College · 4.73 forty / 3 blocked punts in 2025" },
    ],
  },
  {
    id: "harold-perkins",
    name: "Harold Perkins Jr.",
    number: 56,
    position: "LB",
    posSlot: "WILL",
    positionGroup: "defense",
    depthRank: 4,
    height: 73, weight: 220, age: 22, experience: 0,
    college: "LSU",
    acquired: "draft-2026-R6-P215",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Returning from torn right ACL (2024); ran 4.45 at pro day",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4685502.png",
    contract: { years: 4, total: 4450000, guaranteed: 100000, apy: 1112500, throughYear: 2029, cap2026: 850000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2022–2025", team: "LSU", type: "College · 2022 Freshman All-American" },
    ],
  },
  {
    id: "ethan-onianwa",
    name: "Ethan Onianwa",
    number: 75,
    position: "OT",
    posSlot: "RT",
    positionGroup: "offense",
    depthRank: 2,
    height: 78, weight: 333, age: 23, experience: 0,
    college: "Ohio State",
    acquired: "draft-2026-R7-P231",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: null,
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4683194.png",
    contract: { years: 4, total: 4150000, guaranteed: 80000, apy: 1037500, throughYear: 2029, cap2026: 800000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2025", team: "Ohio State", type: "College · transfer · did not start" },
      { years: "2021–2024", team: "Rice", type: "College · 34 starts at OT" },
    ],
  },

  // =========================================
  // SPECIAL TEAMS
  // =========================================
  {
    id: "moody",
    name: "Jake Moody",
    number: 39,
    position: "K",
    positionGroup: "special",
    depthRank: 1,
    height: 73, weight: 210, age: 26, experience: 4,
    college: "Michigan",
    acquired: "fa-2026-BAL-PS",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Signed to the 53 off Baltimore's practice squad on Tuesday (Nov 10), replacing the released Nick Folk (ESPN, NBC Sports / PFT, Pro Football Rumors). Kicked a 53-yard field goal in a downpour for the Ravens vs. Jacksonville on Thursday (Nov 6), his only 2026 game; per PFR he has missed one of 15 field-goal tries since leaving San Francisco. The Athletic's Jeff Zrebiec reported he chose Atlanta over a Ravens active-roster spot, and ESPN noted the draw of kicking mostly indoors. Jersey number per the ESPN roster; the team has not announced it. Wednesday (Nov 11): listed as the starting kicker on the unofficial Week 10 depth chart (atlantafalcons.com). Stefanski on the switch: 'Nick Folk is an outstanding human being,' but releasing him was 'the best thing for our football team in this moment' (Falcons Wire). Sunday (Nov 15): Falcons debut vs. Kansas City, 2-of-2 on field goals (28 and 38 yards); Chris Blair recovered his fourth-quarter onside kick (AP via WYFF, Atlanta Falcons On SI). Friday (Dec 11): signed a two-year, $6 million contract extension (atlantafalcons.com; value per NFL Network's Mike Garafolo via Heavy); guarantees not published. He wears No. 39 per the official roster page and the ESPN roster API (Dec 14). Sunday (Dec 27): hit a 64-yard field goal at the end of the first half against Tampa Bay, the longest in Falcons history (the old mark was 59, shared by Matt Bryant and Morten Andersen), the longest of his career, and tied for the NFL's longest this season (atlantafalcons.com game breakdown).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4372066.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · signed off BAL practice squad (Nov 10)" },
      { years: "2026", team: "Baltimore Ravens", type: "NFL · practice squad (twice)" },
      { years: "2025–2026", team: "Washington Commanders", type: "NFL" },
      { years: "2025", team: "Chicago Bears", type: "NFL" },
      { years: "2023–2025", team: "San Francisco 49ers", type: "NFL · 2023 R3 #99" },
      { years: "2018–2022", team: "Michigan", type: "College" },
    ],
  },
  {
    id: "bailey",
    name: "Jake Bailey",
    number: 16,
    position: "P",
        stRoles: ["H"],
    stRank: {"H":1},
    positionGroup: "special",
    depthRank: 1,
    height: 74, weight: 208, age: 28, experience: 7,
    college: "Stanford",
    acquired: "fa-2026-3yr",
    stats: { puntAvg: 48.2, netPuntAvg: 42.8, punts_i20: 25 },
    form: 8.4,
    status: "active",
    injuryNote: "1x All-Pro (2020)",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3931395.png",
    contract: { years: 3, total: 9000000, guaranteed: 4000000, apy: 3000000, throughYear: 2028, cap2026: 2800000 },
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2019–2025", team: "New England / Miami", type: "NFL · 2020 All-Pro" },
    ],
  },
  {
    id: "mccullough-ls",
    name: "Liam McCullough",
    number: 49,
    position: "LS",
    positionGroup: "special",
    depthRank: 1,
    height: 74, weight: 230, age: 28, experience: 5,
    college: "Ohio State",
    acquired: "fa-2022",
    stats: {},
    form: 7.5,
    status: "active",
    injuryNote: null,
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3915528.png",
    contract: { years: 2, total: 2700000, guaranteed: 500000, apy: 1350000, throughYear: 2026, cap2026: 1400000 },
    career: [{ years: "2022–", team: "Atlanta Falcons", type: "NFL" }],
  },
  {
    id: "nick-muse",
    name: "Nick Muse",
    number: 87,
    position: "TE",
    positionGroup: "offense",
    depthRank: 3,
    height: 77,
    weight: 252,
    age: 27,
    experience: 3,
    college: "South Carolina",
    acquired: "fa-2026",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Signed Aug 11, two days after Detroit waived him, in the move that also waived/injured WR Le'Meke Brockington and LB Malik Verdon (atlantafalcons.com). A 2022 seventh-round pick of the Vikings, he spent three seasons in Minnesota (16 games) and later had practice-squad stints with the Eagles, Cardinals, Rams and Jets. Caught his first career touchdown from Michael Penix Jr. in the 29-20 win over San Francisco (Oct 25).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4249624.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2022–2024", team: "Minnesota Vikings", type: "NFL · 2022 R7" },
      { years: "2018–2021", team: "South Carolina", type: "College" },
    ],
  },
  {
    id: "zach-harrison",
    name: "Zach Harrison",
    number: 96,
    position: "DE",
    positionGroup: "defense",
    depthRank: 3,
    height: 77,
    weight: 270,
    age: 25,
    experience: 4,
    college: "Ohio State",
    acquired: "draft-2023-R3-P75",
    stats: {},
    form: 0,
    status: "questionable",
    injuryNote: "A 2023 Falcons draft pick, released at the Aug 30 cutdown, cleared waivers and landed on the practice squad. Signed back to the 53 on Monday, Sept 22, when A.J. Terrell went to injured reserve (atlantafalcons.com). Wednesday (Dec 30), first Week 17 report: limited (knee) (atlantafalcons.com). Thursday (Dec 31): downgraded to did not participate (knee) (Falcons Wire via Yahoo; neworleanssaints.com report table). Friday (Jan 1), final Week 17 report: did not practice (knee) and RULED OUT vs. New Orleans (Falcons Wire via Yahoo; Saints Wire via Yahoo). Status set to questionable (the app's injury flag) for the game he will miss.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4426412.png",
    career: [
      { years: "2023–", team: "Atlanta Falcons", type: "NFL · 2023 R3" },
      { years: "2019–2022", team: "Ohio State", type: "College" },
    ],
  },
  {
    id: "trey-sermon",
    name: "Trey Sermon",
    number: 44,
    position: "RB",
    positionGroup: "offense",
    depthRank: 3,
    height: 72,
    weight: 215,
    age: 27,
    experience: 5,
    college: "Ohio State",
    acquired: "fa-2026",
    stats: {},
    form: 0,
    status: "ir",
    injuryNote: "Placed on injured reserve on Aug 19, nine days after signing (atlantafalcons.com); the team did not specify the injury. A Marietta native (Sprayberry High) and a 2021 49ers third-round pick, he has 338 rushing yards on 93 carries over 33 games with San Francisco, Philadelphia, Indianapolis and Pittsburgh.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4241401.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2021–2025", team: "SF · PHI · IND · PIT", type: "NFL · 2021 R3" },
      { years: "2020", team: "Ohio State", type: "College" },
      { years: "2017–2019", team: "Oklahoma", type: "College" },
    ],
  },
  // =========================================
  // PRACTICE SQUAD (status "practice-squad": not on the 53; rendered in its own roster section)
  // =========================================
  {
    id: "khalil-herbert",
    name: "Khalil Herbert",
    number: 25,
    position: "RB",
    positionGroup: "offense",
    depthRank: 2,
    height: 69,
    weight: 212,
    age: 28,
    experience: 6,
    college: "Virginia Tech",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "On the practice squad. Elevated for Week 7 vs. San Francisco (Oct 24) with Brian Robinson Jr. out; returned the second-half kickoff 38 yards to set up the go-ahead touchdown in the 29-20 win (atlantafalcons.com). A former Bears sixth-round pick (2021) with 1,957 career rushing yards and nine TDs; spent August with the 49ers. Elevated again Saturday (Oct 31) for Week 8 at Tampa Bay, the RB2 behind Bijan Robinson for a second straight week with Brian Robinson Jr. out (atlantafalcons.com, Falcons Wire). Saturday (Nov 7): signed from the practice squad to the 53-man roster (he had used both standard elevations in Weeks 7 and 8) as Brian Robinson Jr. went on injured reserve, making him Bijan Robinson's backup for Madrid (atlantafalcons.com, NFL Trade Rumors, Atlanta Falcons On SI via Yahoo, Nov 7). Sunday (Nov 8): active as Bijan Robinson's backup in Madrid (not on the inactive list, Falcons Wire). Note: the ESPN roster API (Nov 9) lists him at No. 40; the tracker keeps No. 25 until the team roster confirms a change.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4035886.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad" },
      { years: "2021–2025", team: "Chicago Bears · others", type: "NFL · 2021 R6" },
      { years: "2017–2020", team: "Kansas · Virginia Tech", type: "College" },
    ],
  },
  {
    id: "brian-asamoah",
    name: "Brian Asamoah II",
    number: 41,
    position: "LB",
    positionGroup: "defense",
    depthRank: 3,
    height: 73,
    weight: 230,
    age: 26,
    experience: 5,
    college: "Oklahoma",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Signed to the practice squad Oct 1. Elevated for Week 7 vs. San Francisco (Oct 24) for linebacker depth with Divine Deablo out. A former Vikings third-round pick (2022, No. 66) with 30 tackles and two forced fumbles in 50 games for Minnesota and Cincinnati. Elevated again Saturday (Oct 31) for Week 8 at Tampa Bay with Divine Deablo ruled out (atlantafalcons.com, Falcons Wire). Elevated a third time Saturday (Dec 5) for Week 13 vs. Detroit after Deablo went to IR (Falcons Wire, NFLTradeRumors). Wednesday (Dec 9): signed from the practice squad to the 53-man roster, with Divine Deablo on IR; five tackles in his three elevations this season (NBC Sports / PFT).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4360255.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2022–2025", team: "Minnesota · Cincinnati", type: "NFL · 2022 R3" },
      { years: "2018–2021", team: "Oklahoma", type: "College" },
    ],
  },
  {
    id: "jamal-hill",
    name: "Jamal Hill",
    number: 45,
    position: "LB",
    positionGroup: "defense",
    depthRank: 4,
    height: 72,
    weight: 227,
    age: 25,
    experience: 3,
    college: "Oregon",
    acquired: "fa-2026-in-season",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Wednesday (Dec 9): signed to the 53-man roster off Jacksonville's practice squad, with Divine Deablo on IR (NBC Sports / PFT). A 2024 sixth-round pick of the Texans (No. 188) out of Oregon, he had four tackles in five games for Houston this season and 10 tackles in 20 games over his first two years (PFT via Yahoo). Contract terms not yet published; wears No. 45 per the ESPN roster API (Dec 21). Bio and ESPN ID per the ESPN roster API (Dec 10).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4427479.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2026", team: "Jacksonville Jaguars", type: "NFL · practice squad" },
      { years: "2024–2026", team: "Houston Texans", type: "NFL · 2024 R6 #188" },
      { years: "–2023", team: "Oregon", type: "College" },
    ],
  },
  {
    id: "jammie-robinson",
    name: "Jammie Robinson",
    number: 34,
    position: "S",
    posSlot: "FS",
    positionGroup: "defense",
    depthRank: 2,
    height: 71,
    weight: 195,
    age: 25,
    experience: 4,
    college: "Florida State",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Signed from the practice squad to the 53-man roster on Monday (Nov 23) as LB Christian Harris was waived (NBC Sports / PFT via Yahoo, Nov 23). He had used all three practice-squad elevations, the last for Week 10 vs. Kansas City. Four games and six tackles this season. Earlier: signed to the 53 on Oct 10, released Oct 15 and re-signed to the practice squad. A 2023 Carolina fifth-round pick. Sunday (Nov 29): intercepted Kirk Cousins in the third quarter at Minnesota, the fifth interception by a Falcons defender this season (atlantafalcons.com). Sunday (Dec 27): injured his wrist in the first half against Tampa Bay and was downgraded to out at halftime (atlantafalcons.com game breakdown). Monday (Dec 28): Stefanski listed him day to day (AJC). The first Saints-week practice report comes Wednesday (Dec 30). Wednesday (Dec 30): not listed on the first Week 17 report (wrist) (atlantafalcons.com). Not on Friday's final Week 17 report (Jan 1) (Falcons Wire via Yahoo). Status flipped to active.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4430411.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL" },
      { years: "2023–2025", team: "Carolina Panthers · others", type: "NFL · 2023 R5" },
      { years: "2019–2022", team: "South Carolina · Florida State", type: "College" },
    ],
  },
  {
    id: "tj-quinn",
    name: "TJ Quinn",
    number: 43,
    position: "LB",
    positionGroup: "defense",
    depthRank: 9,
    height: 72,
    weight: 225,
    age: 23,
    experience: 0,
    college: "Louisville",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Signed to the practice squad Oct 20, a Valdosta native released by Green Bay at cutdown. Elevated Saturday (Nov 14) for Week 10 vs. Kansas City for linebacker and special-teams depth with Divine Deablo ruled out (atlantafalcons.com).",
    psNote: "Elevated Wk 10",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4684030.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad" },
    ],
  },
  {
    id: "terell-smith",
    name: "Terell Smith",
    number: 36,
    position: "CB",
    positionGroup: "defense",
    depthRank: 9,
    height: 72,
    weight: 204,
    age: 27,
    experience: 4,
    college: "Minnesota",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Signed to the practice squad on Monday (Nov 23), coming out of the bye (NBC Sports / PFT via Yahoo, Nov 23). A 2023 Chicago fifth-round pick out of Minnesota; waived by the Bears at final cuts, then on Washington's practice squad in September and signed by Pittsburgh off it in October (one game, one tackle) before his Nov 14 release. Career: 27 games, six starts, 69 tackles, 10 passes defensed, one INT (Steelers Now via Yahoo, Nov 23). Jersey number not yet published. Wears No. 36 per the official roster page (Dec 14).",
    psNote: "Signed Nov 23",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4360935.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad" },
      { years: "2026", team: "Washington Commanders · Pittsburgh Steelers", type: "NFL" },
      { years: "2023–2025", team: "Chicago Bears", type: "NFL · 2023 R5" },
      { years: "2018–2022", team: "Minnesota", type: "College" },
    ],
  },
  {
    id: "daniel-jones",
    name: "Daniel Jones",
    number: 6,
    position: "QB",
    positionGroup: "offense",
    depthRank: 1,
    height: 77,
    weight: 230,
    age: 29,
    experience: 8,
    college: "Duke",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Tuesday (Dec 1): signing made official on the practice squad (atlantafalcons.com; NBC Sports / PFT). SI's Albert Breer reported he is in line to remain on the practice squad through the rest of the season, with an injury needed for a promotion (Pro Football Rumors). He is not on the Week 13 depth chart, which lists Penix, Andy Dalton and Jack Strand (atlantafalcons.com). Career: 94 games over eight seasons, 96 TD passes, 68 INT (atlantafalcons.com). Earlier: agreed to sign Monday (Nov 30), two days after Tua Tagovailoa's release, per ESPN's Adam Schefter and NFL Network's Ian Rapoport (ESPN; NFL.com). He is expected to begin on the practice squad (NFL.com, Athlon Sports via Yahoo), which lets the team elevate him on game days. Released by Indianapolis on Nov 20 and unclaimed on waivers; went 58.4% for 1,974 yards, 7 TD and 13 INT with the Colts this season after returning from the torn Achilles that ended his 2025 (ESPN). Stefanski still expects Michael Penix Jr. to start Sunday vs. Detroit. Contract terms and jersey number not yet published. Bio and ESPN ID per the ESPN roster API (Nov 30). Wednesday (Dec 9): named Andy Dalton's backup for Cleveland. Stefanski: 'Going to make Daniel Jones the backup this week,' and 'He's been here now for a little over a week, so he knows enough to be the backup' (atlantafalcons.com). He must be elevated or signed to the 53 to dress; the team said it will work through the roster mechanics this week (atlantafalcons.com, NBC Sports / PFT). Jones: 'There's so much information and it's really too much to learn right now' (Atlanta News First). Saturday (Dec 12): elevated from the practice squad for Cleveland, his first elevation this season, to back up Dalton (atlantafalcons.com, Atlanta News First / AP). He can be elevated three times before he must be signed to the 53 to keep dressing, and with a practice-squad QB as the backup the emergency third-QB designation no longer applies to Jack Strand (atlantafalcons.com). Wears No. 6 per the ESPN roster API (Dec 13). Sunday (Dec 13): dressed as Dalton's backup at Cleveland (Athlon via Yahoo) and reverts to the practice squad after the game, with one of his three elevations used. Heavy: he will 'have to continue to wait for an opportunity' with Dalton expected to start at Washington. Wednesday (Dec 16): Stefanski said 'I would say Daniel is the backup' behind Andy Dalton for Washington, and would not speculate on a competition for the starting job (Falcons Wire via Yahoo). He is on the practice squad and must be elevated or signed to dress. Saturday (Dec 19): elevated from the practice squad for Washington, his second elevation this season; he can be elevated once more before the team must sign him to the 53 (atlantafalcons.com). Tuesday (Dec 22), 3:02 PM: the Falcons named Jones the starting quarterback for Week 16 against Tampa Bay (atlantafalcons.com), ahead of Andy Dalton, who won at Washington; PFT framed it as the team seeing 'what they have in Jones' (NBC Sports / PFT). Jones on the offense: 'I have always had a lot of respect for Coach (Kevin) Stefanski, what he's about and his offensive system' (atlantafalcons.com). As of Tuesday no roster move had been announced: he is still on the practice squad and must use his third and final elevation or be signed to the 53 to play. It would be his first game action for Atlanta. Wednesday (Dec 23): Jones spoke as the starter: 'First and foremost, I want to play well this weekend and win the game and put the team in a position to win.' He said Seattle had called about signing him off the practice squad and he declined: 'I decided to come here because I wanted to be here.' On 2027: 'As far as the future and what it looks like going forward, I'm not entirely sure yet'; he has no contract for next season (ESPN). OC Tommy Rees called him a fast study (Athlon Sports, citing the team's Tori McElhaney). Still on the practice squad as of Wednesday's coverage, with no elevation or signing announced (ESPN; Athlon Sports). Still on the practice squad in Thursday (Dec 24) coverage, with no third elevation or 53-man signing announced (Falcons Wire via Yahoo; buccaneers.com). Friday (Dec 25): the team's final injury report story calls him the new quarterback making his first start for the franchise; no elevation or signing was announced by Friday (atlantafalcons.com). Saturday (Dec 26): elevated from the practice squad for Tampa Bay along with WR Antwane Wells Jr., and will start Sunday (NBC Sports / PFT; ClutchPoints). It is his third and final standard elevation of the season, so he would have to be signed to the 53-man roster to play again in Weeks 17 and 18 (the elevation limit per the team, Dec 19). He reverts to the practice squad after the game. Sunday (Dec 27): in his Falcons debut, a 26-9 loss to Tampa Bay, he went 20 of 31 for 196 yards with no touchdowns and a fourth-quarter interception (atlantafalcons.com game breakdown). Jones: 'Obviously, it was not good enough.' Stefanski: 'I thought (Jones) performed well and operated well,' and confirmed the plan is to play Jones in the next game, the final home game vs. New Orleans; with his elevations used up, the team will have to sign him to the 53-man roster this week to play (atlantafalcons.com). (Correction: earlier tracker editions said he was confirmed for both final games; the team's story confirms only the Saints game.) Monday (Dec 28): asked whether Jones starts the last two games, Stefanski said 'I'll focus on this week.' On the tape: 'I think there's some really good stuff on there,' and 'Plenty to clean up' (Falcons Wire via Yahoo). Still listed on the practice squad in the ESPN roster API Tuesday morning (Dec 29); no 53-man signing announced yet. Wednesday (Dec 30): signed to the 53-man roster from the practice squad, with the spot opened by Billy Bowman Jr.'s move to injured reserve (NBC Sports / PFT; atlantafalcons.com). He is expected to start Sunday vs. New Orleans (atlantafalcons.com). Listed as active in the ESPN roster API Thursday (Dec 31). Status moved to active; tracker depth ladder puts him at QB1 ahead of Andy Dalton. Contract terms not published.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/3917792.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · signed to 53 Dec 30" },
      { years: "2025–2026", team: "Indianapolis Colts", type: "NFL" },
      { years: "2019–2024", team: "New York Giants · Minnesota Vikings", type: "NFL · 2019 R1 #6" },
      { years: "2015–2018", team: "Duke", type: "College" },
    ],
  },
  {
    id: "darren-hall",
    name: "Darren Hall",
    number: 35,
    position: "S",
    positionGroup: "defense",
    depthRank: 9,
    height: 72,
    weight: 190,
    age: 26,
    experience: 5,
    college: "San Diego State",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Signed to the practice squad Tuesday (Dec 1), alongside QB Daniel Jones, with C Gus Hartwig released (atlantafalcons.com; NBC Sports / PFT). His third stint in Atlanta: the Falcons drafted him in the fourth round (No. 108) in 2021, and he re-signed May 7, 2026, before going on injured reserve Aug 29 and being released Sept 8 (Wikipedia; Atlanta Falcons On SI). Also spent time with Indianapolis and Arizona, and was on Washington's practice squad from Oct 7 to Oct 20 this season (Wikipedia). Bio, jersey number and ESPN ID per the ESPN roster API (Dec 2). Saturday (Dec 5): elevated for Week 13 vs. Detroit, with Billy Bowman Jr. out and DeMarcco Hellams questionable (Falcons Wire, NFLTradeRumors). Wears No. 35 per the official roster page (Dec 14).",
    psNote: "Signed Dec 1 · Elevated Wk 13",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4261606.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · offseason (May-Sep), practice squad (Dec 1)" },
      { years: "2026", team: "Washington Commanders", type: "NFL · practice squad" },
      { years: "2023–2025", team: "Indianapolis Colts · Arizona Cardinals", type: "NFL" },
      { years: "2021–2022", team: "Atlanta Falcons", type: "NFL · 2021 R4 #108" },
      { years: "2017–2020", team: "San Diego State", type: "College" },
    ],
  },
  {
    id: "jam-miller",
    name: "Jam Miller",
    number: 38,
    position: "RB",
    positionGroup: "offense",
    depthRank: 3,
    height: 70,
    weight: 209,
    age: 22,
    experience: 0,
    college: "Alabama",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "active",
    injuryNote: "Saturday (Dec 5): signed from the practice squad to the 53-man roster, filling the spot opened by Delarrin Turner-Yell's IR move; expected to spell Bijan Robinson (NFLTradeRumors, SB Nation / The Falcoholic). In his Week 12 debut at Minnesota he had 18 yards on four carries and seven special-teams snaps (Atlanta Falcons On SI). Saturday (Nov 28): elevated from the practice squad for Week 12 at Minnesota for his game-day debut, adding backfield and special-teams depth (atlantafalcons.com). Signed to the practice squad on Oct 6-7. A Patriots seventh-round pick released at the 53-man deadline in August; ran for 1,596 yards and 13 TDs in four seasons at Alabama (Falcons Wire).",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4685477.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad (Oct), 53-man roster (Dec 5)" },
      { years: "2026", team: "New England Patriots", type: "NFL · 2026 R7 · camp" },
      { years: "2022–2025", team: "Alabama", type: "College" },
    ],
  },
  {
    id: "ej-jenkins",
    name: "E.J. Jenkins",
    number: 84,
    position: "TE",
    positionGroup: "offense",
    depthRank: 9,
    height: 78,
    weight: 245,
    age: 27,
    experience: 3,
    college: "Georgia Tech",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Signed to the practice squad Monday (Oct 26), taking the spot of TE Jack Velling, who was released (Pro Football Rumors, Heavy). A 6-foot-6 tight end who played college ball at Saint Francis, South Carolina and Georgia Tech, he went undrafted in 2023 and spent most of the last three seasons with Philadelphia, earning a Super Bowl LIX ring; the Eagles released him on Oct 22 (Wikipedia, Heavy).",
    psNote: "Signed Oct 26",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4248557.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad" },
      { years: "2023–2026", team: "Philadelphia Eagles · Jets · Raiders", type: "NFL · UDFA 2023" },
      { years: "2017–2022", team: "Saint Francis · South Carolina · Georgia Tech", type: "College" },
    ],
  },
  {
    id: "vinny-anthony",
    name: "Vinny Anthony II",
    number: 86,
    position: "WR",
    positionGroup: "offense",
    depthRank: 9,
    height: 72,
    weight: 190,
    age: 23,
    experience: 0,
    college: "Wisconsin",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Undrafted rookie signed May 7; on the practice squad.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4869816.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad" },
    ],
  },
  {
    id: "kam-dewberry",
    name: "Kam Dewberry",
    number: 61,
    position: "OG",
    positionGroup: "offense",
    depthRank: 9,
    height: 76,
    weight: 332,
    age: 22,
    experience: 0,
    college: "Alabama",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    psNote: "Elevated Wk 12",
    injuryNote: "Saturday (Nov 28): elevated from the practice squad for Week 12 at Minnesota, his first time up this season, as offensive-line depth with LG Matthew Bergeron (back) ruled out (atlantafalcons.com). Undrafted rookie signed May 7; on the practice squad.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4685332.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad" },
    ],
  },
  {
    id: "riley-mahlman",
    name: "Riley Mahlman",
    number: 76,
    position: "OT",
    positionGroup: "offense",
    depthRank: 9,
    height: 80,
    weight: 318,
    age: 23,
    experience: 0,
    college: "Wisconsin",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Undrafted rookie signed May 7; on the practice squad.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4431448.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad" },
    ],
  },
  {
    id: "josh-thompson",
    name: "Josh Thompson",
    number: 67,
    position: "OG",
    positionGroup: "offense",
    depthRank: 9,
    height: 77,
    weight: 315,
    age: 24,
    experience: 0,
    college: "LSU",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Rookie guard on the practice squad.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4682692.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad" },
    ],
  },
  {
    id: "dylan-drummond",
    name: "Dylan Drummond",
    number: 80,
    position: "WR",
    positionGroup: "offense",
    depthRank: 9,
    height: 72,
    weight: 190,
    age: 26,
    experience: 2,
    college: "Eastern Michigan",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Receiver on the practice squad.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4363551.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad" },
    ],
  },
  {
    id: "antwane-wells",
    name: "Antwane Wells Jr.",
    number: 82,
    position: "WR",
    positionGroup: "offense",
    depthRank: 9,
    height: 72,
    weight: 205,
    age: 25,
    experience: 1,
    college: "Mississippi",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Receiver on the practice squad. Saturday (Dec 26): elevated for the Week 16 game against Tampa Bay, alongside QB Daniel Jones (NBC Sports / PFT), with Drake London ruled out (concussion). Reverts to the practice squad after the game; listed there on the team roster page (Dec 28).",
    psNote: "Elevated Wk 16",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4696062.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad" },
    ],
  },
  {
    id: "darnay-holmes",
    name: "Darnay Holmes",
    number: 30,
    position: "CB",
    positionGroup: "defense",
    depthRank: 9,
    height: 69,
    weight: 198,
    age: 28,
    experience: 7,
    college: "UCLA",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Veteran slot corner on the practice squad.",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4242973.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad" },
    ],
  },
  {
    id: "eric-johnson",
    name: "Eric Johnson II",
    number: 93,
    position: "DT",
    positionGroup: "defense",
    depthRank: 9,
    height: 76,
    weight: 299,
    age: 28,
    experience: 5,
    college: "Missouri State",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Signed to the practice squad Wednesday (Dec 23), per The Athletic's Josh Kendall (NFLTradeRumors), taking the defensive tackle spot previously held by Zacch Pickens (Falcons Wire via Yahoo, Dec 23). A 2022 fifth-round pick of the Colts, he has also been with New England and Minnesota; he was one of Atlanta's final cuts in August, then spent time on Cleveland's practice squad until a November release. In 2025 he played 12 games for Indianapolis with six tackles (NFLTradeRumors). Listed as No. 93 on the team roster page (Dec 28); bio and ESPN ID per the ESPN roster API (Dec 28).",
    psNote: "Signed Dec 23",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4050971.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad (Dec 23)" },
      { years: "2022–2026", team: "Colts · Patriots · Vikings · Browns", type: "NFL · 2022 Round 5" },
      { years: "College", team: "Missouri State", type: "College" },
    ],
  },
  {
    id: "charles-snowden",
    name: "Charles Snowden",
    number: 47,
    position: "DE",
    positionGroup: "defense",
    depthRank: 9,
    height: 79,
    weight: 240,
    age: 28,
    experience: 3,
    college: "Virginia",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Re-signed to the practice squad (Dec 10), per The Athletic's Josh Kendall (NFLTradeRumors via Yardbarker), after Atlanta released him from the 53 on Tuesday (Dec 8). Signed to the active roster off Washington's practice squad in October; six games and 12 tackles for Atlanta this season. Undrafted out of Virginia in 2021, with stops in Chicago, Tampa Bay, Las Vegas, Dallas and Washington. Bio, jersey number and ESPN ID per the ESPN roster API (Dec 13).",
    psNote: "Re-signed Dec 10",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4240849.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · 53 (Oct-Dec 8), practice squad (Dec 10)" },
      { years: "2021–2026", team: "Bears · Buccaneers · Raiders · Cowboys · Commanders", type: "NFL · 2021 UDFA" },
      { years: "2016–2020", team: "Virginia", type: "College" },
    ],
  },
  {
    id: "jonathan-ford",
    name: "Jonathan Ford",
    number: 91,
    position: "DT",
    positionGroup: "defense",
    depthRank: 9,
    height: 77,
    weight: 338,
    age: 28,
    experience: 5,
    college: "Miami",
    acquired: "ps-2026",
    stats: {},
    form: 0,
    status: "practice-squad",
    injuryNote: "Signed to the practice squad Monday (Dec 28), per the NFL transaction wire (NFLTradeRumors, Dec 28). A 2022 seventh-round pick of the Packers, he was claimed by Chicago in 2024, returned to Green Bay late in 2025 and re-signed there on a one-year deal this offseason; he played seven games for the Packers in 2026 with six tackles and a half sack (NFLTradeRumors). Listed as No. 91 on the team roster page (Dec 29); bio and ESPN ID per the ESPN roster API (Dec 30).",
    psNote: "Signed Dec 28",
    image: "https://a.espncdn.com/i/headshots/nfl/players/full/4259762.png",
    career: [
      { years: "2026–", team: "Atlanta Falcons", type: "NFL · practice squad (Dec 28)" },
      { years: "2022–2026", team: "Packers · Bears", type: "NFL · 2022 Round 7" },
      { years: "College", team: "Miami", type: "College" },
    ],
  },
];

// =========================================
// FRONT OFFICE + COACHING STAFF
// =========================================
// Tiered roster of decision-makers. Photos sourced from atlantafalcons.com's
// Cloudinary CDN (HEAD-verified 200 OK). If a photo URL ever 404s, leave the
// image field null — the view falls back to initials.
//
// 2026 org structure (per Blank's Jan 2026 letter to fans):
//   • OWNERSHIP — Arthur Blank
//   • FOOTBALL OPS — Matt Ryan (President), Ian Cunningham (GM)
//   • BUSINESS — Greg Beadles (President & CEO)
//   • COACHING — Stefanski + coordinators

export const FRONT_OFFICE = [
  // ─── OWNERSHIP ────────────────────────────────────────────────────────────
  {
    id: "arthur-blank",
    name: "Arthur M. Blank",
    title: "Owner & Chairman",
    tier: "OWNERSHIP",
    since: 2002,
    bio: "Home Depot co-founder. Bought the Falcons in 2002 for $545M. Built Mercedes-Benz Stadium; owns Atlanta United FC and AMBSE.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/lijqsh3vasfinxnmhhxe.jpg",
  },

  // ─── FOOTBALL OPERATIONS ──────────────────────────────────────────────────
  {
    id: "matt-ryan-fo",
    name: "Matt Ryan",
    title: "President of Football Operations",
    tier: "FOOTBALL OPS",
    since: 2026,
    bio: "Falcons' all-time franchise QB (2008–2021, '16 MVP). Holds final football authority — HC and GM report to him.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/qzp3if8letihdg2hol1f.jpg",
  },
  {
    id: "ian-cunningham",
    name: "Ian Cunningham",
    title: "General Manager",
    tier: "FOOTBALL OPS",
    since: 2026,
    bio: "Hired from Chicago (Assistant GM, 2022–25). 'Build through the trenches' mandate. First draft: Branch, A. Terrell, Onianwa.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/epnbjquga4z6wlfi7gro.png",
  },

  // ─── BUSINESS / CLUB ──────────────────────────────────────────────────────
  {
    id: "greg-beadles",
    name: "Greg Beadles",
    title: "President & CEO",
    tier: "BUSINESS",
    since: 2026,
    bio: "Promoted Jan 2026, replacing Rich McKay. 23-year Falcons veteran on the business side. Hosts the Madrid game at Bernabéu Nov 8.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/ced4kse7xkadcrkamylm.jpg",
  },

  // ─── HEAD COACH ───────────────────────────────────────────────────────────
  {
    id: "kevin-stefanski",
    name: "Kevin Stefanski",
    title: "Head Coach",
    tier: "COACHING",
    since: 2026,
    bio: "Hired Jan 2026 after 6 seasons in Cleveland (2x AP Coach of the Year). Installs play-action, under-center, wide-zone DNA.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/liausetnt2rma91emlfy.jpg",
  },

  // ─── COORDINATORS ─────────────────────────────────────────────────────────
  {
    id: "tommy-rees",
    name: "Tommy Rees",
    title: "Offensive Coordinator · Play Caller",
    tier: "COORDINATORS",
    since: 2026,
    bio: "33 yrs old. Was Browns TEs coach '24 → OC mid-'25. Notre Dame QB pedigree. Stefanski: 'very comfortable' with him calling plays.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/fcevqfof9amqkjeo60pz.jpg",
  },
  {
    id: "jeff-ulbrich",
    name: "Jeff Ulbrich",
    title: "Defensive Coordinator",
    tier: "COORDINATORS",
    since: 2024,
    bio: "Retained from the previous staff. 4-3 / hybrid front. Ex-NFL LB (SF '00–'09). Drives the Walker/Pearce edge package.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/lsbimbddujis4at4mzzp.jpg",
  },
  {
    id: "craig-aukerman",
    name: "Craig Aukerman",
    title: "Special Teams Coordinator",
    tier: "COORDINATORS",
    since: 2026,
    bio: "New hire alongside Stefanski. Inherits Folk/Bailey/McCullough specialist trio plus Branch return package.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/e9snvay0ojf5awficdwp.jpg",
  },

  {
    id: "tanner-engstrand",
    name: "Tanner Engstrand",
    title: "Passing Game Coordinator",
    tier: "COORDINATORS",
    since: 2026,
    bio: "Hired Feb 1 from the Jets (OC, 2025). Detroit assistant 2020–24, last two years as Ben Johnson's PGC. Ex-SDSU QB. Effectively the de facto No. 2 voice on the Rees offense.",
    image: "https://static.clubs.nfl.com/image/upload/t_editorial_landscape_mobile/f_png/falcons/uod4wljnullspbjl83sj.png",
  },
  {
    id: "patrick-toney",
    name: "Patrick Toney",
    title: "Defensive Passing Game Coordinator",
    tier: "COORDINATORS",
    since: 2026,
    bio: "New hire under Ulbrich. Inherits the Bates/Brown safety pairing and the A.J. Terrell / Mike Hughes / Avieon Terrell corner room.",
    image: "https://static.clubs.nfl.com/image/upload/t_editorial_landscape_mobile/f_png/falcons/unp7r8vynonk9rs2nl1r.png",
  },

  // ─── POSITION COACHES (OFFENSE) ───────────────────────────────────────────
  {
    id: "bill-callahan",
    name: "Bill Callahan",
    title: "Offensive Line Coach",
    tier: "POSITION COACHES",
    since: 2026,
    bio: "Long-tenured OL guru (ex-Cowboys, Browns, Raiders HC). Reunited with Stefanski. Tasked with the Matthews / Taylor tackle build.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/w8eo7bazirbaauv79qat.jpg",
  },
  {
    id: "alex-van-pelt",
    name: "Alex Van Pelt",
    title: "Quarterbacks Coach",
    tier: "POSITION COACHES",
    since: 2026,
    bio: "Hired Jan 31. Stefanski's OC in Cleveland 2020–23, then QB coach in '24. Charged with developing Penix through the ACL rehab while Tua runs the team.",
    image: "https://static.clubs.nfl.com/image/upload/t_editorial_landscape_mobile/f_png/falcons/r9seuy1op4mbdaufm7pb.png",
  },
  {
    id: "michael-pitre",
    name: "Michael Pitre",
    title: "Running Backs Coach",
    tier: "POSITION COACHES",
    since: 2024,
    bio: "Retained from the previous staff. Coached Bijan's 1,400-yard breakout in 2025 and the Allgeier 1A/1B platoon. Now reset around Bijan + Brian Robinson Jr.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/pyiiqk0dagdlr0bcc9ev.jpg",
  },
  {
    id: "robert-prince",
    name: "Robert Prince",
    title: "Wide Receivers Coach",
    tier: "POSITION COACHES",
    since: 2026,
    bio: "20-year NFL assistant. Inherits the Drake London / Jahan Dotson / Zaccheaus / Branch / Mooney-replacement room.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/xjamdd88wajfarvrtrzi.jpg",
  },
  {
    id: "kevin-koger",
    name: "Kevin Koger",
    title: "Tight Ends Coach",
    tier: "POSITION COACHES",
    since: 2026,
    bio: "Reunites with Stefanski/Rees from the Browns. Tasked with the Pitts franchise-tag year and the Charlie Woerner blocking complement.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/ao6vpq3uhvxwniaicbll.jpg",
  },

  // ─── POSITION COACHES (DEFENSE) ───────────────────────────────────────────
  {
    id: "nate-ollie",
    name: "Nate Ollie",
    title: "Defensive Line Coach",
    tier: "POSITION COACHES",
    since: 2025,
    bio: "Retained. Architect of the attack-front that took the 2025 defense from 31st in sacks (2024) to 2nd overall — a franchise record. Now installs around Dorlus + Maason Smith.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/omw2t2n59lqyimdwpgw5.jpg",
  },
  {
    id: "barrett-ruud",
    name: "Barrett Ruud",
    title: "Linebackers Coach",
    tier: "POSITION COACHES",
    since: 2024,
    bio: "Retained. Two-year run coaching the inside LB room; helped Elliss post a 100-tackle / 10-TFL / 3.5-sack / 1-INT line in 2025. Now installs around Deablo + Harris.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/wph0xhlwcmuwhxviabxh.jpg",
  },
  {
    id: "john-timu",
    name: "John Timu",
    title: "Outside Linebackers Coach",
    tier: "POSITION COACHES",
    since: 2026,
    bio: "New hire. Runs an edge room reshaped by August: Jalon Walker lost for the year (ACL) and James Pearce Jr. serving an eight-game ban, plus the surprise cutdown-day release of Azeez Ojulari, so the group now leans on Za'Darius Smith and Samson Ebukam with Bralen Trice and Cameron Thomas behind them. Still the position group most central to Ulbrich's 2026 jump.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/xi51kjyig4wokjmzpvtd.jpg",
  },
  {
    id: "justin-hood",
    name: "Justin Hood",
    title: "Secondary Coach",
    tier: "POSITION COACHES",
    since: 2026,
    bio: "New hire. Inherits an A.J. Terrell-anchored room with an open CB2 competition between Mike Hughes and rookie Avieon Terrell.",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/y5lv1ttvynatjj1ahrpt.jpg",
  },

  // ─── ADVISORY / AMBSE ─────────────────────────────────────────────────────
  {
    id: "bob-quinn",
    name: "Bob Quinn",
    title: "Senior Advisor to the Head Coach",
    tier: "ADVISORY",
    since: 2026,
    bio: "Hired Jan 26 alongside Stefanski. Stefanski's senior personnel/coaching exec in Cleveland 2021–25. Ex-Lions GM (2016–20).",
    image: "https://static.clubs.nfl.com/image/upload/f_auto/falcons/eeeakdt6zrbp2qmdyo36.jpg",
  },
  {
    id: "rich-mckay",
    name: "Rich McKay",
    title: "CEO · AMB Sports & Entertainment",
    tier: "AMBSE",
    since: 2026,
    bio: "Moved off the football side in January when Beadles took the CEO seat. Now leads the parent holding company — Mercedes-Benz Stadium, Atlanta United, the 2026 World Cup, the 2028 Super Bowl. Still co-chair of the NFL Competition Committee.",
    image: "https://images.mlssoccer.com/image/private/f_auto/mls-atl/gkffzvvcnnavfcwtwyi0.jpg",
  },
];

// =========================================
// TEAM LOGOS
// =========================================
export const TEAM_LOGOS = {
  ATL: "https://static.www.nfl.com/image/private/f_auto/league/d8m7hzpsbrl6pnqht8op",
  NO: "https://static.www.nfl.com/image/private/f_auto/league/grhjkahghjkk17v43hdx",
  CAR: "https://static.www.nfl.com/image/private/f_auto/league/ervfzgrqdpnc7lh5gqwq",
  TB: "https://static.www.nfl.com/image/private/f_auto/league/v8uqiualryypwqgvwcih",
  PHI: "https://static.www.nfl.com/image/private/f_auto/league/puhrqgj71gobgdkdo6uq",
  KC: "https://static.www.nfl.com/image/private/f_auto/league/ujshjqvmnxce8m4obmvs",
  SF: "https://static.www.nfl.com/image/private/f_auto/league/dxibuyxbk0b9ua5ih9hn",
  WAS: "https://static.www.nfl.com/image/private/f_auto/league/tcck1wghs3bhoy0c3q3c",
  DET: "https://static.www.nfl.com/image/private/f_auto/league/ocvxwnapdvwevupe4tpr",
  GB: "https://static.www.nfl.com/image/private/f_auto/league/gppfvr7n8gljgjaqux2x",
  CHI: "https://static.www.nfl.com/image/private/f_auto/league/ra0poq2ivwyahbaq86d2",
  MIN: "https://static.www.nfl.com/image/private/f_auto/league/teguylrnqqmfcwxvcmmz",
  PIT: "https://static.www.nfl.com/image/private/f_auto/league/xujg9t3t4u5nmjgr54wx",
  BAL: "https://static.www.nfl.com/image/private/f_auto/league/ucsdijmddsqcj1i9tddd",
  CIN: "https://static.www.nfl.com/image/private/f_auto/league/okxpteoliyayufypqalq",
  CLE: "https://static.www.nfl.com/image/private/f_auto/league/fgbn8acp4opvyxk13dcy",
};

// =========================================
// RSS FEEDS
// =========================================
export const RSS_FEEDS = [
  {
    name: "The Falcoholic",
    url: "https://www.thefalcoholic.com/rss/index.xml",
    color: "#A71930",
  },
  {
    name: "ESPN NFL",
    url: "https://www.espn.com/espn/rss/nfl/news",
    color: "#de0613",
  },
  {
    name: "Pro Football Rumors · Falcons",
    url: "https://www.profootballrumors.com/atlanta-falcons/feed",
    color: "#F39C12",
  },
];

// =========================================
// NEXT GAME (null during offseason)
// =========================================
export const NEXT_GAME = {
  week: 17,
  opp: "New Orleans Saints",
  oppAbbr: "NO",
  home: true,
  venue: "Mercedes-Benz Stadium · Atlanta",
  date: "2027-01-03",
  kickoff: "1:00 PM ET",
  tv: "FOX",
  note: "Week 17 home game vs. New Orleans, Sunday, Jan 3 at 1 PM ET, Atlanta's final home game of 2026 (atlantafalcons.com). FINAL REPORT (Fri, Jan 1; Falcons Wire via Yahoo): DL Zach Harrison (knee) OUT; DT Gervon Dexter (knee/quad) and C Corey Levin (ankle) QUESTIONABLE, both limited; Bijan Robinson (knee), Drake London (concussion), Za'Darius Smith (knee) and C.J. Henderson (ankle) full with no designation; Kyle Pitts (foot), DeMarcco Hellams (foot) and Jake Matthews (rest) limited with no designation. Saints: only RB Audric Estime questionable (Saints Wire via Yahoo). Smith on Thursday: 'I did not get beat up' (NBC Sports / PFT). Stefanski on Friday: 'I wish James well and we're moving on' (AJC). EARLIER IN THE WEEK: PEARCE RELEASED (Thu, Dec 31): the Falcons released EDGE James Pearce Jr. (atlantafalcons.com) after two fights with teammate Za'Darius Smith at the facility, one on the field and one in the locker room, per ESPN's Adam Schefter and NFL Network's Ian Rapoport; Smith sustained injuries and is questionable for Sunday, per sources (ESPN). Stefanski on 92.9 The Game before the release: 'There's a standard that we have. When the standard is not met, there are consequences. No, he will not play' (ESPN). QUARTERBACK: Daniel Jones, signed to the 53 on Wednesday, is expected to start (NBC Sports / PFT; atlantafalcons.com). SECOND REPORT (Thu, Dec 31; Falcons Wire via Yahoo and the neworleanssaints.com report table): Bijan Robinson (knee), Drake London (concussion, upgraded) and C.J. Henderson (ankle) were full; Kyle Pitts (foot) and DeMarcco Hellams (foot) were limited, and LB Kendal Daniels (Achilles) was added as limited; Gervon Dexter (knee/quad), Corey Levin (ankle) and Zach Harrison (knee, downgraded) did not practice, and T Jawaan Taylor had a rest day. Smith is listed with a knee injury (the two sources differ on DNP vs. limited). Falcons Wire: Levin's status 'doesn't look good,' so look for Kyle Hinton at center. Final report with game designations due Friday. SAINTS: Tyler Shough (right shoulder) is on injured reserve and Spencer Rattler starts the final two games (Falcons Wire via Yahoo); Thursday the Saints had RB Audric Estime (illness) out of practice again and WR Barion Brown (knee) and G David Edwards (elbow) limited, with EDGE Anfernee Jennings (hamstring) full (neworleanssaints.com). LAST WEEK: Atlanta (4-11) lost 26-9 to Tampa Bay; New Orleans (5-10) beat Arizona 41-16. LINE: Saints -2.5 with a 44.5 total, bet365 moneyline NO -160 / ATL +135 (Dimers, updated Dec 27). Atlanta won the first meeting 45-24 in New Orleans on Oct 5.",
};

// =========================================
// 2026 SCHEDULE
// =========================================
// Status of the full schedule release. Update once tonight's reveal lands.
//   "pre-reveal"  — before 8 PM ET Thu May 14 (only locked games shown)
//   "revealed"    — full schedule public, populate week-by-week
//   "in-season"   — games being played
export const SCHEDULE_2026_STATUS = "revealed";

// Reveal moment so the countdown can tick down to 0.
export const SCHEDULE_2026_REVEAL_AT = "2026-05-14T20:00:00-04:00";

// 17 opponents are locked even pre-reveal. Each entry: { code, side, repeat }
// `side` = home | away, `repeat` = the rematch's side (since divisional opponents
// hit twice — one home, one away).
export const SCHEDULE_2026_OPPONENTS = {
  // NFC South — home + away
  divisional: [
    { code: "CAR", name: "Carolina Panthers", sides: ["home", "away"] },
    { code: "NO",  name: "New Orleans Saints", sides: ["home", "away"] },
    { code: "TB",  name: "Tampa Bay Buccaneers", sides: ["home", "away"] },
  ],
  homeOnly: [
    { code: "BAL", name: "Baltimore Ravens" },
    { code: "CHI", name: "Chicago Bears" },
    { code: "CIN", name: "Cincinnati Bengals", note: "Madrid · Bernabéu" },
    { code: "DET", name: "Detroit Lions" },
    { code: "KC",  name: "Kansas City Chiefs" },
    { code: "SF",  name: "San Francisco 49ers" },
  ],
  awayOnly: [
    { code: "CLE", name: "Cleveland Browns" },
    { code: "GB",  name: "Green Bay Packers" },
    { code: "MIN", name: "Minnesota Vikings" },
    { code: "PIT", name: "Pittsburgh Steelers" },
    { code: "WAS", name: "Washington Commanders" },
  ],
};

// 18 entries (17 games + bye). status: "confirmed" | "leaked" | "tbd" | "bye"
// All 18 rows confirmed by the May 14 reveal; Weeks 16 and 18 flex-eligible.
export const SCHEDULE_2026 = [
  {
    week: 1,
    status: "final",
    opponent: "PIT",
    opponentName: "Pittsburgh Steelers",
    side: "away",
    date: "2026-09-13",
    kickoffET: "1:00 PM ET",
    tv: "FOX",
    venue: "Acrisure Stadium, Pittsburgh",
    result: "L",
    atlScore: 13,
    oppScore: 20,
    note: "Season opener · Falcons fell 20-13; T.J. Watt pick-six, two missed FGs and nine penalties sank a winnable debut for Stefanski.",
  },
  {
    week: 2,
    status: "confirmed",
    opponent: "CAR",
    opponentName: "Carolina Panthers",
    side: "home",
    date: "2026-09-20",
    kickoffET: "1:00 PM ET",
    tv: "FOX",
    venue: "Mercedes-Benz Stadium, Atlanta",
    result: "L",
    atlScore: 3,
    oppScore: 34,
    note: "Home opener · Panthers 34-3. Cooper Rush benched for Jack Strand; Bryce Young threw three TDs and Devin Lloyd took a pick to the house as Atlanta fell to 0-2.",
  },
  {
    week: 3,
    status: "final",
    opponent: "GB",
    opponentName: "Green Bay Packers",
    side: "away",
    date: "2026-09-24",
    kickoffET: "8:15 PM ET",
    tv: "Amazon Prime",
    venue: "Lambeau Field, Green Bay",
    result: "W",
    atlScore: 35,
    oppScore: 14,
    note: "Thursday Night Football · Falcons 35-14. Michael Penix Jr. (18-of-25, 256, TD) won his first start back from a torn ACL; Bijan Robinson ran for 194 yards and two scores (213 from scrimmage), Drake London caught nine for 194, and the defense allowed a franchise-record-low 17 rushing yards as Atlanta got its first win of the year.",
  },
  {
    week: 4,
    status: "final",
    opponent: "NO",
    opponentName: "New Orleans Saints",
    side: "away",
    date: "2026-10-05",
    kickoffET: "8:15 PM ET",
    tv: "ESPN",
    venue: "Caesars Superdome, New Orleans",
    result: "W",
    atlScore: 45,
    oppScore: 24,
    note: "Monday Night Football · Falcons 45-24. Bijan Robinson (145 yards, two TDs, including a 59-yarder on the third snap) and Brian Robinson Jr. (three TDs) combined for five rushing scores; Michael Penix Jr. went 15-of-20 for 223 yards and a TD with no turnovers as Atlanta never trailed and reached 2-2.",
  },
  {
    week: 5,
    status: "final",
    opponent: "BAL",
    opponentName: "Baltimore Ravens",
    side: "home",
    date: "2026-10-11",
    kickoffET: "8:20 PM ET",
    tv: "NBC",
    venue: "Mercedes-Benz Stadium, Atlanta",
    result: "L",
    atlScore: 23,
    oppScore: 30,
    note: "Sunday Night Football · Ravens 30-23 (OT). Atlanta led 23-15 with 2:25 left, but Tyler Huntley (24-of-32, 201, two TDs) drove 71 yards for a TD and Derrick Henry ran in the tying two-point try. Michael Penix Jr. (19-of-32, 240, TD) hurt his ribs on a late sack; Huntley's 1-yard sneak won it in overtime and Kyle Hamilton picked off Tua Tagovailoa to end it. Jessie Bates III scored on a 36-yard fumble return.",
  },
  {
    week: 6,
    status: "final",
    opponent: "CHI",
    opponentName: "Chicago Bears",
    side: "home",
    date: "2026-10-18",
    kickoffET: "1:00 PM ET",
    tv: "FOX",
    venue: "Mercedes-Benz Stadium, Atlanta",
    result: "L",
    atlScore: 23,
    oppScore: 31,
    note: "Bears 31-23. Caleb Williams (30-of-36, 305, TD) returned from a hamstring injury and Chicago scored TDs on its first two drives; Zachariah Branch lost two return fumbles and Kyler Gordon sacked Michael Penix Jr. three times, forcing the game-ending fumble. Penix threw three TDs, two to Kyle Pitts in a 16-point fourth quarter. LB Kendal Daniels was carted off with a neck injury.",
  },
  {
    week: 7,
    status: "confirmed",
    opponent: "SF",
    opponentName: "San Francisco 49ers",
    side: "home",
    date: "2026-10-25",
    kickoffET: "1:00 PM ET",
    tv: "FOX",
    venue: "Mercedes-Benz Stadium, Atlanta",
    result: "W",
    atlScore: 29,
    oppScore: 20,
    note: "Falcons 29-20, handing the 49ers their first loss. Down 14-3 early in the second quarter, Atlanta scored 26 straight points. Michael Penix Jr. (25-of-34, 213, three TDs, no INTs) hit Nick Muse, Kyle Pitts and Drake London for scores, and the defense won the turnover battle 4-0: Jessie Bates III and rookie Kendal Daniels intercepted Brock Purdy, and Daniels also recovered a late George Kittle fumble. Nick Folk made three field goals. San Francisco outgained Atlanta 400-295. First home win of 2026.",
  },
  {
    week: 8,
    status: "final",
    opponent: "TB",
    opponentName: "Tampa Bay Buccaneers",
    side: "away",
    date: "2026-11-01",
    kickoffET: "1:00 PM ET",
    tv: "FOX",
    venue: "Raymond James Stadium, Tampa",
    result: "L",
    atlScore: 0,
    oppScore: 16,
    note: "Bucs 16-0 in a driving rain. Michael Penix Jr. went 8-of-24 for 125 yards with a career-high four interceptions (Alex Anzalone 2, Zyon McCollum, Jacob Parrish), and Atlanta was 0-for-12 on third down. Tampa Bay ran for a franchise-record 324 yards (Bucky Irving 27-170 and a TD, Kenny Gainwell 140) and won without completing a pass (Baker Mayfield 0-of-3), the first team to do so since the 1974 Bills. Nick Folk missed a 53-yard try on the opening drive; Chase McLaughlin kicked three field goals. Zachariah Branch and Samson Ebukam left with hamstring injuries.",
  },
  {
    week: 9,
    status: "final",
    opponent: "CIN",
    opponentName: "Cincinnati Bengals",
    side: "home",
    date: "2026-11-08",
    kickoffET: "9:30 AM ET",
    tv: "NFL Network",
    venue: "Santiago Bernabéu, Madrid",
    result: "L",
    atlScore: 17,
    oppScore: 34,
    note: "Bengals 34-17 at the Bernabéu (attendance 78,660). Atlanta scored 10 points on its first two drives (Michael Penix Jr. to Charlie Woerner for the opening TD) and led 10-7 after one quarter, then Cincinnati scored on every first-half possession to lead 24-10 at the break. Joe Burrow went 24-of-29 for 271 yards and three TDs and ran for a fourth; Ja'Marr Chase had 10 catches for 155 yards and a 47-yard TD, and Tee Higgins caught two TDs. Penix: 20-of-31, 162 yards, 1 TD, 1 INT (Barrett Carter) and a career-high 50 rushing yards. Bijan Robinson: 19-100 and a 1-yard TD, plus 6-47 receiving. Drake London led the receivers with 5-68. Atlanta had 12 penalties for 88 yards and Nick Folk missed a 38-yard field goal. (AP via ESPN, Bengals.com, NFL.com, ClutchPoints)",
  },
  {
    week: 10,
    status: "confirmed",
    opponent: "KC",
    opponentName: "Kansas City Chiefs",
    side: "home",
    date: "2026-11-15",
    kickoffET: "1:00 PM ET",
    tv: "CBS",
    venue: "Mercedes-Benz Stadium, Atlanta",
    note: "Mahomes (elbow, day-to-day) / Reid in Atlanta · first game after the Bates and Neuzil trades · Moody's Falcons debut.",
  },
  {
    week: 11,
    status: "bye",
    opponent: "BYE",
    opponentName: "Bye Week",
    side: null,
    date: "2026-11-22",
    kickoffET: "—",
    tv: "—",
    venue: "—",
    note: "Bye week · post-Madrid + KC, well-timed mid-season rest.",
  },
  {
    week: 12,
    status: "final",
    opponent: "MIN",
    opponentName: "Minnesota Vikings",
    side: "away",
    date: "2026-11-29",
    kickoffET: "1:00 PM ET",
    tv: "FOX",
    venue: "U.S. Bank Stadium, Minneapolis",
    result: "L",
    atlScore: 14,
    oppScore: 28,
    note: "Vikings 28-14. Minnesota led 14-0 after one quarter (Myles Price 99-yard kickoff-return TD, Kirk Cousins 19-yard TD to T.J. Hockenson). Atlanta tied it on a Bijan Robinson 3-yard run and a Michael Penix Jr. goal-line score, and Jammie Robinson intercepted Cousins in the third quarter. Then Byron Murphy picked off Penix with 13:11 left (Aaron Jones TD) and a backward pass was recovered by Tyrion Ingram-Dawkins (Jordan Mason TD). Penix: 14-of-21, 175 yards, three INTs and a lost fumble. Bijan Robinson: 27-151 and a TD, passing 1,000 rushing yards for a third straight season. Mike Ford Jr. (ribs, ankle) and Delarrin Turner-Yell (wrist, needs surgery) left in the first quarter. Fourth straight loss. (AP via ABC News, ESPN, atlantafalcons.com, RotoWire)",
  },
  {
    week: 13,
    status: "confirmed",
    opponent: "DET",
    opponentName: "Detroit Lions",
    side: "home",
    date: "2026-12-06",
    kickoffET: "1:00 PM ET",
    tv: "CBS",
    venue: "Mercedes-Benz Stadium, Atlanta",
    note: "Lions in Atlanta · Bijan vs. Gibbs RB-market showcase.",
  },
  {
    week: 14,
    status: "confirmed",
    opponent: "CLE",
    opponentName: "Cleveland Browns",
    side: "away",
    date: "2026-12-13",
    kickoffET: "1:00 PM ET",
    tv: "CBS",
    venue: "Huntington Bank Field, Cleveland",
    note: "Stefanski's homecoming · faces the team that hired him in 2020.",
  },
  {
    week: 15,
    status: "confirmed",
    opponent: "WAS",
    opponentName: "Washington Commanders",
    side: "away",
    date: "2026-12-20",
    kickoffET: "1:00 PM ET",
    tv: "FOX",
    venue: "Northwest Stadium, Landover",
    note: "Road test vs. Daniels / Quinn · rematch of 2025 ATL home loss.",
  },
  {
    week: 16,
    status: "final",
    opponent: "TB",
    opponentName: "Tampa Bay Buccaneers",
    side: "home",
    date: "2026-12-27",
    kickoffET: "1:00 PM ET",
    tv: "CBS",
    venue: "Mercedes-Benz Stadium, Atlanta",
    result: "L",
    atlScore: 9,
    oppScore: 26,
    note: "Buccaneers 26-9. Tampa Bay scored on its first five full possessions, opening with a 12-play, 72-yard TD drive capped by Baker Mayfield's 4-yard pass to Emeka Egbuka, and Sean Tucker ran for 125 yards and a TD. Daniel Jones (20-of-31, 196, INT) made his Falcons debut without Bijan Robinson and Drake London; Atlanta ran 10 times for 33 yards. Jake Moody hit a franchise-record 64-yard field goal before halftime, and Kyle Pitts passed 4,000 career receiving yards.",
  },
  {
    week: 17,
    status: "confirmed",
    opponent: "NO",
    opponentName: "New Orleans Saints",
    side: "home",
    date: "2027-01-03",
    kickoffET: "1:00 PM ET",
    tv: "FOX",
    venue: "Mercedes-Benz Stadium, Atlanta",
    note: "Saints rematch · final home game of 2026; both teams eliminated. Daniel Jones to start (Stefanski, Dec 27). Saints -2.5 (Dimers, Dec 27).",
  },
  {
    week: 18,
    status: "confirmed",
    opponent: "CAR",
    opponentName: "Carolina Panthers",
    side: "away",
    date: "2027-01-10",
    kickoffET: "TBD",
    tv: "TBD",
    venue: "Bank of America Stadium, Charlotte",
    note: "Flex-eligible season finale · NFC South closer in Charlotte.",
  },
];

// =========================================
// 2025 SEASON RECAP
// =========================================
export const SEASON_RECAP_2025 = {
  record: "8-9",
  divisionFinish: "3rd NFC South",
  playoffsResult: "Missed · 7th straight",
  pointsFor: 378,
  pointsAgainst: 392,
  netDifferential: -14,
  storylines: [
    "Started 4-9 before winning final four games",
    "Michael Penix Jr. took over as QB1 midseason",
    "Penix tore ACL Week 11 vs Seahawks (season-ending)",
    "Fired HC Raheem Morris + GM Terry Fontenot after Week 18",
    "Kevin Stefanski + Ian Cunningham hired to lead reset",
  ],
  keyStats: {
    bijanRushYds: 1478,
    bijanTDs: 14,
    londonRecYds: 1271,
    batesTackles: 98,
    batesInts: 3,
    walkerSacks: 5.5,
    dorlusSacks: 8.5,
  },
};

// =========================================
// RESULTS 2025 — final full season
// =========================================
export const RESULTS_2025 = [
  { date: "2025-09-07", opp: "TB", home: false, atlScore: 17, oppScore: 22, result: "L" },
  { date: "2025-09-14", opp: "PHI", home: true, atlScore: 22, oppScore: 21, result: "W" },
  { date: "2025-09-21", opp: "KC", home: false, atlScore: 17, oppScore: 22, result: "L" },
  { date: "2025-09-28", opp: "NO", home: true, atlScore: 26, oppScore: 24, result: "W" },
  { date: "2025-10-05", opp: "WAS", home: true, atlScore: 20, oppScore: 27, result: "L" },
  { date: "2025-10-12", opp: "BUF", home: false, atlScore: 17, oppScore: 34, result: "L" },
  { date: "2025-10-19", opp: "SF", home: true, atlScore: 20, oppScore: 17, result: "W" },
  { date: "2025-10-26", opp: "TB", home: true, atlScore: 24, oppScore: 27, result: "L" },
  { date: "2025-11-10", opp: "NO", home: false, atlScore: 21, oppScore: 24, result: "L" },
  { date: "2025-11-17", opp: "DEN", home: true, atlScore: 13, oppScore: 20, result: "L" },
  { date: "2025-11-24", opp: "SEA", home: false, atlScore: 10, oppScore: 27, result: "L" },
  { date: "2025-12-01", opp: "LAC", home: true, atlScore: 17, oppScore: 23, result: "L" },
  { date: "2025-12-08", opp: "MIN", home: false, atlScore: 14, oppScore: 28, result: "L" },
  { date: "2025-12-14", opp: "LV", home: true, atlScore: 31, oppScore: 17, result: "W" },
  { date: "2025-12-21", opp: "ARI", home: false, atlScore: 28, oppScore: 21, result: "W" },
  { date: "2025-12-28", opp: "CAR", home: true, atlScore: 34, oppScore: 13, result: "W" },
  { date: "2026-01-04", opp: "NO", home: false, atlScore: 27, oppScore: 24, result: "W" },
];

// =========================================
// NFC SOUTH 2025 FINAL STANDINGS
// =========================================
export const NFC_SOUTH_STANDINGS_2025 = [
  { team: "Tampa Bay Buccaneers", code: "TB", wins: 11, losses: 6, pct: 0.647, divisionFinish: 1 },
  { team: "New Orleans Saints", code: "NO", wins: 9, losses: 8, pct: 0.529, divisionFinish: 2 },
  { team: "Atlanta Falcons", code: "ATL", wins: 8, losses: 9, pct: 0.471, divisionFinish: 3, isFalcons: true },
  { team: "Carolina Panthers", code: "CAR", wins: 5, losses: 12, pct: 0.294, divisionFinish: 4 },
];

// =========================================
// RESULTS 2026 — live, week by week
// =========================================
export const RESULTS_2026 = [
  { date: "2026-09-13", opp: "PIT", home: false, atlScore: 13, oppScore: 20, result: "L" },
  { date: "2026-09-20", opp: "CAR", home: true, atlScore: 3, oppScore: 34, result: "L" },
  { date: "2026-09-24", opp: "GB", home: false, atlScore: 35, oppScore: 14, result: "W" },
  { date: "2026-10-05", opp: "NO", home: false, atlScore: 45, oppScore: 24, result: "W" },
  { date: "2026-10-11", opp: "BAL", home: true, atlScore: 23, oppScore: 30, result: "L", ot: true },
  { date: "2026-10-18", opp: "CHI", home: true, atlScore: 23, oppScore: 31, result: "L" },
  { date: "2026-10-25", opp: "SF", home: true, atlScore: 29, oppScore: 20, result: "W" },
  { date: "2026-11-01", opp: "TB", home: false, atlScore: 0, oppScore: 16, result: "L" },
  { date: "2026-11-08", opp: "CIN", home: true, atlScore: 17, oppScore: 34, result: "L" },
  { date: "2026-11-15", opp: "KC", home: true, atlScore: 13, oppScore: 35, result: "L" },
  { date: "2026-11-29", opp: "MIN", home: false, atlScore: 14, oppScore: 28, result: "L" },
  { date: "2026-12-06", opp: "DET", home: true, atlScore: 12, oppScore: 20, result: "L" },
  { date: "2026-12-13", opp: "CLE", home: false, atlScore: 13, oppScore: 27, result: "L" },
  { date: "2026-12-20", opp: "WAS", home: false, atlScore: 22, oppScore: 21, result: "W" },
  { date: "2026-12-27", opp: "TB", home: true, atlScore: 9, oppScore: 26, result: "L" },
];

// =========================================
// NFC SOUTH 2026 STANDINGS — live (through Week 16, Sunday Dec 27)
// Carolina (9-6) won 16-6 at Pittsburgh (qcnews; steelers.com); Tampa Bay (6-9) won 26-9 at Atlanta (buccaneers.com);
// New Orleans (5-10) beat Arizona 41-16 (neworleanssaints.com box score). Atlanta (4-11) drops to last; it hosts New Orleans Jan 3.
// =========================================
export const NFC_SOUTH_STANDINGS_2026 = [
  { team: "Carolina Panthers", code: "CAR", wins: 9, losses: 6, pct: 0.6, divisionFinish: 1 },
  { team: "Tampa Bay Buccaneers", code: "TB", wins: 6, losses: 9, pct: 0.4, divisionFinish: 2 },
  { team: "New Orleans Saints", code: "NO", wins: 5, losses: 10, pct: 0.333, divisionFinish: 3 },
  { team: "Atlanta Falcons", code: "ATL", wins: 4, losses: 11, pct: 0.267, divisionFinish: 4, isFalcons: true },
];

// =========================================
// NEWS DIGEST — refreshed daily by scheduled task
// =========================================
export const NEWS_DIGEST = {
  generatedAt: "2027-01-02T09:50:00Z",
  cover: {
    kicker: "Saints week, Saturday: final report clears Bijan Robinson and Drake London; Za'Darius Smith full with no designation; Harrison out",
    headLine1: "Bijan and London are back.",
    headEm: "No designations on the final report.",
    headLine3: "Harrison out. Dexter and Levin questionable.",
    deck: "Friday's final Week 17 report gave the Falcons their two best players back: Bijan Robinson (knee) and Drake London (concussion) practiced fully and carry no game designation for Sunday (Falcons Wire via Yahoo). Za'Darius Smith, injured in the fights that ended James Pearce Jr.'s time in Atlanta, was also full with no designation, a day after insisting 'I did not get beat up' (NBC Sports / PFT). DL Zach Harrison (knee) is out, and DT Gervon Dexter (knee/quad) and C Corey Levin (ankle) are questionable, with Kyle Hinton in line to replace Levin if he sits. Kevin Stefanski, in his first news conference since the release, would not discuss the fight: 'I wish James well and we're moving on' (AJC). Daniel Jones starts at quarterback; New Orleans lists only RB Audric Estime as questionable and starts Spencer Rattler with Tyler Shough on IR. Kickoff is Sunday at 1 PM ET on FOX, Saints -2.5 (Dimers, Dec 27).",
    byline: "The Tracker Desk",
    filedFrom: "Mercedes-Benz Stadium",
    photoId: "bijan",
    stampLabel: "Sat Jan 2 · Saints week · Final report: Bijan and London full, no designation · Za'Darius Smith full: 'I did not get beat up' · Harrison OUT · Dexter, Levin questionable · Stefanski on Pearce: 'We're moving on' · Saints: only Estime questionable, Rattler starts · ATL 4-11 · Sun Jan 3, 1 PM, FOX, NO -2.5",
    // Custom cover photo. If the file at coverImageUrl 404s, the MagazineView
    // CoverImage component gracefully falls back to the photoId headshot.
    // STATUS (2026-07-20 scheduled run): cover request QUEUED, ending the two-cycle skip streak.
    // Trigger 2 (staleness backstop) is one day from firing on its own: the Dotson plate is dated
    // 2026-07-17, three days old, and the backstop expires 2026-07-21. Rather than let it lapse
    // and then scramble, this run rotates deliberately onto the story that is actually leading
    // the digest, the quarterback job entering camp week. Queued as 2026-07-20-qb-room-camp-eve.jpg
    // in ~/Vault/Notes/image-requests.md for the downstream Antigravity job. The pointer below is
    // already repointed at the not-yet-generated path, which is safe: the CoverImage component
    // falls back to the photoId headshot (now penix-jr) until the file lands.
    // Cover and topics[0] are back in alignment this cycle after the deliberate one-cycle
    // divergence noted on 2026-07-19.
    // STATUS (2026-07-22 scheduled run): cover SKIPPED. The qb-room-camp-eve plate is dated
    // 2026-07-20, two days old, inside the 4-day staleness backstop, and still aligned with the
    // QB-competition lead. No new visual story landed on Jul 21-22 (news cycle unchanged, camp
    // still two days out). Recency refresh only this cycle: countdown moved three-days-out to
    // two-days-out and timestamps bumped.
    // STATUS (2026-07-23 scheduled run): cover SKIPPED again. The qb-room-camp-eve plate is dated
    // 2026-07-20, now three days old, still inside the 4-day staleness backstop, and still aligned
    // with the QB-competition lead. No new visual story landed on Jul 22-23 (rookies do not report
    // until tomorrow Jul 24, first padded practice not until Jul 29). Recency refresh only:
    // countdown moved two-days-out to one-day-out (rookies report tomorrow), timestamps bumped.
    // NOTE: backstop fires next cycle (plate turns 4 days old) unless a real camp scene lands
    // first; the natural queue moment is the Jul 29 first-practice, a picturable Penix/Bijan rep.
    // STATUS (2026-07-24 scheduled run): cover SKIPPED, and this run could not queue a new one.
    // The ~/Vault image-request file is not reachable from this sandbox (only the tracker repos are
    // mounted), so the limn/Antigravity queue could not be appended. Compounding it: the downstream
    // generator is running behind. The last actual plate on disk is 2026-07-17-dotson-wr2.jpg, so
    // the 2026-07-20-qb-room-camp-eve.jpg pointer below is ALREADY resolving to the penix-jr headshot
    // fallback (the queued plate was never generated). Repointing to a fresh Jul-24 slug would only
    // create a SECOND dangling request that no one can fulfill this cycle, so the pointer is left as
    // is: the QB-competition plate is still exactly aligned with today's camp-open lead. Next run
    // that can reach the Vault should queue the Jul 29 first-padded-practice scene.
    // STATUS (2026-07-25 scheduled run): cover SKIPPED again, same hard constraint as Jul 24. The
    // ~/Vault image-request file and the limn-editor-enhance skill are still not reachable from this
    // sandbox (only the tracker repos are mounted), so no new request could be queued. The staleness
    // backstop is technically past due (the qb-room-camp-eve pointer is dated 2026-07-20, five days
    // old, and the last plate actually on disk is 2026-07-17-dotson-wr2.jpg, so the pointer already
    // resolves to the penix-jr headshot fallback). Repointing would only spawn another dangling
    // request no one can fulfill this cycle, so the pointer is left as is: still QB-aligned with the
    // camp lead, fallback intact. The clean queue moment remains the Jul 29 first-padded-practice
    // Penix/Bijan rep, to be requested by the first run that can reach the Vault.
    // STATUS (2026-07-26 scheduled run): cover SKIPPED again, identical hard constraint as Jul 24-25.
    // The ~/Vault image-request file and the limn-editor-enhance skill remain unreachable from this
    // sandbox (only the tracker repos, outputs and uploads are mounted), so no new request could be
    // queued. Confirmed the last plate actually on disk is 2026-07-17-dotson-wr2.jpg; the
    // qb-room-camp-eve pointer (dated 2026-07-20, six days old) was never generated and already
    // resolves to the penix-jr headshot fallback, which stays exactly aligned with today's
    // QB-competition camp lead. Repointing would only spawn another dangling request, so the pointer
    // is left as is. Quiet Sunday: no new presser and no new visual story landed Jul 25-26 (veterans
    // do not report until Tue Jul 28, first padded practice Wed Jul 29). Recency refresh only this
    // cycle: rookie-only countdown moved day-two to day-three, first-practice moved four-days-out to
    // three-days-out, timestamps bumped. Clean queue moment remains the Jul 29 first-padded-practice
    // Penix/Bijan rep, for the first run that can reach the Vault.
    // STATUS (2026-07-27 scheduled run): cover SKIPPED again, identical hard constraint as Jul 24-26.
    // The ~/Vault image-request file and the limn-editor-enhance skill remain unreachable from this
    // sandbox (only the tracker repos, outputs and uploads are mounted), so no new request could be
    // queued. The qb-room-camp-eve pointer (dated 2026-07-20, now seven days old) was never generated
    // and still resolves to the penix-jr headshot fallback, which stays exactly aligned with today's
    // QB-competition camp lead. Repointing would only spawn another dangling request, so the pointer
    // is left as is. Recency refresh only this cycle: rookie-only window now closing (veterans report
    // TOMORROW Tue Jul 28), first-practice moved three-days-out to two-days-out, timestamps bumped.
    // Clean queue moment remains the Jul 29 first-padded-practice Penix/Bijan rep, for the first run
    // that can reach the Vault.
    // STATUS (2026-07-28 scheduled run): cover SKIPPED again, identical hard constraint as Jul 24-27.
    // Re-verified this cycle: ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are
    // NOT mounted in this sandbox (only the tracker repos, outputs and uploads are), so no request can
    // be appended to the downstream Antigravity queue. The qb-room-camp-eve pointer (dated 2026-07-20,
    // now eight days old) was never generated and still resolves to the penix-jr headshot fallback,
    // which stays exactly aligned with today's QB-competition camp lead. Repointing would only spawn
    // another dangling request, so the pointer is left as is. Recency shift only this cycle: veterans
    // report TODAY (Tue Jul 28), first full-team practice moved two-days-out to TOMORROW (Wed Jul 29),
    // countdown and timestamps bumped. The clean queue moment is now literally tomorrow, the Jul 29
    // first-padded-practice Penix/Bijan rep, for the first run that can reach the Vault.
    // STATUS (2026-07-29 scheduled run): cover SKIPPED again, and this is the frustrating one, because
    // TODAY is the clean queue moment the last six notes kept pointing at (first full-team practice,
    // a picturable Penix/Bijan rep). Re-verified this cycle: ~/Vault/Notes/image-requests.md and the
    // limn-editor-enhance skill are STILL NOT mounted in this sandbox (only the tracker repos, outputs
    // and uploads are), so the downstream Antigravity queue cannot be appended and no request can be
    // filed even though the story is finally live and visual. Confirmed the last plate actually on disk
    // is still 2026-07-17-dotson-wr2.jpg; the qb-room-camp-eve pointer (dated 2026-07-20, nine days old)
    // was never generated and still resolves to the penix-jr headshot fallback, which stays exactly
    // aligned with today's QB-competition / first-practice lead. Repointing to a Jul-29 slug would only
    // spawn a third dangling request no one can fulfill this cycle, so the pointer is left as is. The
    // recommendation stands: the FIRST run that can reach the Vault (an Antigravity-side run, or a
    // Cowork run with the Vault mounted) should queue the Jul 29 first-padded-practice Penix/Bijan rep
    // immediately. Recency shift this cycle: veterans-report-today moved to first-full-practice-today,
    // QB lead reframed from pre-camp preview to day-1 checkpoint, timestamps bumped.
    // STATUS (2026-07-30 scheduled run): cover SKIPPED again, identical hard constraint confirmed once
    // more: ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue
    // cannot be appended. Last plate actually on disk remains 2026-07-17-dotson-wr2.jpg; the
    // qb-room-camp-eve pointer (dated 2026-07-20, ten days old) was never generated and still resolves
    // to the penix-jr headshot fallback, which stays exactly aligned with today's Day-1 QB-room lead
    // (both QBs sidelined, Rush signed, Bijan holding in). Repointing to a Jul-30 slug would only spawn
    // another dangling request no one can fulfill, so the pointer is left as is. Recency shift this
    // cycle: lead reframed from first-practice-today to Day-1-recap, cover/topics rebuilt around the
    // shorthanded QB room, the Rush signing, and the Bijan hold-in; timestamps bumped. The clean queue
    // moment remains a padded-practice Penix/Bijan/Rush rep, for the first run that can reach the Vault.
    // STATUS (2026-07-31 scheduled run): cover SKIPPED again, identical hard constraint re-verified:
    // ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this sandbox
    // (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue cannot be
    // appended. Last plate actually on disk remains 2026-07-17-dotson-wr2.jpg; the qb-room-camp-eve
    // pointer (dated 2026-07-20, eleven days old) was never generated and still resolves to the penix-jr
    // headshot fallback, which stays aligned with today's Week-1 QB lead (Tua back-limited, Penix at
    // 7-on-7, Bijan holding in). Repointing would only spawn another dangling request, so the pointer is
    // left as is. Recency shift this cycle: lead moved from Day-1 recap to Day-2 plus gates-open-today,
    // Tua's light Thursday return, Penix's 45-yard TD to Branch, and Matt Ryan pressed into throwing reps
    // all folded in; timestamps bumped. Clean queue moment remains a padded-practice Penix/Bijan/Branch
    // rep, for the first run that can reach the Vault.
    // STATUS (2026-08-01 scheduled run): cover SKIPPED again, identical hard constraint re-verified:
    // ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this sandbox
    // (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue cannot be
    // appended. Last plate actually on disk remains 2026-07-17-dotson-wr2.jpg; the qb-room-camp-eve
    // pointer (dated 2026-07-20, twelve days old) was never generated and still resolves to the penix-jr
    // headshot fallback, which stays aligned with today's Week-1 QB lead (Tua easing back, Penix at
    // 7-on-7, Bijan holding in). Repointing would only spawn another dangling request, so the pointer is
    // left as is. Recency shift this cycle: lead moved from gates-open (Jul 31, season-ticket-holders)
    // to Back Together Saturday (Aug 1, first all-fans practice), folding in Stefanski's Jul 31 word that
    // starters will play the preseason opener (Denver) and finale (Miami); timestamps bumped. Clean queue
    // moment remains a padded-practice Penix/Bijan/Branch rep, for the first run that can reach the Vault.
    // STATUS (2026-08-02 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this
    // cycle: ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue cannot
    // be appended. Last plate actually on disk remains 2026-07-17-dotson-wr2.jpg; the qb-room-camp-eve
    // pointer (dated 2026-07-20, thirteen days old) was never generated. Lead rotated today to the Matthew
    // Bergeron 4yr/$96M extension (Aug 1), which reframes the Bijan hold-in as the next domino, so photoId
    // was moved from penix-jr to bijan to keep the headshot fallback aligned with the story the cover now
    // leads on (the back everyone is waiting on). Pointer left as is rather than repointed to avoid spawning
    // yet another dangling request no one can fulfill this cycle; the fallback resolves to the bijan headshot,
    // which matches the new lead. Clean queue moment remains a padded-practice Bijan/Penix/Branch rep, for
    // the first run that can reach the Vault.
    // STATUS (2026-08-03 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this
    // cycle: ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue cannot
    // be appended. Last plate actually on disk remains 2026-07-17-dotson-wr2.jpg; the qb-room-camp-eve
    // pointer (dated 2026-07-20, fourteen days old) was never generated and still resolves to the bijan
    // headshot fallback, which stays aligned with today's Bergeron/Bijan lead. The staleness backstop is
    // long past due but cannot be satisfied from this sandbox; repointing would only spawn another dangling
    // request no one can fulfill. Recency refresh only this cycle: week one is in the books, the team took
    // Sunday off, and returns Monday (Aug 3) for the first full-pads practice per Atlanta News First (Aug 2),
    // so a new week-one recap topic leads the digest and the "first padded week" wording was corrected to
    // "opening week." Clean queue moment remains a padded-practice Bijan/Penix/Branch rep, for the first run
    // that can reach the Vault.
    // STATUS (2026-08-04 scheduled run): cover queue SKIPPED again, same hard constraint re-verified
    // this cycle: ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in
    // this sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue
    // cannot be appended. Last plate actually on disk remains 2026-07-17-dotson-wr2.jpg; the
    // qb-room-camp-eve pointer (dated 2026-07-20, fifteen days old) was never generated and still resolves
    // to the photoId headshot fallback. A genuinely visual story finally landed today, the first padded
    // practice (Day 5, Aug 3) with Tua back in live 11-on-11 and Penix's go-route touchdown to Branch, so
    // the cover editorial rotated onto it and photoId moved from bijan to penix-jr to keep the headshot
    // fallback aligned with the new lead. Repointing the URL to an Aug-04 slug would only spawn another
    // dangling request no one can fulfill from this sandbox, so the pointer is left as is. The clean queue
    // moment remains this exact padded-practice Penix/Branch rep, for the first run that can reach the Vault.
    // STATUS (2026-08-05 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this
    // cycle: ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue cannot
    // be appended. Last plate actually on disk remains 2026-07-17-dotson-wr2.jpg; the qb-room-camp-eve
    // pointer (dated 2026-07-20, sixteen days old) was never generated and still resolves to the photoId
    // headshot fallback. Two franchise-scale stories landed on Aug 4, the Bijan Robinson record extension
    // and the Jalon Walker feared torn ACL, so the cover editorial rotated onto the day itself and photoId
    // moved from penix-jr to bijan to keep the headshot fallback anchored on the signing (a face fans want
    // to see) rather than an injured player. Repointing the URL to an Aug-05 slug would only spawn another
    // dangling request no one can fulfill from this sandbox, so the pointer is left as is. The clean queue
    // moment is a Bijan return-to-practice or Penix/Branch padded rep, for the first run that can reach the Vault.
    // STATUS (2026-08-06 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this
    // cycle: ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue cannot
    // be appended. Last plate actually on disk remains 2026-07-17-dotson-wr2.jpg; the qb-room-camp-eve
    // pointer (dated 2026-07-20, seventeen days old) was never generated and still resolves to the photoId
    // headshot fallback. Today's lead rotated to the CONFIRMED Jalon Walker torn ACL (out for 2026, tests
    // back Aug 5); photoId is left on bijan so the headshot fallback anchors on a face fans want to see
    // (the record signing, still the co-lead) rather than the injured player, per the standing guidance not
    // to point the cover at an injured man. Repointing the URL to an Aug-06 slug would only spawn another
    // dangling request no one can fulfill from this sandbox, so the pointer is left as is. The clean queue
    // moment is a Bijan return-to-practice or Penix/Branch padded rep, for the first run that can reach the Vault.
    // STATUS (2026-08-07 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this
    // cycle: ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue cannot
    // be appended. Last plate actually on disk remains 2026-07-17-dotson-wr2.jpg; the qb-room-camp-eve
    // pointer (dated 2026-07-20, eighteen days old) was never generated and still resolves to the photoId
    // headshot fallback. Today's lead rotated to the clean, positive scene the last several notes kept
    // naming as the ideal queue moment: Bijan Robinson back on the practice field Thursday (Aug 6) for the
    // first time since his record deal. photoId stays bijan, so the fallback resolves to exactly the face
    // this cover now leads on. This is precisely the rep to queue (Bijan easing back in at Flowery Branch)
    // for the first run that can reach the Vault. Repointing the URL to an Aug-07 slug would only spawn
    // another dangling request no one can fulfill from this sandbox, so the pointer is left as is.
    // STATUS (2026-08-08 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this
    // cycle: ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue cannot
    // be appended. Last plate actually on disk remains 2026-07-17-dotson-wr2.jpg; the qb-room-camp-eve
    // pointer (dated 2026-07-20, nineteen days old) was never generated and still resolves to the photoId
    // headshot fallback. Today's lead rotated forward to the even better version of the scene the last notes
    // kept naming: Bijan back in FULL 11-on-11 for the first time Friday (Aug 7, Day 8) and immediately
    // producing the highlight of the day, a wheel-route touchdown from a now full-go Tua. photoId stays
    // bijan, so the fallback resolves to exactly the face this cover leads on. This padded-practice Bijan
    // wheel-route rep is the ideal queue moment for the first run that can reach the Vault. Repointing the
    // URL to an Aug-08 slug would only spawn another dangling request no one can fulfill from this sandbox,
    // so the pointer is left as is.
    // STATUS (2026-08-09 scheduled run): cover ROTATED editorially onto Saturday Night Lights
    // (Aug 8 at Lanier High, Penix 50-yd TD to Branch), the freshest visual story of the cycle, and
    // repointed to 2026-08-09-under-the-lights.jpg to reset the staleness clock. IMAGE STILL NOT
    // QUEUED: re-verified ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT
    // mounted in this sandbox (only the tracker repos, outputs and uploads are), so the downstream
    // Antigravity queue cannot be appended. The new pointer resolves to the penix-jr headshot fallback
    // until a plate is generated, which is safe and now aligned with the Under-the-Lights lead. The
    // first run that can reach the Vault should queue a night-practice Penix/Branch scene at Lanier.
    // STATUS (2026-08-10 scheduled run): cover KEPT on the Under-the-Lights plate (dated 2026-08-09,
    // one day old, well inside the 4-day staleness backstop) and reframed editorially around the same
    // Lanier session now that the fuller Aug 8/9 reporting is in: a full-go Tua Tagovailoa's best day
    // of camp (6-of-8 in 11-on-11, 30-yd touch to Dotson, PA lob to London), the lightning stoppage,
    // rookie Ethan Onianwa holding up at RT, and the phase flipping to preseason tomorrow. photoId
    // moved penix-jr to tua so the headshot fallback matches the freshened Tua-led lead. IMAGE STILL
    // NOT QUEUED: re-verified ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are
    // NOT mounted in this sandbox (only the tracker repos, outputs and uploads are), so the downstream
    // Antigravity queue cannot be appended. The pointer resolves to the tua headshot fallback until a
    // plate is generated, which is safe and aligned. No repoint this cycle (plate is fresh); the clean
    // queue moment for the first run that can reach the Vault is a Lanier night-practice Tua/Penix scene.
    // STATUS (2026-08-11 scheduled run): cover KEPT on the Under-the-Lights plate (dated 2026-08-09,
    // two days old, comfortably inside the 4-day staleness backstop) as the phase flips to preseason and
    // the lead rotates to Denver week. No visual practice scene bigger than the fresh plate broke overnight,
    // and the backstop has not fired, so per the decision rule the queue is SKIPPED this cycle. IMAGE STILL
    // NOT QUEUED regardless: re-verified ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill
    // are NOT mounted in this sandbox (only the tracker repos, outputs and uploads are), so the downstream
    // Antigravity queue cannot be appended even when a queue is warranted. photoId stays tua, matching the
    // de facto Week 1 starter now leading the preseason-week coverage; the pointer resolves to the tua
    // headshot fallback until a plate exists, which is safe. The clean queue moment for the first run that
    // can reach the Vault remains a Lanier night-practice Tua/Penix scene or a Denver-opener first-team rep.
    // STATUS (2026-08-12 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this
    // cycle: ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue cannot
    // be appended. Last plate actually on disk remains 2026-07-17-dotson-wr2.jpg; the under-the-lights
    // pointer was never generated and still resolves to the photoId (tua) headshot fallback, which stays
    // aligned with the preseason-week lead. Recency refresh only this cycle: Denver countdown moved from
    // four-days-out to two-days-out across the cover kicker, headline and stamp, the Cameron Sample edge
    // signing plus Jawaan Taylor's PUP activation folded into the digest, and the injury ledger updated to
    // Bates' fifth day down. The clean queue moment for the first run that can reach the Vault remains a
    // Denver-opener first-team rep on Aug 14.
    // STATUS (2026-08-13 scheduled run): cover SKIPPED, same hard constraint. Re-verified that
    // ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue
    // cannot be appended. The last plate actually on disk is still 2026-07-17-dotson-wr2.jpg; the
    // 2026-08-09-under-the-lights.jpg pointer was never generated and already resolves to the tua
    // headshot fallback, which stays aligned with today's Tua-named-starter lead. Repointing would
    // only spawn another dangling request, so the pointer is left as is. Cover TEXT refreshed to the
    // Aug 12 lead (Stefanski names Tua the Friday starter). The clean queue moment for the first run
    // that can reach the Vault is the Aug 14 Denver-opener first-team rep.
    // STATUS (2026-08-14 scheduled run — GAME DAY): cover queue SKIPPED again, same hard constraint
    // re-verified this cycle. ~/Vault is NOT mounted (only the tracker repos, outputs and uploads are),
    // so the limn-editor-enhance skill and the downstream Antigravity image queue at
    // ~/Vault/Notes/image-requests.md cannot be reached or appended. The last plate actually on disk
    // is still 2026-07-17-dotson-wr2.jpg; the 2026-08-09-under-the-lights.jpg pointer was never
    // generated and already resolves to the photoId (tua) headshot fallback, which stays exactly
    // aligned with tonight's Tua-starts-the-opener lead. The staleness backstop is technically past
    // due (pointer dated 2026-08-09, five days old), but because the pointer already falls back to the
    // photoId headshot and photoId tracks the lead (tua), the cover the reader actually sees is fresh
    // and on-story. Repointing to a 2026-08-14 slug would only spawn another dangling request no one
    // can fulfill this cycle, so the pointer is left as is. Cover TEXT reframed two-days-out to GAME
    // DAY (tonight, 7 p.m. vs Denver). The clean queue moment for the first run that can reach the
    // Vault is tonight's Denver-opener first-team rep (Tua under center at Mercedes-Benz Stadium).
    // STATUS (2026-08-15 scheduled run — MORNING AFTER): cover ROTATED editorially onto the preseason
    // opener now in the books (Broncos 27-7, Stefanski's Atlanta debut, Pearce suspended hours before
    // kickoff) and repointed to 2026-08-15-red-debut.jpg to reset the staleness clock (the prior
    // 2026-08-09-under-the-lights pointer was six days old, past the 4-day backstop). IMAGE STILL NOT
    // QUEUED: re-verified ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT
    // mounted in this sandbox (only the tracker repos, outputs and uploads are), so the downstream
    // Antigravity queue cannot be appended. The new pointer resolves to the photoId (tua) headshot
    // fallback until a plate is generated, which is safe and aligned with the debut lead. The clean
    // queue moment for the first run that can reach the Vault is Tua under center in the red home
    // jerseys at Mercedes-Benz Stadium, or a Colts joint-practice first-team rep Aug 19-20.
    // STATUS (2026-08-16 scheduled run — SUNDAY AFTER): cover KEPT on the red-debut plate
    // (pointer dated 2026-08-15, one day old, well inside the 4-day backstop). No new visual
    // story landed Aug 15-16: the news cycle is the same opener-recap / Pearce-suspension /
    // Walker-ACL story, with the next live reps not until the Colts joint practices Aug 19-20.
    // Neither cover trigger fired, so the queue is SKIPPED. Image still not generated: re-verified
    // ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the pointer continues to resolve
    // to the photoId (tua) headshot fallback, which stays aligned with the preseason-opener lead.
    // The clean queue moment for the first run that can reach the Vault is a Colts joint-practice
    // first-team rep Aug 19-20, or Tua under center in the red home jerseys.
    // STATUS (2026-08-17 scheduled run — MONDAY, CAMP RECONVENES): cover ROTATED editorially off the
    // opener recap and onto the forward look at Colts week (the page turns to Indianapolis: two joint
    // practices Aug 19-20, Penix cleared for 7-on-7 against another defense, starters heavy in practice
    // then light in the Aug 22 game). Quiet day-after-Sunday news cycle otherwise. Cover QUEUE SKIPPED:
    // re-verified ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in
    // this sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity queue
    // cannot be appended. The 2026-08-15-red-debut.jpg pointer (two days old, inside the 4-day backstop)
    // was never generated and already resolves to the photoId (tua) headshot fallback, which stays exactly
    // aligned with the new Tua-led Colts-week lead. Repointing to an Aug-17 slug would only spawn another
    // dangling request no one can fulfill this cycle, so the pointer is left as is. The clean queue moment
    // for the first run that can reach the Vault is a Colts joint-practice first-team rep Aug 19-20.
    // STATUS (2026-08-18 scheduled run — TUESDAY, EVE OF COLTS WEEK): cover KEPT on the red-debut plate
    // (pointer dated 2026-08-15, three days old, still inside the 4-day staleness backstop). No new visual
    // story landed Aug 17-18: the cycle is the same Colts-week forward look, with the first live reps not
    // until tomorrow's joint practice (Wed Aug 19). Neither cover trigger fired, so the queue is SKIPPED.
    // Image still not generated: re-verified ~/Vault/Notes/image-requests.md and the limn-editor-enhance
    // skill are NOT mounted in this sandbox (only the tracker repos, outputs and uploads are), so the
    // pointer continues to resolve to the photoId (tua) headshot fallback, which stays aligned with the
    // Tua-led Colts-week lead. The clean queue moment for the first run that can reach the Vault is a Colts
    // joint-practice first-team rep Aug 19-20 (Penix cleared for 7-on-7 against Indianapolis is picturable).
    // STATUS (2026-08-19 scheduled run — WEDNESDAY, JOINT PRACTICES OPEN TODAY): a genuinely visual story
    // landed (Trigger 1) and the red-debut pointer is now 4 days old (Trigger 2 at the boundary), so this
    // run WANTED to queue a Colts joint-practice rep (Penix throwing 7-on-7 against Indianapolis, or Tua
    // leading the first team at Grand Park). But the hard constraint is unchanged: re-verified that only the
    // tracker repos, outputs and uploads are mounted; ~/Vault/Notes/image-requests.md and the
    // limn-editor-enhance skill are NOT reachable, so the downstream Antigravity queue cannot be appended.
    // Cover QUEUE SKIPPED. The 2026-08-15-red-debut.jpg pointer was never generated and already resolves to
    // the photoId (tua) headshot fallback, which stays exactly aligned with today's Tua-led Colts-week lead,
    // so the pointer is left as is (repointing to an Aug-19 slug would only spawn another dangling request no
    // one can fulfill and would keep the same tua fallback). The clean queue moment for the first run that can
    // reach the Vault is a Colts joint-practice rep (Penix 7-on-7 vs. Indianapolis, or Tua under center at Grand Park).
    // STATUS (2026-08-20 scheduled run — THURSDAY, JOINT PRACTICE DAY 2): BOTH cover triggers now fire. Trigger 1:
    // Wednesday's Day 1 produced a genuinely picturable scene, Drake London rising over Justin Walley for a leaping
    // touchdown. Trigger 2: the red-debut pointer is dated 2026-08-15, now 5 days old, past the 4-day staleness
    // backstop. So this run WANTED to queue a Day-1/Day-2 joint-practice rep (London's contested TD, or Tua/Penix
    // under center at Grand Park). But the hard constraint is unchanged and re-verified this cycle: only the tracker
    // repos, outputs and uploads are mounted in this sandbox; ~/Vault/Notes/image-requests.md and the
    // limn-editor-enhance skill are NOT reachable, so the downstream Antigravity queue cannot be appended. Cover
    // QUEUE SKIPPED. The 2026-08-15-red-debut.jpg pointer was never generated and already resolves to the photoId
    // (tua) headshot fallback, which stays aligned with today's Tua-led joint-practice lead, so the pointer is left
    // as is (repointing to an Aug-20 slug would only spawn another dangling request no one can fulfill and would keep
    // the same tua fallback). The clean queue moment remains the first run that can actually reach the Vault.
    // STATUS (2026-08-21 scheduled run): cover SKIPPED, identical hard constraint re-verified. The
    // ~/Vault/Notes/image-requests.md file and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity image
    // queue cannot be appended. The staleness backstop is well past due, but the coverImageUrl pointer
    // (2026-08-15-red-debut.jpg) was never generated, so it already resolves to the photoId headshot
    // fallback, and repointing to an Aug-21 slug would only spawn another dangling request no one can
    // fulfill this cycle. Cover text and photoId were rotated onto today's lead (defense's Day 2 answer
    // in the Colts joint practices + Penix return-to-play update), and photoId moved tua -> terrell to
    // match the defense-led story, keeping the fallback both fresh and safe. The clean queue moment
    // remains the first run that can actually reach the Vault (an Antigravity-side run, or a Cowork run
    // with the Vault mounted); a padded-practice or game-action scene from the Colts week is the target.
    // STATUS (2026-08-22 scheduled run): cover SKIPPED, identical hard constraint re-verified. The
    // ~/Vault/Notes/image-requests.md file and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity image
    // queue cannot be appended. The coverImageUrl pointer (2026-08-15-red-debut.jpg) was never
    // generated (last plate actually on disk is 2026-07-17-dotson-wr2.jpg), so it already resolves to
    // the photoId headshot fallback (terrell), which stays aligned with today's defense-led / game-day
    // lead. Repointing to an Aug-22 slug would only spawn another dangling request no one can fulfill
    // this cycle, so the pointer is left as is. Recency refresh only this cycle: cover reframed to game
    // day (starters sit, Rush + Strand split halves today at Lucas Oil), DT Eric Johnson signing folded
    // in, timestamps bumped. The clean queue moment remains the first run that can reach the Vault; a
    // game-action or padded-practice scene from the Colts week is the target.
    // STATUS (2026-08-24 scheduled run): cover SKIPPED, identical hard constraint re-verified. The
    // ~/Vault/Notes/image-requests.md file and the limn-editor-enhance skill are NOT mounted in this
    // sandbox (only the tracker repos, outputs and uploads are), so the downstream Antigravity image
    // queue cannot be appended. The coverImageUrl pointer (2026-08-15-red-debit.jpg) was never
    // generated (last plate actually on disk is 2026-07-17-dotson-wr2.jpg), so it already resolves to
    // the photoId headshot fallback, which was rotated terrell -> penix-jr to match today's lead: the
    // 34-6 rout of the Colts and, bigger, Penix cleared for 11-on-11 (practices Monday). Penix is a
    // star with a real headshot, so the fallback stays fresh and safe. Repointing to an Aug-24 slug
    // would only spawn another dangling request no one can fulfill this cycle, so the pointer is left
    // as is. The clean queue moment remains the first run that can reach the Vault; a Penix
    // first-11-on-11-back rep or a Strand/Cash Jones game-action scene is the target.
    // STATUS (2026-08-25 scheduled run): cover SKIPPED, identical hard constraint re-verified. Checked
    // both ~/Vault/Notes/image-requests.md and ~/.claude/skills/limn-editor-enhance/ from this sandbox
    // and neither is mounted (only the tracker repos, outputs and uploads are), so the downstream
    // Antigravity image queue cannot be appended. The coverImageUrl pointer (2026-08-15-red-debut.jpg)
    // was never generated (last plate actually on disk is 2026-07-17-dotson-wr2.jpg), so it already
    // resolves to the photoId headshot fallback, which stays penix-jr and matches today's lead: Penix
    // back in 11-on-11 for the first time since ACL surgery (took the first snap Monday, split 1st-team
    // reps with Tua). Penix is a star with a real headshot, so the fallback is both fresh and safe.
    // Repointing to an Aug-25 slug would only spawn another dangling request no one can fulfill this
    // cycle, so the pointer is left as is. Recency refresh only this cycle: cover, topics[0] and a new
    // Stefanski Aug-24 presser were rotated onto Penix's return to full-team work; timestamps bumped.
    // The clean queue moment remains the first run that can reach the Vault; a Penix first-11-on-11-back
    // rep at Flowery Branch is the exact target.
    // STATUS (2026-08-26 scheduled run): cover SKIPPED, identical hard constraint re-verified. Checked
    // ~/Vault (mapped path) from this sandbox and it is NOT mounted (only the tracker repos, outputs and
    // uploads are), so the downstream Antigravity image queue cannot be appended. The coverImageUrl
    // pointer (2026-08-15-red-debut.jpg) was never generated (last plate actually on disk is
    // 2026-07-17-dotson-wr2.jpg), so it already resolves to the photoId headshot fallback, which stays
    // penix-jr and matches today's lead: the finale depth chart released Monday now lists Penix as
    // co-No. 1 QB ('Tua Tagovailoa OR Michael Penix Jr.'), his first time on the first unit since ACL
    // surgery. Penix is a star with a real headshot, so the fallback is both fresh and safe. Repointing
    // to an Aug-26 slug would only spawn another dangling request no one can fulfill this cycle, so the
    // pointer is left as is. Recency refresh only this cycle: cover, topics[0] and the INTERVIEWS window
    // rotated onto the finale depth chart / co-No. 1 storyline; fixed the finale venue (Hard Rock Stadium,
    // Miami, an AWAY game, not Mercedes-Benz Stadium); timestamps bumped. Clean queue moment remains the
    // first run that can reach the Vault; a Penix first-team rep or a Friday game-action scene is the target.
    // STATUS (2026-08-27 scheduled run): cover SKIPPED, identical hard constraint re-verified. Checked
    // the mounts from this sandbox: only the tracker repos, outputs and uploads are mounted; ~/Vault and
    // ~/.claude/skills/limn-editor-enhance are NOT reachable, so the downstream Antigravity image queue
    // cannot be appended. The coverImageUrl pointer (2026-08-15-red-debut.jpg) was never generated (last
    // plate actually on disk is 2026-07-17-dotson-wr2.jpg), so it already resolves to the photoId headshot
    // fallback, which stays penix-jr and matches today's lead: Stefanski ruled Penix OUT of Friday's finale
    // at Miami, Tua will start, QB1 stays open. Penix is a star with a real headshot, so the fallback is
    // fresh and safe. Repointing to an Aug-27 slug would only spawn another dangling request no one can
    // fulfill this cycle, so the pointer is left as is. Recency refresh only: cover, topics[0] and the
    // INTERVIEWS window rotated onto the Penix-out / Tua-starts finale storyline; timestamps bumped. Clean
    // queue moment remains the first run that can reach the Vault; a Penix first-team practice rep or a
    // Friday game-action scene is the target.
    // STATUS (2026-08-28 scheduled run): cover SKIPPED again, identical hard constraint re-verified this
    // cycle. Mounts checked from the sandbox: only the tracker repos, outputs and uploads are mounted;
    // ~/Vault/Notes/image-requests.md and ~/.claude/skills/limn-editor-enhance are NOT reachable, so the
    // downstream Antigravity image queue cannot be appended and no request can be filed. The coverImageUrl
    // pointer (2026-08-15-red-debut.jpg) was never generated (last plate actually on disk is
    // 2026-07-17-dotson-wr2.jpg), so it already resolves to the photoId headshot fallback, which stays
    // penix-jr and matches tonight's lead: Tua starts the finale at Miami, Penix sits, QB1 at Pittsburgh
    // stays open. Penix is a star with a real headshot, so the fallback is fresh and safe. Repointing to an
    // Aug-28 slug would only spawn another dangling request no one can fulfill this cycle, so the pointer is
    // left as is. Recency refresh only: cover, topics[0] and the INTERVIEWS window rotated to present-tense
    // (finale is tonight) and the confirmed Week 1 opponent (at Pittsburgh) wired in; timestamps bumped.
    // Clean queue moment remains the first run that can reach the Vault; a tonight game-action scene or a
    // Penix first-team practice rep is the target.
    // STATUS (2026-08-29 scheduled run): cover SKIPPED, same hard constraint confirmed again. Re-verified
    // this cycle that only the tracker repos, outputs and uploads are mounted in this sandbox, so
    // ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are still NOT reachable and the
    // downstream Antigravity image queue cannot be appended. The staleness backstop is long past due (the
    // 2026-08-15-red-debut.jpg pointer is 14 days old and was never generated, so it already resolves to the
    // photoId headshot fallback). The finale is now played, so the lead rotated from "Tua starts tonight" to
    // the 17-12 result, and photoId moved penix-jr to tua to match today's finale lead (Tua is a star with a
    // real headshot, so the fallback is fresh and safe). The pointer is left as is rather than repointed to a
    // fresh Aug-29 slug, which would only spawn another dangling request no run can fulfill this cycle. Clean
    // queue moment remains a finale game-action or cutdown-day scene for the first run that can reach the
    // Vault (an Antigravity-side run, or a Cowork run with the Vault mounted).
    // STATUS (2026-08-30 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this
    // cycle: only the tracker repos, outputs and uploads are mounted, so ~/Vault/Notes/image-requests.md and
    // the limn-editor-enhance skill are NOT reachable and the downstream Antigravity queue cannot be appended.
    // Confirmed the last plate actually on disk is 2026-07-17-dotson-wr2.jpg; the 2026-08-15-red-debut.jpg
    // pointer (15 days old) was never generated and already resolves to the photoId headshot fallback. The lead
    // rotated from the finale result to cutdown day (90-to-53 by 6pm ET today) with the QB1 call still open, so
    // photoId stays "tua" (a star with a real headshot) and the fallback remains fresh and aligned. Pointer left
    // as is rather than repointed to an Aug-30 slug, which would only spawn another dangling request no run can
    // fulfill this cycle. Clean queue moment remains a cutdown-day or Steelers-week scene for the first run that
    // can reach the Vault (an Antigravity-side run, or a Cowork run with the Vault mounted).
    // STATUS (2026-09-01 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this
    // cycle: ~/Vault is NOT mounted (only the tracker repos, outputs and uploads are), so
    // ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are unreachable and the downstream
    // Antigravity queue cannot be appended. Confirmed the last plate actually on disk is 2026-07-17-dotson-wr2.jpg;
    // the 2026-08-15-red-debut.jpg pointer (17 days old) was never generated and already resolves to the photoId
    // headshot fallback. The lead rotated from cutdown day to the roster now fully settled (Monday waiver claims,
    // 15-man practice squad) with the page turning to the Sept 13 opener at Pittsburgh. Today's lead is a
    // roster/transaction story with no single picturable face, so photoId stays "tua" (a star with a real headshot
    // and the throughline of the still-open QB1 race), keeping the fallback fresh and on-story. Pointer left as is
    // rather than repointed to a Sep-01 slug, which would only spawn another dangling request no run can fulfill this
    // cycle. Clean queue moment remains a Steelers-week first-team practice rep or a Tua/Penix under-center scene for
    // the first run that can reach the Vault (an Antigravity-side run, or a Cowork run with the Vault mounted).
    // STATUS (2026-09-02 scheduled run): cover queue SKIPPED again, identical hard constraint re-verified: ~/Vault
    // is NOT mounted (only the tracker repos, outputs and uploads are), so image-requests.md and the
    // limn-editor-enhance skill are unreachable and the downstream Antigravity queue cannot be appended. The
    // 2026-08-15-red-debut.jpg pointer (18 days old) was never generated and already resolves to the photoId "tua"
    // headshot fallback, which stays on-story with the still-open QB1 race. Today is a quiet game-week transition day
    // (practice squad completed Tuesday with OL Josh Thompson, no picturable single-face story), so photoId stays
    // "tua" and the pointer is left as is rather than spawning another dangling Sep-02 request. Clean queue moment
    // remains a Steelers-week first-team practice rep or a Tua/Penix under-center scene for the first run that can
    // reach the Vault (an Antigravity-side run, or a Cowork run with the Vault mounted).
    // STATUS (2026-09-03 scheduled run): cover queue SKIPPED again, identical hard constraint re-verified: ~/Vault
    // is NOT mounted (checked this run: only the tracker repos, outputs and uploads are), so image-requests.md and
    // the limn-editor-enhance skill are unreachable and the downstream Antigravity queue cannot be appended. The
    // 2026-08-15-red-debut.jpg pointer (19 days old) was never generated and already resolves to the photoId "tua"
    // headshot fallback, which stays on-story with the still-open QB1 race. Today's lead is a roster/transaction
    // story (Bertrand to IR, Woods promoted, practice-squad reshuffle) with no picturable single face, so photoId
    // stays "tua" and the pointer is left as is rather than spawning another dangling Sep-03 request. Clean queue
    // moment remains a Steelers-week first-team practice rep or a Tua/Penix under-center scene for the first run
    // that can reach the Vault (an Antigravity-side run, or a Cowork run with the Vault mounted).
    // STATUS (2026-09-04 scheduled run): cover queue SKIPPED again, identical hard constraint re-verified: ~/Vault
    // is NOT mounted (checked this run: only the tracker repos, outputs and uploads are), so image-requests.md and
    // the limn-editor-enhance skill are unreachable and the downstream Antigravity queue cannot be appended. The
    // 2026-08-15-red-debut.jpg pointer (20 days old) was never generated and already resolves to the photoId "tua"
    // headshot fallback, which stays on-story with the still-open QB1 race that now leads the digest. Today's lead
    // is the QB1-undecided story (Atlanta the only NFL team without a named Week 1 starter, Cunningham's group-call
    // framing, Schefter confirming the race is open); the natural face is either Tua or Penix, so photoId stays
    // "tua" and the pointer is left as is rather than spawning another dangling Sep-04 request. Clean queue moment
    // remains a Steelers-week first-team practice rep or a Tua/Penix under-center scene for the first run that can
    // reach the Vault (an Antigravity-side run, or a Cowork run with the Vault mounted).
    // STATUS (2026-09-06 scheduled run): cover queue SKIPPED again, identical hard constraint re-verified:
    // ~/Vault is NOT mounted (checked this run: only the tracker repos, outputs and uploads are), so
    // image-requests.md and the limn-editor-enhance skill are unreachable and the downstream Antigravity
    // queue cannot be appended. Confirmed again the last plate actually on disk is 2026-07-17-dotson-wr2.jpg;
    // the 2026-08-15-red-debut.jpg pointer (22 days old) was never generated and already resolves to the
    // photoId "tua" headshot fallback, which stays on-story with the still-open QB1 race that leads the digest.
    // Quiet Sep 5-6 news cycle: no new hard news and no picturable single-face scene landed, just the
    // national-reaction turn (Orlovsky, The Falcoholic's leadership-vacuum framing). photoId stays "tua" and
    // the pointer is left as is rather than spawning another dangling Sep-06 request no run can fulfill.
    // Recency refresh only this cycle: countdown moved eight-days-out to seven-days-out, national reaction
    // folded into the lead, timestamps bumped. Clean queue moment remains a Steelers-week first-team practice
    // rep or a Tua/Penix under-center scene for the first run that can reach the Vault.
    // STATUS (2026-09-07 scheduled run): cover queue SKIPPED again, same hard constraint re-verified: ~/Vault
    // is NOT mounted (only the tracker repos, outputs and uploads are), so image-requests.md and the
    // limn-editor-enhance skill are unreachable and the downstream Antigravity queue cannot be appended. The
    // 2026-08-15-red-debut.jpg pointer (23 days old) was never generated and still resolves to the photoId
    // "tua" headshot fallback, which stays on-story with the still-open QB1 race that leads the digest. Quiet
    // Labor Day cycle (Sep 6-7): no new hard news and no picturable single-face scene, just the Rapoport-leans-Tua
    // read and the Steelers-in-the-dark angle folded into the lead. photoId stays "tua"; pointer left as is rather
    // than spawning another dangling Sep-07 request no run can fulfill. Recency refresh only: countdown moved
    // seven-days-out to six-days-out, timestamps bumped. Clean queue moment remains a Steelers-week first-team
    // practice rep or a Tua/Penix under-center scene for the first run that can reach the Vault.
    // STATUS (2026-09-08 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this run:
    // ~/Vault is NOT mounted (only the tracker repos, outputs and uploads are), so image-requests.md and the
    // limn-editor-enhance skill are unreachable and no request can be appended to the downstream Antigravity queue.
    // The 2026-08-15-red-debut.jpg pointer (24 days old) was never generated and still resolves to the photoId
    // "tua" headshot fallback, which is now exactly on-story: today's lead is Tua being named the Week 1 starter,
    // so the fallback face matches the headline. Repointing would only spawn another dangling request no run can
    // fulfill, so the pointer is left as is. Clean queue moment remains a Steelers-week first-team practice rep or
    // a Tua-under-center scene for the first run that can reach the Vault.
    // STATUS (2026-09-09 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this run:
    // ~/Vault is NOT mounted (only the tracker repos, outputs and uploads are), so image-requests.md and the
    // limn-editor-enhance skill are unreachable and no request can be appended to the downstream Antigravity queue.
    // The 2026-08-15-red-debut.jpg pointer (25 days old) was never generated (last plate actually on disk is
    // 2026-07-17-dotson-wr2.jpg) and still resolves to the photoId "tua" headshot fallback, which stays exactly
    // on-story: Tua is the named Week 1 starter and remains the lead. Repointing would only spawn another dangling
    // request no run can fulfill, so the pointer is left as is. Recency refresh this cycle: corrected topics[1]
    // (removed stale 2024 injury names Antonio Hamilton / Nate Landman that had crept in from an archived
    // steelers.com page; neither is on the 2026 roster), added the Sep 8 Week 1 depth-chart topic, countdown moved
    // to four-days-out, timestamps bumped. Clean queue moment remains a Steelers-week Tua-under-center practice rep
    // for the first run that can reach the Vault (an Antigravity-side run, or a Cowork run with the Vault mounted).
    // STATUS (2026-09-11 scheduled run): cover queue SKIPPED again, same hard constraint re-verified:
    // ~/Vault is NOT mounted (only the tracker repos, outputs and uploads are), so image-requests.md and
    // the limn-editor-enhance skill are unreachable and no request can be appended to the downstream
    // Antigravity queue. The 2026-08-15-red-debut.jpg pointer (27 days old) was never generated and still
    // resolves to the photoId "tua" headshot fallback, which stays exactly on-story: today's lead is Tua's
    // Thursday oblique injury, so the fallback face matches the headline. Repointing would only spawn
    // another dangling request no run can fulfill, so the pointer is left as is. A visual story did land
    // (Tua hurt / Rush taking QB1 reps), so the staleness+visual triggers both fire, but neither can be
    // acted on without the Vault. Clean queue moment remains a Tua-under-center or Rush first-team practice
    // rep for the first run that can reach the Vault (an Antigravity-side run, or a Cowork run with it mounted).
    // STATUS (2026-09-12 scheduled run): cover queue SKIPPED again, same hard constraint re-verified this run:
    // ~/Vault is NOT mounted (only the tracker repos, outputs and uploads are), so image-requests.md and the
    // limn-editor-enhance skill are unreachable and no request can be appended to the downstream Antigravity
    // queue. The 2026-08-15-red-debut.jpg pointer (28 days old) was never generated and still resolves to the
    // photoId fallback, which this run repoints from "tua" to "cooper-rush" so the fallback face now matches
    // the new lead: Tua ruled OUT Friday, Cooper Rush starting the opener at Pittsburgh vs his old coach McCarthy.
    // Both staleness and visual triggers fire (Rush first-team reps is picturable) but neither can be acted on
    // without the Vault. Clean queue moment remains a Rush-under-center or gameday-hero scene for the first run
    // that can reach the Vault (an Antigravity-side run, or a Cowork run with it mounted).
    // STATUS (2026-09-13 gameday run): cover queue SKIPPED again, same hard constraint re-verified (~/Vault NOT
    // mounted; only the tracker repos, outputs and uploads are, so image-requests.md and limn-editor-enhance
    // are unreachable). The 2026-08-15-red-debut.jpg pointer (29 days old) was never generated and still
    // resolves to the photoId fallback, which stays "cooper-rush" and remains aligned with today's gameday
    // lead (Rush starting through Saturday back spasms). Both triggers fire but neither can be acted on without
    // the Vault. Clean queue moment remains a Rush-under-center or gameday-hero scene once the Vault is reachable.
    // STATUS (2026-09-14 post-gameday run): same hard constraint re-verified (~/Vault NOT mounted; only the
    // tracker repos, outputs and uploads are, so image-requests.md and limn-editor-enhance are unreachable and
    // no request can be appended to the downstream Antigravity queue). The lead rotated to Sunday's 20-13 loss
    // at Pittsburgh, whose picturable hero is Bijan Robinson (173 scrimmage yards, a 23-yard TD). The pointer
    // is repointed to the not-yet-generated 2026-09-14-bijan-pittsburgh.jpg and photoId to "bijan" so the
    // headshot fallback now matches the new lead. Both staleness and visual triggers fire (Bijan carrying the
    // offense in Pittsburgh is a clean gameday-hero scene) but neither can be acted on without the Vault. Clean
    // queue moment remains that Bijan scene for the first run that can reach the Vault.
    // STATUS (2026-09-15 run): cover queue SKIPPED. Staleness backstop does NOT fire (the 2026-09-14-bijan-
    // pittsburgh.jpg pointer is one day old, well inside the 4-day window) and today's lead is the Monday
    // injury/QB-decision fallout, which has no picturable scene. Separately the hard constraint holds again
    // (~/Vault NOT mounted; only the tracker repos, outputs and uploads are), so the downstream Antigravity
    // image queue is unreachable anyway. Pointer and photoId ("bijan") stay put and remain aligned with the
    // still-current Week 1 cover story.
    // STATUS (2026-09-18 run): cover queue SKIPPED, hard constraint re-verified. Only the tracker repos,
    // outputs and uploads are mounted this run; ~/Vault/Notes/image-requests.md and the limn-editor-enhance
    // skill are NOT reachable, so the downstream Antigravity image queue cannot be appended. The last plate
    // actually on disk remains 2026-07-17-dotson-wr2.jpg, so the 2026-09-14-bijan-pittsburgh.jpg pointer (now
    // 4 days old, at the staleness backstop) was never generated and already resolves to the photoId "bijan"
    // headshot fallback. This cycle the cover STORY was flipped from the Week 1 loss to the Friday home-opener
    // QB lead (Tua not practicing, Rush the likely starter, Penix a week or two out), but photoId stays "bijan"
    // (a star with a real headshot and the face of the team), so the fallback remains clean and on-brand under
    // the new headline. Repointing to a fresh QB-scene slug would only spawn another dangling request no one can
    // fulfill this cycle, so the pointer is left as is. Clean queue moment: a home-opener gameday-hero scene, for
    // the first run that can reach the Vault.
    // STATUS (2026-09-19 scheduled run): cover STORY rotated onto the now-confirmed Friday QB decision (Rush
    // named starter, Penix out, Tua doubtful) for Sunday's home opener. Staleness backstop had fired (the
    // 2026-09-14 pointer was 5 days old), so the pointer is repointed to a fresh dated slug to reset the clock;
    // photoId stays "bijan" (a star with a real headshot and the face of the team) so the fallback stays clean
    // under the new headline. The ~/Vault image-request file is NOT reachable from this sandbox (only the tracker
    // repos are mounted), so the limn/Antigravity queue could not be appended this run and the new pointer
    // resolves to the photoId "bijan" headshot fallback until a downstream job fills it. Reported in Step 9.
    // STATUS (2026-09-20 scheduled run): cover SKIPPED, same hard constraint. ~/Vault/Notes/image-requests.md and
    // the limn-editor-enhance skill are NOT mounted in this sandbox (only the tracker repos, outputs and uploads
    // are), so the downstream Antigravity queue cannot be appended. The 2026-09-19 pointer is one day old, so the
    // 4-day staleness backstop has NOT fired; the file was never generated and resolves to the photoId "bijan"
    // headshot fallback (a star with a real headshot, still the face of the team), which stays clean under the
    // game-day headline. Recency refresh only this cycle: cover/kicker/topics[0] reframed from Friday's QB
    // announcement to present-tense game day (kickoff today, 1 p.m. vs. Carolina); NEWS_DIGEST + INTERVIEWS
    // timestamps bumped to 2026-09-20. Game had not kicked off at run time (04:33 ET), so no result was recorded.
    // STATUS (2026-09-21 scheduled run): a genuinely new, visual story landed, the 34-3 home loss that dropped
    // Atlanta to 0-2 with Rush benched for Strand and Penix now poised to debut Thursday, so Trigger 1 fires and
    // the cover editorial is fully rebuilt around it. Same hard constraint as every prior run, though:
    // ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are NOT mounted in this sandbox (only the
    // tracker repos, outputs and uploads are), so the downstream Antigravity queue still cannot be appended. The
    // old "rush-home-opener" slug is now stale and misleading (Rush was benched; the home opener is over), so the
    // pointer is repointed to a fresh dated slug that matches the new lead and resets the staleness clock. It will
    // resolve to the photoId "penix-jr" headshot fallback (a healthy, forward-looking face, the Thursday pivot)
    // until a downstream job fills it. The clean queue moment is a Penix live-throwing rep at Flowery Branch this
    // short week, for the first run that can reach the Vault. Reported in Step 9.
    // STATUS (2026-09-22 scheduled run): cover SKIPPED. The penix-packers-pivot pointer is dated
    // 2026-09-21, one day old, well inside the 4-day staleness backstop, and still perfectly aligned
    // with today's lead (Penix officially named the Week 3 starter, the same subject). Same hard
    // constraint as every prior run: ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill
    // are NOT mounted in this sandbox (only the tracker repos, outputs and uploads are), so no request
    // could be queued regardless. Repointing to a fresh slug would only spawn another dangling request
    // no one can fulfill this cycle, so the pointer is left as is; it resolves to the penix-jr headshot
    // fallback until a downstream job fills it. Recency refresh only this cycle: cover editorial, lead
    // topics and NEXT_GAME reframed from "could debut / decision too soon" to the confirmed Penix start,
    // Week 3 estimated injury report added, timestamps bumped.
    // STATUS (2026-09-23 scheduled run): cover SKIPPED. The penix-packers-pivot pointer is dated
    // 2026-09-21, two days old, inside the 4-day staleness backstop, and still exactly aligned with
    // today's lead (Penix's confirmed Thursday start, same subject; the game has not been played yet).
    // Same hard constraint as every prior run: ~/Vault/Notes/image-requests.md and the
    // limn-editor-enhance skill are NOT mounted in this sandbox (only the tracker repos, outputs and
    // uploads are), so no request could be queued regardless. Pointer left as is; resolves to the
    // penix-jr headshot fallback until a downstream job fills it. Recency update only this cycle:
    // A.J. Terrell placed on IR (Sep 22, groin, four-game minimum) with Zach Harrison signed off the
    // practice squad, folded into a new digest topic, the injury-report topic, NEXT_GAME.note and
    // CAP_STATE.recentMoves; the red-zone / seven-quarter TD drought added to the lead; timestamps bumped.
    // STATUS (2026-09-25 scheduled run): cover request SKIPPED, same hard constraint as every prior run.
    // ~/Vault/Notes/image-requests.md and the limn-editor-enhance skill are still NOT mounted (only the
    // tracker repos, outputs and uploads are), so the downstream Antigravity image queue cannot be appended.
    // The pointer is repointed to today's lead (Penix's ACL-return win at Lambeau) to reset the staleness
    // clock; it is safe because the CoverImage component falls back to the photoId (penix-jr) headshot until
    // a real plate lands. A genuinely visual story landed today (Penix return, Bijan two-TD game), so this
    // would have been a clean queue moment had the Vault been reachable.
    // STATUS (2026-09-30 cloud run): image request SKIPPED (cloud run; the limn/Vault queue is not reachable and
    // this run is instructed not to touch coverImageUrl). Cover text rotated onto Saints week; the pointer and the
    // penix-jr photoId fallback are unchanged.
    // STATUS (2026-10-01 cloud run): image request SKIPPED (cloud run; limn/Vault queue unreachable, run instructed
    // not to touch coverImageUrl). Kicker and deck now lead with the Dexter extension; pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-02 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto the first Week 4
    // injury reports, Bijan's Player of the Week award and the Asamoah signing; pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-03 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto the Friday injury
    // reports, Penix's Dome line and the Domecoming anniversary; pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-04 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Saturday's final
    // injury reports for both teams; pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-05 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto game day and Sunday's
    // NFC South results (Carolina 2-2 alone in first, Tampa Bay 0-4); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-06 cloud run): image request SKIPPED (cloud run). Kicker and deck rebuilt around the 45-24 Monday-night
    // win at New Orleans (five rushing TDs, Falcons 2-2 and tied for first); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-07 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Ravens week (Lamar Jackson's
    // ankle sprain, the line flip to Ravens -2.5, Matthews/Smith with no timeline); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-08 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Jackson missing Wednesday's
    // practice, the line swinging to Falcons -3, the Jurgens trade and Atlanta's first Week 5 injury report; pointer and fallback unchanged.
    // STATUS (2026-10-09 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Thursday's reports (Matthews back
    // limited, Jackson out a second day, Deablo and Ebukam added) and Derrick Henry's Bijan quote; pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-10 cloud run): image request SKIPPED (cloud run). Kicker and deck rebuilt around Friday's final reports (Jackson and
    // Hendrickson ruled out, Huntley to start; Matthews full and questionable, Smith back limited) and Sunday's red-out / Abraham induction; pointer unchanged.
    // STATUS (2026-10-11 cloud run): image request SKIPPED (cloud run). Game-day kicker and deck (Smith out, Abdullah IR, -3.5); pointer unchanged.
    // STATUS (2026-10-12 cloud run): image request SKIPPED (cloud run). Kicker and deck rebuilt around the 30-23 overtime loss to Baltimore and
    // Penix's rib injury; pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-13 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Bears week (Penix imaging, Wednesday
    // decision, Caleb Williams nearing a return, line flip to Bears -3); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-14 cloud run): image request SKIPPED (cloud run). Kicker and deck nudged onto Wednesday's Penix decision day, the
    // Tuesday depth chart (Penix still QB1) and Rapoport's 'all signs point' report on Caleb Williams; pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-17 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Friday's final report (Penix no
    // designation, Henderson out, Avieon Terrell to start, Caleb Williams questionable, line to Bears -1.5); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-15 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Penix's full Wednesday practice,
    // Stefanski's 'as long as everything goes according to plan' and Caleb Williams practicing fully; pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-16 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Thursday's reports (Smith clears
    // the concussion protocol, Penix full a second day, Henderson DNP again, Ulbrich on CB depth); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-18 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto game day (Caleb Williams expected
    // to start, Bralen Trice signed to the 53, Jackson and Robinson elevated); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-19 cloud run): image request SKIPPED (cloud run). Kicker and deck rebuilt around the 31-23 loss to Chicago
    // (14-0 start, Branch's two lost return fumbles, Daniels carted off with a neck injury); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-20 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto 49ers week (Dalton signed, Rush
    // released, Stefanski's 'make them pay' on the blitz, A.J. Terrell trending, 49ers 6-0 after MNF); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-21 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Tuesday's moves (Snowden signed
    // off Washington's practice squad, Trice released, Dalton QB3 on the depth chart, Evans' Achilles); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-22 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Wednesday's first report (Terrell's
    // return window opened, Daniels full, Bowman and Deablo DNP, 10 49ers out incl. Evans and Bosa, Stefanski on Purdy); pointer unchanged.
    // STATUS (2026-10-23 cloud run): cover request SKIPPED (cloud run; the Vault image queue and
    // limn-editor-enhance are not reachable). coverImageUrl intentionally left unchanged per the run rules.
    // STATUS (2026-10-24 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Friday's final reports
    // (four Falcons out, Terrell full and questionable, Herbert elevated, Bosa/Evans/Samuel out for SF); pointer unchanged.
    // STATUS (2026-10-26 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto the 29-20 win over
    // San Francisco; fallback photoId moved to kendal-daniels (game-sealing INT). coverImageUrl pointer unchanged per the run rules.
    // STATUS (2026-10-27 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Bucs week Tuesday (Stefanski on
    // Penix, Jenkins signed / Velling released, Bucs injuries, line to TB -2.5); fallback photoId back to penix-jr. Pointer unchanged.
    // STATUS (2026-10-28 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Bucs week Wednesday (depth chart,
    // run-game matchup, power rankings roundup); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-29 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Bucs week Thursday (Penix NFC
    // Offensive Player of the Week, first Week 8 injury reports for both teams); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-30 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Bucs week Friday (Thursday
    // injury reports for both teams, Penix homecoming); pointer and penix-jr fallback unchanged.
    // STATUS (2026-10-31 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Bucs week Saturday (final
    // injury reports: B. Robinson out, Egbuka out); pointer and penix-jr fallback unchanged.
    // STATUS (2026-11-01 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto game day (Saturday
    // downgrades: Deablo and Bowman out, Collins and Cam Williams stay on IR, Herbert and Asamoah elevated); pointer and penix-jr fallback unchanged.
    // STATUS (2026-11-02 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto the 16-0 loss at Tampa Bay; pointer unchanged.
    // STATUS (2026-11-03 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Madrid week Monday (Pearce reinstated, Ivey and
    // Jackson waived, Branch and Ebukam ruled out, Stefanski on Penix and Folk); fallback photoId moved to pearce-jr. Pointer unchanged.
    // STATUS (2026-11-05 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Madrid week Thursday (arrival walkthrough,
    // estimated report, Ebukam to IR, Stefanski on Burrow); filedFrom moved to Madrid; pearce-jr fallback and pointer unchanged.
    // STATUS (2026-11-07 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Madrid week Saturday (final reports:
    // B. Robinson Jr. and Branch out, Pearce questionable with a back flare-up, Bowman cleared, Ivey back on the PS); pointer and pearce-jr fallback unchanged.
    // STATUS (2026-11-08 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Madrid game day (Saturday activations:
    // Pearce, Abdullah, Collins; B. Robinson Jr. to IR; Herbert to the 53); pointer and pearce-jr fallback unchanged.
    // STATUS (2026-11-09 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto the 34-17 loss to Cincinnati in
    // Madrid; bijan fallback photoId kept (100 yards and a TD). coverImageUrl pointer unchanged per the run rules.
    // STATUS (2026-11-10 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto the Jessie Bates III trade to
    // Jacksonville; filedFrom back to Flowery Branch; fallback photoId moved to hellams (next man up). Pointer unchanged.
    // STATUS (2026-11-11 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto deadline day (Folk released,
    // Moody signed, Neuzil traded to BAL for Vorhees + 2028 R6, Mahomes day-to-day); fallback photoId moved to moody. Pointer unchanged.
    // STATUS (2026-11-12 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Chiefs week Wednesday (Levin named
    // starting C, depth chart first starts for Levin/Hellams/Moody, C. Williams off IR, first injury report, Mahomes full); fallback photoId moved to levin. Pointer unchanged.
    // STATUS (2026-11-13 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Chiefs week Thursday (Pearce, Dexter,
    // J. Woods back limited; Branch and Deablo DNP; coordinators on the run defense, Folk/Moody, Bates); fallback photoId moved to pearce-jr. Pointer unchanged.
    // STATUS (2026-11-14 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Chiefs week Friday (Thomas and Henderson
    // extensions, final injury report, Mahomes clear, Walker questionable); fallback photoId moved to cam-thomas. Pointer unchanged.
    // STATUS (2026-11-15 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Chiefs game day (Walker ruled out,
    // Deablo downgraded to out, J. Robinson and TJ Quinn elevated); fallback photoId moved to deablo. Pointer unchanged.
    // STATUS (2026-11-16 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto the 35-13 loss to Kansas City
    // (Mahomes 5 TD, boos, Stefanski takes responsibility, London concussion eval); fallback photoId moved to bijan (TD, 'we deserve it'). Pointer unchanged.
    // STATUS (2026-11-17 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto bye-week Monday (Stefanski 'hard lessons'
    // self-scout, Rees keeps play-calling, London cleared); filedFrom back to Flowery Branch; fallback photoId moved to drake-london. Pointer unchanged.
    // STATUS (2026-11-18 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto bye-week Tuesday ('pull everything apart',
    // 1-5 since Week 5, FPI 1.9% division odds, power rankings); fallback photoId moved to penix-jr. Pointer unchanged.
    // STATUS (2026-11-19 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto bye-week Wednesday/Thursday (players off,
    // play-calling process review with Rees keeping duties, PFN ranks Penix 20th, Addison thumb surgery); fallback photoId moved to terrell. Pointer unchanged.
    // STATUS (2026-11-20 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto bye-week Thursday/Friday (ESPN 2027 mock
    // sends QB CJ Carr to ATL at No. 8, Locked On 'audition' framing for Penix, post-bye schedule, game not flexed); fallback photoId moved to penix-jr. Pointer unchanged.
    // STATUS (2026-11-21 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto bye-week Saturday (Bijan 'street ball',
    // run game 181 to 101.8, Athlon on pressure, Vikings rule out Murray and Addison vs. SF); fallback photoId moved to bijan. Pointer unchanged.
    // STATUS (2026-11-22 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto bye-week Sunday (TeamRankings MIN -7,
    // Roundtable on slow starts and 'not a playoff team', AP Penix 'get him the ball more'); fallback photoId moved to penix-jr. Pointer unchanged.
    // STATUS (2026-11-23 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Minnesota week Monday (SF 35, MIN 10,
    // Darrisaw shoulder, MIN -7.5, Carolina 5-5, PFN 4.4% division odds); fallback photoId kept at penix-jr. Pointer unchanged.
    // STATUS (2026-11-24 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Minnesota week Tuesday (Harris waived,
    // J. Robinson to the 53, T. Smith to the PS, Stefanski 'staying on schedule', Darrisaw right shoulder, Addison out); fallback photoId kept at penix-jr. Pointer unchanged.
    // STATUS (2026-11-25 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Minnesota week Wednesday (Rees' spot
    // 'not yet' decided, Athlon first-quarter numbers, depth chart, Branch/Deablo TBD, SI MIN -6.5); fallback photoId kept at penix-jr. Pointer unchanged.
    // STATUS (2026-11-26 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Minnesota week Thursday (first injury
    // report: six DNP, Deablo off the report; team-site 49ers 'blueprint' vs. Flores' blitz; Flores 'could've coached better'); fallback photoId kept at penix-jr. Pointer unchanged.
    // STATUS (2026-11-27 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Minnesota week Friday (Rees 'down
    // on-field', Thursday report: five DNP again, Pearce full; Vikings Darrisaw/Rodgers DNP, Murray limited); fallback photoId kept at penix-jr. Pointer unchanged.
    // STATUS (2026-11-28 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Minnesota week Saturday (five ruled
    // out, Hinton at LG, Brown at S, Vikings rule out Darrisaw/Rodgers/Addison); fallback photoId kept at penix-jr. Pointer unchanged.
    // STATUS (2026-11-29 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto game day (Tua waived, Turner-Yell
    // to the 53, Dewberry and J. Miller elevated, Cashman questionable, MIN -7); fallback photoId kept at penix-jr. Pointer unchanged.
    // STATUS (2026-11-30 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto the 28-14 loss at Minnesota
    // (four Penix turnovers, Bijan 151, Turner-Yell wrist surgery, Stefanski sticks with Penix, Detroit next); fallback photoId kept at penix-jr. Pointer unchanged.
    // STATUS (2026-12-01 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Detroit week Tuesday (Penix stays
    // QB1, Daniel Jones to the practice squad, Turner-Yell to IR, CAR 38-20 over TB); fallback photoId kept at penix-jr. Pointer unchanged.
    // STATUS (2026-12-02 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Detroit week Wednesday (Jones official
    // on the practice squad, Breer: stays there, Darren Hall signed, Hartwig released, depth chart unchanged, DET -5.5 / 52.5); fallback photoId kept at penix-jr. Pointer unchanged.
    // STATUS (2026-12-03 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Detroit week Thursday (first injury
    // report: Branch full, Bergeron/Hellams limited, Dotson/Bowman DNP; Stefanski on Jones, Penix 'locked in'); fallback photoId kept at penix-jr. Pointer unchanged.
    // STATUS (2026-12-04 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Detroit week Friday (Thursday
    // report: Branch to limited, Daniels/Pearce/Thomas added, Ulbrich on Gibbs, experts 13-1 DET); fallback photoId moved to zachariah-branch. Pointer unchanged.
    // STATUS (2026-12-05 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Detroit week Saturday (Penix back
    // injury, questionable, MRI; Dalton first-team reps; final designations); fallback photoId moved to andy-dalton (not the injured QB). Pointer unchanged.
    // STATUS (2026-12-06 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto game day (Penix still Q, no MRI
    // result; Deablo to IR, Jam Miller to the 53, Asamoah/Hall elevated; DET -6.5); fallback photoId kept at andy-dalton. Pointer unchanged.
    // STATUS (2026-12-07 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto the 20-12 loss to Detroit (Penix
    // left shoulder on the first snap, MRI Monday; Dalton 253 yds in relief and starts at CLE if needed; ninth straight losing season); fallback photoId kept at andy-dalton. Pointer unchanged.
    // STATUS (2026-12-08 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Cleveland week Tuesday (Penix ruled
    // out, more opinions pending; Dalton in line to start; Jones door open; Stefanski's Cleveland return); fallback photoId kept at andy-dalton. Pointer unchanged.
    // STATUS (2026-12-09 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Cleveland week Wednesday (Snowden
    // released, 53 at 51; Sanders 'point to prove' per cleveland.com; Stefanski 'inside knowledge on both sides'); fallback photoId kept at andy-dalton. Pointer unchanged.
    // STATUS (2026-12-10 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Cleveland week Thursday (Penix to IR,
    // no surgery; 'Andy is the starter'; Daniel Jones the backup; Asamoah and Jamal Hill to the 53; Ebukam window); fallback photoId kept at andy-dalton. Pointer unchanged.
    // STATUS (2026-12-11 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Cleveland week Friday (Pitts DNP,
    // Dexter DNP, Sydney Brown extension, experts 14-0 CLE); fallback photoId kept at andy-dalton. Pointer unchanged.
    // STATUS (2026-12-12 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Cleveland week Saturday (final report:
    // Bowman, Collins, London out; Pitts and four others questionable; Judkins out for CLE; Jones elevation deadline); fallback photoId moved to pitts. Pointer unchanged.
    // STATUS (2026-12-13 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto game day at Cleveland (Ebukam
    // activated off IR; Jones and Pickens elevated; Dalton start No. 170; rain forecast); fallback photoId moved back to andy-dalton. Pointer unchanged.
    // STATUS (2026-12-14 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto the 27-13 loss at Cleveland
    // (elimination, Sanders 30-of-33, Dalton stays QB1, London 5,000 career yards, WAS -5.5); fallback photoId moved to drake-london. Pointer unchanged.
    // STATUS (2026-12-15 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Washington week Tuesday (Stefanski
    // 'we are not' tanking, Dalton starts, Rees keeps play-calling, Week 16 time set); fallback photoId moved to bijan. Pointer unchanged.
    // STATUS (2026-12-16 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Washington week Wednesday (London's chase of
    // his career high, depth chart, draft order after Monday night, Aiyuk); fallback photoId moved to drake-london. Pointer unchanged.
    // STATUS (2026-12-17 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Washington week Thursday (Brian Robinson Jr.
    // designated to return, Jones named backup, first Week 15 report); fallback photoId moved to brian-robinson. Pointer unchanged.
    // STATUS (2026-12-18 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Washington week Friday (Rees on Penix,
    // Thursday report, Washington's Williams and Aiyuk, total 41.5); fallback photoId moved to andy-dalton. Pointer unchanged.
    // STATUS (2026-12-19 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto Washington week Saturday (final report:
    // Bowman out, four questionable, Brian Robinson Jr. decision pending, Washington's Cosmi and Williams questionable); fallback photoId moved to brian-robinson. Pointer unchanged.
    // STATUS (2026-12-20 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto game day at Washington (Robinson
    // activated off IR, Jones elevated, Collins released); fallback photoId kept at brian-robinson. Pointer unchanged.
    // STATUS (2026-12-21 cloud run): image request SKIPPED (cloud run). Kicker and deck rotated onto the 22-21 win at Washington
    // (Dalton's fourth-down TD to Branch and two-point conversion; Bijan day-to-day, London in protocol); fallback photoId moved to andy-dalton. Pointer unchanged.
    // STATUS (2026-12-22 cloud run, Mon night ET): image request SKIPPED (cloud run). Kicker kept on the Washington win; stamp adds Tampa Bay's
    // elimination. Fallback photoId kept at andy-dalton. Pointer unchanged.
    // STATUS (2026-12-22 cloud run, Tue early ET): image request SKIPPED (cloud run). Kicker kept on the Washington win; stamp adds the
    // opening Week 16 line (TB -2.5, total 42.5). Fallback photoId kept at andy-dalton. Pointer unchanged.
    // STATUS (2026-12-23 cloud run, Wed early ET): image request SKIPPED (cloud run). Kicker and deck rotated onto Daniel Jones being
    // named the Week 16 starter over Dalton; fallback photoId moved to daniel-jones. Pointer unchanged.
    // STATUS (2026-12-24 cloud run, Thu early ET): image request SKIPPED (cloud run). Kicker and deck rotated onto Wednesday (Jones'
    // first availability as starter, first Week 16 report: Bijan DNP, London limited; Bucs move Wirfs and Vea to IR). Fallback photoId kept at daniel-jones. Pointer unchanged.
    // STATUS (2026-12-25 cloud run, Fri early ET): image request SKIPPED (cloud run). Kicker and deck rotated onto Thursday's report (Bijan DNP
    // for a second day, London limited, Lindstrom/Dexter/Zaccheaus full, Henderson new DNP). Fallback photoId moved to bijan. Pointer unchanged.
    // STATUS (2026-12-26 cloud run, Sat early ET): image request SKIPPED (cloud run). Kicker and deck rotated onto Friday's final report (Bijan and
    // London ruled out, Bowman out, Henderson questionable; Bucs lose Irving and Winfield). Fallback photoId moved to daniel-jones. Pointer unchanged.
    // STATUS (2026-12-27 cloud run, Sun early ET, game day): image request SKIPPED (cloud run). Kicker and deck rotated onto Saturday's elevation of
    // Daniel Jones (third and final) and Antwane Wells Jr. Fallback photoId kept at daniel-jones. Pointer unchanged.
    // STATUS (2026-12-28 cloud run, Mon early ET): image request SKIPPED (cloud run). Kicker and deck rotated onto the 26-9 loss to Tampa Bay,
    // Jones' debut and Stefanski confirming him for Weeks 17-18. Fallback photoId kept at daniel-jones. Pointer unchanged.
    // STATUS (2026-12-29 cloud run, Tue early ET): image request SKIPPED (cloud run). Kicker and deck rotated onto Monday's presser (Bijan and London
    // day to day; Stefanski 'I'll focus on this week' on Jones). Fallback photoId kept at daniel-jones. Pointer unchanged.
    // STATUS (2026-12-30 cloud run, Wed early ET): image request SKIPPED (cloud run). Kicker and deck rotated onto the AJC's no-shutdown report for
    // Bijan and London, the DBs day to day, and Shough out for New Orleans (Rattler starts). Fallback photoId moved to bijan. Pointer unchanged.
    // STATUS (2026-12-31 cloud run, Thu early ET): image request SKIPPED (cloud run). Kicker and deck rotated onto Wednesday's first report (Bijan full,
    // 'Yes' to playing), the Jones signing to the 53 with Bowman to IR, and Pearce's discipline DNP. Fallback photoId kept at bijan. Pointer unchanged.
    // STATUS (2027-01-01 cloud run, Fri early ET): image request SKIPPED (cloud run). Kicker and deck rotated onto the Pearce release after two fights
    // with Za'Darius Smith, plus Thursday's report (Bijan full, London upgraded to full). Fallback photoId moved to zadarius-smith. Pointer unchanged.
    // STATUS (2027-01-02 cloud run, Sat early ET): image request SKIPPED (cloud run). Kicker and deck rotated onto Friday's final report (Bijan and
    // London cleared, Smith full, Harrison out, Dexter and Levin questionable) and Stefanski's Friday presser. Fallback photoId moved to bijan. Pointer unchanged.
    coverImageUrl: "/falcons-tracker/assets/cover/2026-09-25-penix-lambeau-return.jpg",
  },
  sources: [
    "Falcons Wire (Yahoo, Jan 1)", "Saints Wire (Yahoo, Jan 1)", "AJC (Jan 1)", "NBC Sports / PFT (Dec 31)",
    "ESPN (Dec 31)", "atlantafalcons.com (Dec 31)", "Falcons Wire (Yahoo, Dec 31)", "neworleanssaints.com injury report (Dec 31)", "Atlanta Falcons On SI (Yahoo, Dec 31)", "ESPN roster API (Jan 1)",
    "atlantafalcons.com injury report (Dec 30)", "NBC Sports / PFT (Dec 30)", "AJC (Dec 30)", "Atlanta Falcons On SI (Yahoo, Dec 30)", "neworleanssaints.com injury report (Dec 30)", "ESPN roster API (Dec 31)",
    "AJC (Dec 28)", "The Sporting News (Yahoo, Dec 28)", "NFLTradeRumors (Dec 28)", "atlantafalcons.com roster (Dec 29)", "ESPN (Dec 27)", "ESPN roster API (Dec 30)",
    "Falcons Wire (Yahoo, Dec 28)", "Atlanta Falcons On SI (Dec 28)", "ESPN roster API (Dec 29)",
    "atlantafalcons.com game breakdown (Dec 27)", "atlantafalcons.com (Dec 27)", "Falcons Wire (Yahoo, Dec 27)", "neworleanssaints.com box score (Dec 27)",
    "QC News (Dec 27)", "Dimers (Dec 27)", "atlantafalcons.com roster (Dec 28)", "ESPN roster API (Dec 28)", "NFLTradeRumors (Dec 23)", "Falcons Wire (Yahoo, Dec 23)",
    "NBC Sports / PFT (Dec 26)", "ClutchPoints (Yahoo, Dec 26)", "SI Betting (Dec 22, BetMGM odds)",
    "atlantafalcons.com final injury report (Dec 25)", "Atlanta Falcons On SI (Dec 25)", "Buccaneers Wire (Yahoo, Dec 25)", "ClutchPoints (Yahoo, Dec 25)", "SI Betting (Dec 22)",
    "buccaneers.com injury report (Dec 24)", "Falcons Wire (Yahoo, Dec 24)",
    "ESPN (Dec 23)", "buccaneers.com injury report (Dec 23)", "Athlon Sports (Yahoo, Dec 23)", "Wire Report / Adam Schefter (Dec 23)", "Atlanta Falcons On SI (Dec 22)",
    "atlantafalcons.com (Dec 22)", "NBC Sports / PFT (Dec 22)", "SI Betting (Dec 21-22)",
    "Dimers / bet365 (Dec 22)",
    "NFLTradeRumors (Yardbarker, Dec 21)", "Yahoo Sports (Dec 21)", "NBC Sports (Dec 21)", "TSN (Dec 21)",
    "atlantafalcons.com (Dec 20-21)", "AJC (Dec 21)", "AP (FOX Sports, Dec 20)", "NFL.com (Dec 20)", "Athlon Sports (Dec 20-21)", "NBC Sports / PFT (Dec 20)", "Atlanta Falcons On SI (Dec 20-21)",
    "Yahoo Sports (Dec 20)", "Falcons Wire (Yahoo, Dec 20)", "panthers.com (Dec 20)", "Yahoo NFC South review (Dec 21)", "BloggingDirty (Dec 21)", "101 The Fox (Dec 20)", "ESPN roster API (Dec 21)",
    "atlantafalcons.com (Dec 19)", "Falcons Wire / SB Nation (Yahoo, Dec 19)", "Heavy (Dec 19)", "NFLTradeRumors (Yardbarker, Dec 18-19)", "Wire Report (Dec 19)", "SI Betting (Dec 15)", "ESPN roster API (Dec 20)",
    "Falcons Wire (Yahoo, Dec 18)", "Atlanta Falcons On SI (Dec 18)", "Athlon Sports (Dec 18)", "BVM Sports (Dec 18)", "commanders.com game status (Dec 18)",
    "atlantafalcons.com (Dec 17)", "Wire Report / Marc Raimondi on X (Dec 17)", "ClutchPoints (Yahoo, Dec 18)", "FanDuel Research (Dec 15-17)", "Doc's Sports (Dec 15)",
    "atlantafalcons.com (Dec 16)", "Falcons Wire (Yahoo, Dec 16)", "Commanders On SI (Dec 16)", "Athlon Sports (Dec 16)", "Pro Football Rumors (Dec 16)", "ClutchPoints (Dec 16)", "Heavy (Dec 16)", "SI Betting (Dec 15)", "Yardbarker (Dec 15)", "ESPN roster API (Dec 17)",
    "atlantafalcons.com (Dec 15)", "Falcons Wire (Yahoo, Dec 15)", "Athlon Sports (Dec 15)", "Draft Wire (Yahoo, Dec 15)", "Fantasy Guru (Dec 15)", "Yahoo Sports power rankings (Dec 15)", "Gameday Atlanta (Yahoo, Dec 15)", "StatChasers (Dec 16)",
    "RotoBaller (Dec 12)", "ClutchPoints (Yahoo, Dec 13)", "Heavy (Dec 11)", "The Sporting News (Yahoo, Dec 12)", "AJC (Dec 9)", "ESPN roster API (Dec 16)",
    "Falcons Wire (Yahoo, Dec 14)", "AJC (Dec 14)", "AP (TSN, Dec 14)", "Heavy (Yahoo, Dec 14)", "FOX 5 Atlanta (Yahoo, Dec 14)", "Yardbarker (Dec 14)", "atlantafalcons.com (Dec 14)", "buccaneers.com (Dec 14)",
    "FOX 5 DC (Dec 14)", "Commanders On SI (Dec 14)", "CBS Sports / RotoWire (Dec 14)", "Commanders Wire (Yahoo, Dec 14)", "SB Nation (Yahoo, Dec 14)", "CBS Sports (Dec 14)", "BloggingDirty (Dec 14)", "Dimers (Dec 15)", "atlantafalcons.com roster and transactions (Dec 15)", "ESPN roster API (Dec 15)",
    "atlantafalcons.com game breakdown (Dec 13)", "atlantafalcons.com (Dec 13)", "clevelandbrowns.com (Dec 13)", "ESPN / TSN (Dec 13)", "Athlon Sports (Dec 13-14)", "Heavy (Dec 13)",
    "Atlanta Falcons On SI (Yahoo, Dec 13)", "Falcons Wire (Yahoo, Dec 13)", "panthers.com (Dec 13)", "FanSided (Yahoo, Dec 13)", "theScore (Dec 13)", "FOX Sports odds (Dec 14)", "Dimers (Dec 13)",
    "atlantafalcons.com (Dec 11)", "atlantafalcons.com transactions (Dec 14)", "atlantafalcons.com roster (Dec 14)", "ESPN roster API (Dec 14)",
    "atlantafalcons.com transactions (Dec 12)", "Pro Football Rumors (Dec 12)", "AP (Atlanta News First, Dec 12)", "RotoWire (Dec 12)", "Heavy (Dec 12)",
    "NFLTradeRumors (Yardbarker, Dec 10)", "BloggingDirty (Dec 12)", "DraftKings Network (Dec 12)", "Covers / Kalshi (Dec 13)", "Athlon Sports (Yahoo, Dec 11)", "ESPN roster API (Dec 13)",
    "Falcons Wire (Yahoo, Dec 11)", "BVM Sports (Dec 11)", "Fantasy Footballers (Dec 11)", "Predictem (Dec 11)", "FanDuel Research (Dec 8)", "AJC Dirty Birds Dispatch (Dec 10)", "Atlanta Falcons On SI (Dec 9)", "AP (La Nacion, Dec 10)",
    "Falcons Wire (Yahoo, Dec 10)", "Atlanta Falcons On SI (Dec 10)", "ClutchPoints (Yahoo, Dec 11)", "Athlon Sports (Yardbarker, Dec 11)", "Athlon Sports (Dec 10)",
    "atlantafalcons.com expert picks (Dec 10)", "Dimers (Dec 10)", "Field Level Media (Dec 9)", "TSN (Dec 9)", "NBC Sports Philadelphia (Dec 9)",
    "atlantafalcons.com (Dec 9)", "Atlanta News First (Dec 9)", "NBC Sports / PFT (Dec 9)", "UPI (Yahoo, Dec 9)", "ESPN (TSN, Dec 9)", "Falcons Wire (Yahoo, Dec 9)",
    "Field Level Media (NFP, Dec 9)", "ClutchPoints (Yahoo, Dec 10)", "SI Betting (Dec 8)", "ESPN roster API (Dec 10)",
    "atlantafalcons.com transactions (Dec 8)", "Heavy (Dec 8)", "cleveland.com (Yahoo, Dec 8)", "The Spun (Yahoo, Dec 8)", "The Land On Demand (Dec 8)",
    "Dawg Pound Daily (Dec 8)", "DK Network (Dec 8)", "USA TODAY (Yahoo, Dec 7)", "Lindy's Sports (Yahoo, Dec 8)", "ESPN (Dec 7)", "SportsLine (Dec 9)",
    "AJC (Dec 7)", "Falcons Wire (Yahoo, Dec 7)", "NFL.com (Dec 7)", "Field Level Media (Dec 7)", "Heavy (Dec 7)", "Yardbarker / SportsTalkATL (Dec 7)",
    "Yardbarker (Dec 7)", "SI Betting (Dec 7)", "Dimers (Dec 8)", "Dawgs By Nature (Yahoo, Dec 7)", "baltimoreravens.com (Dec 7)", "Atlanta Falcons On SI (Dec 7)",
    "ESPN (Dec 6)", "NFL.com (Dec 6)", "AP (News4JAX, Dec 6)", "CBS Sports (Dec 6)", "ClutchPoints (Yahoo, Dec 6)", "Heavy (Yahoo, Dec 7)", "Heavy (Dec 7)",
    "Newsweek (AOL, Dec 7)", "Ball Exclusives (Yardbarker, Dec 6)", "NBC Sports / PFT (Dec 6)", "theScore (Dec 6)", "neworleanssaints.com (Dec 6)", "ESPN roster API (Dec 7)",
    "NFLTradeRumors (Dec 5)", "Falcons Wire (Yahoo, Dec 5)", "Atlanta Falcons On SI (Yahoo, Dec 5)", "SB Nation / The Falcoholic (Yahoo, Dec 5-6)", "SI Betting (Dec 4-5)", "Atlanta Falcons On SI (Dec 4)",
    "atlantafalcons.com (Dec 4)", "ESPN (Dec 4)", "Falcons Wire (Yahoo, Dec 4)", "The Detroit News (Yahoo, Dec 4)", "SB Nation / The Falcoholic (Yahoo, Dec 4)",
    "MLive (Yahoo, Dec 4)", "Detroit Lions On SI (Yahoo, Dec 4)", "Atlanta Falcons On SI (Dec 4)", "Athlon Sports (Dec 4)", "SI Betting (Dec 4)", "HEAVY (Yahoo, Dec 4)",
    "Falcons Wire (Yahoo, Dec 3)", "detroitlions.com (Dec 3)", "atlantafalcons.com (Dec 3)", "Wire Report (Dec 3)", "Dimers (Dec 3)", "Pride of Detroit (Yahoo, Dec 3)",
    "Atlanta Falcons On SI (Dec 2)", "Falcons Wire (Yahoo, Dec 2)", "detroitlions.com (Dec 2)", "Newsweek (AOL, Dec 2-3)", "ClutchPoints (Yahoo, Dec 2)",
    "atlantafalcons.com (Dec 1)", "NBC Sports / PFT (Dec 1)", "Pro Football Rumors (Dec 1)", "SI Betting (Dec 1)", "NBC Sports (Dec 1)",
    "RotoWire (Dec 1)", "Heavy (Yahoo, Dec 1)", "Particle / Heavy (Dec 1)", "Wikipedia (Darren Hall)", "Atlanta Falcons On SI (May 7)", "ESPN roster API (Dec 2)",
    "ESPN (Nov 30)", "NBC Sports / PFT (Nov 30)", "RotoWire (Nov 30)", "AP (ABC News, Nov 30)", "NFL.com (Nov 30)", "Athlon Sports (Yahoo, Nov 30)",
    "CBS Sports (Nov 30)", "CBS Sports / RotoWire (Nov 30)", "ESPN transactions (Nov 30)", "USA TODAY (Yahoo, Dec 1)", "atlantafalcons.com (Nov 30)",
    "NBC Sports (Dec 1)", "Pride of Detroit (Yahoo, Nov 30)", "Lions Wire (Yahoo, Dec 1)", "Heavy (Yahoo, Dec 1)", "ESPN roster API (Dec 1)",
    "AP (ABC News, Nov 29)", "ESPN recap (Nov 29)", "atlantafalcons.com game breakdown (Nov 29)", "AP (WJCL, Nov 29-30)", "Heavy (Nov 30)",
    "ClutchPoints (Yahoo, Nov 30)", "Pro Football Network (Yahoo, Nov 30)", "RotoWire (Nov 29)", "CBS Sports / RotoWire (Nov 29)", "FOX 9 (Nov 29)",
    "FanSided (Yahoo, Nov 30)", "Standings Today (Nov 29)", "Dimers (Nov 29)", "buccaneers.com (Nov 30)", "ESPN roster API (Nov 30)",
    "atlantafalcons.com (Nov 28)", "Pro Football Rumors (Nov 28)", "NBC Sports / PFT (Nov 28)", "Falcons Wire (Yahoo, Nov 28)", "Atlanta Falcons On SI (Nov 28)",
    "NFL Trade Rumors (Nov 28)", "Heavy (Nov 28)", "TeamRankings (Nov 29)", "ESPN roster API (Nov 29)",
    "atlantafalcons.com (Nov 27)", "Falcons Wire (Yahoo, Nov 27)", "AJC (Nov 27)", "Atlanta Falcons On SI (Nov 27)", "SB Nation / The Falcoholic (Yahoo, Nov 27)",
    "Vikings.com (Nov 27)", "AtoZ Sports (Yahoo, Nov 27)", "SB Nation / Daily Norseman (Yahoo, Nov 27)", "Vikings Territory (Yahoo, Nov 27)", "Dimers (Nov 27)",
    "atlantafalcons.com (Nov 26)", "Falcons Wire (Yahoo, Nov 26)", "Atlanta Falcons On SI (Yahoo, Nov 26)", "Atlanta Falcons On SI (Nov 26)", "Vikings.com (Nov 26)",
    "AtoZ Sports (Yahoo, Nov 26)", "SB Nation / Daily Norseman (Yahoo, Nov 27)", "RotoWire (Nov 26)", "CBS Sports / RotoWire (Nov 26)", "FOX 9 (Nov 25)", "ESPN roster API (Nov 27)",
    "atlantafalcons.com (Nov 25)", "Vikings.com (Nov 25)", "CBS Sports / RotoWire (Nov 25)", "Falcons Wire (Yahoo, Nov 25)", "Atlanta Falcons On SI (Nov 25)",
    "BringMeTheSports (Yahoo, Nov 25)", "Atlanta Falcons On SI (Yahoo, Nov 25)", "NBC Sports / PFT (Nov 25)", "A to Z Sports (Nov 25)", "ESPN roster API (Nov 26)",
    "Atlanta Falcons On SI (Yahoo, Nov 24)", "DraftKings Network (Nov 24)", "Falcons Wire (Yahoo, Nov 24)", "SI Betting (Nov 24)", "Athlon Sports (Yahoo, Nov 24)",
    "NBC Sports / Rotoworld (Yahoo, Nov 24)", "ESPN roster API (Nov 25)",
    "NBC Sports / PFT (Yahoo, Nov 23)", "Falcons Wire (Yahoo, Nov 23)", "Saturday Down South (Nov 23)", "Steelers Now (Yahoo, Nov 23)", "Athlon Sports (Nov 23)",
    "Heavy (Yahoo, Nov 23)", "Heavy (Nov 23)", "RotoWire (Nov 23)", "NBC Sports (Nov 23)", "SB Nation (Yahoo, Nov 21)", "TeamRankings (Nov 24)", "ESPN roster API (Nov 24)",
    "AP (FOX Sports, Nov 23)", "AP (CBS San Francisco, Nov 22)", "49ers Webzone (Nov 22)", "FOX Sports odds (Nov 22)", "Pro Football Network (Yahoo, Nov 22)",
    "Atlanta Falcons On SI (Yahoo, Nov 22)", "Athlon Sports / Locked On Falcons (Nov 21-22)", "BloggingDirty (Nov 18)", "ESPN roster API (Nov 23)",
    "TeamRankings (Nov 22)", "Roundtable (Yahoo, Nov 21)", "AP (Yahoo, Nov 19)", "SI Betting (Nov 18)", "ESPN roster API (Nov 22)",
    "AJC (Nov 21)", "AJC Dirty Birds Dispatch (Nov 21)", "Athlon Sports (Yahoo, Nov 21)", "Vikings.com (Nov 20)", "BettorEdge (Nov 21)", "ESPN roster API (Nov 21)",
    "ClutchPoints (Nov 18)", "Athlon Sports / Locked On Falcons (Nov 19)", "Athlon Sports (Yahoo, Nov 20)", "Yahoo Sports / BringMeTheSports (Nov 17)", "Covers (Nov 18)", "AJC (Nov 16)", "ESPN roster API (Nov 20)",
    "Pro Football Network (Nov 19)", "Roundtable (Nov 18)", "Athlon Sports (Yahoo, Nov 18)", "Falcons Wire (Yahoo, Nov 18)", "Vikings.com (Nov 16-18)",
    "ESPN (TSN, Nov 16)", "NBC Chicago (Nov 16)", "AJC (Nov 16)", "atlantafalcons.com (Nov 17)", "ESPN roster API (Nov 19)",
    "NFL.com / The Athletic (Nov 17)", "AJC (Nov 16-17)", "Falcons Wire (Yahoo, Nov 17)", "atlantafalcons.com (Nov 17)", "The Big Lead (Yahoo, Nov 17)",
    "AP (Atlanta News First, Nov 16)", "ESPN (Nov 16)", "NBC Sports (Nov 16)", "AJC (Nov 15-16)", "ClutchPoints (Yahoo, Nov 17)", "atlantafalcons.com transactions (Nov 17)",
    "ESPN (Nov 15)", "AP (WYFF, Nov 15-16)", "NBC Sports / PFT (Nov 15)", "Kansas City Star (Yahoo, Nov 15)", "AP (Chattanooga Times Free Press, Nov 15)", "Atlanta Falcons On SI (Nov 15)",
    "ClutchPoints (Yahoo, Nov 15-16)", "Falcons Wire (Yahoo, Nov 15)", "Heavy (Yahoo, Nov 15-16)", "neworleanssaints.com (Nov 15)", "buccaneers.com standings (Nov 16)", "ESPN roster API (Nov 16)",
    "atlantafalcons.com (Nov 14)", "ESPN (Nov 14)", "Heavy (Nov 14)", "Heavy (Yahoo, Nov 14)", "chiefs.com (Nov 13)", "FanDuel Research (Nov 10)", "SI Betting (Nov 9)",
    "atlantafalcons.com (Nov 13)", "AP (Atlanta News First / Yahoo, Nov 13)", "CBS Sports / RotoWire (Nov 13)", "Athlon Sports (Nov 13)", "ESPN (Nov 13)", "Heavy (Yahoo, Nov 12)",
    "atlantafalcons.com (Nov 12)", "Falcons Wire (Yahoo, Nov 12)", "AJC (Nov 12)", "Arrowhead Pride (Yahoo, Nov 12)", "Athlon Sports (Nov 12)", "A to Z Sports (Nov 12)", "SI Betting (Nov 10)",
    "atlantafalcons.com (Nov 11)", "Falcons Wire (Yahoo, Nov 11)", "AP (Yahoo, Nov 11)", "Kansas City Star (Yahoo, Nov 11)", "chiefs.com (Nov 11)", "NBC Sports (Nov 11)", "CBS Sports (Nov 11)", "NFL Draft Diamonds transactions (Nov 11)", "ESPN roster API (Nov 12)",
    "ESPN (Nov 10)", "NBC Sports / PFT (Nov 10)", "Pro Football Rumors (Nov 10)", "baltimoreravens.com (Nov 10)", "Falcons Wire (Yahoo, Nov 10)", "AJC (Nov 10)",
    "Bleacher Report deadline grades (Nov 9-10)", "atlantafalcons.com transactions (Nov 10)", "Field Level Media (Nov 9)", "FantasyFootballers / Chiefs.com (Nov 9)", "Heavy (Nov 8)", "Wikipedia (Jake Moody, Delarrin Turner-Yell)", "ESPN roster API (Nov 11)",
    "atlantafalcons.com (Nov 9)", "jaguars.com (Nov 9)", "NFL.com (Nov 9)", "CBS Sports / CBS News Atlanta (Nov 9)", "Falcons Wire (Yahoo, Nov 9)", "Atlanta Falcons On SI (Nov 9)",
    "NBC Sports / PFT (Nov 9)", "Jaguars On SI (Nov 9)", "Yahoo Sports (Nov 9)", "Lindy's Sports (Yahoo, Nov 9)", "Heavy (Nov 9)", "ESPN roster API (Nov 10)",
    "AP (ESPN, Nov 8)", "Bengals.com (Nov 8)", "Yahoo Sports / dpa (Nov 8)", "NFL.com / The Athletic (Nov 8)", "Falcons Wire (Yahoo, Nov 8)", "Atlanta Falcons On SI (Yahoo, Nov 8)",
    "ClutchPoints (Yahoo, Nov 9)", "NFL.com Week 9 What We Learned (Nov 8)", "SI playoff picture (Nov 8)", "Bleacher Report standings (Nov 8)", "FOX Sports odds (Nov 8)", "Covers (Nov 8)", "ESPN roster API (Nov 9)",
    "atlantafalcons.com (Nov 7)", "NFL Trade Rumors (Nov 7)", "Atlanta Falcons On SI (Yahoo, Nov 7)", "Falcons Wire (Yahoo, Nov 7)", "NBC Sports / PFT (Nov 7)", "CBS Sports (Nov 7)",
    "atlantafalcons.com (Nov 6)", "AP (Atlanta News First / Yahoo, Nov 6)", "ClutchPoints (Yahoo, Nov 6)", "Falcons Wire (Yahoo, Nov 5-6)", "A to Z Sports (Nov 6)", "DAZN (Nov 4)", "WKRC Local 12 (Nov 7)", "WagerTalk (Nov 5)", "ESPN roster API (Nov 7)",
    "bengals.com (Nov 5)", "Cincinnati Enquirer (Yahoo, Nov 5)", "Falcons Wire (Yahoo, Nov 3)", "NFL Trade Rumors (Nov 3)", "ESPN (Nov 5)", "AP (Yahoo, Nov 5)", "Action Network",
    "Atlanta Falcons Official", "ESPN", "NFL.com", "NFL Network",
    "AP (Washington Times)", "NBC Sports / Pro Football Talk", "Pro Football Rumors", "The Falcoholic",
    "SI Falcons", "AJC", "Bleacher Report", "ClutchPoints", "Heavy.com",
    "Yahoo Sports", "CBS Sports", "Washington Post", "BloggingDirty",
    "Audacy 92.9 The Game", "Yardbarker", "Over The Cap", "Spotrac",
    "Bengals.com", "FantasyPros", "Atlanta News First", "The Athletic", "Roundtable",
    "Falcons Wire", "CBS News Atlanta", "Sharp Football Analysis",
    "Sportsnaut", "The Big Lead", "The Athletic", "Mile High Report",
    "Steelers Depot", "Behind the Steel Curtain",
    "FOX Sports", "steelers.com", "BVM Sports", "FBSchedules",
    "Pro Football Network", "StatMuse", "packers.com", "PFF", "New Orleans Saints Official", "Covers.com",
    "Louisiana Sports", "VegasOdds", "Crescent City Sports", "AP (ABC News)",
    "National Football Post", "SI Betting", "NFL.com News Roundup", "Audacy WWL", "BetMGM",
    "Newsweek", "FOX Sports (AP preview)", "Gameday Atlanta (Yahoo Sports)",
    "buccaneers.com", "Covers", "AP (TSN)", "Atlanta News First", "Pro Football Network", "SI Betting",
    "SI Ravens", "Yahoo Sports (Ravens)", "CBS Sports (Ravens)",
    "baltimoreravens.com", "Baltimore Positive (WNST)", "Newsweek (Ravens)", "SI Falcons (Oct 7)", "EssentiallySports",
    "SportsTalkATL", "SI Betting (Oct 8)", "KMJ / AP preview",
    "AJC (Oct 9)", "Athlon Sports (Yahoo)", "NBC Washington", "SI Ravens (Oct 9)", "Audacy 92.9 The Game (Oct 9)",
    "atlantafalcons.com (Oct 10)", "Falcons Wire (Yahoo, Oct 10)", "RotoWire", "NFL.com News Roundup (Oct 10)", "Covers.com (Oct 10)", "NFL.com / The Athletic (Oct 9)",
    "CBS Sports (Oct 11-12)", "NBC Sports / PFT (Oct 11)", "Bleacher Report (Oct 11)", "AJC (Oct 11)", "NFL.com (Oct 12)",
    "Falcons Wire (Yahoo, Oct 12)", "Heavy.com (Oct 12)", "A to Z Sports (Oct 12)", "Yahoo Sports instant analysis (Oct 12)",
    "panthers.com (Oct 7)", "neworleanssaints.com (Oct 11)", "buccaneers.com (Oct 8)",
    "AJC (Oct 12)", "NBC Sports / PFT (Oct 12)", "Field Level Media (Oct 12)", "Heavy.com (Oct 12, The Athletic report)",
    "theScore (Oct 12)", "atlantafalcons.com (Oct 12)", "SI Betting (Oct 12)", "ABC7 Chicago (Oct 11)",
    "NBC Sports (Oct 12)", "Heavy.com (Oct 12-13)", "Falcons Wire (Yahoo, Oct 13)", "SI Betting (Oct 13)",
    "atlantafalcons.com (Oct 14)", "AJC (Oct 14)", "CBS Sports (Oct 14)", "NBC Sports / PFT (Oct 14)", "Yahoo Sports (Oct 14)",
    "CBS News Atlanta (Oct 14)", "Falcons Wire (Yahoo, Oct 14)", "SI Bears On SI (Oct 14)", "SI Betting (Oct 14)",
    "atlantafalcons.com (Oct 15)", "Falcons Wire (Yahoo, Oct 15)", "On Tap Sports Net (Oct 15)", "Chicago Sun-Times (Oct 15)", "Heavy.com (Oct 15)",
    "atlantafalcons.com (Oct 16)", "AJC (Oct 16)", "Falcons Wire (Yahoo, Oct 16)", "National Football Post (Oct 16)", "NBC Sports / PFT (Oct 16)", "Chicago Sun-Times (Oct 16)", "Shaw Local (Oct 16)", "SI Bears On SI (Oct 16)", "SI Betting (Oct 15)", "FanDuel Research (Oct 16)", "Bleacher Nation (Oct 16)",
    "atlantafalcons.com (Oct 17)", "Falcons Wire (Yahoo, Oct 17)", "Pro Football Rumors (Oct 17)", "NFL.com News Roundup (Oct 17)", "NFL.com / NFL Network (Oct 17)", "NBC Sports / PFT (Oct 17)", "NBC Chicago (Oct 17)", "Bleacher Report (Oct 17)", "chicagobears.com (Oct 17)", "Bettors Insider (Oct 17)",
    "atlantafalcons.com (Oct 18)", "FootballDB box score (Oct 18)", "NFL.com (Oct 18)", "AJC (Oct 18)", "Falcons Wire (Yahoo, Oct 18)", "Heavy.com (Oct 18)", "SI Falcons On SI (Oct 19)", "Saturday Down South (Oct 18)", "Yardbarker / AP (Oct 19)", "Panthers Wire (Yahoo, Oct 18)", "Bleacher Nation (Oct 18)", "Chicago Sun-Times (Oct 18)", "FOX Sports (Oct 19)",
    "atlantafalcons.com (Oct 19)", "AP (ABC News, Oct 19)", "WABE / AP (Oct 19)", "CBS Sports (Oct 19)", "Yahoo Sports (Oct 19)", "AP (ABC News, Oct 20)", "NBC Bay Area (Oct 20)", "FOX Sports odds (Oct 19)",
    "atlantafalcons.com (Oct 20)", "Falcons Wire (Yahoo, Oct 20)", "Pro Football Rumors (Oct 20)", "Heavy.com (Oct 20)", "49ers Webzone (Oct 20)",
    "atlantafalcons.com (Oct 21)", "NBC Sports / PFT (Oct 21)", "49ers Webzone (Oct 21)", "Falcons Wire (Yahoo, Oct 21)", "KNBR / The Sports Leader (Oct 21)", "Athlon Sports (Oct 21)", "DeFi Rate (Oct 21)",
    "49ers Webzone (Oct 22)", "Falcons Wire (Yahoo, Oct 22)", "Atlanta Falcons On SI (Yahoo, Oct 22)", "AP (FOX Sports, Oct 22)", "Heavy.com (Oct 22)", "Stadium Rant (Yardbarker, Oct 22)", "SI Betting (Oct 20)",
    "atlantafalcons.com (Oct 23)", "Falcons Wire (Yahoo, Oct 23)", "Atlanta Falcons On SI (Oct 23)", "49ers Webzone (Oct 23)", "NBC Sports Bay Area (Oct 23)", "ESPN (Oct 23)", "AP (The Sumter Item, Oct 24)",
    "atlantafalcons.com (Oct 24)", "NBC Sports / PFT (Oct 24)", "Yardbarker (Oct 24)", "ESPN (Oct 22)", "Wikipedia (Drake Jackson)",
    "atlantafalcons.com (Oct 25)", "Atlanta News First / AP (Oct 25)", "Yahoo Sports / AP (Oct 25)", "NFL.com (Oct 25)", "Falcons Wire (Yahoo, Oct 25)",
    "Yardbarker (Oct 25)", "CBS Sports (Oct 25)", "NBC Sports / PFT (Oct 25)", "Athlon Sports (Oct 25)", "Pewter Report (Oct 25)",
    "buccaneers.com (Oct 25)", "FOX Sports odds (Oct 26)", "GetMoreSports (Oct 25)",
    "Falcons Wire (Yahoo, Oct 26)", "Pro Football Rumors (Oct 26)", "Heavy (Yahoo, Oct 26)", "Wikipedia (E. J. Jenkins)",
    "Athlon Sports / ESPN (Oct 26)", "VegasInsider (Oct 27)", "Dimers (Oct 26)", "FOX Sports power rankings (Oct 26-27)",
    "ClutchPoints (Yahoo, Oct 25-26)", "atlantafalcons.com roster (Oct 27)",
    "atlantafalcons.com (Oct 27)", "buccaneers.com (Oct 27)", "SI Betting (Oct 27)", "Bucs Report (Oct 27)",
    "buccaneers.com (Oct 28)", "Falcons Wire (Yahoo, Oct 28)", "Field Level Media (Oct 28)", "Buccaneers On SI (Oct 28)", "atlantafalcons.com (Oct 28)",
    "atlantafalcons.com (Oct 29)", "buccaneers.com (Oct 29)", "The Falcoholic (Yahoo, Oct 29)", "AP (iNFOnews, Oct 29)",
    "Roundtable (Yahoo, Oct 29)", "FanDuel Research (Oct 27)",
    "atlantafalcons.com (Oct 30)", "buccaneers.com (Oct 30)", "Atlanta Falcons On SI (Oct 30)", "Athlon Sports (Oct 30)", "buccaneers.com preview (Oct 29)", "AP (CBS Sports, Oct 29)",
    "atlantafalcons.com (Oct 31)", "Falcons Wire (Yahoo, Oct 31)", "CBS Sports / RotoWire (Oct 31)", "RotoWire (Oct 31)",
    "AP (ESPN, Nov 1)", "buccaneers.com (Nov 1)", "NFL.com / The Athletic (Nov 1)", "atlantafalcons.com (Nov 1)", "Heavy (Yahoo, Nov 1)", "Atlanta Falcons On SI (Nov 1)", "Panthers Wire (Yahoo, Nov 1)", "Cincy Jungle (Yahoo, Nov 1)", "CBS Sports (Nov 1)", "AP (Washington Times, Nov 1)", "ESPN roster API (Nov 2)",
    "AJC (Nov 2)", "AP (Yahoo Sports, Nov 2)", "NBC Sports / PFT (Yahoo, Nov 2)", "ESPN (Nov 2)", "Atlanta Falcons On SI (Nov 2)", "ClutchPoints (Nov 2)", "SI Betting (Nov 2)", "ESPN Betting (Nov 2)", "Roundtable (Yahoo, Nov 2)", "Gameday Atlanta (Yahoo, Nov 3)", "atlantafalcons.com roster (Nov 3)",
    "atlantafalcons.com (Nov 3-4)", "AP (Atlanta News First, Nov 4)", "AP (ClickOrlando, Nov 4)", "AP (FOX Sports, Nov 4)", "Atlanta Falcons On SI (Nov 4-5)",
    "Cincinnati Enquirer (Yahoo, Nov 4)", "A to Z Sports (Nov 4)", "FOX19 (Nov 5)", "Action Network (Nov 5)", "atlantafalcons.com roster (Nov 5)", "ESPN roster API (Nov 5)",
  ],
  topics: [
    {
      title: "Bijan and London cleared for the Saints",
      detail: "Friday (Jan 1): Bijan Robinson (knee) and Drake London (concussion) were full participants and carry no game designation on the final Week 17 report, so both are set to play Sunday (Falcons Wire via Yahoo). C.J. Henderson (ankle) was also full with no designation.",
      category: "injuries",
      sourceUrl: "https://sports.yahoo.com/nfl/articles/falcons-saints-final-week-17-184123072.html",
      sourceLabel: "Falcons Wire (Yahoo)",
    },
    {
      title: "Harrison out; Dexter and Levin questionable",
      detail: "Friday (Jan 1): DL Zach Harrison (knee) was ruled out, and DT Gervon Dexter (knee/quad) and C Corey Levin (ankle) were limited and listed questionable. Falcons Wire says LaCale London and Maason Smith would carry the interior load without Dexter, and Kyle Hinton would step in for Levin (Falcons Wire via Yahoo).",
      category: "injuries",
      sourceUrl: "https://sports.yahoo.com/nfl/articles/falcons-saints-final-week-17-184123072.html",
      sourceLabel: "Falcons Wire (Yahoo)",
    },
    {
      title: "Za'Darius Smith: 'I did not get beat up'",
      detail: "Thursday (Dec 31), Smith confirmed the fight with James Pearce Jr. but disputed reports about his injuries (NBC Sports / PFT). Friday (Jan 1) he was a full participant (knee) and carries no game designation for Sunday (Falcons Wire via Yahoo).",
      category: "injuries",
      sourceUrl: "https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/zadarius-smith-confirms-fight-with-james-pearce-but-i-did-not-get-beat-up",
      sourceLabel: "NBC Sports / PFT",
    },
    {
      title: "Stefanski 'comfortable' with the Pearce decision",
      detail: "Friday (Jan 1), in his first news conference since the release, Stefanski declined specifics on the fight: 'Obviously, I feel really comfortable with our decision in this instance, and I'll leave it at that.' He added, 'I wish James well and we're moving on' (AJC).",
      category: "coaching",
      sourceUrl: "https://www.ajc.com/sports/2027/01/falcons-coach-stefanski-said-smith-pearce-fight/",
      sourceLabel: "AJC",
    },
    {
      title: "Saints list only Estime as questionable",
      detail: "Friday (Jan 1): RB Audric Estime is the only New Orleans player with a game designation for Sunday, listed questionable on the Saints' final Week 17 report (Saints Wire via Yahoo). He missed Wednesday and Thursday with an illness (neworleanssaints.com).",
      category: "games",
      sourceUrl: "https://sports.yahoo.com/nfl/articles/just-one-saints-player-questionable-212804052.html",
      sourceLabel: "Saints Wire (Yahoo)",
    },
    {
      title: "Falcons release James Pearce Jr.",
      detail: "Thursday (Dec 31): Atlanta released the 2025 first-round pick a day after holding him out of practice for discipline (atlantafalcons.com). Per ESPN's Adam Schefter and NFL Network's Ian Rapoport, Pearce got into two fights with teammate Za'Darius Smith at the facility, first on the field and then in the locker room (ESPN).",
      category: "general",
      sourceUrl: "https://www.espn.com/nfl/story/_/id/50930690/sources-falcons-release-pearce-fights-teammate",
      sourceLabel: "ESPN",
    },
    {
      title: "Stefanski: 'There's a standard'",
      detail: "Thursday (Dec 31), on 92.9 The Game before the release was reported: 'There's a standard that we have. When the standard is not met, there are consequences. No, he will not play' (ESPN).",
      category: "coaching",
      sourceUrl: "https://www.espn.com/nfl/story/_/id/50930690/sources-falcons-release-pearce-fights-teammate",
      sourceLabel: "ESPN",
    },
    {
      title: "What the release costs",
      detail: "Thursday (Dec 31): Spotrac's Michael Ginnitti said Pearce has a little over $5.5M left on his rookie deal through 2028, and that his suspension plus additional violations should remove the Falcons' financial obligations; Atlanta may also try to recoup $4.5M of signing bonus (Atlanta Falcons On SI via Yahoo). No dead-money figure has been published.",
      category: "contracts",
      sourceUrl: "https://sports.yahoo.com/nfl/articles/falcons-could-catch-financial-break-234543223.html",
      sourceLabel: "Atlanta Falcons On SI (Yahoo)",
    },
    {
      title: "Saints put Shough on IR; Rattler finishes the year",
      detail: "New Orleans placed QB Tyler Shough (right shoulder) on injured reserve, and Spencer Rattler will start the final two games after back-to-back wins (Falcons Wire via Yahoo, Dec 30). On Thursday the Saints held out RB Audric Estime (illness) again (neworleanssaints.com).",
      category: "games",
      sourceUrl: "https://sports.yahoo.com/nfl/articles/saints-place-quarterback-ir-ahead-001951608.html",
      sourceLabel: "Falcons Wire (Yahoo)",
    },
    {
      title: "Jones signed to the 53; Bowman to IR",
      detail: "Wednesday (Dec 30): Atlanta signed Daniel Jones to the 53-man roster from the practice squad after he used all three elevations (NBC Sports / PFT). He is expected to start Sunday vs. New Orleans (atlantafalcons.com). CB Billy Bowman Jr. (hamstring) went to injured reserve Tuesday to open the spot.",
      category: "contracts",
      sourceUrl: "https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/falcons-sign-daniel-jones-to-53-man-roster",
      sourceLabel: "NBC Sports / PFT",
    },
    {
      title: "Buccaneers 26, Falcons 9",
      detail: "Sunday (Dec 27): Tampa Bay scored on each of its first five full possessions and beat Atlanta 26-9 at Mercedes-Benz Stadium (atlantafalcons.com). Jones went 20 of 31 for 196 yards and an interception in his debut, and Jake Moody hit a franchise-record 64-yard field goal. Atlanta falls to 4-11, last in the NFC South.",
      category: "games",
      sourceUrl: "https://www.atlantafalcons.com/news/game-breakdown-what-happened-falcons-buccaneers-score-takeaways",
      sourceLabel: "atlantafalcons.com",
    },
    {
      title: "Week 17: Saints at home, Saints -2.5",
      detail: "New Orleans visits Mercedes-Benz Stadium on Sunday, Jan 3 at 1 PM ET, Atlanta's final home game of the season (atlantafalcons.com). Line: Saints -2.5 with a 44.5 total; bet365 moneyline NO -160 / ATL +135 (Dimers, Dec 27). Atlanta won the first meeting 45-24 on Oct 5.",
      category: "games",
      sourceUrl: "https://www.dimers.com/nfl/predictions/2026_17_atl_no",
      sourceLabel: "Dimers",
    },
  ],
};

export const INTERVIEWS = {
  generatedAt: "2027-01-02T09:50:00Z",
  windowLabel: "Saints Week · Dec 28 → Jan 3",
  sessions: [
    {
      id: "stefanski-2027-01-01",
      speaker: "Kevin Stefanski",
      role: "Head Coach",
      date: "2027-01-01",
      venue: "IBM Performance Field · Flowery Branch",
      session: "Week 17 vs. New Orleans · Friday Press Conference",
      sourceUrl: "https://www.ajc.com/sports/2027/01/falcons-coach-stefanski-said-smith-pearce-fight/",
      summary: "In his first news conference since James Pearce Jr. was released after fighting Za'Darius Smith, Stefanski repeatedly declined to discuss specifics, framed the move as a team decision made with president of football Matt Ryan and GM Ian Cunningham, and said the club is moving on. Quotes via the AJC transcript.",
      pullQuote: "I wish James well and we’re moving on.",
      bullets: [
        "On the decision: 'Obviously, I feel really comfortable with our decision in this instance, and I'll leave it at that'",
        "On how it was made: 'We don't come to these decisions lightly'",
        "On expectations for players: 'we've been very clear to all of our players what's expected of them'",
        "On any discipline for Smith, he would 'keep that internal' and did not address the fight's details (AJC)",
      ],
      topics: ["saints-week", "week-17", "pearce", "zadarius-smith", "discipline"],
    },
    {
      id: "stefanski-2026-12-31",
      speaker: "Kevin Stefanski",
      role: "Head Coach",
      date: "2026-12-31",
      venue: "92.9 The Game · Radio Interview",
      session: "Week 17 vs. New Orleans · Thursday Radio Appearance",
      sourceUrl: "https://www.espn.com/nfl/story/_/id/50930690/sources-falcons-release-pearce-fights-teammate",
      summary: "A day after the team declined to make him available on James Pearce Jr.'s discipline, Stefanski addressed it on Atlanta sports radio, saying Pearce would not play Sunday. Pearce was released the same day after two fights with Za'Darius Smith, per ESPN. Quotes via ESPN.",
      pullQuote: "There's a standard that we have.",
      bullets: [
        "On the discipline: 'When the standard is not met, there are consequences'",
        "On Pearce and Sunday's game vs. New Orleans: 'No, he will not play'",
        "ESPN (Schefter) reported two fights with Smith at the facility, one on the field and one in the locker room; Smith is questionable for Sunday, per sources",
        "The Falcons released Pearce later Thursday (atlantafalcons.com)",
      ],
      topics: ["saints-week", "week-17", "pearce", "zadarius-smith", "discipline"],
    },
    {
      id: "stefanski-2026-12-28",
      speaker: "Kevin Stefanski",
      role: "Head Coach",
      date: "2026-12-28",
      venue: "IBM Performance Field · Flowery Branch",
      session: "Week 17 vs. New Orleans · Monday Press Conference",
      sourceUrl: "https://sports.yahoo.com/nfl/articles/falcons-head-coach-daniel-jones-185025955.html",
      summary: "The day after the 26-9 loss to Tampa Bay, Stefanski graded Daniel Jones' first start as promising but unfinished, kept Bijan Robinson and Drake London day to day, and would not look past this week at quarterback. Quotes via Falcons Wire (Yahoo).",
      pullQuote: "Obviously, I thought some high-level throws. Plenty to clean up.",
      bullets: [
        "On Jones' tape: 'I think there's some really good stuff on there'",
        "Said some of Jones' footwork can be cleaned up in his first game with the group, and 'In the pass game, certainly there's things that I know we're already getting corrected'",
        "Bijan Robinson and Drake London: 'I still call those guys day to day,' with a better update promised Wednesday",
        "Asked whether Jones starts both remaining games: 'I'll focus on this week'",
      ],
      topics: ["saints-week", "week-17", "daniel-jones", "bijan", "drake-london", "injury-update"],
    },
    {
      id: "stefanski-2026-12-27",
      speaker: "Kevin Stefanski",
      role: "Head Coach",
      date: "2026-12-27",
      venue: "Mercedes-Benz Stadium · Atlanta",
      session: "Week 16 vs. Tampa Bay · Postgame",
      sourceUrl: "https://sports.yahoo.com/nfl/articles/kevin-stefanski-comments-falcons-26-213903370.html",
      summary: "After the 26-9 loss to Tampa Bay, Stefanski defended Daniel Jones' debut, put the blame on the run game, third downs and self-inflicted setbacks, and confirmed the plan is for Jones to start against New Orleans. Quotes via Falcons Wire (Yahoo) and atlantafalcons.com.",
      pullQuote: "I thought he performed well and operated well.",
      bullets: [
        "On the run game: 'We have to run the ball better - and more - and then that's friendly to a quarterback'; Atlanta ran 10 times for 33 yards (Falcons Wire)",
        "On possession: 'Obviously, it's difficult to win if you don't possess the ball,' citing third downs on both sides",
        "Said 'self-inflicted wounds' left Jones and the offense in hard down-and-distance situations",
        "Confirmed the plan is to play Jones in the next game, vs. New Orleans; he must be signed to the 53-man roster this week (atlantafalcons.com)",
      ],
      topics: ["buccaneers", "week-16", "postgame", "daniel-jones", "run-game", "third-down"],
    },
    {
      id: "jones-2026-12-27",
      speaker: "Daniel Jones",
      role: "Quarterback",
      date: "2026-12-27",
      venue: "Mercedes-Benz Stadium · Atlanta",
      session: "Week 16 vs. Tampa Bay · Postgame",
      sourceUrl: "https://www.atlantafalcons.com/news/daniel-jones-to-start-final-two-games-2026-season",
      summary: "After his first Falcons start, a 26-9 loss in which he went 20 of 31 for 196 yards and an interception, Jones was blunt about the result and pointed to the film. Quotes via atlantafalcons.com.",
      pullQuote: "Obviously, it was not good enough.",
      bullets: [
        "Went 20 of 31 for 196 yards, no touchdowns and a fourth-quarter interception (atlantafalcons.com game breakdown)",
        "Played without Bijan Robinson (knee) and Drake London (concussion)",
        "On the week ahead: 'I am looking forward to watching the film and getting back to work this week'",
        "Expected to start against New Orleans but must first be signed to the 53, having used all three elevations (atlantafalcons.com)",
      ],
      topics: ["buccaneers", "week-16", "postgame", "daniel-jones", "debut"],
    },
    {
      id: "jones-2026-12-23",
      speaker: "Daniel Jones",
      role: "Quarterback",
      date: "2026-12-23",
      venue: "IBM Performance Field · Flowery Branch",
      session: "Week 16 vs. Tampa Bay · Wednesday Media Availability",
      sourceUrl: "https://www.espn.com/nfl/story/_/id/50869082/daniel-jones-takes-falcons-qb1-eye-future",
      summary: "In his first availability since being named the Week 16 starter, Jones kept the focus on Sunday against Tampa Bay, explained why he picked Atlanta over a Seattle offer, and said he does not know yet what 2027 holds. Quotes via ESPN's Marc Raimondi.",
      pullQuote: "I decided to come here because I wanted to be here.",
      bullets: [
        "On this week: 'First and foremost, I want to play well this weekend and win the game and put the team in a position to win'",
        "Seattle called his agent about signing him off Atlanta's practice squad; he turned it down (ESPN)",
        "On the future: 'As far as the future and what it looks like going forward, I'm not entirely sure yet'",
        "On the past month: 'I think a lot's changed for me in a month and a lot could change certainly in a few months going forward'",
        "He has no contract for next season (ESPN)",
      ],
      topics: ["buccaneers-week", "week-16", "daniel-jones", "qb-change", "2027"],
    },
  ],
};
