# Worksy --- Product & Brand Context

> **Work smarter. Hire better.**\
> A premium, global freelance marketplace where clients publish projects
> and freelancers submit personalized, competitive quotations.

This document is the source of truth for the Worksy product concept,
brand identity, UX direction, and implementation expectations. Use it as
persistent project context when working with Claude in the IDE.

------------------------------------------------------------------------

## 1. Product overview

Worksy is a two-sided freelance marketplace connecting clients who need
work completed with independent professionals who can deliver it.

### Core workflow

1.  A client creates an account and publishes a project with a
    description, category, skills, budget guidance, and desired delivery
    date.
2.  Freelancers discover projects and review the requirements.
3.  Interested freelancers submit proposals/quotations. Each proposal
    can include a price, delivery estimate, scope, cover message, and
    relevant portfolio work.
4.  The client reviews and compares proposals.
5.  The client shortlists or selects a freelancer.
6.  The parties communicate and work through the agreed scope.
7.  The project is completed, payment is handled, and both parties can
    leave feedback.

### Product positioning

Worksy is **not a race to the lowest price**. It helps clients find the
best value by comparing price, skills, experience, delivery time,
portfolio relevance, and reviews.

### Primary audiences

-   **Clients:** Individuals, startups, small businesses, and teams
    looking to outsource work.
-   **Freelancers:** Independent professionals seeking projects and the
    ability to propose their own pricing and delivery terms.

### Product principles

1.  Opportunity for everyone.
2.  Transparent and competitive pricing.
3.  Skills and delivery quality matter as much as price.
4.  Trust through clear profiles, project history, and reviews.
5.  Straightforward collaboration between clients and freelancers.
6.  Clear expectations before work begins.

------------------------------------------------------------------------

## 2. Brand identity

### Brand name

**Worksy**

Use lowercase `worksy` in the primary wordmark where appropriate, with a
violet full stop as the signature accent:

`worksy.`

### Primary tagline

**Work smarter. Hire better.**

### Supporting messages

-   Your skills. Your price. Your opportunity.
-   Great work starts here.
-   A world of talent. A better way to work.
-   Your talent. Your terms.
-   Great projects deserve great people.

### Brand personality

-   Premium and modern
-   Professional but approachable
-   Confident, helpful, and transparent
-   Global and inclusive
-   Practical rather than flashy

### Brand voice

Write in clear, concise, friendly professional English. Avoid
exaggerated claims, aggressive sales language, jargon, and promises that
the product cannot yet fulfil.

Examples:

  Context                 Preferred copy
  ----------------------- -----------------------------------------------
  Homepage                Great work starts here.
  Client onboarding       Find the right talent for your next big idea.
  Freelancer onboarding   Your skills deserve better opportunities.
  Project creation        Tell us what you want to build.
  Proposal submission     Make your offer count.
  Hiring                  The right talent, at the right value.
  Completion              Another great collaboration delivered.

------------------------------------------------------------------------

## 3. Visual design system

The product should feel like a polished modern SaaS platform. Take
inspiration from the clarity and restraint of products such as Linear
and Stripe, but create an original Worksy interface. Do not copy their
layouts or assets.

### Color tokens

  -----------------------------------------------------------------------
  Token                   Hex                     Intended use
  ----------------------- ----------------------- -----------------------
  `worksy-violet`         `#6757E8`               Primary brand, primary
                                                  buttons, links, active
                                                  states

  `midnight-ink`          `#171923`               Main text, dark
                                                  surfaces

  `cloud-white`           `#F6F7FB`               Main app background

  `success-mint`          `#26B98A`               Success, completed
                                                  states, positive
                                                  feedback

  `lavender`              `#A99CFB`               Secondary accent,
                                                  decorative highlights

  `soft-gray`             `#E9EAF1`               Borders, dividers,
                                                  subtle surfaces
  -----------------------------------------------------------------------

Use accessible text contrast. Do not use the mint or lavender colors for
long blocks of small text on light backgrounds unless contrast is
sufficient.

### Typography

-   **Headings:** Plus Jakarta Sans, preferably 600--700 weight.
-   **Body and UI:** Inter, preferably 400--600 weight.
-   **Numbers and pricing:** Inter with tabular numerals where
    supported.
-   Use a clear hierarchy and comfortable line height.
-   Avoid excessive font sizes, overly tight tracking, and too many font
    weights.

### Logo direction

The logo concept is a custom geometric **W** symbol representing two
sides connecting: clients and freelancers.

Requirements: - Primary horizontal lockup: symbol + `worksy.` -
Standalone symbol for favicon and app icon. - Violet symbol with dark
wordmark on light backgrounds. - White wordmark and violet/lavender
accent on dark backgrounds. - Must remain recognizable at small sizes. -
Prefer a simple vector SVG. Do not use an emoji as the final logo.

The logo concept is a direction, not an existing approved vector asset.
If no final logo asset exists, create a clean temporary SVG and keep it
easy to replace.

### UI styling

-   Main design: light theme first, with dark theme support where
    practical.
-   Card radius: approximately 10--16px.
-   Standard control height: approximately 44--48px.
-   Use subtle borders and restrained shadows.
-   Maintain generous whitespace and consistent spacing.
-   Use Lucide icons consistently.
-   Use responsive layouts and clear focus states.
-   Avoid excessive gradients, glassmorphism, decorative blobs, and
    unnecessary animation.

### Motion

Use motion to clarify interaction, not to distract: - Subtle text and
section reveal on initial page load. - Small button hover/press
transitions. - Gentle card hover elevation. - Smooth menu and dialog
transitions. - Staggered appearance for dashboard content only where it
improves comprehension. - Respect `prefers-reduced-motion`.

------------------------------------------------------------------------

## 4. Information architecture

### Public website

-   Home
-   Explore Projects
-   Explore Freelancers
-   How It Works
-   Categories
-   Sign In
-   Join Worksy

### Client area

-   Overview
-   My Projects
-   Received Proposals
-   Shortlisted Freelancers
-   Active Contracts
-   Messages
-   Payments
-   Reviews
-   Settings

### Freelancer area

-   Overview
-   Find Projects
-   My Proposals
-   Active Contracts
-   Portfolio
-   Earnings
-   Messages
-   Reviews
-   Settings

The navigation can be refined as the product develops. Keep client and
freelancer experiences distinct while sharing common components and
visual language.

------------------------------------------------------------------------

## 5. Core features and functional expectations

### Authentication and accounts

-   Users can register, sign in, sign out, and recover access.
-   Support two account roles: `CLIENT` and `FREELANCER`.
-   Decide whether a user can switch roles or maintain both roles before
    implementing the account model.
-   Protect authenticated routes and role-specific actions.
-   Never rely on frontend-only role checks for authorization.
-   Show useful validation and error messages.
-   Do not store plaintext passwords or secrets.

### Freelancer profile

A freelancer profile should support: - Display name and profile photo. -
Professional headline and biography. - Skills and categories. -
Experience level. - Hourly rate or indicative pricing, if applicable. -
Portfolio projects and external links. - Languages and availability. -
Ratings and completed project history when those features exist.

Do not fabricate ratings, verification badges, earnings, or project
history in production data. Demo data must be clearly understood as
sample data.

### Client project posting

A project should support: - Title. - Detailed description. - Category. -
Required skills. - Budget range or budget guidance. - Desired delivery
date or duration. - Attachments, if supported. - Project status.

Suggested project statuses: - `DRAFT` - `OPEN` - `IN_REVIEW` -
`IN_PROGRESS` - `COMPLETED` - `CANCELLED`

Use a documented state transition model. Do not allow arbitrary status
changes from the client.

### Freelancer project discovery

-   Browse open projects.
-   Search by keyword.
-   Filter by category, skills, budget, and project type.
-   Sort by newest, relevant, or budget where supported.
-   Show clear project details and proposal deadline where applicable.
-   Only eligible freelancers should be able to submit proposals.

### Proposal / quotation system

A proposal is a freelancer's offer for a specific project.

Each proposal should include: - Proposed price. - Estimated delivery
duration or date. - Cover message. - Scope or deliverables. - Optional
milestones. - Relevant portfolio references. - Submission and update
timestamps. - Proposal status.

Suggested proposal statuses: - `SUBMITTED` - `SHORTLISTED` -
`ACCEPTED` - `REJECTED` - `WITHDRAWN` - `EXPIRED`

Rules: - A freelancer should not submit duplicate active proposals for
the same project unless the product explicitly supports revisions. - A
freelancer should only edit or withdraw their own eligible proposal. - A
client should only view and manage proposals for projects they own. - A
project owner cannot accept multiple proposals for a single-hire
project. - Acceptance should create or initiate a contract/work
agreement record rather than silently changing unrelated records. -
Clearly distinguish the proposed price from any platform fee or final
payable amount. - Do not describe proposals as binding contracts unless
the legal and product workflow actually makes them so.

### Proposal comparison

Help clients compare proposals using: - Price. - Delivery estimate. -
Skills and experience. - Relevant portfolio. - Freelancer rating and
review history, when available. - Scope and milestones. - Communication
and proposal quality.

Do not automatically rank the cheapest proposal first as the only
ranking method. Make sorting transparent and avoid opaque claims such as
"best freelancer" without a clear basis.

### Communication

-   Provide project-related conversations between the relevant client
    and freelancer.
-   Enforce conversation access on the backend.
-   Show unread indicators and timestamps if supported.
-   Do not expose private contact details by default.
-   Add reporting/blocking and moderation capabilities before a public
    production launch.

### Contracts, delivery, and payments

These may be implemented in phases. A future-ready model should account
for: - Accepted proposal and agreed scope. - Milestones and
deliverables. - Work status and completion approval. - Disputes and
cancellations. - Payment status and transaction references. - Refunds
and platform fees.

Do not claim escrow, secure payments, or payment protection until a real
payment provider and the necessary operational processes are integrated.
Never store raw card details.

### Reviews and reputation

-   Reviews should be available only after an eligible project is
    completed.
-   Prevent users from reviewing projects they were not part of.
-   Avoid duplicate reviews for the same review event.
-   Display review count alongside average rating.
-   Include reporting/moderation handling for abusive or fraudulent
    reviews.

------------------------------------------------------------------------

## 6. Key user journeys

### Client journey

1.  Visit Worksy.
2.  Understand the marketplace and how proposals work.
3.  Register as a client.
4.  Complete basic profile information.
5.  Create and publish a project.
6.  Receive proposals.
7.  Compare freelancers and proposals.
8.  Shortlist or message candidates.
9.  Accept a proposal.
10. Manage the project and milestones.
11. Approve completion and review the freelancer.

### Freelancer journey

1.  Visit Worksy.
2.  Register as a freelancer.
3.  Build a profile and add skills.
4.  Add portfolio work.
5.  Discover relevant projects.
6.  Review project requirements.
7.  Submit a tailored quotation.
8.  Track proposal status.
9.  Communicate with the client.
10. Complete agreed work.
11. Receive payment through the supported payment workflow.
12. Build reputation through eligible reviews.

------------------------------------------------------------------------

## 7. Suggested technical direction

The exact stack is not yet fixed. Before introducing or changing
technologies, inspect the existing repository and follow its established
architecture.

A possible stack, if the repository is new: - Frontend: React with
TypeScript. - Build tooling: Vite or the framework already selected. -
Styling: Tailwind CSS. - UI primitives: accessible reusable
components. - Icons: Lucide. - Backend: choose one coherent backend
framework based on project requirements. - Database: PostgreSQL. -
Authentication: secure server-managed sessions or a well-designed token
strategy. - File storage: object storage with access controls. -
Payments: a supported payment provider when payment functionality is
implemented.

Do not add dependencies merely for convenience. Prefer existing project
conventions and stable, maintained packages.

### Possible domain entities

-   `User`
-   `ClientProfile`
-   `FreelancerProfile`
-   `Skill`
-   `Category`
-   `Project`
-   `ProjectAttachment`
-   `Proposal`
-   `ProposalMilestone`
-   `Conversation`
-   `Message`
-   `Contract`
-   `ContractMilestone`
-   `Payment`
-   `Review`
-   `Notification`

These are conceptual entities, not a mandatory schema. Design
relationships, constraints, indexes, and lifecycle rules before
implementing persistence.

------------------------------------------------------------------------

## 8. Security, privacy, and reliability

Treat security as a core requirement.

-   Validate all input on the server.
-   Enforce authorization on every protected backend operation.
-   Prevent IDOR by checking ownership and participant membership.
-   Use secure password hashing if passwords are managed by the
    application.
-   Protect against SQL injection, XSS, CSRF where relevant, and unsafe
    file uploads.
-   Validate file type, size, and access permissions.
-   Rate-limit authentication, proposal submission, messaging, and other
    abuse-prone endpoints.
-   Store secrets in environment variables or a secrets manager, never
    in source control.
-   Avoid exposing internal errors, stack traces, or sensitive data to
    users.
-   Log security-relevant events without logging passwords, tokens, or
    private message content unnecessarily.
-   Add database constraints for important business rules.
-   Use transactions for multi-record operations such as proposal
    acceptance and contract creation.
-   Include loading, empty, success, and error states in the UI.

------------------------------------------------------------------------

## 9. Accessibility and responsive design

-   Design mobile-first and support mobile, tablet, laptop, and wide
    desktop.
-   Use semantic HTML and accessible labels.
-   Support keyboard navigation and visible focus states.
-   Maintain sufficient color contrast.
-   Do not communicate status through color alone.
-   Make forms understandable and validation errors actionable.
-   Ensure tables and proposal comparisons remain usable on narrow
    screens.
-   Respect reduced-motion preferences.

------------------------------------------------------------------------

## 10. Content and sample data

Use realistic but fictional demo content for local development: -
Fictional client and freelancer names. - Sample project titles and
descriptions. - Sample proposals with different prices, delivery
estimates, and scopes. - Clearly labelled demo reviews and sample
ratings.

Never use real people's personal details or imply that sample profiles
are verified users.

Example project categories: - Web Development - Mobile App Development -
UI/UX Design - Graphic Design - Content Writing - Digital Marketing -
Video Editing - Data and AI - Business Services

------------------------------------------------------------------------

## 11. Development phases

### Phase 1 --- Brand and public experience

-   Worksy design tokens.
-   Responsive navigation and footer.
-   Landing page.
-   How It Works page.
-   Project and freelancer discovery previews.
-   Authentication entry points.

### Phase 2 --- Accounts and profiles

-   Registration and login.
-   Role-aware onboarding.
-   Client and freelancer profiles.
-   Skills and portfolio management.
-   Protected dashboards.

### Phase 3 --- Projects and proposals

-   Project creation and management.
-   Project discovery and filters.
-   Proposal submission and management.
-   Client proposal comparison.
-   Shortlisting and proposal acceptance.

### Phase 4 --- Collaboration

-   Messaging.
-   Contracts and milestones.
-   Notifications.
-   Completion workflow.

### Phase 5 --- Trust and payments

-   Payment provider integration.
-   Payment status and receipts.
-   Reviews and ratings.
-   Reporting and moderation.
-   Operational monitoring and audit trails.

Implement only the features required for the current milestone. Do not
create fake integrations or non-functional controls and present them as
complete.

------------------------------------------------------------------------

## 12. Instructions for Claude in the IDE

Use this section as working instructions whenever making changes to the
Worksy repository.

### First: understand the existing project

1.  Inspect the repository structure and existing README, package files,
    environment examples, and application entry points.
2.  Identify the current framework, language, styling system, component
    library, routing, and backend architecture.
3.  Identify what is already implemented and what is incomplete.
4.  Do not overwrite or replace working architecture without a clear
    reason.
5.  If the requested task is ambiguous and an assumption could
    materially affect the architecture or business logic, ask before
    making that change.

### Implementation rules

-   Treat this README as product and brand context, not permission to
    rewrite the whole application.
-   Preserve existing working functionality and established code
    conventions.
-   Make focused, incremental changes.
-   Reuse existing components and design tokens.
-   Keep components modular and maintainable.
-   Use TypeScript types where the project uses TypeScript.
-   Avoid unnecessary abstractions and overengineering.
-   Do not introduce mock API calls as if they were real backend
    integrations.
-   Do not hardcode secrets, credentials, or environment-specific URLs.
-   Include proper loading, empty, validation, success, and error
    states.
-   Ensure responsive behavior for all new screens.
-   Keep the Worksy visual identity consistent across public pages and
    dashboards.
-   Use realistic sample data only where appropriate, and label it as
    demo data.
-   Do not claim a feature is complete unless its actual behavior is
    implemented.

### Before finishing a task

1.  Run the relevant formatter and linter if configured.
2.  Run TypeScript checks if applicable.
3.  Run relevant tests.
4.  Build the application if practical.
5.  Fix regressions introduced by the change.
6.  Summarize files changed, behavior implemented, checks run, and any
    remaining limitations.

### Design quality checklist

Before considering a screen complete, verify: - Consistent Worksy colors
and typography. - Clear visual hierarchy. - Balanced spacing and
alignment. - Consistent button, input, card, and badge styles. -
Responsive layout. - Accessible contrast and focus states. - Useful
empty and error states. - No unnecessary visual clutter. - No
placeholder buttons that appear functional but do nothing.

------------------------------------------------------------------------

## 13. Definition of a successful Worksy experience

A new visitor should understand what Worksy does within a few seconds.

A client should be able to publish a project and compare multiple
proposals without confusion.

A freelancer should be able to discover a suitable project and submit a
clear, personalized quotation.

Both sides should understand the agreed price, scope, delivery
expectations, and project status.

The product should feel trustworthy, polished, fast, accessible, and
consistent.

------------------------------------------------------------------------

## 14. Project status and decisions

This is the initial product and brand brief. The following decisions
remain open until explicitly confirmed:

-   Final technology stack.
-   Whether users can hold both client and freelancer roles.
-   Payment provider and supported countries/currencies.
-   Platform fee model.
-   Escrow or milestone payment approach.
-   Verification and moderation policy.
-   Messaging implementation.
-   Hosting and deployment architecture.

Do not invent decisions for these items. Propose options and explain
trade-offs when the implementation requires a decision.

------------------------------------------------------------------------

**Worksy --- Work smarter. Hire better.**
