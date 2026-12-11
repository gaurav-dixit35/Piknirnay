# Fertilizer knowledge library

**Status:** ten source-linked topics are available as educational drafts. None is approved for agronomic guidance. All Marathi and Hindi text needs native-speaker review, and every topic needs a qualified agriculture reviewer.

## Current coverage

The original four topics remain: N/P/K basics, why soil testing matters, organic materials, and a general biofertilizer example. Six drafts were added to reach the Phase 0 proposal of ten: interpreting soil-test reports, vermicompost, green manuring, micronutrients, different nutrient-source groups, and fertilizer product labels/quality.

Topics are trilingual and searchable across titles, summaries, details, safety notes, categories, and source titles. Category filters now cover the expanded library. Detail pages show the source and actual review metadata; drafts visibly remain drafts. The page does not calculate or recommend quantities.

## Sources for added topics

- Soil testing and Soil Health Cards: [Government of India soil testing and Soil Health Card manual](https://soilhealth.dac.gov.in/files/Manual/Updated_140723FinalDraftManualClasses6_8.pdf)
- Compost and vermicompost: [ICAR Indian Farming, July 2025 special issue](https://www.icar.gov.in/sites/default/files/2025-12/Indian%20Farming%20July%202025%20Special%20Issue.pdf)
- Green manuring: [ICAR Indian Farming, July 2025 special issue](https://www.icar.gov.in/sites/default/files/2025-12/Indian%20Farming%20July%202025%20Special%20Issue.pdf)
- Micronutrients and soil-test-based nutrient management: [ICAR–CCARI awareness on balanced nutrient management](https://icar.gov.in/index.php/en/farmers-sensitized-soil-test-based-balanced-nutrient-management-icar-ccari-goa)
- Integrated nutrient sources: [ICAR–CRIDA soil health and balanced fertilizer use](https://www.icar.gov.in/en/icar-crida-hyderabad-organises-awareness-programme-soil-health-management-and-balanced-fertilizer-0)
- Product standards and labelling: [Department of Fertilizers, Government of India, Fertiliser Control Order document](https://www.fert.nic.in/sites/default/files/2020-082022-01/Annexure-I_merged.pdf)

## Review and publishing rules

- No topic is represented as approved. Each currently has `reviewed_by: null`, `reviewed_at: null`, and `status: draft`.
- The contract allows `reviewed` only when the reviewer name and review timestamp are present. The database migration enforces the same relationship and audits fertilizer content changes by field name.
- The content intentionally avoids product-specific application rates, fertilizer mixes, and crop-specific prescriptions. Label awareness is general and not a legal determination or product endorsement.
- A Maharashtra agronomist must confirm local suitability and technical wording. Marathi and Hindi require native review before publication. Supabase has not been configured, and no content has been inserted into its tables.

## Product group overview added (2026-12-11)

The page also shows seven general product groups: nitrogen, phosphatic/potassic, complex, micronutrient, organic manure, biofertilizer, and fortified/water-soluble groups. Example labels include urea, SSP, MOP, NPK/NP, city compost, vermicompost, and Rhizobium/Azotobacter. This is a translated classification overview, not crop advice, endorsement, dose guidance, or proof that a specific product is currently registered. The group taxonomy is based on the Department of Fertilizers' published annual-report description of Fertilizer Control Order categories; a qualified agronomist and local-language reviewer still need to review it before production guidance.
