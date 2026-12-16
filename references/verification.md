# Verification: nothing is done until it's proven done

"Looks right" is not a state. Before reporting completion, run the relevant checks below.

## Universal gate (every task)
- [ ] Re-read the original request. Does the output answer *it*, all parts of it?
- [ ] Check each "excellent" criterion from the start of the task, one by one.
- [ ] Adversarial pass: "If this is wrong, where?" Go look at that spot specifically.
- [ ] An outside judge confirmed it. Your own re-read doesn't count as the final check. Use
      something that can say "wrong" independently: tests, a compiler, a benchmark, held-out
      data, a rendered screenshot, a real API call, or a fresh-context reviewer agent.
- [ ] Every factual claim is known (checked) or explicitly labeled as unverified.
- [ ] The report says exactly what was verified and how, and what wasn't.

## Code
- [ ] It runs. You actually executed it, or the test suite, and read the output.
- [ ] The original failing case now passes; a regression test exists when practical.
- [ ] Edge cases: empty input, huge input, bad input, concurrency, missing files, network failure.
- [ ] Types/lint/build pass where the project has them.
- [ ] No secrets, debug leftovers, or dead code added. Changes are scoped to what was asked.
- [ ] For UI: you viewed it in a browser/preview, not just read the markup.

## Research and analysis
- [ ] Key claims trace to sources you actually read in this session.
- [ ] Conflicting sources are noted, not silently resolved.
- [ ] Numbers are sanity-checked (orders of magnitude, units, dates).
- [ ] The conclusion follows from the evidence; alternative explanations considered.

## Writing and documents
- [ ] The main point is in the first lines.
- [ ] Every section earns its place; cut what doesn't.
- [ ] Facts, names, figures and dates are correct.
- [ ] Tone matches the audience.

## Plans and strategy
- [ ] Each step has an owner/output and a check.
- [ ] Risks and dependencies are named, with a mitigation for the top ones.
- [ ] A pre-mortem was done.
- [ ] The plan answers "what do we do Monday morning?"

## Design and visuals
- [ ] Rendered and inspected at real size (and mobile, if relevant).
- [ ] Hierarchy is clear at a glance; nothing overlaps or clips.
- [ ] Contrast and legibility checked.

## The honest report template
```
Result: <what now exists / what's true>
Verified: <how: commands run, tests passed, pages viewed>
Not verified: <what and why>
Risks / next: <the highest-leverage next move>
```
