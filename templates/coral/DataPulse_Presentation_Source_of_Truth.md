# DataPulse --- Presentation Source of Truth

> **Purpose:** This document is the single source of truth for the
> presentation.\
> Use it as the grounding document for any AI that generates slides,
> speaker notes, diagrams, scripts, demos, or presentation content.
>
> **Core rule:** DataPulse is the protagonist. AWS, Data Engineering,
> Scrum, and technical concepts are supporting evidence that show how
> the project is designed and what has been learned/applied.

------------------------------------------------------------------------

# 1. Presentation Strategy

## Main Narrative

The presentation should tell one coherent story:

``` text
OJT / Learning Context
        ↓
Agile / Scrum
        ↓
Problem Identified
        ↓
DataPulse Proposal
        ↓
What DataPulse Does
        ↓
Technical Architecture
        ↓
Why These AWS / DE Choices
        ↓
Incident / Reliability Flow
        ↓
MVP Scope
        ↓
8-Week Delivery Plan
        ↓
Expected Outcome
```

The presentation should **not** feel like:

> "Here are the AWS services I learned."

Instead:

> "I identified a data-reliability problem and proposed an AWS-native
> system to solve it. The architecture demonstrates how I applied the
> AWS and Data Engineering concepts I learned."

------------------------------------------------------------------------

# 2. Project Identity

## Project Name

**DataPulse --- AWS Data Reliability Monitoring Platform**

## One-Sentence Description

DataPulse is a lightweight, AWS-native data reliability platform that
provides a unified view of data pipeline health across multiple AWS
services.

## Full Description

DataPulse does not replace existing AWS monitoring tools such as
CloudWatch. It acts as a reliability layer that integrates telemetry
from AWS Glue, S3, Lambda, Step Functions, CloudWatch, and EventBridge
into a single actionable view.

It monitors:

-   Pipeline health
-   Data freshness
-   Data quality
-   Execution performance
-   SLA compliance
-   Operational incidents

It then correlates operational signals to:

-   Detect incidents
-   Classify and track incidents
-   Identify probable root causes
-   Recommend investigation/remediation actions

The MVP uses a **rule-based detection, diagnosis, and recommendation
engine**. AI-assisted root-cause analysis is a future enhancement, not
an MVP dependency.

------------------------------------------------------------------------

# 3. Core Product Flow

The canonical DataPulse flow is:

``` text
Connect
   ↓
Monitor
   ↓
Detect
   ↓
Diagnose
   ↓
Recommend
   ↓
Resolve
```

### Meaning

**Connect** - Establish secure integration with the AWS environment. -
Use a least-privilege, read-only IAM role. - Avoid long-lived
credentials.

**Monitor** - Collect relevant operational signals from supported AWS
services.

**Detect** - Identify reliability problems such as failures, delays,
freshness issues, SLA violations, runtime anomalies, and supported
data-quality breaches.

**Diagnose** - Correlate metrics, logs, events, and execution history. -
Determine a probable cause using deterministic/rule-based logic.

**Recommend** - Provide evidence-based next investigation or remediation
actions for supported incident types.

**Resolve** - The Data Engineer investigates and resolves the underlying
problem. - The MVP does not require autonomous remediation.

------------------------------------------------------------------------

# 4. Problem Statement

## Problem

AWS data pipelines are often distributed across multiple AWS services.
Operational signals therefore exist across different sources rather than
in one reliability-oriented view.

A Data Engineer investigating a pipeline problem may need to correlate:

``` text
Glue
S3
Lambda
Step Functions
CloudWatch
EventBridge
```

The challenge is not simply knowing whether a service failed.

The challenge is understanding:

1.  What happened?
2.  Which pipeline or data asset is affected?
3.  How serious is the issue?
4.  What signals are related?
5.  What is the probable root cause?
6.  What should the engineer investigate next?

## Positioning

Do **not** claim that CloudWatch or AWS monitoring is inadequate.

Correct positioning:

> AWS already provides powerful service-level observability. DataPulse
> focuses on correlating those distributed signals into a unified
> data-reliability view.

DataPulse is therefore:

``` text
Existing AWS Observability
          ↓
       DataPulse
          ↓
Reliability Intelligence
```

It is a **reliability layer**, not a replacement for enterprise
observability platforms.

------------------------------------------------------------------------

# 5. Value Proposition

## Main Value Proposition

> DataPulse transforms distributed AWS observability signals into a
> single, actionable view of data reliability --- helping Data Engineers
> understand not only what failed, but why it likely failed and what to
> investigate next.

## Key Capabilities

### Unified Monitoring

Consolidate pipeline and data-health signals across supported AWS
services.

### Reliability Detection

Detect:

-   Pipeline failures
-   Delays
-   Data freshness issues
-   Data-quality breaches
-   SLA violations
-   Abnormal runtime

### Incident Management

Automatically:

-   Create incidents
-   Classify incidents
-   Track incident state
-   Record resolution state

### Root-Cause Diagnosis

Correlate:

-   Logs
-   Metrics
-   Events
-   Execution history
-   Related pipeline signals

to identify a probable cause.

### Remediation Recommendation

Provide evidence-based actions for supported incident types.

### Reliability Analytics

Provide:

-   Pipeline health
-   SLA compliance
-   Incident trends
-   Reliability score

### Secure Integration

Connect to the AWS environment using:

-   Least-privilege IAM
-   Read-only permissions
-   No long-lived credentials

------------------------------------------------------------------------

# 6. Supported AWS Services

The 8-week MVP focuses on:

``` text
AWS Glue
Amazon S3
AWS Lambda
AWS Step Functions
Amazon CloudWatch
Amazon EventBridge
```

## Important Distinction

These services are primarily the **systems DataPulse observes and
integrates with**.

They should not automatically all be presented as internal DataPulse
implementation services.

The architecture must distinguish:

``` text
AWS services being monitored
              vs.
AWS services used to build DataPulse
```

The exact internal service mapping is an **initial architecture
hypothesis** and should be validated during implementation.

------------------------------------------------------------------------

# 7. Technical Learning Applied

DataPulse should demonstrate broad technical learning rather than
looking like a simple monitoring dashboard.

  -----------------------------------------------------------------------
  Knowledge / Concept                 Application in DataPulse
  ----------------------------------- -----------------------------------
  Event-driven architecture           Processing relevant operational
                                      events

  Serverless computing                Lightweight event/data processing

  Message decoupling                  Buffering asynchronous workloads
                                      where required

  Workflow orchestration              Multi-step diagnosis or processing
                                      workflows

  Data ingestion                      Collecting telemetry from AWS
                                      sources

  Data normalization                  Converting heterogeneous signals
                                      into common models

  Data storage                        Persisting incidents, pipeline
                                      state, rules/results, and
                                      historical data as required

  Data quality                        Freshness, completeness, validity,
                                      and supported quality checks

  Data analytics                      Reliability metrics, SLA
                                      compliance, trends

  Observability                       Metrics, logs, events, execution
                                      history

  IAM / security                      Least-privilege read-only AWS
                                      integration

  Error handling                      Retry/failure handling in
                                      processing workflows

  Agile / Scrum                       Iterative 8-week project delivery
  -----------------------------------------------------------------------

## Presentation Principle

Do not use an AWS service simply because it was learned.

Every important service choice should answer:

> **What requirement does this service satisfy?**

------------------------------------------------------------------------

# 8. Initial Technical Architecture

The Week 1 architecture is an **MVP architecture hypothesis**, not a
claim that every implementation detail is already finalized.

## High-Level Architecture

``` text
                    AWS ENVIRONMENT
 ┌───────────────────────────────────────────────┐
 │                                               │
 │ Glue │ S3 │ Lambda │ Step Functions           │
 │ CloudWatch │ EventBridge                      │
 │                                               │
 └──────────────────────┬────────────────────────┘
                        │
                 Telemetry / Events
                        │
                        ▼
              ┌───────────────────┐
              │  INGESTION LAYER  │
              └─────────┬─────────┘
                        │
                        ▼
              ┌───────────────────┐
              │ NORMALIZE / STORE │
              └─────────┬─────────┘
                        │
                        ▼
              ┌───────────────────┐
              │    DETECTION      │
              │    Rule Engine    │
              └─────────┬─────────┘
                        │
                        ▼
              ┌───────────────────┐
              │    DIAGNOSIS      │
              │    Rule Engine    │
              └─────────┬─────────┘
                        │
                        ▼
              ┌───────────────────┐
              │  RECOMMENDATION   │
              └─────────┬─────────┘
                        │
                        ▼
              ┌───────────────────┐
              │ DASHBOARD / API   │
              └───────────────────┘
```

## Architectural Principle

DataPulse sits **above** existing AWS workloads:

``` text
AWS Workloads
     ↓
Operational Signals
     ↓
DataPulse Reliability Layer
     ↓
Actionable Reliability View
```

------------------------------------------------------------------------

# 9. Proposed AWS Service Roles

These are **initial design decisions** and should be presented as such.

  --------------------------------------------------------------------------
  Service                 Proposed role              Why
  ----------------------- -------------------------- -----------------------
  EventBridge             Event ingestion/routing    Capture and route
                          where applicable           relevant operational
                                                     events

  SQS                     Decoupling/buffering where Prevent ingestion and
                          asynchronous processing is processing from being
                          needed                     tightly coupled

  Lambda                  Lightweight                Serverless execution
                          processing/normalization   for event-driven
                                                     processing

  Step Functions          Multi-step workflow        Coordinate diagnosis or
                          orchestration              other stateful
                                                     workflows

  DynamoDB                Operational state          Store incidents,
                                                     pipeline state,
                                                     rules/results, or other
                                                     low-latency operational
                                                     entities

  S3                      Historical/object storage  Store larger or
                          where required             historical
                                                     telemetry/data
                                                     artifacts

  CloudWatch              Telemetry source           Metrics, logs, and
                                                     operational signals
                                                     from AWS workloads
  --------------------------------------------------------------------------

Do not claim that every service is mandatory for the final
implementation.

------------------------------------------------------------------------

# 10. Technical Architecture Explanation

When explaining the architecture, use the following reasoning sequence.

## 1. Why ingestion?

DataPulse needs signals from multiple AWS systems.

``` text
Glue ───────┐
S3 ─────────┤
Lambda ─────┤
Step Func ──┤
CloudWatch ─┤──→ DataPulse
EventBridge ┘
```

The first technical problem is therefore:

> How can DataPulse collect heterogeneous operational signals?

## 2. Why normalization?

Different AWS services produce different event, log, and metric formats.

DataPulse needs a common internal representation so detection and
diagnosis rules do not have to understand every source format
independently.

Conceptually:

``` text
Raw Signals
    ↓
Source Adapter
    ↓
Normalized Signal
    ↓
Common Reliability Model
```

## 3. Why detection?

Once signals are normalized, deterministic rules can identify
reliability problems.

Examples:

``` text
Job failed
Runtime > threshold
Data arrived later than expected
SLA deadline breached
Expected object missing
Supported data-quality rule breached
```

## 4. Why diagnosis?

A single signal is often insufficient to explain an incident.

Example:

``` text
Glue Job Failed
       ↓
CloudWatch Error
       ↓
Step Functions Execution
       ↓
S3 Input Missing
       ↓
Correlation
       ↓
Probable Cause:
Upstream data was unavailable
```

## 5. Why recommendation?

The system should convert diagnosis into an actionable next step.

Example:

``` text
Probable Cause:
Missing upstream S3 input

Recommendation:
Check expected S3 object arrival time
and inspect upstream pipeline execution.
```

------------------------------------------------------------------------

# 11. Canonical Incident Scenario

Use one incident scenario throughout the presentation.

## Scenario

A Glue data pipeline is expected to finish within an SLA, but it does
not.

### Step 1 --- Source

``` text
Glue Pipeline
      ↓
Execution takes longer than expected
```

### Step 2 --- Telemetry

``` text
CloudWatch
      ↓
Runtime / execution signal
```

### Step 3 --- Detection

``` text
DataPulse
      ↓
Runtime threshold / SLA rule
      ↓
Incident created
```

### Step 4 --- Correlation

DataPulse looks for related evidence:

``` text
Glue execution
CloudWatch metrics/logs
S3 input availability
Step Functions execution
EventBridge events
```

### Step 5 --- Diagnosis

Example:

``` text
Probable Cause:
Expected upstream S3 data arrived late.
```

### Step 6 --- Recommendation

``` text
Recommended Investigation:
1. Check S3 object arrival time.
2. Check upstream pipeline execution.
3. Compare the current delay with historical behavior.
```

### Step 7 --- Resolution

The Data Engineer investigates and resolves the underlying pipeline
issue.

------------------------------------------------------------------------

# 12. Incident Lifecycle

The MVP incident model should be understandable as:

``` text
Signal
  ↓
Detection
  ↓
Incident Created
  ↓
Classified
  ↓
Diagnosed
  ↓
Recommendation
  ↓
Engineer Investigation
  ↓
Resolved
```

Do not imply that DataPulse autonomously fixes production systems in the
MVP.

------------------------------------------------------------------------

# 13. Diagnosis and Recommendation Strategy

## MVP

Use a **rule-based engine**.

Example:

``` text
IF
  Glue job failed
AND
  expected S3 input is missing
AND
  upstream execution is delayed

THEN

Probable Cause:
  Upstream data availability issue

Recommendation:
  Inspect upstream pipeline and S3 arrival timing.
```

## Future Enhancement

AI-assisted RCA can be considered after the deterministic MVP is
validated.

Potential future direction:

``` text
Normalized Evidence
       ↓
Rule-based Context
       ↓
AI-assisted RCA
       ↓
Evidence-backed Explanation
```

Do not make AI a required dependency for the 8-week MVP.

------------------------------------------------------------------------

# 14. Security Model

## Core Requirement

DataPulse should connect to the AWS environment through a
**least-privilege, read-only IAM role**.

Conceptually:

``` text
Customer / Target AWS Account
          │
          │ Assume / use role
          ▼
     DataPulse
          │
          │ Read-only access
          ▼
AWS telemetry / metadata
```

Security principles:

-   Least privilege
-   Read-only access for monitored resources
-   No long-lived access keys
-   Clearly defined service permissions
-   Separate monitoring access from any future remediation permissions

The MVP should not require DataPulse to modify customer workloads.

------------------------------------------------------------------------

# 15. MVP Scope

## In Scope

### AWS sources

-   Glue
-   S3
-   Lambda
-   Step Functions
-   CloudWatch
-   EventBridge

### Reliability detection

-   Pipeline failure
-   Pipeline delay
-   Data freshness issue
-   SLA breach
-   Abnormal runtime
-   Selected data-quality rules

### Diagnosis

-   Rule-based signal correlation
-   Probable root cause

### Recommendation

-   Rule-based, evidence-based investigation/remediation suggestions

### Analytics

-   Pipeline health
-   SLA compliance
-   Incident trends
-   Reliability score

### Security

-   Least-privilege read-only integration

## Explicitly Future / Out of MVP

-   AI-powered RCA
-   Autonomous remediation
-   Enterprise-scale multi-account support
-   Broad non-AWS observability integration
-   Fully autonomous incident resolution

------------------------------------------------------------------------

# 16. 8-Week Delivery Plan

## Week 1 --- Architecture & Specification

Deliverables:

-   Problem definition
-   Requirements
-   MVP boundaries
-   Initial architecture
-   AWS service mapping
-   Initial data model
-   Security assumptions

Important:

> Week 1 architecture is a hypothesis to validate, not a promise that
> every implementation detail is finalized.

## Week 2 --- Connect

Focus:

-   AWS integration
-   IAM
-   Initial telemetry collection
-   First supported AWS sources

## Week 3 --- Monitor

Focus:

-   Signal ingestion
-   Normalization
-   Common reliability model
-   Basic pipeline-health representation

## Week 4 --- Detect

Focus:

-   Reliability rules
-   Failure detection
-   Freshness
-   Runtime
-   SLA
-   Basic data-quality checks

## Week 5 --- Diagnose

Focus:

-   Incident correlation
-   Evidence collection
-   Probable root-cause rules
-   Incident timeline

## Week 6 --- Recommend

Focus:

-   Rule-based recommendations
-   Evidence-backed investigation steps
-   Recommendation mapping by incident type

## Week 7 --- Dashboard & Analytics

Focus:

-   Pipeline health
-   Incident view
-   SLA analytics
-   Reliability trends
-   Reliability score

## Week 8 --- Integration & Evaluation

Focus:

-   End-to-end integration
-   Test scenarios
-   Reliability evaluation
-   Demo
-   Documentation
-   Final presentation

------------------------------------------------------------------------

# 17. Scrum / Agile

## Scrum Definition

Scrum is the Agile framework used to organize iterative product
delivery.

The presentation only needs the essentials:

### Product Owner

-   Maximizes product value
-   Orders the Product Backlog

### Scrum Master

-   Supports effective Scrum
-   Helps remove impediments
-   Supports continuous improvement

### Developers

-   Build the usable product Increment
-   Plan and execute technical work

## Scrum Cycle

``` text
Product Backlog
      ↓
Sprint Planning
      ↓
Sprint
      ↓
Working Increment
      ↓
Sprint Review
      ↓
Sprint Retrospective
      ↓
Next Sprint
```

## Connection to DataPulse

``` text
User Story
    ↓
Technical Requirement
    ↓
Architecture Decision
    ↓
Implementation
    ↓
Working Increment
    ↓
Review / Feedback
    ↓
Next Sprint
```

The important message:

> Scrum defines how the team iteratively delivers DataPulse; the AWS
> architecture defines how the product works technically.

------------------------------------------------------------------------

# 18. Presentation Slide Plan

Target: **approximately 16 slides**.

## Slide 1 --- Title

**DataPulse --- AWS Data Reliability Monitoring Platform**

Subtitle:

> From distributed AWS signals to actionable data reliability.

------------------------------------------------------------------------

## Slide 2 --- OJT / Learning Context

Show:

-   Role / placement context
-   What was explored
-   Transition from learning to project proposal

Keep it concise.

------------------------------------------------------------------------

## Slide 3 --- Learning Journey

Show the technical areas learned/applied:

``` text
AWS
Data Engineering
Event-driven Architecture
Serverless
Data Processing
Observability
Security / IAM
Agile / Scrum
```

The purpose is to establish the knowledge base that led to DataPulse.

------------------------------------------------------------------------

## Slide 4 --- Agile & Scrum

Show:

``` text
Agile
 ↓
Scrum
 ↓
Sprint
 ↓
Working Increment
```

Briefly explain the three Scrum accountabilities.

------------------------------------------------------------------------

## Slide 5 --- Scrum → Project Delivery

Show:

``` text
Backlog
 ↓
Sprint Planning
 ↓
Build
 ↓
Review
 ↓
Improve
```

Connect the process directly to the 8-week DataPulse plan.

------------------------------------------------------------------------

## Slide 6 --- Problem

Show distributed AWS services and the investigation problem.

Main message:

> The challenge is not a lack of monitoring signals; it is the
> difficulty of correlating them into a reliability-oriented view.

------------------------------------------------------------------------

## Slide 7 --- DataPulse

Introduce:

``` text
Connect → Monitor → Detect → Diagnose → Recommend → Resolve
```

One-sentence value proposition.

------------------------------------------------------------------------

## Slide 8 --- What DataPulse Monitors

Show:

-   Pipeline health
-   Freshness
-   Quality
-   Runtime
-   SLA
-   Incidents

And the six supported AWS sources.

------------------------------------------------------------------------

## Slide 9 --- Reliability Workflow

Show:

``` text
AWS Signals
    ↓
Ingestion
    ↓
Normalization
    ↓
Detection
    ↓
Diagnosis
    ↓
Recommendation
    ↓
Engineer
```

------------------------------------------------------------------------

## Slide 10 --- System Architecture

This is the **hero technical slide**.

Show:

``` text
AWS Environment
      ↓
Telemetry / Events
      ↓
Ingestion
      ↓
Normalize / Store
      ↓
Detection
      ↓
Diagnosis
      ↓
Recommendation
      ↓
Dashboard / API
```

Map the proposed AWS services to the relevant layers.

------------------------------------------------------------------------

## Slide 11 --- AWS Service Responsibilities

Explain **why** the services are selected.

Do not give generic service definitions.

Use:

> Requirement → Architecture decision → AWS service.

------------------------------------------------------------------------

## Slide 12 --- End-to-End Incident Flow

Use the canonical Glue/S3/CloudWatch scenario:

``` text
Pipeline delay
     ↓
Telemetry
     ↓
DataPulse detects SLA/runtime issue
     ↓
Incident
     ↓
Signal correlation
     ↓
Probable cause
     ↓
Recommendation
```

------------------------------------------------------------------------

## Slide 13 --- Diagnosis Example

Show an actual-looking incident result:

``` text
INC-001
Pipeline: Customer ETL
Severity: High
Issue: Runtime SLA Breach

Evidence:
- Glue execution delay
- Late S3 input
- Related upstream execution

Probable Cause:
Upstream data arrived late.

Recommended Investigation:
Check S3 arrival time and upstream execution.
```

The purpose is to show that DataPulse provides more than monitoring.

------------------------------------------------------------------------

## Slide 14 --- MVP Scope

Clearly separate:

``` text
MVP
vs.
Future
```

Emphasize:

> Rule-based diagnosis and recommendations first; AI-assisted RCA later.

------------------------------------------------------------------------

## Slide 15 --- 8-Week Roadmap

Show:

``` text
W1 Architecture
W2 Connect
W3 Monitor
W4 Detect
W5 Diagnose
W6 Recommend
W7 Dashboard
W8 Integration / Evaluation
```

------------------------------------------------------------------------

## Slide 16 --- Expected Outcome / Closing

Before:

``` text
Distributed AWS Signals
        ↓
Manual Correlation
        ↓
Investigation
```

With DataPulse:

``` text
Distributed AWS Signals
        ↓
Unified Reliability Layer
        ↓
Detection
        ↓
Diagnosis
        ↓
Recommendation
        ↓
Faster Investigation
```

Closing statement:

> **DataPulse does not replace AWS observability. It turns distributed
> observability signals into actionable data-reliability intelligence.**

------------------------------------------------------------------------

# 19. What the Demo Should Demonstrate

The demo should no longer be a standalone "AWS service demo."

The preferred demo is:

> **Show DataPulse handling one realistic pipeline incident.**

Example:

``` text
Glue Pipeline
     ↓
Failure / SLA breach
     ↓
CloudWatch / AWS signals
     ↓
DataPulse
     ↓
Incident detected
     ↓
Related evidence collected
     ↓
Probable cause identified
     ↓
Recommendation shown
```

The audience should leave understanding:

> "I can see how DataPulse helps an engineer investigate an incident."

## Optional AWS Technical Demonstration

If time allows, show a small real AWS implementation proving one
architectural pattern, such as:

``` text
Event
 ↓
EventBridge
 ↓
SQS
 ↓
Lambda
```

or a Step Functions workflow.

This should support the DataPulse story rather than become the main
presentation.

------------------------------------------------------------------------

# 20. What NOT to Say

Avoid:

> "CloudWatch cannot monitor everything."

Better:

> "DataPulse consumes CloudWatch and other AWS signals and correlates
> them into a reliability-oriented view."

Avoid:

> "DataPulse replaces CloudWatch."

Better:

> "DataPulse complements existing AWS observability."

Avoid:

> "AI will automatically find the root cause."

Better:

> "The MVP uses rule-based diagnosis. AI-assisted RCA is a future
> enhancement."

Avoid:

> "I use SQS because I learned SQS."

Better:

> "SQS is considered where asynchronous buffering and decoupling are
> required."

Avoid presenting the Week 1 architecture as final.

Better:

> "This is the initial MVP architecture to validate during
> implementation."

Avoid:

> "DataPulse automatically fixes incidents."

Better:

> "DataPulse provides actionable recommendations; the engineer remains
> responsible for investigation and resolution in the MVP."

------------------------------------------------------------------------

# 21. Questions the Presentation Must Be Able to Answer

The audience should be able to get clear answers to:

### Product

1.  What is DataPulse?
2.  What problem does it solve?
3.  Who uses it?
4.  Why is it useful?

### Technical

5.  What AWS services does it monitor?
6.  How does DataPulse collect signals?
7.  How are signals normalized?
8.  How does detection work?
9.  How does diagnosis work?
10. How are recommendations generated?
11. Where is state/data stored?
12. How is the system secured?

### Engineering

13. Why were these AWS services selected?
14. How does the architecture handle asynchronous processing?
15. How are failures handled?
16. How does Scrum support delivery?

### Scope

17. What can realistically be completed in 8 weeks?
18. What is deliberately excluded?
19. How will success be evaluated?
20. What could be added after the MVP?

------------------------------------------------------------------------

# 22. Core Messages to Memorize

If only five things are remembered from the presentation, they should
be:

### 1.

> **DataPulse is a reliability layer, not a replacement for AWS
> observability.**

### 2.

> **The problem is distributed signals and the effort required to
> correlate them during data-pipeline incidents.**

### 3.

> **DataPulse follows Connect → Monitor → Detect → Diagnose → Recommend
> → Resolve.**

### 4.

> **The MVP uses deterministic, rule-based diagnosis and recommendations
> to keep the 8-week scope feasible.**

### 5.

> **The architecture demonstrates the AWS and Data Engineering concepts
> learned during the OJT by applying them to one end-to-end engineering
> problem.**

------------------------------------------------------------------------

# 23. AI Instructions --- How to Use This Document

Any AI generating presentation content must follow these rules:

1.  Treat this document as the **source of truth** for DataPulse.
2.  Do not invent additional product capabilities.
3.  Do not claim future features are part of the MVP.
4.  Do not present uncertain architecture choices as finalized
    implementation facts.
5.  Preserve the distinction between:
    -   AWS services DataPulse monitors
    -   AWS services used internally by DataPulse
6.  Keep the core narrative: **Problem → Product → Capability →
    Architecture → Engineering Decisions → MVP → Roadmap**
7.  AWS explanations must be tied to DataPulse requirements.
8.  Do not turn the presentation into a generic AWS tutorial.
9.  Do not turn DataPulse into a generic monitoring dashboard.
10. Highlight the broader technical learning demonstrated through the
    architecture.
11. Keep AI-assisted RCA as a future enhancement unless the user
    explicitly changes the MVP scope.
12. Keep the 8-week feasibility constraint visible.
13. Use the Glue/S3/CloudWatch incident as the default example unless
    another scenario is explicitly requested.
14. When generating diagrams, show data flow and responsibility, not
    only AWS logos.
15. When generating speaker notes, explain **why** an architectural
    decision exists, not only **what** a service is.

------------------------------------------------------------------------

# 24. One-Line Source of Truth

> **DataPulse is an 8-week, AWS-native data reliability MVP that
> correlates distributed AWS pipeline signals into detection, rule-based
> diagnosis, and actionable recommendations, while complementing rather
> than replacing existing observability services.**
