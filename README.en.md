# Med Point · Pain Mapping & Symptom Assistant

[简体中文](README.md) | **English**

Med Point is an interactive, two-dimensional body-map tool for pain localization, symptom assessment, and structured symptom summaries. It helps users organize self-reported pain into clear, factual records for communication with clinicians or AI assistants. It does not diagnose medical conditions or provide treatment or medication recommendations.

Current version: **V1.2**. The application interface is currently in Simplified Chinese.

## Features

- **Interactive body map:** 34 anterior, 31 posterior and 14 per lateral view (93 total), plus 203 close-up targets (296 independently recordable regions including both overlapping levels of detail). Left and right are defined from the patient's perspective, with multi-region selection.
- **Four views:** anterior, posterior and left/right lateral overview maps. Close-up illustrations remain accessible from anterior and posterior views.
- **Free pain markings:** select a whole region, click a point, drag a line, or trace an enclosed area. Markings stay within the starting anatomical region; mark cross-region pain separately. They remain tied to each record through view changes, zoom and rating; undo the last mark for the active region. The summary reports mark types and counts, not physical measurements or diagnoses.
- **Regional zoom and close-ups:** Full-body, head and neck, torso, upper and lower limb views, plus dedicated face/head, left and right hand, and left and right foot illustrations. Fine targets include forehead, temples, eye areas, cheeks, nose, mouth, jaw, ears and posterior scalp; individual fingers, palm/back of hand and wrist; and individual toes, instep, forefoot, ankle, Achilles region and heel. Dashed outlines on the overview indicate existing close-up records; coarse and fine entries are not automatically merged.
- **Detailed torso and back maps:** Nine anterior abdominal regions and seven chest regions; posterior surface regions around the neck, thoracic and lumbar spine, sacrum and coccyx (38 targets total). These do not identify individual vertebrae or internal organs.
- **Joint close-ups:** Dedicated left and right shoulder, elbow, hip and knee diagrams in anterior and posterior views, with five surface areas per view (80 additional targets), including medial, lateral and adjacent areas.
- **Visual NRS reference:** Interactive continuous green-to-red 0–10 scale, six original clickable illustrative faces, text guidance for all 11 scores, and five descriptive groups (0 no pain, 1–3 mild, 4–6 moderate, 7–9 severe, 10 worst imaginable pain). Selection highlights the appropriate band and body region and adds the score and descriptor to the summary. This is a self-reported intensity reference, not a clinical severity or emergency-risk assessment. Illustrative faces and functional examples help interpret the numbers and are not a validated standalone faces scale.
- **Refined foot illustrations:** More natural dorsal and posterior foot contours, individual toe and nail shapes, ankle and heel landmarks, plus subtle warm skin-tone shading. Both sides remain correctly mirrored with all existing interactive regions preserved.
- **Refined full-body illustration:** Consistent warm skin tones across anterior, posterior and lateral illustrations, with refined face, hand, torso, joint and limb surface landmarks, preserving the original interactive regions and close-ups.
- **Independent pain assessments:** Record a Numerical Rating Scale (NRS) score from 0 to 10, pain quality, onset, frequency, aggravating or relieving factors, associated symptoms, and free-text details for each selected area.
- **Optional multidimensional NRS:** independently record worst and average pain over the past 24 hours, pain at rest and during activity. A blank rating is distinct from zero; the body map uses only the current rating. If the average exceeds the worst rating, a non-blocking prompt asks the user to review the entries.
- **Optional region-specific observations:** nine groups covering the head/face, neck/back, chest, abdomen/flank, pelvis, joints, hands/wrists, feet/ankles and limbs. Questions support multiple selections, explicit absence and uncertainty without inferring disease.
- **Optional detailed timeline:** onset date and time, onset pattern, previous similar experiences, estimated episode count over the past 24 hours, time-of-day pattern, and editable free-text entries for significant changes in symptoms. Each region retains its own entries and only completed optional observations are added to the summary.
- **Optional symptom details:** Specify the primary or other painful areas, self-reported radiation, more precise onset time, episode duration, changes over time, and impact on daily life.
- **Self-reported radiation links:** Explicitly connect a reported source and destination. A dashed line in the same view represents the user's reported connection, not an actual anatomical transmission pathway. Connections across views are displayed as text.
- **Quick and detailed modes:** The default quick mode presents current NRS, pain quality, onset, frequency and notes; detailed mode reveals all assessment modules. Per-score explanations can expand in quick mode. Hidden values remain recorded and included in the summary.
- **Cross-view region search:** Search all 296 regions by name, with common Chinese terminology, keyboard navigation and direct access to the relevant view or close-up.
- **Safe basic-field reuse:** Fill empty current NRS, pain quality, approximate onset and frequency fields from another recorded region. Replacement requires confirmation; exact onset details, markings, radiation links and optional data are never copied.
- **Removal and overlap protection:** Explicit parent/child overlap notices support review, keeping separate records or removing the current record. Undo or redo the most recent individual removal; reselecting the removed region also restores it. Clearing all records is irreversible and clears the undo cache.
- **Batch selection and quick assessment:** Select multiple regions before filling in their assessments. Navigate among selected records with a selector, previous/next controls, and a shortcut to the next incomplete record.
- **Entry progress:** Display progress for four basic fields: NRS score, pain quality, onset, and frequency. This measures data entry only; it is not a clinical completeness or risk score.
- **Live symptom summary:** Show recorded information in compact region cards, group unanswered fields separately, and copy the summary. Explicitly record no observed associated symptoms or factors, distinguishing these from unanswered or uncertain fields.
- **Responsive interface:** Designed for desktop and mobile, with shortcuts for body mapping, assessment, and summaries on mobile.

## Quick Start

Download [index.html](index.html) and open it in a modern web browser, or clone the repository:

```bash
git clone https://github.com/efan-xxxx/Med-point.git
cd Med-point
```

Open `index.html`. No runtime dependencies, API keys, or server setup are required. The application can run offline.

## How to Use

1. Select the anterior, posterior, left lateral or right lateral view, then click one or more painful areas on the body map or search/select them from the region list. Choose a zoom or close-up shortcut for more precise selection, or select torso/back and individual joints directly from the zoom menu. Avoid recording the same pain twice at both the coarse and fine levels. Select point, line or area mode to mark pain within a region. On mobile, drawing mode disables scrolling on the map; return to region mode to restore normal scrolling.
2. Optionally enable batch selection to mark several areas first, then start the assessment. Use the record selector, previous/next controls, or the next-incomplete shortcut to navigate. Information that is unknown or uncertain can be left blank.
3. If you personally experience pain radiating from one area to another, first mark both areas. Edit the destination, expand the optional symptom details, select the self-reported radiation relationship, and specify the previously marked source. A shortcut below the body map is also available. Removing the source or changing the destination's relationship clears the connection.
4. Review the live symptom summary and select the copy button to share it with a clinician or AI assistant.
5. Use the selected-region labels to edit or remove individual entries, or clear all records.

## Architecture & Privacy

- A single-file application built with vanilla HTML, CSS, JavaScript, and SVG; no frontend framework runtime dependencies.
- No user accounts, backend service, AI API, or third-party data upload interfaces.
- Health-related records are held in the current page's memory only. Refreshing or closing the page clears them.
- Copying a summary requires explicit user action. Report file export is not included.
- Do not commit real personal health information to GitHub.

## Development & Testing

The `test.cjs` script uses Playwright for automated browser regression testing. It covers 93 overview regions and 203 close-up targets, four views, free marks and undo, regional zoom, abdominal regions, posterior surface regions, bilateral joint maps, left/right orientation, overview indicators, batch selection, record navigation, foot contours and mirrored orientation, NRS face anchors, gradient, all score descriptions, boundaries and synchronized grading, body outlines, entry progress, independent records, multidimensional NRS with unset and zero values, consistency prompts, nine contextual groups, independent timelines, quick and detailed modes, cross-view search, basic-field reuse, overlap notices, undo and redo individual removals, explicit absence choices, radiation links, clipboard copying, record removal, and mobile interactions.

With Node.js installed, run the following in the project directory:

```bash
npm install --no-save playwright
npx playwright install chromium
node test.cjs
```

Optional environment variables:

| Variable | Purpose |
|---|---|
| `MED_POINT_BROWSER_PATH` | Path to a Chromium-compatible browser executable |
| `MED_POINT_SCREENSHOTS=1` | Generate local interface screenshots |

## Version History

| Version | Key changes |
|---|---|
| V0.1 | Basic body mapping, multi-region pain assessment, live summaries |
| V0.2 | 65 selectable regions, optional symptom details, mobile navigation |
| V0.3 | Refined body-map visuals, regional zoom, self-reported radiation links |
| V0.4 | Batch selection, quick assessment navigation, entry progress, compact summaries |
| V0.5 | Detailed head/face, hand and foot maps; 150 hierarchical recording targets |
| V0.6 | Detailed torso, back and bilateral shoulder, elbow, hip and knee maps; 268 hierarchical recording targets |
| V0.7 | Visual NRS grading reference; refined anterior and posterior body illustrations |
| V0.8 | Pictorial NRS with six faces, a continuous color ruler, 11 score descriptions and responsive layout |
| V0.9 | More natural dorsal foot and heel illustrations; all 268 hierarchical targets retained |
| V1.0 | Four views, 296 hierarchical targets, free point/line/area marking and consistent anatomical styling |
| V1.1 | Multidimensional NRS, nine region-specific observation groups, editable timelines and synchronized summaries |
| V1.2 | Quick and detailed modes, cross-view search, safe reuse, overlap notices and reversible individual removal |

## Scale References

- [U.S. Department of Veterans Affairs: Defense and Veterans Pain Rating Scale (functional-impact reference)](https://www.va.gov/PAINMANAGEMENT/docs/DefenseVeteransPainRatingScale.pdf)
- [U.S. Department of Veterans Affairs: Pain Numeric Rating Scale (NRS)](https://www.va.gov/PAINMANAGEMENT/docs/PainNRS.pdf)
- [U.S. Department of Veterans Affairs: Pain as the 5th Vital Sign Toolkit](https://www.va.gov/painmanagement/docs/TOOLKIT.PDF)

## Medical Disclaimer

⚠️ This tool is intended solely for symptom recording and communication assistance. Its summaries do not constitute a medical diagnosis, treatment recommendation, or emergency guidance. In an emergency, such as severe pain, difficulty breathing, or chest pain radiating to the left arm, seek immediate emergency medical care.

The body map is a simplified illustration, not a clinical anatomical atlas. Med Point has not undergone clinical validation and is not a substitute for professional medical assessment.
