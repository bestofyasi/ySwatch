# Brief: blood stock desk

**Product.** Tidewell, stock software for a regional blood bank that supplies seven hospitals.

**User.** The duty coordinator. One person per shift, at a desk with a 1440 px monitor, sometimes checking from a phone in a corridor. They open this screen about thirty times a shift.

**Job.** Decide what to move, and where, before anything runs short or expires.

**Content.** All of this is sample data. Use it as given.

Red cell stock at the central bank, in units. "Floor" is the level that must not be crossed.

| Group | In stock | Floor | Expiring within 72 h | Used per day (7 day average) |
| --- | --- | --- | --- | --- |
| O− | 31 | 40 | 6 | 14 |
| O+ | 212 | 120 | 18 | 41 |
| A− | 44 | 30 | 3 | 8 |
| A+ | 187 | 110 | 22 | 36 |
| B− | 12 | 12 | 0 | 3 |
| B+ | 58 | 35 | 9 | 10 |
| AB− | 7 | 5 | 2 | 1 |
| AB+ | 26 | 10 | 11 | 2 |

Open requests:

- 14:05, St Brannoc's Hospital, 8 units O−, urgent, theatre 3, needed by 15:00
- 13:40, Marlow Vale General, 12 units A+, routine, needed by 18:00
- 13:12, Queen Adelaide Children's and Maternity Hospital, 4 units O−, urgent, needed by 15:30
- 12:55, Fenwick Cottage Hospital, 2 units B−, routine, needed tomorrow 08:00
- 11:30, Pell Harbour Infirmary, 20 units O+, routine, needed by 20:00

Deliveries in: 24 units O− from the national bank, due 16:30. 60 mixed units from the Thornbury donor session, due 19:15.

Current time on screen: 14:12, Tuesday.

**Actions.** Allocate units to a request. Decline or substitute with a reason. Ask the national bank for more.

**States.** Default, `?state=empty` (no open requests), `?state=error` (stock feed lost since 13:58, last known figures still available).

**Constraints.** No brand exists beyond the name. No photographs available.
