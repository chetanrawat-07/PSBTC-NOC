# Blood Centre NOC Portal — clickable prototype

Static, clickable prototype of the NOC workflow for private / charitable blood centres in Punjab
(based on Letter PSBTC/2026/141, Annexure-I criteria, Annexure-II two-tier scrutiny, and the
Digital Workflow Requirement Note). All names, files and numbers are fictitious demo data.

## Run
Open `index.html` in Chrome/Edge (no build, no server). Or: `python3 -m http.server` in this folder → http://localhost:8000.
Any user ID / password works; any 6-digit OTP works. "Reset demo data" on the login page restores the seed.
The **Demo: switch login** dropdown in the top bar changes role without logging out.

## Logins (roles)
| Login | Who |
|---|---|
| Blood Centre 1 — Sunrise Multispeciality | Private hospital, Ludhiana · 2 older NOCs (one red, one light red) · **no application until you apply** |
| Blood Centre 2 — Ludhiana Lifecare | Private hospital, Ludhiana · older NOC expiring 31 Jul 2027 (light red) · **no application until you apply** |
| Blood Centre 3 — Sarbat Sehat Charitable | Charitable hospital, Khanna · new blood centre, no NOC yet · **no application until you apply** |
| District Committee — Chair | Civil Surgeon, Ludhiana (Tier-I) |
| District Committee — Nodal Officer | DACO/BTS member |
| District Committee — Drugs Inspector | District Drugs Inspector member |
| PSBTC NOC Cell | HQ intake, agenda, NOC draft, MIS |
| State Committee — Chair | Spl. Secretary H&FW-cum-Director PSBTC (Tier-II, e-sign) |
| State Committee — Member | Expert member views on agenda |
| Hon'ble Health Minister | Final approval / return |
| Senior officials (oversight) | Read-only dashboards, MIS, delays |
| Drugs Control / CDSCO | Receives issued NOCs |
| System Admin | Users, committees, SLA & rules |

On the sign-in page, under **Blood Centre**, pick one of the three centres. **A blood centre sees progress and approval status only for applications it has submitted itself.** Until it applies, its dashboard says *"You have not applied yet"*. The sample files in the officers' queues (0042, 0039, 0045, …) belong to other blood centres that have no demo login. Each blood centre sees only its own applications, NOCs and notifications, and its **Apply for NOC** form is pre-filled with its own details. In the portal, use the top-bar **Demo: switch login** list to move between them.

## Walk a new application yourself, step by step
1. Sign in as **Blood Centre** → **Apply for NOC** → choose Renewal → upload documents → tick the undertaking → Submit.
2. Open the new file. The blue **Next step — who acts now** bar names the office that must act, with a **Log in as this office** button.
   - **Lost? Use the yellow "Where is the file?" button** at the top of every page. It lists every file, the office that holds it now and what that office must do. **Log in & open** switches to that office and opens the file in one click.
   - Officers' file pages also show a yellow **Demo guide** box: *File is now with …* plus a **Log in as …** button. It is a demo helper only, not part of the real portal.
   - **After every action a pop-up confirms it:** a tick, the result, file no., who did it, date & time, the Blood Link receipt and **Sent to: <next office>**. It has no login button, just **OK**.
   - After **OK**, the page highlights the yellow **Demo guide** box (*File is now with …*) at the top. That box and **Your actions** on the right have the **Log in as <next office>** button. Click it to continue as that office with the file open, until the NOC is issued. The last step opens the NOC as the blood centre.
3. In each login, use **Your actions** on the right. Nothing is pre-selected or pre-filled: choose Approve / Disapprove (or Recommend / Not recommend). A reason is optional when you approve and mandatory when you disapprove. *Use suggested text* is optional.
4. Repeat until the bar says *No pending step* (NOC issued and received by Drugs Control). The blood centre's **Approval status** shows every decision and reason.

The other files (e.g. 0042) are sample data already part-way through, so the dashboards are not empty.

## 10-minute demo script
1. **Blood Centre** → Dashboard shows a deficiency on renewal file LDH/2026/0042 → *Respond* → upload → submit.
2. **New application** wizard: try "Government" (blocked — no NOC needed) and "new stand-alone" (blocked); enter beds 40 to see the live eligibility flag.
3. **District Drugs Inspector** and **Nodal Officer** → open 0042 → verify docs → *Approve / Disapprove* (try Disapprove: give a reason and tick the documents; the file goes back to the blood centre).
4. **District Chair** → *Recommend / Not recommend & forward to PSBTC* (blocked until inspection + both members' decisions; deficiency can be raised only once).
5. **PSBTC NOC Cell** → Intake → *List in agenda* for the last-Monday meeting.
6. **State Chair** → Committee Meetings → *Decide* (Grant / Conditional / Reject / Defer) → *Approve minutes & put up to HM*.
7. **Hon'ble HM** → Approve, Disapprove (returns to the blood centre), or Return to the State Committee for clarification.
8. **NOC Cell** drafts → **State Chair** e-signs → NOC number + QR generated.
9. **Drugs Control** acknowledges; **Blood Centre** sees the NOC under *My NOCs*.
10. Public **Verify NOC** (QR) → authentic; try a fake number → rejected. *File movement* and *Blood Link* tabs show the audit trail.

## Disapproval → re-upload → back to the same office
- **Approve:** the reason is optional. The file moves to the next office.
- **Disapprove:** the reason is mandatory, and the officer ticks which documents are not acceptable. The file goes back to the **blood centre**.
- The blood centre sees the reason on its dashboard, in its notifications and in **Approval status**. It clicks **Re-upload documents**, uploads corrected versions and clicks **Resubmit**.
- The file then goes straight back to **the officer who disapproved it**, not to the start. That officer checks the re-uploaded documents and decides again. The chain continues from there, and offices that already approved are not asked again.
- This applies to the Nodal Officer, Drugs Inspector, Civil Surgeon (Not recommended), State Committee member, State Committee Chair (Disapprove) and Hon'ble HM (Disapprove).
- Every disapproval and resubmission is kept under **Disapprovals & resubmissions** and in **File movement**. Time with the blood centre is not counted against the officers' time limits.
- A final refusal is still possible: the State Committee can choose **Reject (final)**. The HM's approval of that leads to a rejection order.
- The Civil Surgeon's **one-time deficiency** (Annexure-II) still works as before.

## Inspection: Compliant / Non-compliant
- The **District Drugs Inspector** marks each inspection item **Compliant** (meets the rule) or **Non-compliant** (does not), with an observation. Items: Whole Blood area, component area, rooms, Schedule F equipment, AMC/CAMC, rate display, records, biomedical waste, MSW/Counsellor.
- If **any item is Non-compliant**, **Approve is blocked** and only **Disapprove** is possible. The officer ticks the non-compliant item(s) and gives the reason.
- The blood centre uploads **proof of compliance** and resubmits. The file returns to the Drugs Inspector, who must record a **re-inspection** before deciding. The same applies after a deficiency reply if the earlier inspection had non-compliant items.
- Source: Requirement Note, Stage 4: *"Compliant → Stage 5. Not compliant → deficiency report to the applicant; re-inspection after compliance."* The earlier non-compliant inspection stays in **File movement**.

## Who approves the file (approval chain)
Every office records **Approve / Disapprove (or Recommend / Not recommend)**. A reason is optional for approval and mandatory for disapproval. The blood centre sees each decision and its reason in **Approval status** (on its dashboard and on the file), and gets a notification at each step.

| # | Office | Decides |
|---|---|---|
| 1 | District Committee — Civil Surgeon (Chair) | Accepts file, assigns members, schedules inspection; may raise deficiency **once** |
| 2 | District Committee — Nodal Officer (DACO/BTS) | Approve / Disapprove + reason |
| 3 | District Committee — District Drugs Inspector | Approve / Disapprove + reason |
| 4 | District Committee — Civil Surgeon (Chair) | Recommended / with conditions / Not recommended + reason → PSBTC HQ |
| 5 | PSBTC HQ — NOC Cell | Examines and lists in the monthly State Committee agenda |
| 6 | State Level NOC Review Committee (Chair: Spl. Secy-cum-Director PSBTC + members) | Grant / Conditional / Rejection / Defer + reason |
| 7 | Hon'ble Health Minister | Approve / Disapprove + reason / Return for clarification |
| 8 | Director, PSBTC | E-signs the NOC (or rejection order) within 1 month |
| 9 | Drugs Control / DCGI–CDSCO | Receives the NOC for licence processing (Form 27-C) |

**Verify NOC** is in every login's menu and also open to the public without login.

**Who sees what:** the **progress bar**, **Approval status** and **next-step bar** are shown **only to the blood centre** (its application status). Officers see the file holder, the time limit, the documents put before them and their own action buttons.

**Strict order:** Civil Surgeon accepts → Nodal Officer verifies documents and approves/disapproves → District Drugs Inspector inspects and approves/disapproves → Civil Surgeon recommends and forwards → PSBTC NOC Cell → State Committee member → State Committee Chair → Hon'ble Health Minister → NOC Cell drafts → Director e-signs → Drugs Control. A file reaches an officer only after the previous officer has acted, and that officer gets a notification ("Nodal Officer approved … now you can inspect and approve or disapprove"). If a district member disapproves, the file goes straight to the Civil Surgeon. After each action a toast offers **Demo: switch to that login**.

**Who verifies the documents (as per Annexure-II, Tier-I and the Requirement Note):** only the **District Committee members**, the **Nodal Officer (DACO/BTS)** and the **District Drugs Inspector**, mark each document **Verified** or **Not OK**. They must finish before they can approve or disapprove. The **Civil Surgeon, NOC Cell, State Committee (member and Chair) and Hon'ble HM do not verify**. They see "Verified by Nodal Officer / Drugs Inspector" on every document, review the file and approve, recommend or disapprove. Any of them can still disapprove and send selected documents back to the blood centre. Document source: *District Committee: "Verification of documents, undertakings, annual blood collection…"*; *State Committee: "examine district-scrutinized applications… and recommend"*; *Competent Authority: "Approve, reject or send back; e-sign"*.

**NOC expiry colours:** a NOC turns **light red 8 months** before expiry and **full red at 6 months** (the Annexure-I renewal deadline), with an **Apply for renewal** button for the blood centre. Shown on the dashboard, My NOCs, the certificate, Verify NOC, Renewal Watch and the Drugs Control register. Demo: the Khanna centre's NOC is full red, the Ludhiana NOC is light red (renewal already applied). These two older NOCs are demo "migrated" records.

## Assumptions / open points
- Annexure-II limits (30 d district + up to 60 d state + 30 d issuance after HM) can exceed the 90-day overall NBTC mandate; HM approval has no stated time limit. Shown in Admin → SLA & Rules.
- NOC validity assumed 5 years; NOC assumed e-signed by Director PSBTC.
- Blood Link hashes, OTP and e-sign are simulated.
