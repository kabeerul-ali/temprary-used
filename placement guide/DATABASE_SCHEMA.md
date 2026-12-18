# MongoDB Atlas Schema

Database: `PLACEMENT_GUIDE`  
Cluster: existing Free cluster `alishop` in Atlas project `Project 0`.

All documents should include `createdAt` and `updatedAt` (UTC ISO dates) where appropriate. Use ObjectId as MongoDB's native `_id`. Do not store passwords, OTPs, API keys, access tokens or raw connection strings.

## Collections

### user_profiles
One current profile document (versioned if needed).
Fields: `fullName`, `email`, `phone`, `location`, `degree`, `branch`, `graduationYear`, `backlogCount`, `backlogStatus` (active/pending_result/cleared/unknown), `skills[]`, `experience[]`, `projects[]`, `portfolioUrl`, `githubUrl`, `linkedinUrl`, `internshalaUrl`, `resumeVersions[]`, `targetRoles[]`, `preferredLocations[]`, `workMode[]`, `salaryExpectation`, `noticePeriod`, `englishLevel`, `availabilityHours`, `verifiedAt`.

### job_listings
Fields: `jobKey`, `canonicalUrl`, `source`, `companyName`, `companyDomain`, `title`, `roleFamily`, `location`, `workMode`, `employmentType`, `experienceLevel`, `salaryText`, `description`, `requirements[]`, `backlogPolicy`, `postedAt`, `deadline`, `eligibility`, `riskFlags[]`, `fitScore`, `status` (found/shortlisted/expired/closed), `lastVerifiedAt`.

### applications
Fields: `jobKey`, `jobListingId`, `canonicalUrl`, `companyName`, `companyDomain`, `jobTitle`, `location`, `appliedAt`, `source`, `resumeVersion`, `answersSnapshot`, `status` (draft/ready/applied/failed/blocked/withdrawn/rejected/assessment/interview/offer), `confirmationEvidence`, `recruiterContact`, `nextFollowUpAt`, `notes`.
Only mark `applied` after platform confirmation. Never create a fake success record.

### messages
Fields: `source` (gmail/whatsapp/linkedin/internshala/manual), `externalMessageId`, `threadId`, `sender`, `recipient`, `companyName`, `subject`, `bodyExcerpt`, `receivedAt`, `category` (recruiter/job/interview/assessment/rejection/other), `priority`, `replyDraft`, `replyStatus`, `dedupeKey`, `sourceUrl`.

### interviews
Fields: `applicationId`, `companyName`, `role`, `round`, `scheduledAt`, `format`, `interviewer`, `researchNotes`, `likelyQuestions[]`, `answerScripts[]`, `status`, `followUpAt`.

### companies
Fields: `name`, `domain`, `careersUrl`, `industry`, `products`, `location`, `verifiedSources[]`, `riskFlags[]`, `lastResearchedAt`.

### freelance_leads
Fields: `clientKey`, `businessName`, `domain`, `contactName`, `publicContact`, `channel`, `needSummary`, `sourceUrl`, `fitReason`, `status` (new/researched/qualified/contacted/replied/closed/do_not_contact), `lastContactAt`.

### proposals
Fields: `clientKey`, `dedupeKey`, `leadId`, `projectTitle`, `scope`, `deliverables[]`, `assumptions[]`, `timelineText`, `priceText`, `sampleUrl`, `proposalText`, `status` (draft/approved/sent/replied/accepted/rejected), `sentAt`, `externalMessageId`.

### outreach_log
Fields: `dedupeKey`, `recipientKey`, `companyName`, `channel`, `purpose`, `contentFingerprint`, `contentSnapshot`, `sentAt`, `providerMessageId`, `status` (draft/approved/sent/failed/unknown/opted_out), `followUpAt`, `result`.

### profile_audits
Fields: `platform`, `profileUrl`, `auditDate`, `findings[]`, `recommendedChanges[]`, `approvedChanges[]`, `completedChanges[]`, `status`.

### tasks
Fields: `title`, `category`, `description`, `dueAt`, `priority`, `status` (todo/doing/done/blocked), `relatedJobId`, `relatedApplicationId`.

## Duplicate keys and indexes
- `jobKey`: normalized company domain + role title + location + canonical job URL (use URL when stable).
- `clientKey`: normalized business domain, or normalized business name + public contact.
- `dedupeKey`: source/channel + recipient/client identity + purpose + normalized content fingerprint or external message ID.
- Search before every insert/send/apply. Existing indexes are lookup indexes, not guaranteed unique constraints. If two records appear similar, stop and ask rather than sending again.
- Never use destructive delete operations for routine cleanup. Mark records with a status instead.
