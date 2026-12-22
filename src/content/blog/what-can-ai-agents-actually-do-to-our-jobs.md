---
title: Can We Really Be Replaced by AI? What Can AI Agents Actually Do to Our Jobs?
description: >-
  Beyond Automation: Understanding the Role of Agentic AI in Enterprise
  Workflows
author: Kanisius Wahyu Santoso
cover: ../../assets/blog/54b13e25-12e2-4458-a51d-263951b34560.gif
date: 2026-12-22
lang: en
translationKey: apa-yang-sebenarnya-ai-bisa-lakukan
---
study research: [https://drive.google.com/file/d/1KrJaiD9qXRdH6BtdOhK24AZP_qUNNCYm/view?usp=drive_link](https://drive.google.com/file/d/1KrJaiD9qXRdH6BtdOhK24AZP_qUNNCYm/view?usp=drive_link)

*How AI agents, workflow orchestration, and human oversight can close the gap between the business processes an organization designs and how they are actually carried out.*

## 1. The Execution Gap: When Documented Processes Don't Run as Designed

Most companies already have a fairly clear operational structure. Standard Operating Procedures (SOPs), Responsibility Assignment Matrices (RACI), and workflow diagrams are used to define how work should be done, who is responsible for it, and how it moves from one part of the organization to another.

However, a well-documented process does not always lead to efficient execution.

For example, a procurement request may require information from finance, management approval, vendor verification, and data updates in an Enterprise Resource Planning (ERP) system. Each of those activities may already have its own procedure. Yet the overall process can still stall because of incomplete information, inconsistent data, unclear task ownership, or manual coordination across departments.

This problem is not always caused by poor documentation. Often, the issue lies in how the process is actually executed.

Research by Badakhshan et al. (2022), using a case study of eight international companies, shows how *process mining* can provide visibility into how business processes are executed through digital activity data (*event data*). Their study highlights the importance of process visualization, performance analysis, and evidence-based managerial intervention.

This distinction matters: a process diagram describes how work *should* run, while operational data shows how work *actually* happens.

A company may already know who is responsible for approving an invoice. But that information does not explain why the same invoice has still not been processed after three days.

Between the processes an organization designs and the processes it actually runs, there is a gap that deserves attention when developing enterprise automation.

## 2. From Traditional Automation to Context-Aware Execution

Traditional automation technologies still play an important role. However, their effectiveness depends heavily on the characteristics of the work they handle.

Robotic Process Automation (RPA), for example, is very useful for automating repetitive digital activities with structured inputs and predictable interaction patterns. Examples include moving data between systems, extracting information from specific columns, and entering information into business applications.

Meanwhile, a workflow engine serves a different purpose. It coordinates business activities through predefined rules, states, conditions, and approval paths.

Both work well when the logic of a process is clear and can be defined.

However, business processes in organizations often involve unstructured information, contextual interpretation, and exceptions that cannot be fully represented through static rules.

As an illustration, consider invoice processing. Conventional automation may extract the invoice number, calculate the payment total, and update accounting records. But what if the supplier name on the invoice differs from the name recorded in the contract? What if the supporting documents contain unusual terms?

The problem is no longer simply moving information. The system needs to understand the available evidence, compare multiple sources, and decide whether the discrepancy can be handled automatically or must be escalated to a person.

Ng et al. (2021), through a systematic literature review of *intelligent automation*, discuss the development and limitations of automation approaches as they face work of increasing complexity.

Generative AI introduces an additional capability: processing unstructured information and understanding context. However, the ability to produce a plausible interpretation does not guarantee that the action taken is also correct.

This is where an important principle comes in:

**AI should not replace deterministic automation when deterministic automation is sufficient. AI should complement existing systems when a process genuinely requires contextual interpretation and dynamic decision-making.**

With that in mind, an enterprise automation architecture can combine RPA, workflow engines, conventional business rules, and AI agents without having to replace all the technology already in use.

![](../../assets/blog/image.png)

## 3. What Makes an AI Agent Different from a Chatbot?

AI-based chatbots generally respond to user requests. Agentic AI systems, by contrast, can go further: they interact with various tools and carry out tasks to achieve a specific goal.

Conceptually, an AI agent can be understood through three main components:

- **Model:** provides the ability to reason and interpret.
- **Tools:** give access to external systems, APIs, databases, and other operational resources.
- **Instructions and policies:** define goals, boundaries, and permitted actions.

This model is consistent with OpenAI's engineering guide, *A Practical Guide to Building AI Agents* (2026).

For example, an agent for invoice processing can be given responsibility for validating an invoice against purchase orders and supplier data.

Its tasks may include:

1. Retrieve invoice documents and extract the required information.
2. Access purchase orders through authorized APIs.
3. Compare amounts, supplier identities, and contract terms.
4. Identify incomplete or inconsistent information.
5. Produce validation results in a structured format.
6. Escalate exceptions outside its authority to a human.

The fundamental difference is that an agent produces operational outputs, not just text-based responses.

Those outputs must be verifiable through source records, validation results, execution logs, and the final state of the systems it accessed.

Agents also need to be evaluated against measurable criteria. A convincing explanation is not proof that an external action was actually carried out successfully.

## 4. Multi-Agent Systems: Specialization and Coordination

As business processes grow more complex, one architecture worth considering is dividing responsibilities among several agents with different specializations.

However, using many agents does not automatically produce a better system than using a single agent.

In its engineering publication *Building Effective Agents* (2024), Anthropic recommends starting with the simplest architecture that meets the need. Additional complexity in the form of orchestration and multiple agents should be introduced when it produces measurable improvement.

Where responsibilities can genuinely be separated, a multi-agent approach can provide clearer role boundaries.

In invoice processing, for example, responsibilities could be divided as follows:

| Agent | Responsibility |
| -------------------- | ------------------------------------------------- |
| Intake Agent | Normalize incoming documents |
| Validation Agent | Check data completeness and rules |
| Reconciliation Agent | Compare data across systems |
| Execution Agent | Perform authorized system updates |
| Notification Agent | Send notifications of results or exceptions |

These agents do not have to operate independently without constraints. An *orchestrator* coordinates their work.

The orchestrator manages task assignment, workflow state, retries, deadlines, duplicate prevention, and escalation. Meanwhile, each agent performs its specific task within defined boundaries.

This separation matters because reasoning and process control are two different engineering responsibilities.

An AI model may determine that a document needs additional review. But it is the orchestrator that should decide how that task is queued, assigned, monitored, and resumed.

## 5. The Handoff Problem: Structured Contracts Between Agents

One of the main challenges in distributed automation is preserving context as work moves from one execution stage to the next.

If one agent only sends a free-text message to another, important information can become ambiguous or even disappear.

A better approach is to treat every *handoff* as an exchange of structured information governed by a predefined contract.

For example, a Validation Agent should not simply return:

"The invoice looks correct."

It should produce an output that includes:

- Task identity and execution status.
- Validated invoice information.
- Source records used in the check.
- Validation rules applied.
- Discrepancies found.
- Data sensitivity classification.
- Recommended next action.

With this approach, each unit of work becomes a standardized information object that other agents, workflow engines, and human reviewers can use.

That contract needs to define data schemas, mandatory fields, valid statuses, and error conditions.

In addition, information about *data provenance* should be preserved: where the information came from, which document version was used, and what checks were performed.

This approach makes the process easier to resume after a failure, inspect during an audit, and evaluate at every execution stage.

## 6. Orchestration, State Management, and Observability

An enterprise agentic AI system is not simply a collection of models connected through APIs.

It requires adequate execution infrastructure.

The orchestrator must manage the lifecycle of every task, including:

- Task creation and unique identity.
- Execution status and state-transition rules.
- Routing tasks to the appropriate agent.
- Retry policies and timeout handling.
- Idempotency and duplicate prevention.
- Approval and escalation mechanisms.
- Final task execution status.

State management becomes especially important here.

Imagine an Execution Agent successfully updates an accounting system, but the service fails before the result is recorded. If the workflow simply repeats the same action without checking the previous transaction status, the system may create duplicate transactions.

That is why task execution needs to account for idempotency, external transaction status, and recovery mechanisms.

Observability also cannot rely on application logs alone.

Companies need to know which tasks ran, which agents were involved, which external tools were called, which validation conditions were met, and whether the final result was actually confirmed.

The system should store three distinct categories of information:

1. **Process state:** the task status and current execution progress.
2. **Event logs:** a chronological record of important activities during execution.
3. **Artifacts:** supporting documents, validation results, approvals, and other evidence.

These three mechanisms form the foundation for operational reliability and auditability.

![image.png](../../assets/blog/image-1.png)

## 7. Governance: Defining the Boundaries of AI Autonomy

Agents with access to enterprise systems also introduce new operational and security risks.

Agents may process sensitive information, interact with external services, or take actions with financial or organizational consequences.

Therefore, the level of autonomy should be defined through explicit policy, not by treating a model's confidence score as permission to act.

The NIST AI Risk Management Framework and Generative AI Profile (NIST AI 600-1, 2024) provide a foundation for understanding risks related to reliability, confabulation, information security, privacy, and human-AI interaction.

In practice, enterprise policies need to define:

- What information agents may access.
- Which operations they can perform independently.
- Which actions require prior approval.
- Which conditions require escalation.
- How decisions and external actions are recorded.

Access rights should follow the principle of *least privilege*. An agent responsible for validating invoices does not automatically need permission to approve payments or change a supplier's bank details.

Human oversight also needs to be integrated into the workflow as a formal control mechanism.

An agent should stop and request human intervention when it encounters conflicting data, insufficient evidence, actions outside its authority, or consequences that are difficult to reverse.

Importantly, the human reviewer should receive a structured evidence package, not just a generic notification.

That package should contain the relevant records, validation results, discrepancies, applicable policies, and the available action options.

The goal is not to remove humans from operational processes, but to ensure that human involvement happens when judgment, accountability, and risk management are genuinely required.

## 8. Measuring Whether Automation Truly Delivers Value

Deploying AI agents does not automatically produce operational improvement.

Companies need to establish a *baseline* before implementation and evaluate results after the system is deployed.

Some relevant metrics include:

| Metric | What It Measures |
| -------------------------------- | ----------------------------------------------------------------- |
| End-to-end cycle time | Total time to complete one case |
| Handoff waiting time | Waiting time between execution stages |
| Straight-through processing rate | Percentage of cases completed without manual intervention |
| Exception rate | Percentage of cases requiring special handling |
| First-pass success rate | Percentage of cases completed correctly without rework |
| Cost per case | Operational cost of processing one case |
| Error leakage | Errors that pass through to a downstream system or customer |
| SLA compliance | Percentage of cases completed within the service target |

These metrics should be analyzed together.

For example, a rise in the *straight-through processing rate* is not necessarily an improvement if the system also creates more errors at the next stage.

Likewise, a reduction in processing time is not necessarily an improvement if it comes at the cost of compliance or data quality.

The purpose of measurement is to ensure that automation improves the overall process, not merely speeds up one particular activity.

![image.png](../../assets/blog/image-2.png)

## 9. A Practical Implementation Approach

Building a large-scale multi-agent architecture is not the right first step for every company.

A more rational implementation approach starts with process analysis.

First, identify workflows that have sufficiently high transaction volume, observable execution data, and operational risk that can still be contained.

Next, establish a baseline covering processing time, waiting time, exception frequency, rework, and cost per case.

Then identify which activities should remain deterministic and which genuinely require contextual interpretation.

Introduce agents only when their capabilities can address the limitations that have been identified.

The initial implementation should already include structured input-output contracts, controlled tool access, execution logs, state management, and explicit human approval points.

Run the system as a limited pilot before granting broader execution authority.

Compare the results with the initial baseline, including failure rates, operational cost, human intervention needs, and quality of work.

Only after the architecture shows measurable improvement should the company consider adding more agents or applying it to other business processes.

## Conclusion

The future of enterprise automation should not be understood as a shift from traditional automation to fully autonomous AI.

The more accurate direction is coordinated execution, where deterministic systems, AI agents, and human decision-makers work within a single governance structure.

RPA remains relevant for repetitive activities. Workflow engines remain an important component for coordinating deterministic processes. AI agents introduce contextual interpretation and tool-based execution where conventional approaches are no longer sufficient.

However, the effectiveness of such systems depends not only on the intelligence of the models they use.

Their success is also determined by the quality of handoffs, the reliability of orchestration, the integrity of operational data, the boundaries of autonomy, and the ability to verify every action taken.

Ultimately, the success of enterprise automation should not be measured by how many tasks AI claims it can perform, but by how reliably an organization can complete, measure, and account for its entire business processes.

---

## References

1. Badakhshan, P., et al. (2022). *Creating business value with process mining*. The Journal of Strategic Information Systems, 31(4), 101745. [https://doi.org/10.1016/j.jsis.2022.101745](https://doi.org/10.1016/j.jsis.2022.101745)
2. Ng, K. K. H., et al. (2021). *A systematic literature review on intelligent automation: Aligning concepts from theory, practice, and future perspectives*. Advanced Engineering Informatics, 47, 101246. [https://doi.org/10.1016/j.aei.2021.101246](https://doi.org/10.1016/j.aei.2021.101246)
3. Mosqueira-Rey, E., et al. (2022). *Human-in-the-loop machine learning: A state of the art*. Artificial Intelligence Review, 56, 3005–3054. [https://doi.org/10.1007/s10462-022-10246-w](https://doi.org/10.1007/s10462-022-10246-w)
4. Chang, Y., et al. (2024). *A Survey on Evaluation of Large Language Models*. ACM Transactions on Intelligent Systems and Technology, 15(3). [https://doi.org/10.1145/3641289](https://doi.org/10.1145/3641289)
5. Rosemann, M., et al. (2024). *Business process management in the age of AI – three essential drifts*. Information Systems and E-Business Management, 22, 415–429. [https://doi.org/10.1007/s10257-024-00689-9](https://doi.org/10.1007/s10257-024-00689-9)
6. NIST. (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*. [https://doi.org/10.6028/NIST.AI.100-1](https://doi.org/10.6028/NIST.AI.100-1)
7. NIST. (2024). *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (AI 600-1)*. [https://doi.org/10.6028/NIST.AI.600-1](https://doi.org/10.6028/NIST.AI.600-1)
8. Anthropic. (2024). *Building Effective Agents*. [https://www.anthropic.com/research/building-effective-agents](https://www.anthropic.com/research/building-effective-agents)
9. OpenAI. (2026). *A Practical Guide to Building AI Agents*. [https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)
10. Chowa, S. S., et al. (2026). *From language to action: A review of large language models as autonomous agents and tool users*. Artificial Intelligence Review, 59, 71. [https://doi.org/10.1007/s10462-025-11471-9](https://doi.org/10.1007/s10462-025-11471-9)
