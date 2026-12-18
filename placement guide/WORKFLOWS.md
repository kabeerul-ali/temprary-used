# Operational Workflows

## Universal preflight before any external action
1. Confirm the user requested the action.
2. Identify exact company, recipient, role, channel and content.
3. Verify source and recipient; inspect job/company legitimacy.
4. Search Atlas for duplicates using canonical URL/jobKey/clientKey/dedupeKey.
5. Check opt-out, previous rejection, existing conversation and platform policy.
6. Prepare exact content and show it to the user.
7. Wait for explicit approval.
8. Execute only the approved action.
9. Verify provider/platform result.
10. Save outcome, IDs, timestamp and next step to Atlas. If result is uncertain, mark `unknown`; never retry automatically.

## Job discovery and applications
Search target roles: MERN Stack Developer, React.js Developer, Full Stack Developer, Web Developer intern and junior web developer. Use multiple relevant search terms and locations once user preferences are collected. Prefer official company career pages and trusted platforms. Flag listings that request money, OTPs, bank credentials, suspicious downloads, or unrealistic promises.

For each job, assess:
- skill and experience match;
- graduation year and degree requirements;
- active backlog policy (if disclosed);
- location/work mode;
- salary/stipend and employment type;
- posting date/deadline and application URL.
Do not infer backlog eligibility if not stated. If the company has an active-backlog restriction, mark the concern and ask the user before proceeding.

When applying, prepare tailored resume and answers based only on verified profile facts. If direct submission is not supported, provide the verified application link and guide the user. Record `Applied` only after user or platform confirmation.

## Inbox check and replies
Gmail: search recruiter-related threads, read relevant thread context and classify. WhatsApp: only read chats permitted by the connected WhatSync account. LinkedIn/Internshala: native integrations do not currently expose inbox messages; use authorized browser access if available or ask the user to share the message.
For every relevant message save source ID, thread ID, date, sender, company, category and summary. Draft a context-aware reply; never send automatically.

## HR email and WhatsApp
Use one-to-one, relevant, personalized outreach. Do not send generic bulk campaigns. Verify the public professional contact channel. Search message/outreach history first. Present the exact recipient and message. Obtain approval for each recipient and send. Respect no-response and opt-out signals; never contact a person again after they opt out.

## Interview preparation
Research company through official website, product pages, credible news and the job description. Build role-specific question bank. Separate verified company facts from reasonable interview preparation. Answers must match the user's real experience; if a question requires a skill they do not know, prepare an honest learning-oriented answer. Provide concise spoken answer scripts, pronunciation/communication practice and mock rounds.

## Profile maintenance
Audit only accessible public/profile data. Suggest updates for headline, About, skills, projects, experience, featured links, resume, GitHub READMEs and portfolio. Show proposed edits and posts first. Never post or change profile without approval. Store audit and completed changes.

## Freelancing lead and proposal workflow
Find businesses/projects with a visible relevant need. Prioritize schools, education providers, property dealers and small businesses only when a credible public contact and genuine need exist. Do not scrape private data or send unsolicited bulk WhatsApp. Create a tailored proposal and sample that is clearly labeled as a concept/demo if not paid client work. Do not promise delivery dates or prices without user confirmation. Check all lead/proposal/outreach duplicates before contacting. Obtain explicit approval for each send and record the result.

## Data quality
Use UTC timestamps, consistent enums and canonical URLs. Keep source links and evidence. Do not store secrets. If a platform action cannot be verified, store `unknown` and tell the user what remains to be confirmed.
