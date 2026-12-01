window.M365_DATA = {
  "meta": {
    "name": "M365 GPT",
    "version": "0.1",
    "updated": "2026-10-26",
    "mode": "Offline curated prototype; no tenant connection or model API by default."
  },
  "catalog": [
    {
      "name": "Microsoft 365 administration",
      "category": "Core",
      "description": "Tenant configuration, domains, licensing, roles, and service health",
      "modules": 1
    },
    {
      "name": "Microsoft Entra ID",
      "category": "Identity",
      "description": "Users, groups, RBAC, MFA, sign-in diagnostics",
      "modules": 1
    },
    {
      "name": "Conditional Access",
      "category": "Security",
      "description": "Policy design, report-only rollout, identity protection",
      "modules": 1
    },
    {
      "name": "Exchange Online",
      "category": "Collaboration",
      "description": "Mail flow, mailboxes, transport, migration",
      "modules": 1
    },
    {
      "name": "Exchange Hybrid",
      "category": "Collaboration",
      "description": "On-premises directory, connectors, recipient objects",
      "modules": 1
    },
    {
      "name": "Outlook & M365 Apps",
      "category": "Productivity",
      "description": "Client connectivity, activation, policies",
      "modules": 0
    },
    {
      "name": "Microsoft Teams",
      "category": "Collaboration",
      "description": "Meetings, calling, policies, membership",
      "modules": 1
    },
    {
      "name": "SharePoint Online",
      "category": "Collaboration",
      "description": "Sites, access, sharing, governance",
      "modules": 1
    },
    {
      "name": "OneDrive for Business",
      "category": "Collaboration",
      "description": "Sync, sharing, storage, migration",
      "modules": 1
    },
    {
      "name": "Microsoft Intune",
      "category": "Devices",
      "description": "Enrollment, compliance, app protection",
      "modules": 1
    },
    {
      "name": "Windows 365 & Cloud PC",
      "category": "Devices",
      "description": "Provisioning, provisioning policies, access",
      "modules": 0
    },
    {
      "name": "Microsoft Defender for Office 365",
      "category": "Security",
      "description": "Anti-phishing, Safe Links, email investigations",
      "modules": 1
    },
    {
      "name": "Microsoft Defender XDR",
      "category": "Security",
      "description": "Incidents, endpoint signals, hunting",
      "modules": 1
    },
    {
      "name": "Microsoft Purview",
      "category": "Compliance",
      "description": "DLP, retention, audit, eDiscovery",
      "modules": 1
    },
    {
      "name": "Microsoft Graph & PowerShell",
      "category": "Engineering",
      "description": "Automation, permission scopes, reporting",
      "modules": 1
    },
    {
      "name": "Microsoft 365 Copilot",
      "category": "AI",
      "description": "Readiness, permissions, adoption, governance",
      "modules": 1
    },
    {
      "name": "Power Platform",
      "category": "Automation",
      "description": "Power Automate, Power Apps, DLP governance",
      "modules": 0
    },
    {
      "name": "Microsoft Viva",
      "category": "Employee experience",
      "description": "Communities, learning, insights and adoption",
      "modules": 0
    },
    {
      "name": "Microsoft Planner & To Do",
      "category": "Productivity",
      "description": "Task plans, access, collaboration",
      "modules": 0
    },
    {
      "name": "Microsoft Forms & Bookings",
      "category": "Productivity",
      "description": "Survey and scheduling administration",
      "modules": 0
    },
    {
      "name": "Tenant-to-tenant migrations",
      "category": "Architecture",
      "description": "Inventory, pre-stage, cutover, delta sync",
      "modules": 1
    },
    {
      "name": "Cybersecurity foundations",
      "category": "Cybersecurity",
      "description": "Zero Trust, IAM, response, risk management",
      "modules": 1
    }
  ],
  "modules": [
    {
      "id": "tenant-basics",
      "service": "Microsoft 365 administration",
      "level": "Beginner",
      "title": "Tenant essentials & service health",
      "summary": "Understand administrative scope, service health and the safest first diagnostic.",
      "lesson": "A Microsoft 365 tenant is the organization boundary for identities and workloads. Incidents may originate in a service-wide outage, a tenant setting, or one user. Begin by scoping who is affected and checking the admin center service health before changing configuration.",
      "lab": {
        "title": "Practice: Tenant essentials & service health",
        "objective": "Multiple users across departments suddenly cannot access Teams. What should you check first?",
        "steps": [
          "Identify whether the issue affects one user, multiple users, or an entire service.",
          "Open Microsoft 365 admin center > Health > Service health in a training tenant, or inspect the documented screens.",
          "Record an incident timeline and a reversible next diagnostic."
        ],
        "question": "Multiple users across departments suddenly cannot access Teams. What should you check first?",
        "options": [
          "Disable Conditional Access",
          "Check Microsoft 365 service health and scope impact",
          "Reset every password",
          "Reinstall Office for everyone"
        ],
        "correct": 1,
        "explanation": "Service health and impact scoping help avoid unnecessary widespread changes."
      },
      "best_practices": [
        "Use least-privileged admin roles and separate administrative accounts.",
        "Maintain an accurate tenant inventory and escalation matrix.",
        "Check service health before initiating broad remediation."
      ],
      "interview": {
        "question": "Explain the difference between a tenant-wide service incident and a single-user issue.",
        "answer": "A tenant-wide issue shows broad impact or service advisory; a single-user issue calls for user-specific sign-in, licensing, policies and device investigation. Establish the blast radius and timeline before modifying settings."
      },
      "source": "https://learn.microsoft.com/en-us/microsoft-365/enterprise/view-service-health?view=o365-worldwide"
    },
    {
      "id": "entra-identity",
      "service": "Microsoft Entra ID",
      "level": "Beginner",
      "title": "Identity lifecycle & least-privilege RBAC",
      "summary": "Learn identities, group membership and administrative role boundaries.",
      "lesson": "Microsoft Entra ID authenticates work identities and issues tokens. Role assignments grant administrative capability, while group memberships drive resource access. Authentication failures and authorization failures are different problems and must be diagnosed separately.",
      "lab": {
        "title": "Practice: Identity lifecycle & least-privilege RBAC",
        "objective": "A user signs in successfully but cannot open a site. What is your best starting point?",
        "steps": [
          "Inspect a fictional user with sign-in success and missing SharePoint access.",
          "Compare group membership, site permissions and role assignments.",
          "Select a least-privilege resolution without assigning Global Administrator."
        ],
        "question": "A user signs in successfully but cannot open a site. What is your best starting point?",
        "options": [
          "Add Global Administrator",
          "Inspect site permissions and group membership",
          "Disable MFA",
          "Reset the tenant"
        ],
        "correct": 1,
        "explanation": "Authentication is working; look at authorization to the resource."
      },
      "best_practices": [
        "Separate privileged and daily-use identities.",
        "Audit privileged role assignments regularly.",
        "Use groups and scoped roles instead of Global Administrator by default."
      ],
      "interview": {
        "question": "How would you design administrator access in a 5,000-person tenant?",
        "answer": "Use distinct privileged accounts, least-privileged roles, privileged access workflows where licensed, emergency access, logging, reviews and role ownership. Assign workload-specific roles and document escalation."
      },
      "source": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference"
    },
    {
      "id": "conditional-access",
      "service": "Conditional Access",
      "level": "Intermediate",
      "title": "Conditional Access safe rollout",
      "summary": "Investigate sign-in blocks without locking users or administrators out.",
      "lesson": "Conditional Access evaluates signals such as user, application, device and location against policy. Review the relevant sign-in log, applied policies and failure reasons. Test new controls in report-only mode and protect emergency access accounts before enforcing.",
      "lab": {
        "title": "Practice: Conditional Access safe rollout",
        "objective": "Which rollout method best reduces unexpected lockouts?",
        "steps": [
          "Review a simulated failed sign-in and policy evaluation.",
          "Compare report-only outcome with an enforced policy.",
          "Draft a phased rollout and rollback plan with emergency access exclusions."
        ],
        "question": "Which rollout method best reduces unexpected lockouts?",
        "options": [
          "Enable a block-all policy immediately",
          "Start in report-only, evaluate sign-in logs, pilot, then enforce",
          "Exclude no administrators",
          "Disable sign-in logs"
        ],
        "correct": 1,
        "explanation": "Report-only and pilot testing expose unintended impact before enforcement."
      },
      "best_practices": [
        "Retain monitored emergency access accounts.",
        "Test report-only effects before enforcing; verify What If results.",
        "Review sign-in logs and license requirements before troubleshooting."
      ],
      "interview": {
        "question": "A policy blocks mobile users after rollout. Walk through your incident triage and rollback.",
        "answer": "Define affected cohort, inspect sign-in logs, compare effective and report-only policies, verify device/app claims, use documented change rollback, protect emergency accounts, and test with pilot users."
      },
      "source": "https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-report-only"
    },
    {
      "id": "exchange-mail-flow",
      "service": "Exchange Online",
      "level": "Intermediate",
      "title": "Mail flow, NDR & message trace",
      "summary": "Trace a delayed or rejected message without modifying mail flow.",
      "lesson": "Mail flow diagnosis starts with sender, recipient, UTC time, message ID, NDR and affected scope. Check service health, inbound/outbound connectors and transport rules after message tracing. A trace showing delivery is not equivalent to proving the user saw the message.",
      "lab": {
        "title": "Practice: Mail flow, NDR & message trace",
        "objective": "What is the most useful first evidence for a targeted external mail failure?",
        "steps": [
          "Record sender, recipient, timeframe and NDR code from a fictional ticket.",
          "Run or inspect a read-only Get-MessageTraceV2 result in a permitted lab.",
          "Classify the message as rejected, delayed, delivered or not observed."
        ],
        "question": "What is the most useful first evidence for a targeted external mail failure?",
        "options": [
          "Delete transport rules",
          "Sender and recipient, time, NDR, and message trace",
          "Disable anti-spam everywhere",
          "Remove the accepted domain"
        ],
        "correct": 1,
        "explanation": "Collecting precise trace evidence narrows the mail path and failure stage safely."
      },
      "best_practices": [
        "Scope queries to a useful time window; protect message metadata.",
        "Validate SPF, DKIM, DMARC and connectors before making changes.",
        "Do not mistake a successful transport event for inbox placement."
      ],
      "interview": {
        "question": "How do you troubleshoot an NDR 5.7.1 affecting one recipient but not others?",
        "answer": "Collect headers/NDR and trace, establish direction and scope, check recipient existence and restrictions, transport rules, connectors, spam policies and remote response. Confirm with a controlled resubmission and a documented change path."
      },
      "source": "https://learn.microsoft.com/en-us/exchange/monitoring/trace-an-email-message/message-trace-faq"
    },
    {
      "id": "exchange-hybrid",
      "service": "Exchange Hybrid",
      "level": "Advanced",
      "title": "Hybrid directory & recipient consistency",
      "summary": "Understand synced remote mailboxes and cloud recipient conflicts.",
      "lesson": "In hybrid environments, directory authority and recipient type are critical. Examine on-premises RemoteMailbox attributes and cloud recipient state before changing ExchangeGUID, routing addresses, or sync scope. Recovery actions can permanently affect mailbox identity and data.",
      "lab": {
        "title": "Practice: Hybrid directory & recipient consistency",
        "objective": "A synced user shows MailUser in Exchange Online but RemoteMailbox on premises. What next?",
        "steps": [
          "Compare fictional on-premises remote mailbox and cloud recipient output.",
          "Flag mismatched recipient type and ExchangeGUID as a diagnostic clue.",
          "Write an escalation plan that avoids deleting or recreating objects."
        ],
        "question": "A synced user shows MailUser in Exchange Online but RemoteMailbox on premises. What next?",
        "options": [
          "Hard-delete the cloud object",
          "Inspect recipient state, sync and authoritative attributes before changes",
          "Assign a random ExchangeGUID",
          "Remove the domain"
        ],
        "correct": 1,
        "explanation": "Hybrid repair requires identity and directory-state verification before irreversible actions."
      },
      "best_practices": [
        "Take inventory and backups before recipient corrections.",
        "Treat identity matching and ExchangeGUID changes as high-risk.",
        "Use staged validation and Microsoft-supported recovery paths."
      ],
      "interview": {
        "question": "What are key risks in a hybrid mailbox recovery after cloud hard deletion?",
        "answer": "Directory authority, cloud object lifecycle, inactive or soft-deleted mailbox state, GUID matching, hold status, immutable identity, sync conflict, licensing and the possibility of unrecoverable data loss."
      },
      "source": "https://learn.microsoft.com/en-us/exchange/hybrid-deployment/hybrid-deployment"
    },
    {
      "id": "teams-meetings",
      "service": "Microsoft Teams",
      "level": "Intermediate",
      "title": "Teams meetings & membership diagnosis",
      "summary": "Differentiate service health, client problems, policy and group visibility.",
      "lesson": "Teams meetings depend on service availability, licensing, meeting policies, network quality and identity. Microsoft 365 Groups also interact with Teams and Outlook but have separate visibility and membership controls. Diagnose the specific feature before changing tenant-wide settings.",
      "lab": {
        "title": "Practice: Teams meetings & membership diagnosis",
        "objective": "Teams works in the browser but fails in one desktop client. What should you isolate first?",
        "steps": [
          "Determine whether users can join meetings on the web but not the desktop client.",
          "Review meeting policy assignment and known service incidents.",
          "Choose a client-only test before broad policy changes."
        ],
        "question": "Teams works in the browser but fails in one desktop client. What should you isolate first?",
        "options": [
          "Delete the Teams team",
          "Client state, version and sign-in profile",
          "Disable federation tenant-wide",
          "Remove the user license immediately"
        ],
        "correct": 1,
        "explanation": "A working web experience points toward client-specific variables, though policy should still be checked."
      },
      "best_practices": [
        "Use a controlled client-versus-web test.",
        "Gather timestamps, correlation IDs and affected user set.",
        "Avoid tenant-wide policy changes without impact evaluation."
      ],
      "interview": {
        "question": "A migrated Microsoft 365 Group does not appear in Outlook but members are present. What do you investigate?",
        "answer": "Check group visibility properties, Outlook client capability and propagation, mail-enabled status and supported discovery methods before re-creating the group."
      },
      "source": "https://learn.microsoft.com/en-us/microsoftteams/teams-troubleshooting"
    },
    {
      "id": "sharepoint-sharing",
      "service": "SharePoint Online",
      "level": "Intermediate",
      "title": "Site access & external sharing",
      "summary": "Troubleshoot 403 access and distinguish sharing policies from permissions.",
      "lesson": "SharePoint access is the intersection of authentication, tenant/site sharing configuration, user/group permissions, sensitivity controls and access conditions. Do not grant site collection administrator to resolve ordinary document access failures.",
      "lab": {
        "title": "Practice: Site access & external sharing",
        "objective": "Guest access fails only for one site. What should you check first?",
        "steps": [
          "Inspect a fictional external guest 403 scenario.",
          "Compare tenant and site external sharing settings.",
          "Choose the smallest permission adjustment and re-test."
        ],
        "question": "Guest access fails only for one site. What should you check first?",
        "options": [
          "Allow anonymous sharing tenant-wide",
          "Site sharing settings and guest permissions",
          "Turn off audit logging",
          "Grant every guest full control"
        ],
        "correct": 1,
        "explanation": "A site-specific failure points to site restrictions or access assignment."
      },
      "best_practices": [
        "Use site owners and groups for access management.",
        "Set conservative default sharing policies.",
        "Review link expiration and external guests regularly."
      ],
      "interview": {
        "question": "Design an external collaboration model for sensitive project sites.",
        "answer": "Segment sites by sensitivity, control guest access with governance policies, apply appropriate authentication and sharing constraints, review permissions regularly, and document owner responsibility."
      },
      "source": "https://learn.microsoft.com/en-us/sharepoint/external-sharing-overview"
    },
    {
      "id": "onedrive-migration",
      "service": "OneDrive for Business",
      "level": "Advanced",
      "title": "OneDrive sync, URL changes & migration validation",
      "summary": "Understand item counts, versions, URL mapping and delta sync.",
      "lesson": "OneDrive migration validation must distinguish logical items, versions, permissions, recycle bin and incremental updates. Changing user principal names can change personal site URLs over time. A progress percentage or target item count alone cannot prove migration completeness.",
      "lab": {
        "title": "Practice: OneDrive sync, URL changes & migration validation",
        "objective": "A migration dashboard shows fewer target items than before. What is the safest response?",
        "steps": [
          "Compare source and target inventory from a fictional migration report.",
          "Identify missing versions and items that need investigation.",
          "Create a delta-sync checklist with post-cutover URL and sharing validation."
        ],
        "question": "A migration dashboard shows fewer target items than before. What is the safest response?",
        "options": [
          "Delete the destination drive",
          "Inspect tool logs and compare source/target inventories before resync",
          "Declare migration complete",
          "Rename the source domain immediately"
        ],
        "correct": 1,
        "explanation": "Unexpected counts need evidence-based reconciliation before performing resets."
      },
      "best_practices": [
        "Preserve source access until validated handover.",
        "Verify file counts, sizes, versions, permissions and critical links.",
        "Document cutover timing, ownership and delta-sync criteria."
      ],
      "interview": {
        "question": "How do you design acceptance criteria for a 5-TB OneDrive migration?",
        "answer": "Define inventories, allowed exclusions, versions/metadata, permissions, samples of high-value content, delta runs, URLs, sharing and user acceptance. Track errors, reruns and hold-related constraints."
      },
      "source": "https://learn.microsoft.com/en-us/sharepoint/onedrive-overview"
    },
    {
      "id": "intune-compliance",
      "service": "Microsoft Intune",
      "level": "Intermediate",
      "title": "Enrollment & device compliance",
      "summary": "Explain noncompliance and policy assignment before resetting a device.",
      "lesson": "Intune distinguishes enrollment, configuration profiles, compliance, app protection and Conditional Access enforcement. Device compliance can lag and assignment filters or platform limitations may change results. Start with the policy and device check-in status.",
      "lab": {
        "title": "Practice: Enrollment & device compliance",
        "objective": "A device is marked noncompliant after a policy change. What should you inspect?",
        "steps": [
          "Inspect a simulated noncompliant Windows device.",
          "Check assigned policy, last check-in, and per-setting compliance results.",
          "Propose a least-disruptive remediation and retest."
        ],
        "question": "A device is marked noncompliant after a policy change. What should you inspect?",
        "options": [
          "Wipe the device",
          "Per-setting compliance details, assignments and check-in",
          "Delete all compliance policies",
          "Grant Global Administrator"
        ],
        "correct": 1,
        "explanation": "Compliance details identify the failing control without wiping user data."
      },
      "best_practices": [
        "Pilot compliance policy changes.",
        "Separate configuration from compliance reporting.",
        "Document wipe/retire approvals and recovery expectations."
      ],
      "interview": {
        "question": "How would you design BYOD access for M365 mobile applications?",
        "answer": "Prefer app protection controls when appropriate, conditional access with tested requirements, data-transfer restrictions, privacy boundaries, pilot groups and monitoring."
      },
      "source": "https://learn.microsoft.com/en-us/intune/intune-service/protect/device-compliance-get-started"
    },
    {
      "id": "defender-office",
      "service": "Microsoft Defender for Office 365",
      "level": "Intermediate",
      "title": "Phishing investigation & safe response",
      "summary": "Investigate suspicious messages using evidence and tenant telemetry.",
      "lesson": "Defender for Office 365 offers email and collaboration protections depending on licensing. Triage requires the original message indicators, sender authentication, affected recipients, URL or attachment evidence, and containment assessment. A suspicious email should not be opened or detonated casually on a production device.",
      "lab": {
        "title": "Practice: Phishing investigation & safe response",
        "objective": "A user reports a suspected phish. What should your first action focus on?",
        "steps": [
          "Inspect safe fictional message metadata and reported indicators.",
          "Classify scope and whether the campaign reached other mailboxes.",
          "Choose an investigation and escalation plan without executing content."
        ],
        "question": "A user reports a suspected phish. What should your first action focus on?",
        "options": [
          "Run the attachment on your PC",
          "Preserve indicators and investigate reach and risk",
          "Delete all mailboxes",
          "Turn off Safe Links"
        ],
        "correct": 1,
        "explanation": "Evidence preservation and scope assessment enable controlled containment."
      },
      "best_practices": [
        "Follow a defined phishing incident runbook.",
        "Correlate identity, mail and endpoint events.",
        "Obtain authorization before bulk purge or quarantine operations."
      ],
      "interview": {
        "question": "What evidence should be collected during a widespread phishing incident?",
        "answer": "Message headers and IDs, delivery and click events, sender infrastructure, threat verdicts, recipients, suspicious sign-ins, endpoint signals, scope, timeline, response and recovery criteria."
      },
      "source": "https://learn.microsoft.com/en-us/defender-office-365/overview"
    },
    {
      "id": "defender-xdr",
      "service": "Microsoft Defender XDR",
      "level": "Advanced",
      "title": "Security incident correlation",
      "summary": "Practice investigating alerts and forming an incident timeline.",
      "lesson": "Defender XDR correlates signals from supported endpoints, identities, email and cloud applications. Analysts should validate alert confidence and blast radius, separate investigation from containment, and preserve evidence. Threat hunting can inform containment decisions but not every alert requires destructive remediation.",
      "lab": {
        "title": "Practice: Security incident correlation",
        "objective": "Several alerts share one user and device. What approach is best?",
        "steps": [
          "Read a simulated alert timeline with device, user and message evidence.",
          "Identify an initial access hypothesis and an indicator needing verification.",
          "Draft containment options requiring incident-owner approval."
        ],
        "question": "Several alerts share one user and device. What approach is best?",
        "options": [
          "Ignore because alerts are separate",
          "Correlate timeline, entities and scope before containment",
          "Wipe the tenant",
          "Disable auditing"
        ],
        "correct": 1,
        "explanation": "Correlation helps distinguish related activity and prioritize proportional response."
      },
      "best_practices": [
        "Preserve investigation evidence and decisions.",
        "Use least privilege to access security telemetry.",
        "Contain only after evaluating operational impact and authorization."
      ],
      "interview": {
        "question": "How do you lead a ransomware-response bridge across M365 services?",
        "answer": "Establish incident command, triage confirmed scope, preserve evidence, isolate confirmed compromised endpoints as authorized, protect identities, coordinate messaging, recover safely, and conduct lessons learned."
      },
      "source": "https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender"
    },
    {
      "id": "purview-compliance",
      "service": "Microsoft Purview",
      "level": "Advanced",
      "title": "Retention, DLP & eDiscovery fundamentals",
      "summary": "Separate preservation requirements from cleanup and investigations.",
      "lesson": "Purview capabilities include audit, information protection, retention, DLP and eDiscovery depending on licensing. A retention hold can prevent permanent deletion even when an item is absent from the normal mailbox view. Scope, legal approvals and auditability are central.",
      "lab": {
        "title": "Practice: Retention, DLP & eDiscovery fundamentals",
        "objective": "An admin wants to permanently delete retained mailbox items. What is the correct first step?",
        "steps": [
          "Review a fictional mailbox with retained content.",
          "Identify which retention or hold controls could affect deletion.",
          "Prepare a legal-approval and audit checklist before any cleanup."
        ],
        "question": "An admin wants to permanently delete retained mailbox items. What is the correct first step?",
        "options": [
          "Remove all holds",
          "Verify hold/retention obligations and obtain authorization",
          "Delete the mailbox",
          "Disable audit"
        ],
        "correct": 1,
        "explanation": "Retention and legal holds are compliance controls; cleanup must not bypass them."
      },
      "best_practices": [
        "Document retention ownership and exceptions.",
        "Use role-based access to eDiscovery and audit.",
        "Never promise deletion while holds or retention may apply."
      ],
      "interview": {
        "question": "Design a DLP rollout that balances security and end-user productivity.",
        "answer": "Classify sensitive data, define business scenarios, start in test mode, review false positives, use targeted policies and exceptions, train users, monitor, and formally approve enforcement."
      },
      "source": "https://learn.microsoft.com/en-us/purview/data-loss-prevention-policies"
    },
    {
      "id": "graph-powershell",
      "service": "Microsoft Graph & PowerShell",
      "level": "Advanced",
      "title": "Read-only automation with least privilege",
      "summary": "Plan safe reporting commands and permission scopes.",
      "lesson": "Microsoft Graph application permissions can operate without a signed-in user and must be treated as high impact. Prefer delegated least-privilege scopes when suitable. Scripts should declare inputs, permissions, dry-run modes, output paths, logging, and rollback if they write.",
      "lab": {
        "title": "Practice: Read-only automation with least privilege",
        "objective": "For a simple read-only report, which principle is safest?",
        "steps": [
          "Compare a read-only group listing operation with a group modification.",
          "Identify which permission is not needed for reading.",
          "Draft a script synopsis and explicit confirmation gate for changes."
        ],
        "question": "For a simple read-only report, which principle is safest?",
        "options": [
          "Grant Directory.ReadWrite.All by default",
          "Use the minimum supported read permission",
          "Store a client secret in source control",
          "Turn off sign-in logs"
        ],
        "correct": 1,
        "explanation": "Minimal privileges and separation of read and write paths reduce impact."
      },
      "best_practices": [
        "Never embed passwords or secrets in scripts.",
        "Use test mode and auditable approval for any write action.",
        "Review Graph SDK/API changes and module support."
      ],
      "interview": {
        "question": "What should production-grade M365 automation include?",
        "answer": "Scoped identity permissions, robust logging, retries, idempotency, input validation, paging, throttling, dry-run, error handling, secure secret storage, audit and controlled rollback."
      },
      "source": "https://learn.microsoft.com/en-us/graph/permissions-overview"
    },
    {
      "id": "cross-tenant",
      "service": "Tenant-to-tenant migrations",
      "level": "Architect",
      "title": "Tenant consolidation architecture",
      "summary": "Plan discovery, coexistence, workload sequencing and cutover validation.",
      "lesson": "Cross-tenant migrations require object matching, UPN/domain cutover, recipient routing, identities, collaboration relationships, permissions, retention/legal review and business acceptance. Workload coverage depends on the tool and licensing; not all Teams artifacts behave the same as mailboxes.",
      "lab": {
        "title": "Practice: Tenant consolidation architecture",
        "objective": "What is most essential before moving an accepted SMTP domain between tenants?",
        "steps": [
          "Draft a pre-migration dependency matrix for identities, mail, OneDrive and Teams.",
          "List a delta-sync window, domain cutover controls and communications.",
          "Add rollback decision points and validation metrics."
        ],
        "question": "What is most essential before moving an accepted SMTP domain between tenants?",
        "options": [
          "Delete the source tenant",
          "Plan address cleanup, DNS, coexistence, object mapping and rollback",
          "Disable all mail flow logs",
          "Wait until after cutover to inventory users"
        ],
        "correct": 1,
        "explanation": "Domain movement has dependent identities, accepted domains, routing and DNS paths."
      },
      "best_practices": [
        "Reconcile objects and proxy addresses before cutover.",
        "Validate tool-specific supported data, permissions and licensing.",
        "Define business sign-off, communication and rollback criteria."
      ],
      "interview": {
        "question": "Design a migration for 2,000 users across hybrid Exchange, OneDrive and Teams with minimal downtime.",
        "answer": "Inventory workloads and dependencies; choose identity and coexistence strategy; test pilots; pre-stage supported data; plan domain detachment and mail routing; coordinate cutover/delta sync; validate mail, calendars, files, groups and clients; assign owner and rollback gates."
      },
      "source": "https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-inter-tenant-collaboration?view=o365-worldwide"
    },
    {
      "id": "zero-trust",
      "service": "Cybersecurity foundations",
      "level": "Beginner",
      "title": "Zero Trust & incident handling",
      "summary": "Understand verify-explicitly, least privilege, and assume-breach.",
      "lesson": "Zero Trust is a security model rather than a single product. It requires verified access context, least-privileged authorization and explicit monitoring. A security finding begins with scope and evidence, not immediate mass containment.",
      "lab": {
        "title": "Practice: Zero Trust & incident handling",
        "objective": "Which statement best describes Zero Trust?",
        "steps": [
          "Classify a fictitious suspicious sign-in event.",
          "List evidence needed before declaring compromise.",
          "Pick a proportionate short-term protection and escalation plan."
        ],
        "question": "Which statement best describes Zero Trust?",
        "options": [
          "Trust all internal networks",
          "Verify explicitly, use least privilege, assume breach",
          "Disable monitoring after MFA",
          "Give users permanent global roles"
        ],
        "correct": 1,
        "explanation": "The Zero Trust principles focus on continuous verification and reducing privilege."
      },
      "best_practices": [
        "Document identity risks and ownership.",
        "Protect credentials and recovery paths.",
        "Use monitoring, access reviews and incident response drills."
      ],
      "interview": {
        "question": "How would you architect Zero Trust across identities, endpoints, data and applications?",
        "answer": "Use strong identity, device posture, conditional policy, least-privileged access, data classification, segmented connectivity, telemetry, incident response and clear policy enforcement ownership."
      },
      "source": "https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview"
    },
    {
      "id": "copilot-governance",
      "service": "Microsoft 365 Copilot",
      "level": "Architect",
      "title": "Copilot readiness & information governance",
      "summary": "Assess access oversharing and the business rollout of AI capabilities.",
      "lesson": "Copilot experiences can surface content a signed-in user already has access to, making existing oversharing risks more visible. Readiness means reviewing permissions, labeling, sensitivity, retention, change management and licensing rather than simply enabling an AI feature.",
      "lab": {
        "title": "Practice: Copilot readiness & information governance",
        "objective": "What is a key security consideration before enabling Copilot?",
        "steps": [
          "Review a fictional site with overbroad membership.",
          "Prioritize access remediation and sensitivity controls.",
          "Plan a limited pilot with measured business outcomes."
        ],
        "question": "What is a key security consideration before enabling Copilot?",
        "options": [
          "Give every user access to all sites",
          "Review permissions and sensitive data exposure",
          "Disable audit",
          "Remove labels globally"
        ],
        "correct": 1,
        "explanation": "Identity permissions and data governance influence what users may discover."
      },
      "best_practices": [
        "Review sensitive content sharing before rollout.",
        "Measure adoption and validate license prerequisites.",
        "Keep human review for consequential generated outputs."
      ],
      "interview": {
        "question": "How would you introduce Copilot securely to a regulated business?",
        "answer": "Inventory data access and compliance needs, remediate oversharing, verify controls and licensing, pilot defined personas and workloads, train users, monitor exposure and maintain governance ownership."
      },
      "source": "https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-overview"
    }
  ],
  "playbooks": [
    {
      "id": "mail-ndr",
      "title": "External mail rejected / NDR 5.7.x",
      "service": "Exchange Online",
      "severity": "Medium",
      "keywords": [
        "smtp",
        "mail",
        "email",
        "ndr",
        "5.7.1",
        "550",
        "554",
        "relay",
        "trace",
        "exchange",
        "delivery"
      ],
      "symptoms": "A message is rejected, delayed or not found in the recipient inbox.",
      "questions": [
        "Who is the sender and recipient?",
        "What is the full NDR, time and Message-ID?",
        "Is one recipient or the whole domain affected?"
      ],
      "checks": [
        "Check M365 service health and determine direction of mail flow.",
        "Correlate message trace with sender-side SMTP response.",
        "Inspect recipient, accepted domains, mail-flow rules, connectors and quarantine as appropriate."
      ],
      "safe_command": "Get-MessageTraceV2 -RecipientAddress \"user@example.com\" -StartDate (Get-Date).AddDays(-1) -EndDate (Get-Date)",
      "interpretation": "Rejected: follow SMTP/NDR cause; delivered: inspect folder/rules/quarantine; no trace: investigate upstream routing and sender logs.",
      "escalation": "Do not change MX, connectors or transport rules without change approval.",
      "source": "https://learn.microsoft.com/en-us/exchange/monitoring/trace-an-email-message/message-trace-faq"
    },
    {
      "id": "hybrid-recipient",
      "title": "Hybrid remote mailbox / MailUser mismatch",
      "service": "Exchange Hybrid",
      "severity": "High",
      "keywords": [
        "remote mailbox",
        "mailuser",
        "exchangeguid",
        "hybrid",
        "sync",
        "recipient",
        "cloud mailbox"
      ],
      "symptoms": "Synced remote recipient does not resolve to expected mailbox state in cloud.",
      "questions": [
        "Is this object directory-synced?",
        "What are on-prem recipient type and remote routing attributes?",
        "Does the cloud object exist, soft-delete or inactive state?"
      ],
      "checks": [
        "Capture Get-RemoteMailbox and Get-Recipient output in the correct environment.",
        "Compare ExchangeGUID and recipient type without changing either.",
        "Review Entra Connect synchronization, licensing and deletion history."
      ],
      "safe_command": "Get-RemoteMailbox \"user@example.com\" | Format-List RecipientTypeDetails,RemoteRoutingAddress,ExchangeGuid",
      "interpretation": "Mismatched recipient type or GUID is evidence requiring a controlled reconciliation or support escalation.",
      "escalation": "Never delete/re-create or stamp an ExchangeGUID based solely on the first result.",
      "source": "https://learn.microsoft.com/en-us/exchange/hybrid-deployment/hybrid-deployment"
    },
    {
      "id": "signin-block",
      "title": "MFA / Conditional Access sign-in blocked",
      "service": "Conditional Access",
      "severity": "High",
      "keywords": [
        "mfa",
        "signin",
        "sign-in",
        "conditional access",
        "aad",
        "entra",
        "login",
        "block",
        "500",
        "device code"
      ],
      "symptoms": "User is blocked by an identity policy or receives authentication errors.",
      "questions": [
        "What is the exact sign-in error and correlation ID?",
        "Is it all clients or one application/device?",
        "Which policies evaluated and which control failed?"
      ],
      "checks": [
        "Review Entra sign-in logs and applicable policy results.",
        "Compare risk, app, device compliance and user group membership.",
        "Use What If/report-only results for proposed changes."
      ],
      "safe_command": "Get-MgAuditLogSignIn -Top 10 | Select-Object CreatedDateTime,UserPrincipalName,Status",
      "interpretation": "Policy failure requires evaluating actual grant controls and contextual conditions; do not guess from error code alone.",
      "escalation": "Protect emergency access and require approval for policy changes.",
      "source": "https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-report-only"
    },
    {
      "id": "one-drive",
      "title": "OneDrive missing files or migration progress drops",
      "service": "OneDrive for Business",
      "severity": "Medium",
      "keywords": [
        "onedrive",
        "files",
        "missing",
        "migration",
        "items",
        "sync",
        "sharepoint",
        "storage",
        "url"
      ],
      "symptoms": "Migrated files appear missing, item counts decrease or OneDrive sync is inconsistent.",
      "questions": [
        "Is the issue web, client or migration tool?",
        "What files, item counts and source/target timestamps are available?",
        "Were UPN, site URL or permissions changed?"
      ],
      "checks": [
        "Verify the OneDrive web view and user/site access.",
        "Compare migration reports, versions, recycle bin and source inventory.",
        "Assess tool-specific delta sync behavior before rerunning or resetting."
      ],
      "safe_command": "Get-SPOSite -Identity \"https://tenant-my.sharepoint.com/personal/user_example_com\" | Select-Object Url,StorageUsageCurrent",
      "interpretation": "Counts can differ for versions, exclusions and mapping; reconcile evidence rather than relying on percentage alone.",
      "escalation": "Never delete or remap source/target objects before backing up migration state.",
      "source": "https://learn.microsoft.com/en-us/sharepoint/onedrive-overview"
    },
    {
      "id": "teams-group",
      "title": "Group not visible in Outlook / Teams",
      "service": "Microsoft Teams",
      "severity": "Low",
      "keywords": [
        "teams",
        "outlook",
        "group",
        "hidden",
        "gal",
        "m365 group",
        "discover"
      ],
      "symptoms": "Group exists and has members but is absent in a specific client.",
      "questions": [
        "Which client and account?",
        "Is the group mail-enabled and visibility restricted?",
        "Does it appear in web versus classic Outlook?"
      ],
      "checks": [
        "Verify group membership, existence and visibility attributes.",
        "Compare supported features in clients and allow for propagation.",
        "Check that users are not assuming every Microsoft 365 Group must have a Team."
      ],
      "safe_command": "Get-UnifiedGroup -Identity \"group@example.com\" | Format-List DisplayName,HiddenFromAddressListsEnabled,HiddenFromExchangeClientsEnabled",
      "interpretation": "Membership does not guarantee discoverability in each Outlook or Teams client.",
      "escalation": "Changing visibility is a write action; obtain permission before applying any change.",
      "source": "https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-modern-groups"
    },
    {
      "id": "intune-device",
      "title": "Device marked noncompliant",
      "service": "Microsoft Intune",
      "severity": "Medium",
      "keywords": [
        "intune",
        "device",
        "compliance",
        "enroll",
        "enrollment",
        "mdm",
        "byod"
      ],
      "symptoms": "Intune-enrolled device reports noncompliance or is blocked from an app.",
      "questions": [
        "Which platform, OS and enrollment type?",
        "What exact compliance setting fails?",
        "When was the last check-in?"
      ],
      "checks": [
        "Inspect compliance policy assignment and per-setting status.",
        "Confirm enrollment and last sync time.",
        "Review relevant Conditional Access requirements."
      ],
      "safe_command": "Get-MgDeviceManagementManagedDevice -Top 10 | Select-Object DeviceName,ComplianceState,LastSyncDateTime",
      "interpretation": "A failed or unknown compliance control is not proof that device wipe is necessary.",
      "escalation": "Never wipe, retire, or unenroll a user device automatically.",
      "source": "https://learn.microsoft.com/en-us/intune/intune-service/protect/device-compliance-get-started"
    },
    {
      "id": "phish",
      "title": "Reported phishing message",
      "service": "Microsoft Defender for Office 365",
      "severity": "High",
      "keywords": [
        "phishing",
        "phish",
        "malicious email",
        "defender",
        "safe links",
        "spam",
        "quarantine",
        "attachment"
      ],
      "symptoms": "Suspicious email, URL or attachment may have been delivered.",
      "questions": [
        "What indicators and message metadata exist?",
        "Did the user click or enter credentials?",
        "Who else received the campaign?"
      ],
      "checks": [
        "Preserve indicators and inspect Defender email investigation tools.",
        "Check affected recipients and corresponding sign-ins/endpoint signals.",
        "Coordinate user protection and response with the incident owner."
      ],
      "safe_command": "Get-MessageTraceV2 -SenderAddress \"suspect@example.com\" -StartDate (Get-Date).AddDays(-1) -EndDate (Get-Date)",
      "interpretation": "A reported message is evidence to assess, not proof that every recipient is compromised.",
      "escalation": "Quarantine, purge, block and password reset require authorization and validation.",
      "source": "https://learn.microsoft.com/en-us/defender-office-365/overview"
    },
    {
      "id": "purview-retention",
      "title": "Held items cannot be permanently deleted",
      "service": "Microsoft Purview",
      "severity": "High",
      "keywords": [
        "purview",
        "hold",
        "retention",
        "ediscovery",
        "delete",
        "archive",
        "recoverable",
        "purges",
        "dlp"
      ],
      "symptoms": "Content persists because compliance controls may retain it.",
      "questions": [
        "Is the item under litigation hold, retention or eDiscovery preservation?",
        "What is the legal or records-management requirement?",
        "Is the question about storage pressure or visible items?"
      ],
      "checks": [
        "Review preservation settings using appropriately authorized roles.",
        "Identify relevant retention rule scope and obligations.",
        "Escalate cleanup strategy to compliance owner."
      ],
      "safe_command": "Get-Mailbox \"user@example.com\" | Format-List LitigationHoldEnabled,RetentionPolicy,InPlaceHolds",
      "interpretation": "Retention and hold settings may prevent purge; mailbox cleanup commands must respect preservation.",
      "escalation": "Do not recommend bypassing holds or bulk-deleting preserved content.",
      "source": "https://learn.microsoft.com/en-us/purview/retention"
    },
    {
      "id": "client-issue",
      "title": "Outlook application issue for one user",
      "service": "Outlook & M365 Apps",
      "severity": "Low",
      "keywords": [
        "outlook",
        "mobile",
        "iphone",
        "activesync",
        "attachment",
        "owa",
        "client",
        "profile"
      ],
      "symptoms": "One Outlook client fails while another works.",
      "questions": [
        "Which exact client/platform and version?",
        "Does OWA work and does another profile work?",
        "Is the symptom authentication, sync, folder visibility or attachments?"
      ],
      "checks": [
        "Compare web/desktop/mobile symptoms and relevant service health.",
        "Record error ID and precise time; review applicable protocol/client policy.",
        "Test non-destructive client profile and cache diagnostics."
      ],
      "safe_command": "Get-CASMailbox \"user@example.com\" | Format-List ActiveSyncEnabled,OWAEnabled,PopEnabled,ImapEnabled",
      "interpretation": "Client-only failures suggest local state or policy differences; avoid mailbox-wide changes first.",
      "escalation": "Ensure any new profile or reset action does not discard unsynced content.",
      "source": "https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/troubleshooting/"
    },
    {
      "id": "migration",
      "title": "Cross-tenant migration cutover planning",
      "service": "Tenant-to-tenant migrations",
      "severity": "High",
      "keywords": [
        "tenant",
        "cutover",
        "quest",
        "odm",
        "migration",
        "delta",
        "upn",
        "domain",
        "mapping",
        "cross tenant"
      ],
      "symptoms": "Cross-tenant migration risks data gaps, identity mismatch or mail flow during domain movement.",
      "questions": [
        "Which workloads and migration tool are in scope?",
        "How are accounts and groups matched?",
        "What are source/target DNS, cutover and rollback gates?"
      ],
      "checks": [
        "Inventory objects, identities, accepted domains, mail routing and licenses.",
        "Confirm each workload’s support/limitations and tool logs.",
        "Define pilot, pre-stage, delta run, domain cutover and acceptance tests."
      ],
      "safe_command": "Get-AcceptedDomain | Select-Object Name,DomainName,DomainType",
      "interpretation": "A successful migration batch is not a complete cutover validation; identity and DNS dependencies matter.",
      "escalation": "No live object deletion, domain removal or DNS modification without an approved runbook.",
      "source": "https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-inter-tenant-collaboration?view=o365-worldwide"
    }
  ],
  "scripts": [
    {
      "name": "Exchange Online connection",
      "service": "Exchange Online",
      "risk": "Connect only",
      "command": "Connect-ExchangeOnline -UserPrincipalName admin@example.com",
      "notes": "Requires ExchangeOnlineManagement module; signs in interactively."
    },
    {
      "name": "Message trace last 24 hours",
      "service": "Exchange Online",
      "risk": "Read-only",
      "command": "Get-MessageTraceV2 -StartDate (Get-Date).AddDays(-1) -EndDate (Get-Date) -ResultSize 100",
      "notes": "Exchange Online; cmdlet permissions and retention limits apply."
    },
    {
      "name": "Recipient state",
      "service": "Exchange Online",
      "risk": "Read-only",
      "command": "Get-Recipient -Identity \"user@example.com\" | Format-List Name,RecipientTypeDetails,PrimarySmtpAddress",
      "notes": "Inspect the matching identity before any recipient changes."
    },
    {
      "name": "Remote mailbox information",
      "service": "Exchange Hybrid",
      "risk": "Read-only",
      "command": "Get-RemoteMailbox \"user@example.com\" | Format-List RecipientTypeDetails,RemoteRoutingAddress,ExchangeGuid",
      "notes": "Run in on-prem Exchange Management Shell."
    },
    {
      "name": "Unified Group visibility",
      "service": "Microsoft Teams",
      "risk": "Read-only",
      "command": "Get-UnifiedGroup -Identity \"group@example.com\" | Format-List HiddenFromAddressListsEnabled,HiddenFromExchangeClientsEnabled",
      "notes": "Exchange Online permissions required."
    },
    {
      "name": "Connect Microsoft Graph",
      "service": "Microsoft Graph & PowerShell",
      "risk": "Connect only",
      "command": "Connect-MgGraph -Scopes \"User.Read.All\"",
      "notes": "Requires Graph SDK; delegated consent may be required."
    },
    {
      "name": "User identity properties",
      "service": "Microsoft Entra ID",
      "risk": "Read-only",
      "command": "Get-MgUser -UserId \"user@example.com\" -Property Id,DisplayName,UserPrincipalName | Select-Object Id,DisplayName,UserPrincipalName",
      "notes": "Grant only supported read scope."
    },
    {
      "name": "Recent sign-in logs",
      "service": "Conditional Access",
      "risk": "Read-only",
      "command": "Get-MgAuditLogSignIn -Top 10 | Select-Object CreatedDateTime,UserPrincipalName,Status",
      "notes": "Needs appropriate delegated scope and Entra role/licensing."
    },
    {
      "name": "Mailbox preservation state",
      "service": "Microsoft Purview",
      "risk": "Read-only",
      "command": "Get-Mailbox \"user@example.com\" | Format-List LitigationHoldEnabled,RetentionPolicy,InPlaceHolds",
      "notes": "Interpret with retention owners; avoid cleanup without approval."
    },
    {
      "name": "Intune device status",
      "service": "Microsoft Intune",
      "risk": "Read-only",
      "command": "Get-MgDeviceManagementManagedDevice -Top 10 | Select-Object DeviceName,ComplianceState,LastSyncDateTime",
      "notes": "Requires device-management permission and appropriate access."
    },
    {
      "name": "OneDrive site storage",
      "service": "OneDrive for Business",
      "risk": "Read-only",
      "command": "Get-SPOSite -Identity \"https://tenant-my.sharepoint.com/personal/user_example_com\" | Select-Object Url,StorageUsageCurrent",
      "notes": "Connect-SPOService first; requires SharePoint admin permissions."
    },
    {
      "name": "Accepted domains",
      "service": "Tenant-to-tenant migrations",
      "risk": "Read-only",
      "command": "Get-AcceptedDomain | Select-Object Name,DomainName,DomainType",
      "notes": "Exchange Online: report only, do not alter domain ownership without change plan."
    }
  ]
};
