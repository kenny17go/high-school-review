# V6 Phase 01–03 — intake checkpoint (2026-12-27)
Status: IN PROGRESS, development only. No deployment, no Supabase, no runtime wiring.
Source: CEEC final objective answer PDFs, paper and rubric PDF links, 17 exams.
- GSAT 111–115 Math A/B: 20 numbered questions each; AST 111–115 Math Jia: 17 each; AST 114–115 Math Yi: 18 each. 321 numbered questions, not answer cells.
- 100 existing Math A IDs preserved. 90 objective keys independently compared against final CEEC keys (zero mismatch); 10 manual rubric reviews remain. Existing question text, option order, figures, formulas and explanations were NOT reverified here.
- Phase 00.8: 10 sample candidate classifications, 9 objective keys matched and 1 manual pending. These are not release-ready. 169 other objective keys recorded only; 53 manual items require official rubric comparison.
- No third-party text, image, explanation, or bulk classification dataset copied. Existing V5 content unchanged; third-party sites and CEEC redistribution rights must be assessed for each artifact before public release. Official links and factual answer positions/cells only. No author contact.
- Stats fields remain null until exact CEEC report, metric definition, denominator and scope verified. Do not equate P (facility) to model difficulty; no fabricated statistics.
- Chapter-first: primary book/chapter/unit plus subunit tags, cross-unit tags, existing V5 ID or new stable ID. Book candidates not canonical. No filler questions; empty units are legitimate.
- Import validation: missing official match is null, not true; approval and publish reject unknown/mismatched official answers or explicitly pending rights, V6 strict profile additionally requires audit evidence and affirmative rights. Legacy staging still possible. Tests use synthetic fixtures, not real approvals.
- Build register: node scripts/build-v6-register.mjs; test: node tests/v6-register.test.mjs and node tests/batch-exam-import.test.mjs. The register is staging metadata, not a playable bank. No runtime version bump.
- Next: verify actual original pages, option order, figures, formula, manual grading, curriculum tags and solution per row; attach affirmative rights evidence; integrate into the existing unified renderer only after checks. No deployment or database changes.
