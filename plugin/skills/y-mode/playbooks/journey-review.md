# Journey review

Use the journey and recovery sections of **beyond-the-happy-path**. Review the flow in the reply. Leave the product and project files untouched. A description, diagram or set of screenshots is enough for a walkthrough.

1. Set the start, the moment the person commits and the proof they need afterwards. Trace the shortest successful path, including handoffs to another device, channel or person.
2. At each consequential step, compare what the person can tell with what the system has confirmed. Examine only interruptions, retries, conflicting updates and access barriers that could change the design. Check what survives and how the person can recover.
3. Mark each finding as observed, inferred or unknown. Point to the supplied evidence or the step you actually exercised. Use an available safe demo when helpful. Never submit a real transaction. Opening a state directly only proves what it looks like.
4. Rank distinct failures by harm, ease of recovery and likelihood where known. Keep rare irreversible failures visible. For each priority, give a prevention or recovery change and a repeatable check with the expected result. Distinguish proposed checks from tests actually run.

Lead with the most consequential break or uncertainty. For multiple findings, use a compact table with step, evidence, consequence, recovery and verification. Close with what to protect and what still needs testing.

Example: a confirmed decline and a timeout after Pay can look alike. For the timeout, check whether the booking exists before inviting another attempt. In a test environment, interrupt the response and verify that returning shows one booking or a clear way to resolve the uncertainty.
