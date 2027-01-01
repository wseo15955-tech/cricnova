# CricNova — Topic Scoring & Prioritization SOP (Prompt 2)

Saved from project instructions.

## 100-Point Rubric (Integer Scores Only; Total = Sum)
- **Popularity (`0–20`):** Relative audience demand in the target market (**Nepal, English**). `0–5` very limited | `6–10` modest | `11–15` moderate | `16–20` strong. Never invent search volumes; mark provisional estimates and confidence when direct keyword volume / Trends data is unavailable. Never equate search-result counts with search volume.
- **Prominence (`0–40`):** Centrality to understanding **Cricket Equipment** independently of popularity (`0–10` peripheral | `11–20` supporting | `21–30` important | `31–40` core/defining).
- **Relevance (`0–40`):** Directness of fit with **CricNova's source context, audience, and Central Search Intent** (*purchasing cricket equipment and gathering news and ideas about cricket*). `0–10` weak | `11–20` indirect | `21–30` useful | `31–40` direct/strong.

## Output Rules
- Preserve all original IDs and topics (including low-scoring ones).
- Columns: `Rank`, `ID`, `Topic`, `Popularity /20`, `Prominence /40`, `Relevance /40`, `Total /100`, `Brief Rationale & Evidence/Source IDs`, `Confidence`.
- Sort strictly descending by `Total`; tie-break by `Relevance`, then `Prominence` (disclosed explicitly).
- Put unscored topics separately (identify missing evidence).
- Include source list with links, access date, market, and period + assumptions.
