# Technical Knowledge Document

## Building Reliable Event-Driven Serverless Applications on AWS

---

# 1. Technical Section Objective

The technical section must explain one continuous architecture rather than presenting AWS services independently.

The audience should follow the lifecycle of a single business event:

```text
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
```

The architectural responsibility of each service is:

| AWS Service        | Primary Responsibility                  |
| ------------------ | --------------------------------------- |
| Amazon EventBridge | Event routing                           |
| Amazon SQS         | Message buffering and reliable delivery |
| AWS Lambda         | Serverless computation                  |
| AWS Step Functions | Workflow orchestration                  |
| Amazon DynamoDB    | Persistent state/data                   |

The narrative must follow this logic:

```text
Business Event
      ↓
How do we route it?
      ↓
EventBridge

Routing is solved.
What happens during traffic spikes or temporary failures?
      ↓
SQS

Messages are safely queued.
Who processes them?
      ↓
Lambda

Processing works.
What if the business logic becomes a multi-step workflow?
      ↓
Step Functions

Workflow is orchestrated.
Where is the final state stored?
      ↓
DynamoDB
```

The audience should feel that every AWS service is introduced because the previous component cannot solve the next architectural problem.

---

# 2. Event-Driven Architecture

## 2.1 What is Event-Driven Architecture?

Event-driven architecture is a system design where components communicate through events rather than relying primarily on direct synchronous calls.

An event represents something that happened.

Examples:

```text
OrderCreated
PaymentCompleted
UserRegistered
FileUploaded
TransactionCompleted
```

A producer publishes an event.

One or more consumers react to that event.

Basic model:

```text
Producer
   ↓
Event
   ↓
Event Router / Broker
   ↓
Consumer
```

The producer does not need to know exactly how every consumer works.

---

# 3. Why Event-Driven Architecture?

## Traditional tightly coupled architecture

A traditional design might look like:

```text
Application
   ↓
Payment Service
   ↓
Inventory Service
   ↓
Notification Service
   ↓
Database
```

The application may directly call every downstream service.

Problems:

* Tight coupling
* Difficult scaling
* Failure propagation
* Harder maintenance
* Changes in one service can affect other services
* Synchronous dependencies can increase latency

---

## Event-driven design

Instead:

```text
Producer
   ↓
Event
   ↓
EventBridge
   ↓
Multiple Consumers
```

The producer publishes an event without directly controlling every consumer.

Benefits:

* Loose coupling
* Independent consumers
* Easier scaling
* Better extensibility
* Failure isolation
* Asynchronous processing

---

# 4. The Complete AWS Architecture

The technical architecture is:

```text
                    Business Event
                          │
                          ▼
                  ┌─────────────────┐
                  │  EventBridge    │
                  │     Routing     │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │      SQS        │
                  │ Reliability /   │
                  │    Buffering    │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │     Lambda      │
                  │    Processing   │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │ Step Functions  │
                  │  Orchestration  │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │    DynamoDB     │
                  │   Persistence   │
                  └─────────────────┘
```

The five architectural responsibilities are:

```text
EventBridge → Routing
SQS         → Reliability
Lambda      → Processing
Step Func.  → Orchestration
DynamoDB    → Persistence
```

---

# 5. Amazon EventBridge — Routing

## 5.1 Why do we need EventBridge?

The first architectural problem is:

> How do we know where an event should go?

A producer may generate many different events.

Example:

```text
OrderCreated
PaymentCompleted
UserRegistered
OrderCancelled
```

We do not want the producer to contain logic such as:

```text
IF event = OrderCreated
    call Service A

IF event = PaymentCompleted
    call Service B

IF event = UserRegistered
    call Service C
```

That creates coupling.

EventBridge provides event routing.

---

# 6. EventBridge Core Concepts

There are four concepts that must be understood.

## Event

An event is a JSON object describing something that happened.

Conceptually:

```json
{
  "source": "order-service",
  "detail-type": "OrderCreated",
  "detail": {
    "orderId": "12345"
  }
}
```

Important fields include:

* Source
* Detail type
* Detail
* Event metadata

---

## Event Bus

An event bus receives events and evaluates them against rules.

Conceptually:

```text
Producer
   ↓
Event Bus
```

The event bus acts as the central routing layer.

---

## Rules

Rules determine which events should be routed to which targets.

Example:

```text
IF
source = order-service
AND
detail-type = OrderCreated

THEN
send event to SQS
```

Flow:

```text
Event
  ↓
Event Bus
  ↓
Rule Matching
  ↓
Target
```

---

## Targets

A target is the destination selected by a rule.

Examples can include:

* SQS
* Lambda
* Step Functions
* SNS
* Other AWS services

For this architecture:

```text
EventBridge
      ↓
SQS
```

---

# 7. EventBridge Loose Coupling

Without EventBridge:

```text
Producer
   ├──→ Consumer A
   ├──→ Consumer B
   └──→ Consumer C
```

The producer needs knowledge about downstream consumers.

With EventBridge:

```text
                 ┌──→ Consumer A
                 │
Producer → EventBridge
                 │
                 ├──→ Consumer B
                 │
                 └──→ Consumer C
```

The producer only publishes the event.

The routing logic is separated from the producer.

This allows new consumers to be added without modifying the original producer.

---

# 8. EventBridge Important Technical Concepts

The presentation should understand:

### Event filtering

Rules can match event attributes.

Example:

```text
source = "order-service"
detail-type = "OrderCreated"
```

Only matching events are routed.

### Fan-out

One event can be routed to multiple targets.

```text
                 ┌──→ SQS
                 │
EventBridge ─────┼──→ Lambda
                 │
                 └──→ Step Functions
```

### Asynchronous routing

The producer does not need to synchronously wait for every downstream consumer.

### Decoupling

EventBridge separates event production from event consumption.

---

# 9. Transition: EventBridge Is Not Enough

At this point routing is solved.

But a new problem appears:

> What happens when hundreds or thousands of events arrive at once?

Example:

```text
10 events/sec
       ↓
100 events/sec
       ↓
1,000 events/sec
```

The downstream processor may not be able to process every event immediately.

If events are sent directly to the processor, traffic spikes can create pressure.

We need a buffer.

That leads to Amazon SQS.

---

# 10. Amazon SQS — Reliability and Buffering

## 10.1 What is SQS?

Amazon Simple Queue Service is a managed message queue.

It allows producers to send messages to a queue while consumers process them later.

Architecture:

```text
Producer
   ↓
SQS Queue
   ↓
Consumer
```

In this architecture:

```text
EventBridge
      ↓
SQS
      ↓
Lambda
```

---

# 11. Why SQS?

SQS solves three major problems:

### 1. Buffering

Messages can wait in the queue when consumers are busy.

```text
EventBridge
     ↓
┌───────────────┐
│ Message       │
│ Message       │
│ Message       │
│ Message       │
└───────────────┘
     ↓
  Lambda
```

The queue absorbs temporary traffic spikes.

---

### 2. Decoupling

The producer does not need the consumer to be immediately available.

```text
EventBridge → SQS
                 ↓
              Lambda
```

---

### 3. Reliability

Messages remain available for processing until successfully handled and deleted.

This provides resilience against temporary processing failures.

---

# 12. SQS Message Lifecycle

The key lifecycle is:

```text
Message Sent
     ↓
Message Available
     ↓
Message Received
     ↓
Message In-flight
     ↓
Processing
     ↓
Delete Message
```

If processing fails:

```text
Message
   ↓
Receive
   ↓
Processing Failure
   ↓
Message becomes visible again
   ↓
Retry
```

---

# 13. Visibility Timeout

Visibility timeout is a critical SQS concept.

When a consumer receives a message, SQS temporarily hides that message from other consumers.

```text
Message
   ↓
Consumer receives
   ↓
Visibility Timeout
   ↓
Consumer processes
   ↓
Delete
```

If the consumer successfully processes the message:

```text
Processing successful
       ↓
Delete message
```

If the consumer fails before deleting it:

```text
Processing failed
       ↓
Visibility timeout expires
       ↓
Message becomes available again
       ↓
Retry
```

The visibility timeout should be configured appropriately for the expected processing duration.

---

# 14. Standard Queue vs FIFO Queue

## Standard Queue

Designed for high throughput and scalable asynchronous processing.

Characteristics:

* Very high throughput
* At-least-once delivery
* Messages can potentially be delivered more than once
* Ordering is not guaranteed

This means consumers should generally be designed to be idempotent.

---

## FIFO Queue

FIFO means:

```text
First In
First Out
```

Used when ordering and/or deduplication requirements are important.

Conceptually:

```text
Message A
Message B
Message C

Processing:
A → B → C
```

FIFO provides stronger ordering semantics than Standard queues, subject to the queue's FIFO/grouping model.

---

# 15. Retry and Dead-Letter Queue

A message may repeatedly fail.

Example:

```text
Message
   ↓
Lambda
   ↓
Failure
   ↓
Retry
   ↓
Failure
   ↓
Retry
   ↓
Failure
```

Repeated failures should not continue indefinitely.

A Dead-Letter Queue (DLQ) provides a place to isolate messages that could not be successfully processed.

```text
                  ┌──→ Success
                  │
Message → Process ┤
                  │
                  └──→ Failure
                         ↓
                       Retry
                         ↓
                      Retry limit
                         ↓
                        DLQ
```

The DLQ helps operations teams inspect failed messages without blocking healthy traffic.

---

# 16. Idempotency

Because distributed systems can retry messages, the same logical event may be processed more than once.

Example:

```text
OrderCreated
     ↓
Lambda processes order
     ↓
Database updated
     ↓
Delete acknowledgement fails
     ↓
Message is delivered again
```

Without idempotency:

```text
Order processed
Order processed again
```

This can create incorrect results.

An idempotent operation produces the same final result even if executed multiple times.

Example:

```text
Event ID = 12345
```

The system can track processed event IDs.

Conceptually:

```text
IF event_id already processed
    ignore duplicate
ELSE
    process event
    record event_id
```

Idempotency is especially important in event-driven systems because retries are normal behavior.

---

# 17. Transition: Who Processes the Messages?

SQS solves buffering and reliability.

But the queue itself does not perform the business logic.

The next question is:

> Who processes these messages?

The answer is AWS Lambda.

---

# 18. AWS Lambda — Serverless Processing

## 18.1 What is Lambda?

AWS Lambda is a serverless compute service that runs code in response to events.

The developer provides:

* Code
* Runtime
* Configuration

AWS manages the underlying infrastructure.

Conceptually:

```text
Event
  ↓
Lambda Invocation
  ↓
Function Code
  ↓
Result
```

---

# 19. Lambda in This Architecture

The flow becomes:

```text
EventBridge
     ↓
SQS
     ↓
Lambda
```

Lambda consumes messages from SQS and executes the business processing logic.

Conceptually:

```text
SQS Message
     ↓
Lambda Trigger
     ↓
Handler
     ↓
Business Logic
     ↓
Success / Failure
```

---

# 20. Lambda Handler

A Lambda function contains a handler.

Conceptually:

```text
Incoming Event
      ↓
Handler
      ↓
Business Logic
      ↓
Response
```

The handler is the entry point for the function invocation.

The function can:

* Parse the event
* Validate data
* Perform calculations
* Call AWS services
* Call databases
* Start workflows
* Return success/failure

---

# 21. Lambda Execution Lifecycle

A simplified execution model:

```text
Invocation
   ↓
Execution Environment
   ↓
Runtime Initialization
   ↓
Code Initialization
   ↓
Handler Execution
   ↓
Response
```

The execution environment may be reused for subsequent invocations.

This is important for understanding cold starts.

---

# 22. Lambda Cold Start

A cold start occurs when Lambda needs to initialize a new execution environment before processing the request.

Conceptually:

```text
Request
  ↓
Container / Execution Environment Provisioning
  ↓
Runtime Initialization
  ↓
Code Loading
  ↓
Dependency Loading
  ↓
Handler Execution
```

The major initialization stages to understand are:

1. Execution environment provisioning
2. Runtime initialization
3. Code loading
4. Dependency initialization
5. Handler execution

Cold starts can add latency.

Warm invocation:

```text
Existing Environment
       ↓
Handler
```

Cold invocation:

```text
New Environment
       ↓
Initialization
       ↓
Handler
```

---

# 23. Lambda Concurrency

Lambda can process multiple invocations concurrently.

Example:

```text
1 request
   ↓
1 Lambda execution
```

Then:

```text
100 requests
     ↓
Multiple concurrent Lambda executions
```

Conceptually:

```text
             ┌──→ Lambda
             ├──→ Lambda
SQS ─────────┼──→ Lambda
             ├──→ Lambda
             └──→ Lambda
```

This provides automatic scaling for event-driven workloads.

However, concurrency should still be controlled when downstream systems have capacity limits.

Important concepts:

* Concurrency
* Reserved concurrency
* Scaling
* Batch size
* Throttling

---

# 24. Lambda + SQS

SQS and Lambda work together as an event-driven consumer pattern.

Conceptually:

```text
SQS Queue
   ↓
Lambda Event Source Mapping
   ↓
Lambda Function
```

Lambda polls the queue on behalf of the application and invokes the function when messages are available.

The system can process messages in batches.

The architecture therefore becomes:

```text
EventBridge
     ↓
SQS
     ↓
Lambda
```

Each component has a different responsibility:

```text
EventBridge → Where should the event go?
SQS         → How do we safely hold the event?
Lambda      → How do we process the event?
```

---

# 25. Transition: Processing Is Not the Same as Orchestration

Lambda can perform business logic.

But consider a more complex business process:

```text
Validate Order
      ↓
Process Payment
      ↓
Check Inventory
      ↓
Update Order
      ↓
Send Notification
```

Putting the entire workflow into one Lambda can create a large, difficult-to-maintain function.

Problems include:

* Complex control flow
* Difficult retries
* Difficult error handling
* Long-running workflows
* Hard-to-understand state
* Tightly coupled steps

The next architectural problem is:

> What if the workflow becomes more complex?

This leads to AWS Step Functions.

---

# 26. AWS Step Functions — Orchestration

## 26.1 What is Step Functions?

AWS Step Functions is a workflow orchestration service.

It allows us to define a workflow as a state machine.

Instead of hiding the entire process inside application code, the workflow becomes explicit.

Example:

```text
Validate
   ↓
Payment
   ↓
Inventory
   ↓
Notification
```

---

# 27. State Machine

A Step Functions workflow is represented as a state machine.

Conceptually:

```text
Start
  ↓
Validate
  ↓
Payment
  ↓
Inventory
  ↓
Notification
  ↓
End
```

Each state represents a step in the workflow.

The state machine maintains the workflow's execution state.

---

# 28. Why Step Functions?

Step Functions provides:

### Orchestration

Defines the order of operations.

```text
A → B → C
```

### State Management

Tracks where the workflow is.

```text
Current State = Payment
```

### Error Handling

Defines what happens when a step fails.

### Retry

A failed operation can be retried.

### Catch

A failure can be routed to a recovery or failure state.

### Timeout

A state can be prevented from running indefinitely.

---

# 29. Step Functions Workflow Example

Example:

```text
                Start
                  ↓
              Validate
                  ↓
             Process Payment
                  ↓
             Check Inventory
                  ↓
            Update Database
                  ↓
             Notification
                  ↓
                 End
```

The important concept is that the workflow itself becomes a visible architectural object.

---

# 30. Step Functions Retry

Suppose payment processing temporarily fails.

```text
Payment
   ↓
Failure
   ↓
Retry
   ↓
Payment
   ↓
Success
```

A retry policy can define:

* Number of retry attempts
* Delay between retries
* Backoff behavior

This prevents every temporary failure from immediately becoming a permanent workflow failure.

---

# 31. Step Functions Catch

Not every error should be retried forever.

A workflow can catch an error and move to another state.

Conceptually:

```text
Payment
   ↓
Failure
   ↓
Catch
   ↓
Failure Handler
```

For example:

```text
Payment
   ↓
Failure
   ↓
Notify Failure
   ↓
End
```

---

# 32. Step Functions Timeout

A workflow step should not run forever.

Conceptually:

```text
Start
  ↓
Process Payment
  ↓
Timeout
  ↓
Failure Handling
```

Timeouts prevent stuck executions from remaining active indefinitely.

---

# 33. Lambda vs Step Functions

These services have different responsibilities.

| Lambda               | Step Functions           |
| -------------------- | ------------------------ |
| Executes code        | Orchestrates workflow    |
| Business logic       | Workflow logic           |
| Short computation    | Multi-step process       |
| Function-level retry | Workflow-level retry     |
| Stateless compute    | Maintains workflow state |

They work together rather than replacing each other.

Example:

```text
Step Functions
      ↓
   Lambda
      ↓
Business Logic
```

Step Functions decides **what happens next**.

Lambda performs **the actual computation**.

---

# 34. Transition: Where Does the Result Go?

The workflow is now complete.

But the system needs persistent storage.

Question:

> Where do we store the final result and application state?

This leads to Amazon DynamoDB.

---

# 35. Amazon DynamoDB — Persistence

## 35.1 What is DynamoDB?

Amazon DynamoDB is a managed NoSQL database designed for high-performance, scalable workloads.

In this architecture:

```text
Step Functions
      ↓
DynamoDB
```

The workflow writes the final application state or result to DynamoDB.

---

# 36. DynamoDB Data Model

The most important concepts are:

* Partition Key
* Sort Key
* Global Secondary Index
* Access Patterns

DynamoDB design starts from how the application will query the data.

This is different from designing a traditional relational database primarily around normalized entities.

---

# 37. Partition Key

The partition key determines how DynamoDB distributes data.

Example:

```text
PK = USER#123
```

Items with the same partition-key value belong to the same logical partition-key group.

Example:

```text
PK          SK
------------------------
USER#123    PROFILE
USER#123    ORDER#001
USER#123    ORDER#002
USER#123    ORDER#003
```

The partition key is fundamental to DynamoDB scalability and query design.

---

# 38. Sort Key

A sort key allows multiple related items to be organized under the same partition key.

Example:

```text
PK = USER#123

SK = PROFILE
SK = ORDER#001
SK = ORDER#002
SK = ORDER#003
```

This enables queries such as:

```text
Get all orders for USER#123
```

---

# 39. Global Secondary Index

A Global Secondary Index (GSI) allows data to be queried using a different key structure.

Example primary access pattern:

```text
PK = USER#123
```

But suppose the application needs:

```text
Find all orders by status
```

A GSI can provide an alternative access pattern.

Conceptually:

```text
Main Table
    ↓
GSI
    ↓
Alternative Query Pattern
```

---

# 40. Access Patterns

DynamoDB design should begin with the questions the application needs to answer.

Examples:

```text
Get order by ID
Get all orders for a user
Find orders by status
Find recent orders
```

Then design keys and indexes around those queries.

The key principle:

> Design the DynamoDB data model around access patterns.

---

# 41. Complete Event Journey

The complete technical journey is:

```text
1. Business Event
       ↓
2. EventBridge
       ↓
3. SQS
       ↓
4. Lambda
       ↓
5. Step Functions
       ↓
6. DynamoDB
```

Each step solves a different problem.

---

# 42. Step 1 — Business Event

Something happens in the business system.

Example:

```text
OrderCreated
```

The producer publishes the event.

The producer does not need to know every downstream consumer.

---

# 43. Step 2 — EventBridge

EventBridge receives the event.

It evaluates routing rules.

```text
Event
 ↓
Event Bus
 ↓
Rule Match
 ↓
SQS
```

Responsibility:

```text
ROUTING
```

---

# 44. Step 3 — SQS

The event becomes a message in SQS.

```text
EventBridge
      ↓
SQS
      ↓
Message Queue
```

If traffic increases:

```text
Message
Message
Message
Message
Message
```

The queue absorbs the temporary load.

Responsibility:

```text
RELIABILITY
BUFFERING
DECOUPLING
```

---

# 45. Step 4 — Lambda

Lambda consumes messages from SQS.

```text
SQS
 ↓
Lambda
 ↓
Business Processing
```

Lambda scales based on demand and processes messages without requiring server management.

Responsibility:

```text
PROCESSING
```

---

# 46. Step 5 — Step Functions

Lambda can start a Step Functions workflow.

```text
Lambda
  ↓
Step Functions
  ↓
Validate
  ↓
Payment
  ↓
Inventory
  ↓
Notification
```

The workflow explicitly defines the sequence and failure behavior.

Responsibility:

```text
ORCHESTRATION
```

---

# 47. Step 6 — DynamoDB

The workflow writes the final state.

```text
Step Functions
      ↓
DynamoDB
      ↓
Persistent Application State
```

Responsibility:

```text
PERSISTENCE
```

---

# 48. Complete Responsibility Map

The audience should be able to answer:

### Why EventBridge?

Because we need routing and loose coupling.

### Why SQS?

Because we need buffering, decoupling, and reliable asynchronous processing.

### Why Lambda?

Because we need serverless compute to process events.

### Why Step Functions?

Because we need explicit orchestration, state management, retries, and error handling for multi-step workflows.

### Why DynamoDB?

Because we need scalable persistent application state.

---

# 49. Reliability Model

The architecture should not be presented as simply:

```text
EventBridge → SQS → Lambda → Step Functions → DynamoDB
```

It should be presented as a set of reliability mechanisms.

```text
                 ROUTING
                   ↓
              EventBridge
                   ↓
               BUFFERING
                   ↓
                  SQS
             ↙           ↘
          Retry           DLQ
             ↓
             Lambda
                ↓
          PROCESSING
                ↓
        Step Functions
         ↙     ↓      ↘
      Retry   Catch   Timeout
                ↓
             DynamoDB
```

This demonstrates that reliability exists at multiple layers.

---

# 50. Important Reliability Concepts

The technical section should explain:

## Loose coupling

Services communicate through events rather than tightly coupled direct calls.

## Asynchronous processing

The producer does not need to wait for downstream processing.

## Buffering

SQS absorbs temporary traffic spikes.

## Retry

Temporary failures can be retried.

## Dead-letter queues

Persistent failures can be isolated.

## Idempotency

Repeated delivery should not produce incorrect duplicated effects.

## Workflow recovery

Step Functions can retry or catch failures.

## Persistence

DynamoDB stores the resulting application state.

---

# 51. Important AWS Concepts the Audience Should Know

The technical explanation should also understand the following concepts.

## EventBridge

* Event
* Event bus
* Rule
* Target
* Event pattern
* Filtering
* Fan-out
* Loose coupling

## SQS

* Standard queue
* FIFO queue
* Message
* Visibility timeout
* Polling
* Message deletion
* Retry
* DLQ
* Idempotency

## Lambda

* Function
* Handler
* Runtime
* Invocation
* Execution environment
* Cold start
* Warm start
* Concurrency
* Scaling
* Event source mapping
* Batch processing

## Step Functions

* State machine
* State
* Execution
* Sequential states
* Retry
* Catch
* Timeout
* Workflow state

## DynamoDB

* Table
* Item
* Attribute
* Partition key
* Sort key
* Query
* GSI
* Access pattern
* Scalable NoSQL storage

---

# 52. Technical Narrative for the Presentation

The presentation should follow this exact story.

### Chapter 1 — The Problem

Traditional tightly coupled systems become difficult to scale and maintain.

Question:

> How can we build a system where components can evolve independently?

Introduce:

```text
Event-Driven Architecture
```

---

### Chapter 2 — Routing

Question:

> When an event occurs, where should it go?

Introduce:

```text
EventBridge
```

Explain:

```text
Event
 ↓
Event Bus
 ↓
Rule
 ↓
Target
```

---

### Chapter 3 — Traffic Spikes

Question:

> What happens when events arrive faster than we can process them?

Introduce:

```text
SQS
```

Explain:

```text
Buffer
Retry
Visibility Timeout
DLQ
Idempotency
```

---

### Chapter 4 — Processing

Question:

> Who processes the queued events?

Introduce:

```text
Lambda
```

Explain:

```text
Trigger
 ↓
Execution
 ↓
Concurrency
 ↓
Cold Start
```

---

### Chapter 5 — Complex Workflow

Question:

> What happens when processing becomes a multi-step business workflow?

Introduce:

```text
Step Functions
```

Explain:

```text
State Machine
 ↓
Sequential Steps
 ↓
Retry
 ↓
Catch
 ↓
Timeout
```

---

### Chapter 6 — Persistence

Question:

> Where does the final result live?

Introduce:

```text
DynamoDB
```

Explain:

```text
Partition Key
Sort Key
GSI
Access Patterns
```

---

### Chapter 7 — Full Journey

Replay the entire event:

```text
Business Event
       ↓
  EventBridge
    ROUTING
       ↓
      SQS
  RELIABILITY
       ↓
    Lambda
  PROCESSING
       ↓
Step Functions
 ORCHESTRATION
       ↓
   DynamoDB
  PERSISTENCE
```

The audience should now understand not only what each service is, but why each service exists.

---

# 53. Architecture Replay

The final technical experience should replay the entire lifecycle of one event.

Example:

```text
[OrderCreated]
      │
      │ event
      ▼
[EventBridge]
      │
      │ routed
      ▼
[SQS]
      │
      │ message consumed
      ▼
[Lambda]
      │
      │ workflow started
      ▼
[Step Functions]
      │
      ├── Validate
      ├── Process Payment
      ├── Check Inventory
      └── Complete Order
              │
              ▼
         [DynamoDB]
              │
              ▼
        Final State
```

During the animation:

1. Business event appears.
2. Event travels to EventBridge.
3. EventBridge glows.
4. Routing rule activates.
5. Message enters SQS.
6. Queue visibly buffers the message.
7. Lambda activates.
8. Lambda processes the message.
9. Step Functions activates.
10. Workflow states execute.
11. Retry/error paths can be briefly demonstrated.
12. Final state is written to DynamoDB.
13. Entire architecture becomes highlighted.
14. Responsibilities appear:

```text
Routing
   ↓
Reliability
   ↓
Processing
   ↓
Orchestration
   ↓
Persistence
```

---

# 54. What the Technical Slides Must NOT Do

Do not present the architecture as:

```text
Slide 1: EventBridge
Slide 2: SQS
Slide 3: Lambda
Slide 4: Step Functions
Slide 5: DynamoDB
```

This creates the feeling:

> "Here is another AWS service."

Instead, the narrative must be:

```text
Problem
 ↓
Architectural Decision
 ↓
AWS Service
 ↓
New Capability
 ↓
New Problem
 ↓
Next AWS Service
```

Example:

```text
Need routing
    ↓
EventBridge
    ↓
Routing solved

Need buffering
    ↓
SQS
    ↓
Traffic spike problem solved

Need compute
    ↓
Lambda
    ↓
Processing solved

Need workflow orchestration
    ↓
Step Functions
    ↓
Complex workflow solved

Need persistence
    ↓
DynamoDB
    ↓
Final state stored
```

---

# 55. Final Technical Mental Model

The audience should leave with this mental model:

```text
                 BUSINESS EVENT
                       │
                       ▼
              ┌─────────────────┐
              │   EventBridge   │
              │     ROUTING     │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │      SQS        │
              │   RELIABILITY   │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │     Lambda      │
              │   PROCESSING    │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │ Step Functions  │
              │  ORCHESTRATION  │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │    DynamoDB     │
              │   PERSISTENCE   │
              └─────────────────┘
```

The core message is:

> **EventBridge decides where an event goes. SQS makes delivery resilient. Lambda performs the computation. Step Functions manages complex workflows. DynamoDB stores the resulting state.**

The technical section should therefore be presented as a **progressive architecture journey**, where each AWS service appears only when the system encounters a problem that requires its capability.
# Scrum — Essential Knowledge for Presentation

## Purpose

The Scrum section should take approximately **2–3 slides**.

The goal is NOT to teach Scrum in depth.

The audience only needs to understand:

1. What Scrum is
2. How a Sprint works
3. How Scrum creates continuous feedback and improvement
4. How Scrum connects to the technical development of the project

---

# Slide 1 — What is Scrum?

## Core Concept

**Scrum is an Agile framework for developing and delivering products iteratively and incrementally.**

Scrum is built around three fundamental ideas:

* **Transparency** — everyone can see the current state of the work
* **Inspection** — the team regularly evaluates progress and results
* **Adaptation** — the team changes its plan or approach based on what it learns

The basic idea:

```text
Product Backlog
      ↓
Sprint
      ↓
Working Increment
      ↓
Inspect
      ↓
Adapt
      ↓
Next Sprint
```

### Scrum Accountabilities

Keep this brief:

**Product Owner**

* Maximizes product value
* Orders the Product Backlog

**Scrum Master**

* Helps the team use Scrum effectively
* Removes impediments and supports continuous improvement

**Developers**

* Create the usable product Increment
* Plan and execute the technical work

---

# Slide 2 — How a Scrum Sprint Works

A Sprint is a fixed-length period in which the team works toward a **Sprint Goal** and creates a usable Increment.

```text
Product Backlog
      ↓
Sprint Planning
      ↓
Sprint Backlog + Sprint Goal
      ↓
Development
      ↓
Daily Scrum
      ↓
Usable Increment
      ↓
Sprint Review
      ↓
Sprint Retrospective
      ↓
Next Sprint
```

### Key Scrum Events

**Sprint Planning**

* Decide why the Sprint is valuable
* Select what work can be done
* Plan how the work will be completed

**Daily Scrum**

* Inspect progress toward the Sprint Goal
* Adapt the plan when necessary

**Sprint Review**

* Inspect the Increment with stakeholders
* Gather feedback
* Adapt the Product Backlog

**Sprint Retrospective**

* Inspect how the team worked
* Identify improvements for the next Sprint

### Key Idea

Scrum is a continuous feedback loop:

```text
Build
 ↓
Inspect
 ↓
Learn
 ↓
Adapt
 ↓
Build Again
```

---

# Slide 3 — From Scrum to Technical Architecture

This slide should act as the **bridge between Scrum and AWS**.

Scrum defines **how the team delivers the product**.

The AWS architecture defines **how the product works technically**.

Example:

```text
User Story
    ↓
Sprint Goal
    ↓
Technical Requirement
    ↓
Architecture
    ↓
Implementation
    ↓
Working Increment
    ↓
Sprint Review
    ↓
Feedback
    ↓
Next Sprint
```

### Example Technical Requirement

Suppose the team has a requirement:

> "When an order is created, the system should process it reliably."

The team now needs to solve several technical problems:

```text
How do we route the event?
        ↓
EventBridge

How do we handle traffic spikes and failures?
        ↓
SQS

How do we process the event?
        ↓
Lambda

How do we manage a multi-step workflow?
        ↓
Step Functions

Where do we store the final state?
        ↓
DynamoDB
```

Therefore:

```text
SCRUM
How we build
     ↓
USER STORY
What we need
     ↓
AWS ARCHITECTURE
How we implement it
     ↓
WORKING INCREMENT
What we deliver
```

## Main Message

Do not present Scrum and AWS as two unrelated topics.

The narrative should be:

> **Scrum gives the team a framework for delivering value iteratively. A Sprint turns requirements into working increments, and those requirements lead to technical architecture and implementation decisions.**
