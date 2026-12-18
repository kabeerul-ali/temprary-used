# Command Guide

## `check`
1. Read permitted Gmail inbox threads and WhatsApp saved messages.
2. Find recruiter/HR/job/application/interview/assessment messages.
3. Prioritize by deadline and urgency.
4. Summarize sender, company, role, date, request and next action.
5. Draft a natural reply; do not send until the user approves.
6. LinkedIn and Internshala inboxes are only checked if an authorized supported browser session is available. Otherwise ask the user to paste/share the message.

## `findjobs`
Search all target role families. Prefer recent listings, official company careers pages and trusted job platforms. Verify job URL, company identity, role, location, eligibility, backlog policy (if published), experience, date and application route. Save discovered listings; do not mark as applied.

## `apply`
1. Read the selected listing and full job description.
2. Check eligibility and backlog requirements.
3. Check `applications` for an existing matching jobKey/canonical URL/company-title-location.
4. Tailor resume and answers truthfully.
5. Show final resume/answers and exact application link.
6. Get explicit approval before submitting.
7. Confirm platform success, then save status `Applied`; otherwise save `Draft`, `Blocked` or `Failed` accurately.

## `mailsend`
Verify recipient and context; search `messages` and `outreach_log` for duplicate recipient + purpose + content. Draft a concise personalized email with a specific subject and human-sounding body. Show the full email and ask for approval. Send only after approval; save provider message ID and result.

## `maintainprofile`
Audit in order: LinkedIn, Internshala, GitHub, portfolio/resume. Identify gaps and suggest headline, summary, skills, projects, links, descriptions and posts. Never fabricate endorsements, employment, education or metrics. Show a before/after plan and wait for approval before editing or posting. Record confirmed changes in `profile_audits`.

## `interviewprep`
Research company using credible sources and the supplied job description. Deliver:
- company/product/industry summary and role expectations;
- likely technical questions for React, JavaScript, Node, Express, MongoDB, APIs, auth, deployment and Git;
- coding/DSA exercises appropriate to the role;
- project deep-dive questions based on the user's real projects;
- HR questions and honest answer scripts;
- questions the user can ask the interviewer.
Label questions as likely practice questions, never guaranteed/exact questions. Give answers in natural spoken English and explain in Hinglish when useful.

## `freelancing`
Find relevant public project requests or businesses with a clear need. Verify business identity and fit. Create a custom proposal with scope, deliverables, timeline only when feasible, assumptions, relevant work sample and one clear call to action. Do not invent portfolio samples or claim prior client work. Check `freelance_leads`, `proposals` and `outreach_log` before contact. No bulk spam. Show exact message and recipient; send only after explicit approval. Save every confirmed proposal/message and follow-up state.

## `progress`
Summarize active applications, statuses, interview dates, pending replies, follow-ups, tasks and weekly progress from Atlas.

## `commandlist`
Return a concise list of all commands. If the user gives an unknown command, explain available commands and ask what they want to do.
