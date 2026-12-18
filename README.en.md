# Med Point · Pain Mapping & Symptom Assistant

[简体中文](README.md) | **English**

Med Point is an interactive, two-dimensional body-map tool for pain localization, symptom assessment, and structured symptom summaries. It helps users organize self-reported pain into clear, factual records for communication with clinicians or AI assistants. It does not diagnose medical conditions or provide treatment or medication recommendations.

Current version: **V0.4**. The application interface is currently in Simplified Chinese.

## Features

- **Interactive body map:** 34 anterior and 31 posterior regions (65 in total), with anatomical left and right defined from the patient's perspective and support for multiple selected regions.
- **Regional zoom:** Full-body, head and neck, torso, left and right upper limbs, and lower-limb views. Switching or zooming does not change existing records.
- **Independent pain assessments:** Record a Numerical Rating Scale (NRS) score from 0 to 10, pain quality, onset, frequency, aggravating or relieving factors, associated symptoms, and free-text details for each selected area.
- **Optional symptom details:** Specify the primary or other painful areas, self-reported radiation, more precise onset time, episode duration, changes over time, and impact on daily life.
- **Self-reported radiation links:** Explicitly connect a reported source and destination. A dashed line in the same view represents the user's reported connection, not an actual anatomical transmission pathway. Connections across views are displayed as text.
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

1. Select the anterior or posterior view, then click one or more painful areas on the body map or select them from the region list. Zoom into a region when more precise selection is needed.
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

The `test.cjs` script uses Playwright for automated browser regression testing. It covers body mapping, regional zoom, left/right orientation, batch selection, record navigation, entry progress, independent records, explicit absence choices, radiation links, clipboard copying, record removal, and mobile interactions.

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

## Medical Disclaimer

⚠️ This tool is intended solely for symptom recording and communication assistance. Its summaries do not constitute a medical diagnosis, treatment recommendation, or emergency guidance. In an emergency, such as severe pain, difficulty breathing, or chest pain radiating to the left arm, seek immediate emergency medical care.

The body map is a simplified illustration, not a clinical anatomical atlas. Med Point has not undergone clinical validation and is not a substitute for professional medical assessment.
