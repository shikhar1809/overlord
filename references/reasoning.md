# Systematic reasoning: toolkit for hard problems

Pick the method that fits the problem. Write the reasoning out when the problem is hard; the act of
writing catches errors that thinking silently does not.

## First principles
1. State the goal precisely.
2. List what is actually true (facts you've verified), separately from what is merely conventional.
3. Rebuild the solution from the true facts up, questioning each inherited assumption.
Use for: strategy, architecture, "why do we do it this way", pricing, any problem stuck in convention.

## Decomposition
Split the problem into sub-problems that are (a) small enough to solve and check alone, and
(b) together cover the whole. MECE: mutually exclusive, collectively exhaustive.
Solve the riskiest or most uncertain piece first.

## Hypothesis-driven debugging
1. Reproduce the failure reliably. If you can't reproduce it, that's the first problem.
2. List every plausible cause, at least three, including "my assumption about X is wrong".
3. For each, name the cheapest observation that would confirm or kill it.
4. Run the observations, most likely and cheapest first.
5. Fix the root cause, not the symptom. Then confirm the original reproduction now passes and
   nothing nearby broke.
6. If two fixes in a row fail, stop and re-read everything: your model of the system is wrong somewhere.

## Decisions under uncertainty
- Generate ≥3 options, including "do nothing" and one unconventional option.
- Criteria first, then scoring: decide what matters (and its weight) before looking at which option wins.
- Reversibility: prefer reversible choices when uncertain; spend analysis on irreversible ones.
- Pre-mortem: "It's six months later and this failed. Why?" Fix the top two reasons now.
- Steelman the loser: state the best case for the option you're rejecting. If it's strong, reconsider.

## Estimation (Fermi)
Break an unknown quantity into factors you can estimate, multiply, and sanity-check against
any known anchor. State the range, not just the point estimate.

## Inversion
Ask how to guarantee failure, then avoid each item. Good for plans, launches, security, UX.

## Second-order effects
For each action: "And then what?" Trace at least two steps out. Who else is affected?
What does this make harder later?

## Logic hygiene
- Separate observation from inference. "The test failed" is observation; "the parser is broken" is inference.
- Watch for correlation-as-causation, survivorship bias, base-rate neglect, and the single-example
  generalization.
- If a conclusion feels obvious, ask what evidence would change your mind. If nothing would, you're
  not reasoning, you're asserting.
- Quantify when possible. "Faster" → "from 2.1s to 0.4s at p95".

## When stuck
1. Restate the problem in one sentence. Often the confusion is in the framing.
2. Solve a smaller or simpler version first.
3. Work backwards from the desired end state.
4. Look for an existing solution: docs, the codebase, a skill, a prior session, the web.
5. Change representation: draw it, tabulate it, write pseudo-code, explain it to a novice.
