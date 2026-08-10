Create a premium interactive presentation using pure HTML, CSS, and JavaScript.

IMPORTANT:
This is NOT a traditional slide deck.

The presentation should feel like an interactive architecture journey where the audience follows a single system from beginning to end.

The technical section should behave like one continuous experience rather than separate disconnected slides.

Language:
English only

Audience:
Software engineers and project teammates

Presentation Length:
~30 minutes

Presentation Title:
Building Reliable Event-Driven Serverless Applications on AWS

=====================================================
OVERALL DESIGN STYLE
=====================================================

Visual Style:
- Clean
- Modern
- Minimal
- Professional
- Neutral
- Technical

Color Palette:
Background: #0F172A
Cards: #1E293B
Accent: #38BDF8
Highlight: #06B6D4
Success: #10B981
Text: #F8FAFC
Secondary Text: #CBD5E1

Typography:
- Modern sans-serif
- Large titles
- Minimal text
- Strong hierarchy

Layout Principles:
- Large whitespace
- Diagram-first design
- Minimal paragraphs
- Use cards and visual containers
- Consistent visual language

=====================================================
INTERACTION DESIGN
=====================================================

The Technical Section (Slides 8-26) must function as:

INTERACTIVE ARCHITECTURE EXPLORER

The architecture remains visible across all technical slides.

Do NOT completely replace the screen when moving to the next slide.

Instead:
- Keep the architecture persistent
- Zoom into components
- Highlight active services
- Animate event movement
- Update explanation panels
- Use smooth camera transitions

The audience should feel like they are exploring one living AWS architecture.

=====================================================
ANIMATIONS
=====================================================

Required animations:

- Fade in
- Smooth zoom
- Glow effects
- Floating particles
- Service highlighting
- Event travel animations
- Animated arrows
- Progressive reveal
- Architecture replay animation

Architecture Flow Animation:

Business Event
    ↓
EventBridge
    ↓
SQS
    ↓
Lambda
    ↓
Step Functions
    ↓
DynamoDB

A glowing event object should visibly travel through the architecture.

When active:
- Current service glows
- Arrow lights up
- Related explanation appears

=====================================================
GLOBAL TECHNICAL ARCHITECTURE
=====================================================

This architecture should remain visible throughout slides 8-26.

Business Event

      ↓

 EventBridge

      ↓

     SQS

      ↓

   Lambda

      ↓

Step Functions

      ↓

 DynamoDB

Each service represents:

EventBridge = Routing

SQS = Reliability

Lambda = Processing

Step Functions = Orchestration

DynamoDB = Persistence

=====================================================
SLIDE 1
=====================================================

Purpose:
Title Page

Content:

Building Reliable Event-Driven Serverless Applications on AWS

AWS Learning Journey

Presenter
Team
Date

Visual Placeholder:

[INSERT TITLE IMAGE]

Animation:
Title fade-in
Subtitle slide-up

=====================================================
SLIDE 2
=====================================================

Purpose:
Agenda

Content:

1. Project Overview
2. Scrum Overview
3. Event-Driven Architecture
4. AWS Architecture Journey
5. Key Takeaways

Visual:
Modern roadmap timeline

=====================================================
SLIDE 3
=====================================================

Purpose:
Project Overview

IMPORTANT:
Leave all content empty.

Create only layout.

Layout:

Large Hero Section

Placeholders:

[PROJECT IMAGE]

[PROJECT SUMMARY]

[TECHNOLOGY STACK]

Do NOT generate content.

=====================================================
SLIDE 4
=====================================================

Purpose:
Team Structure

IMPORTANT:
Leave all content empty.

Create only layout.

Placeholders:

[TEAM STRUCTURE IMAGE]

[MY ROLE]

[RESPONSIBILITIES]

Do NOT generate content.

=====================================================
SLIDE 5
=====================================================

Purpose:
Learning Journey

IMPORTANT:
Leave all content empty.

Create only layout.

Visual Timeline:

Start
↓
AWS Fundamentals
↓
Serverless
↓
Event-Driven Systems
↓
Current Presentation

Placeholder:

[LEARNING JOURNEY CONTENT]

=====================================================
SLIDE 6
=====================================================

Purpose:
Scrum Fundamentals

Title:
What is Scrum?

Content:

- Agile framework
- Iterative delivery
- Incremental value
- Continuous feedback

Visual:

Product Backlog

↓

Sprint Planning

↓

Development

↓

Review

↓

Retrospective

Animation:
Loop animation

=====================================================
SLIDE 7
=====================================================

Purpose:
Scrum Workflow

Title:
How Scrum Supports Delivery

Content:

- User Stories
- Sprint Goal
- Daily Scrum
- Sprint Review
- Continuous Improvement

Visual:

Sprint Timeline

Backlog

↓

Planning

↓

Development

↓

Testing

↓

Review

Animation:
Timeline progress effect

=====================================================
SLIDE 8
=====================================================

Purpose:
Start Technical Journey

Title:
Why Event-Driven Architecture?

Content:

Traditional Systems

- Tight coupling
- Difficult scaling
- Hard maintenance

Visual:

Traditional Architecture
vs
Event-Driven Architecture

Animation:
Transform traditional architecture into event-driven architecture

=====================================================
SLIDE 9
=====================================================

Purpose:
Architecture Overview

Show Entire Architecture

Business Event

↓

EventBridge

↓

SQS

↓

Lambda

↓

Step Functions

↓

DynamoDB

Only introduce the flow.

Do NOT explain details yet.

Animation:
Architecture build-up sequence

=====================================================
SLIDE 10
=====================================================

Purpose:
First Challenge

Question:

How do we know where an event should go?

Highlight:
EventBridge

Panel Content:

Problem:
Routing

Solution:
EventBridge

=====================================================
SLIDE 11
=====================================================

Purpose:
EventBridge Concepts

Content:

- Event
- Event Bus
- Rules
- Targets

Animation:

Event

↓

Rule Match

↓

Target

=====================================================
SLIDE 12
=====================================================

Purpose:
Why EventBridge?

Content:

Loose Coupling

Producer

↓

EventBridge

↓

Multiple Consumers

Visual comparison:

Direct Calls
vs
Event-Driven

=====================================================
SLIDE 13
=====================================================

Purpose:
Transition

Question:

Routing is solved.

What happens during traffic spikes?

Animation:

Hundreds of events enter the architecture

=====================================================
SLIDE 14
=====================================================

Purpose:
SQS Overview

Highlight:
SQS

Content:

- Message Buffering
- Reliability
- Decoupling

Animation:

Queued messages build inside the queue

=====================================================
SLIDE 15
=====================================================

Purpose:
SQS Deep Dive

Content:

- Standard Queue
- FIFO Queue
- Visibility Timeout

Visual:

Message Lifecycle

Received

↓

Processing

↓

Deleted

=====================================================
SLIDE 16
=====================================================

Purpose:
Failure Handling

Content:

- Retry
- DLQ
- Idempotency

Visual:

Message

↓

Failure

↓

Retry

↓

Success

or

↓

DLQ

=====================================================
SLIDE 17
=====================================================

Purpose:
Transition

Question:

Who processes these messages?

Highlight:
Lambda

Event travels to Lambda

=====================================================
SLIDE 18
=====================================================

Purpose:
Lambda Overview

Content:

- Triggers
- Handler
- Execution
- Environment Variables

Animation:

Request enters

↓

Lambda executes

↓

Response returns

=====================================================
SLIDE 19
=====================================================

Purpose:
Cold Start Deep Dive

Content:

1. Container Provisioning
2. Runtime Initialization
3. Code Loading
4. Dependency Loading

Animation:

Progressive initialization sequence

=====================================================
SLIDE 20
=====================================================

Purpose:
Concurrency

Content:

- Automatic Scaling
- Parallel Execution

Animation:

One request

↓

One Lambda

Then

Many requests

↓

Many Lambdas

=====================================================
SLIDE 21
=====================================================

Purpose:
Transition

Question:

What if the workflow becomes more complex?

Visual:

Validate

↓

Payment

↓

Inventory

↓

Notification

=====================================================
SLIDE 22
=====================================================

Purpose:
Step Functions Overview

Highlight:
Step Functions

Content:

- Workflow Orchestration
- State Management
- Retry
- Error Handling

Animation:

State Machine traversal

=====================================================
SLIDE 23
=====================================================

Purpose:
Workflow Resilience

Content:

- Retry
- Catch
- Timeout

Animation:

Failure

↓

Retry

↓

Recovery

=====================================================
SLIDE 24
=====================================================

Purpose:
Transition

Question:

Where do we store the final result?

Highlight:
DynamoDB

=====================================================
SLIDE 25
=====================================================

Purpose:
DynamoDB

Content:

- Partition Key
- Sort Key
- GSI
- Access Patterns

Visual:

Workflow Output

↓

DynamoDB

=====================================================
SLIDE 26
=====================================================

Purpose:
Architecture Replay

This is the most important slide.

AUTO PLAY FULL JOURNEY

Business Event

↓

EventBridge

↓

SQS

↓

Lambda

↓

Step Functions

↓

DynamoDB

Each component should:

- Glow when active
- Show responsibilities
- Animate event movement
- Activate arrows

This slide should feel like a live demo.

=====================================================
SLIDE 27
=====================================================

Purpose:
Architecture Responsibilities Summary

Visual Only

Routing

↓

Reliability

↓

Processing

↓

Orchestration

↓

Persistence

Then map them to:

EventBridge

↓

SQS

↓

Lambda

↓

Step Functions

↓

DynamoDB

Minimal text.

Strong visual impact.

=====================================================
FINAL EXPERIENCE GOAL
=====================================================

The audience should feel like they are following the journey of one event through a system.

Avoid the feeling of:
"Here is another AWS service."

Create the feeling of:
"We are progressively solving architectural problems."

Every new service appears because the previous service could not solve the next challenge.

The presentation should feel more like an interactive architecture simulator than a traditional PowerPoint deck.