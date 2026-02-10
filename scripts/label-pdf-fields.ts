/**
 * Fills every field in a PDF with its own field name, so you can
 * open the output and visually see which field name corresponds
 * to which spot on the form.
 *
 * Usage: npx tsx scripts/label-pdf-fields.ts
 *
 * Output goes to scripts/output/ — open each PDF and you'll see
 * field names printed right where the fields are on the page.
 */

import { PDFDocument } from "pdf-lib";
import * as fs from "fs";
import * as path from "path";

const TEMPLATES_DIR = path.join(process.cwd(), "templates");
const OUTPUT_DIR = path.join(process.cwd(), "scripts", "output");

async function labelFields(filePath: string) {
  const fileName = path.basename(filePath);
  console.log(`Processing: ${fileName}`);

  const bytes = fs.readFileSync(filePath);
  const pdfDoc = await PDFDocument.load(bytes);
  const form = pdfDoc.getForm();
  const fields = form.getFields();

  if (fields.length === 0) {
    console.log(`  Skipping (no fillable fields)`);
    return;
  }

  for (const field of fields) {
    const name = field.getName();
    const type = field.constructor.name;

    try {
      if (type === "PDFTextField") {
        // Fill text fields with their own name
        form.getTextField(name).setText(name);
      } else if (type === "PDFCheckBox") {
        // Check every checkbox so you can see where they are
        form.getCheckBox(name).check();
      } else if (type === "PDFDropdown") {
        // Leave dropdowns as-is (can't set arbitrary text)
      }
      // Skip signatures and radio groups
    } catch {
      console.log(`  Warning: could not fill "${name}" (${type})`);
    }
  }

  const outputPath = path.join(OUTPUT_DIR, `LABELED_${fileName}`);
  const savedBytes = await pdfDoc.save();
  fs.writeFileSync(outputPath, savedBytes);
  console.log(`  → Saved to ${outputPath}`);
}

async function main() {
  // Create output directory
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const files = fs.readdirSync(TEMPLATES_DIR).filter((f) => f.endsWith(".pdf"));

  for (const file of files) {
    await labelFields(path.join(TEMPLATES_DIR, file));
  }

  console.log(`\nDone! Open the PDFs in scripts/output/ to see field names on the form.`);
}

main().catch(console.error);
