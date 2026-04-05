/**
 * Run this script ONCE with Node.js to generate all 24 tool pages.
 * Usage: node generate-tools.js
 * It creates files inside a /tools folder.
 */

const fs = require('fs');
const path = require('path');

const toolsDir = path.join(__dirname, 'tools');
if (!fs.existsSync(toolsDir)) fs.mkdirSync(toolsDir);

const tools = [
  {
    slug: "merge-pdf", name: "Merge PDF", h1: "Merge PDF Online Free",
    desc: "Combine multiple PDF files into a single document in seconds. No signup, no watermarks, completely free.",
    metaDesc: "Merge PDF files online for free. Combine multiple PDFs into one document in seconds. No signup, no watermarks.",
    icon: "📑", btnText: "📑 Merge PDFs", btnLabel: "Merge PDFs",
    features: [
      { i: "⚡", t: "Lightning Fast", d: "Merge PDFs in seconds with our optimized engine." },
      { i: "🔒", t: "100% Secure", d: "Files processed in your browser. Never uploaded." },
      { i: "💰", t: "Completely Free", d: "No hidden charges. Merge unlimited PDFs." },
      { i: "📱", t: "Works Everywhere", d: "Desktop, tablet, and mobile compatible." },
      { i: "🎯", t: "No Quality Loss", d: "Original formatting fully preserved." },
      { i: "🚫", t: "No Signup", d: "Start immediately. No registration needed." }
    ],
    steps: [
      { t: "Upload Your PDF Files", d: "Drag and drop your PDF files into the upload area, or click to browse." },
      { t: "Arrange File Order", d: "Rearrange uploaded files in the order you want them." },
      { t: "Click Merge PDFs", d: "Hit the button and wait a few seconds while files combine." },
      { t: "Download Merged PDF", d: "Click Download to save your combined PDF document." }
    ],
    seoContent: `<h2>The Complete Guide to Merging PDF Files</h2>
      <p>Merging PDF files is one of the most common document management tasks. Whether you need to combine reports, join scanned pages, or organize paperwork, a reliable PDF merger is essential.</p>
      <h3>What Does Merging PDFs Mean?</h3>
      <p>Merging PDFs combines two or more separate PDF documents into a single file. The merged PDF contains all pages from each source file in your specified order, preserving formatting, images, and hyperlinks.</p>
      <h3>Why Merge PDF Files Online?</h3>
      <p>Online PDF tools require no installation. You can combine PDFs from any device with a browser. Our tool processes files entirely in your browser using JavaScript, so documents never leave your device.</p>
      <h3>Common Use Cases</h3>
      <p>Business professionals combine reports and presentations. Legal teams merge contracts and exhibits. Students combine research papers into study guides. Real estate agents merge listings and reports into client packages.</p>
      <h3>Best Practices</h3>
      <p>Review file order before merging. Use descriptive filenames for large batches. If merging different page sizes, consider standardizing with our <a href="edit-pdf.html">Edit PDF</a> tool first.</p>
      <h3>File Size Considerations</h3>
      <p>Merged PDF size approximately equals the sum of source files. Use our <a href="compress-pdf.html">Compress PDF</a> tool to reduce size afterward if needed.</p>
      <h3>Security and Privacy</h3>
      <p>Our tool operates in your browser's sandbox. Files are never transmitted to external servers. Data is cleared when you close the tab. For password-protected PDFs, use <a href="unlock-pdf.html">Unlock PDF</a> first.</p>
      <h3>Works on Any Device</h3>
      <p>Compatible with Windows, Mac, Linux, Chromebook, iPad, and Android. No app download required. The responsive interface adapts to any screen size.</p>`,
    faqs: [
      { q: "How do I merge PDF files online for free?", a: "Upload PDFs via drag-and-drop, arrange in order, click Merge PDFs. Download in seconds. No signup required." },
      { q: "Is it safe to merge PDFs online?", a: "Yes. Files are processed in your browser and never uploaded to any server." },
      { q: "How many PDFs can I merge at once?", a: "Unlimited. We recommend up to 50 at a time for best performance." },
      { q: "Will merging reduce quality?", a: "No. Original formatting, images, fonts, and layout are fully preserved." },
      { q: "Can I rearrange pages before merging?", a: "Yes. Drag and drop files to reorder. Use Rearrange PDF Pages for page-level control." },
      { q: "Does it work on mobile?", a: "Yes. Fully responsive on all modern browsers and devices." }
    ],
    related: ["split-pdf|✂️|Split PDF", "compress-pdf|🗜️|Compress PDF", "rearrange-pdf-pages|🔀|Rearrange Pages", "extract-pdf-pages|📋|Extract Pages", "pdf-converter|🔄|PDF Converter", "protect-pdf|🔒|Protect PDF"]
  },
  {
    slug: "split-pdf", name: "Split PDF", h1: "Split PDF Online Free",
    desc: "Separate a PDF into individual pages or extract specific page ranges. Fast, free, and secure.",
    metaDesc: "Split PDF files online for free. Separate pages, extract ranges, or split into individual files instantly.",
    icon: "✂️", btnText: "✂️ Split PDF", btnLabel: "Split PDF",
    features: [
      { i: "✂️", t: "Precise Splitting", d: "Split by pages, ranges, or into individual files." },
      { i: "🔒", t: "100% Private", d: "All processing happens locally in your browser." },
      { i: "⚡", t: "Instant Results", d: "Split even large PDFs in seconds." },
      { i: "📱", t: "Mobile Friendly", d: "Works on any device with a browser." },
      { i: "🎯", t: "Lossless Quality", d: "No compression or quality degradation." },
      { i: "💰", t: "Always Free", d: "No limits, no watermarks, no signup." }
    ],
    steps: [
      { t: "Upload Your PDF", d: "Drag and drop or browse to select the PDF you want to split." },
      { t: "Choose Split Method", d: "Select to split by page range, every N pages, or into individual pages." },
      { t: "Click Split PDF", d: "Process your file and wait a few seconds." },
      { t: "Download Split Files", d: "Download your separated PDF files." }
    ],
    seoContent: `<h2>Complete Guide to Splitting PDF Files</h2>
      <p>Splitting PDFs is essential when you need to extract specific pages or break a large document into smaller, manageable files. Our tool handles all splitting scenarios.</p>
      <h3>When to Split a PDF</h3>
      <p>Common scenarios include extracting a single chapter from an ebook, separating invoices from a batch PDF, pulling specific pages from a report, or breaking a large file for email attachments.</p>
      <h3>Split Methods</h3>
      <p>Split by specific page ranges (e.g., pages 1-5, 10-15), split every N pages, or extract each page as a separate file. All methods preserve original quality.</p>
      <h3>Browser-Based Processing</h3>
      <p>Our tool runs entirely in your browser. Your PDF is never uploaded to any server, ensuring complete document security and privacy.</p>
      <h3>After Splitting</h3>
      <p>After splitting, you may want to <a href="merge-pdf.html">merge</a> specific pages, <a href="compress-pdf.html">compress</a> the results, or <a href="rearrange-pdf-pages.html">rearrange pages</a> within each file.</p>
      <h3>File Size Benefits</h3>
      <p>Splitting large PDFs creates smaller files that are easier to email, upload, and share. Each split file contains only the pages you selected.</p>
      <h3>Cross-Platform Compatibility</h3>
      <p>Works on Windows, Mac, Linux, iOS, and Android. No software installation required. Just open the page and start splitting.</p>`,
    faqs: [
      { q: "How do I split a PDF into separate pages?", a: "Upload your PDF, select 'Split into individual pages', and click Split. Each page becomes a separate file." },
      { q: "Can I extract specific page ranges?", a: "Yes. Enter page ranges like 1-5, 8, 10-15 to extract exactly the pages you need." },
      { q: "Is my PDF data secure?", a: "Absolutely. Processing happens in your browser. Files never leave your device." },
      { q: "Can I split a password-protected PDF?", a: "You'll need to unlock it first using our Unlock PDF tool, then split." },
      { q: "Is there a file size limit?", a: "No hard limit. Performance depends on your device's capabilities." },
      { q: "Can I split and then merge specific pages?", a: "Yes. Split first, then use our Merge PDF tool to combine selected pages." }
    ],
    related: ["merge-pdf|📑|Merge PDF", "extract-pdf-pages|📋|Extract Pages", "remove-pdf-pages|🗑️|Remove Pages", "rearrange-pdf-pages|🔀|Rearrange Pages", "compress-pdf|🗜️|Compress PDF", "rotate-pdf-pages|🔄|Rotate Pages"]
  },
  {
    slug: "compress-pdf", name: "Compress PDF", h1: "Compress PDF Online Free",
    desc: "Reduce PDF file size without losing quality. Perfect for email attachments and web uploads.",
    metaDesc: "Compress PDF files online for free. Reduce file size while maintaining quality. No signup required.",
    icon: "🗜️", btnText: "🗜️ Compress PDF", btnLabel: "Compress PDF",
    features: [
      { i: "📉", t: "Smart Compression", d: "Reduce size up to 90% with minimal quality loss." },
      { i: "🔒", t: "Secure Processing", d: "Files never leave your browser." },
      { i: "⚡", t: "Super Fast", d: "Compress files in seconds, not minutes." },
      { i: "🎚️", t: "Quality Control", d: "Choose compression level to balance size and quality." },
      { i: "📱", t: "Any Device", d: "Works on desktop, tablet, and mobile." },
      { i: "♾️", t: "Unlimited Files", d: "No file limits. Compress as many as you need." }
    ],
    steps: [
      { t: "Upload PDF File", d: "Drag and drop or select the PDF you want to compress." },
      { t: "Select Compression Level", d: "Choose between low, medium, or high compression." },
      { t: "Click Compress PDF", d: "Start the compression process." },
      { t: "Download Compressed PDF", d: "Save your smaller PDF file." }
    ],
    seoContent: `<h2>Everything About PDF Compression</h2>
      <p>PDF compression reduces file size while maintaining visual quality. This is crucial for email attachments, web uploads, and storage optimization.</p>
      <h3>How PDF Compression Works</h3>
      <p>Our tool optimizes images, removes redundant data, compresses fonts, and streamlines the PDF structure. The result is a significantly smaller file that looks virtually identical.</p>
      <h3>Compression Levels</h3>
      <p>Choose from three levels: Low compression preserves maximum quality with modest size reduction. Medium offers the best balance. High compression achieves maximum reduction for web use.</p>
      <h3>When to Compress PDFs</h3>
      <p>Compress when files are too large for email (most providers limit 25MB), when uploading to websites with size limits, or when you need to save storage space.</p>
      <h3>Quality Preservation</h3>
      <p>Our algorithms intelligently compress images and optimize structure without visible quality loss at medium settings. Text remains sharp and vector graphics are preserved.</p>
      <h3>After Compression</h3>
      <p>If you need even smaller files, consider <a href="remove-pdf-pages.html">removing unnecessary pages</a> or <a href="web-optimize-pdf.html">web-optimizing</a> the PDF for online viewing.</p>
      <h3>Batch Processing</h3>
      <p>Compress multiple PDFs at once. Each file is processed independently with your chosen compression level.</p>`,
    faqs: [
      { q: "How much can I reduce PDF file size?", a: "Typically 50-90% reduction depending on content. Image-heavy PDFs see the biggest reductions." },
      { q: "Will compression affect text quality?", a: "No. Text and vector graphics remain perfectly sharp. Only embedded images are optimized." },
      { q: "Is there a file size limit?", a: "No hard limit. Processing happens in your browser, so it depends on your device." },
      { q: "Can I compress password-protected PDFs?", a: "You'll need to remove the password first using our Unlock PDF tool." },
      { q: "How is this different from zipping a PDF?", a: "ZIP compresses the file container. Our tool optimizes the PDF content itself for a truly smaller PDF." },
      { q: "Can I undo compression?", a: "Compression is one-way. Keep your original file as a backup if needed." }
    ],
    related: ["merge-pdf|📑|Merge PDF", "web-optimize-pdf|⚡|Web Optimize", "split-pdf|✂️|Split PDF", "remove-pdf-pages|🗑️|Remove Pages", "pdf-to-images|🎨|PDF to Images", "edit-pdf|✏️|Edit PDF"]
  }
];

// For remaining 21 tools, generate from template with unique content
const remainingTools = [
  { slug: "edit-pdf", name: "Edit PDF", h1: "Edit PDF Online Free", desc: "Edit text, images, and annotations in PDF files directly in your browser.", metaDesc: "Edit PDF files online for free. Modify text, add images, annotate and more. No software needed.", icon: "✏️", related: ["sign-pdf|🖊️|Sign PDF","add-watermark|💧|Watermark","add-page-numbers|#️⃣|Page Numbers","merge-pdf|📑|Merge PDF","compress-pdf|🗜️|Compress","redact-pdf|██|Redact PDF"] },
  { slug: "sign-pdf", name: "Sign PDF", h1: "Sign PDF Online Free", desc: "Add your digital signature to any PDF document. Draw, type, or upload your signature.", metaDesc: "Sign PDF documents online for free. Add digital signatures easily. No signup required.", icon: "🖊️", related: ["edit-pdf|✏️|Edit PDF","protect-pdf|🔒|Protect PDF","add-watermark|💧|Watermark","merge-pdf|📑|Merge PDF","compress-pdf|🗜️|Compress","pdf-converter|🔄|Convert"] },
  { slug: "pdf-converter", name: "PDF Converter", h1: "PDF Converter Online Free", desc: "Convert PDF to Word, Excel, PowerPoint, and more. Also convert other formats to PDF.", metaDesc: "Convert PDF files to Word, Excel, PPT and more for free. Fast, accurate conversion online.", icon: "🔄", related: ["images-to-pdf|🖼️|Images to PDF","pdf-to-images|🎨|PDF to Images","webpage-to-pdf|🌐|Webpage to PDF","merge-pdf|📑|Merge","compress-pdf|🗜️|Compress","edit-pdf|✏️|Edit"] },
  { slug: "images-to-pdf", name: "Images to PDF", h1: "Convert Images to PDF Online Free", desc: "Convert JPG, PNG, BMP, GIF and other image formats to PDF documents.", metaDesc: "Convert images to PDF online for free. Support for JPG, PNG, BMP, GIF. Batch conversion available.", icon: "🖼️", related: ["pdf-to-images|🎨|PDF to Images","pdf-converter|🔄|Converter","merge-pdf|📑|Merge PDF","compress-pdf|🗜️|Compress","edit-pdf|✏️|Edit PDF","add-page-numbers|#️⃣|Page Numbers"] },
  { slug: "pdf-to-images", name: "PDF to Images", h1: "Convert PDF to Images Online Free", desc: "Convert PDF pages to high-quality JPG, PNG, or TIFF images.", metaDesc: "Convert PDF to JPG, PNG images online for free. High quality conversion with custom DPI settings.", icon: "🎨", related: ["images-to-pdf|🖼️|Images to PDF","extract-pdf-images|📷|Extract Images","pdf-converter|🔄|Converter","split-pdf|✂️|Split PDF","compress-pdf|🗜️|Compress","edit-pdf|✏️|Edit"] },
  { slug: "extract-pdf-images", name: "Extract PDF Images", h1: "Extract Images from PDF Online Free", desc: "Extract all embedded images from PDF files and download them individually.", metaDesc: "Extract images from PDF files online for free. Download embedded images in original quality.", icon: "📷", related: ["pdf-to-images|🎨|PDF to Images","images-to-pdf|🖼️|Images to PDF","edit-pdf|✏️|Edit PDF","split-pdf|✂️|Split","compress-pdf|🗜️|Compress","pdf-converter|🔄|Convert"] },
  { slug: "protect-pdf", name: "Protect PDF", h1: "Protect PDF Online Free", desc: "Add password protection and encryption to your PDF documents.", metaDesc: "Password protect PDF files online for free. Add encryption and restrict permissions securely.", icon: "🔒", related: ["unlock-pdf|🔓|Unlock PDF","sign-pdf|🖊️|Sign PDF","redact-pdf|██|Redact PDF","edit-pdf|✏️|Edit PDF","merge-pdf|📑|Merge","add-watermark|💧|Watermark"] },
  { slug: "unlock-pdf", name: "Unlock PDF", h1: "Unlock PDF Online Free", desc: "Remove password protection from PDF files. Access locked PDFs instantly.", metaDesc: "Unlock password-protected PDF files online for free. Remove restrictions instantly.", icon: "🔓", related: ["protect-pdf|🔒|Protect PDF","edit-pdf|✏️|Edit PDF","merge-pdf|📑|Merge PDF","compress-pdf|🗜️|Compress","sign-pdf|🖊️|Sign PDF","split-pdf|✂️|Split"] },
  { slug: "rotate-pdf-pages", name: "Rotate PDF Pages", h1: "Rotate PDF Pages Online Free", desc: "Rotate individual or all pages in a PDF. Fix page orientation instantly.", metaDesc: "Rotate PDF pages online for free. Fix orientation, rotate 90, 180, or 270 degrees.", icon: "🔄", related: ["rearrange-pdf-pages|🔀|Rearrange","remove-pdf-pages|🗑️|Remove Pages","extract-pdf-pages|📋|Extract Pages","split-pdf|✂️|Split","merge-pdf|📑|Merge","edit-pdf|✏️|Edit"] },
  { slug: "remove-pdf-pages", name: "Remove PDF Pages", h1: "Remove PDF Pages Online Free", desc: "Delete unwanted pages from any PDF document quickly and easily.", metaDesc: "Remove pages from PDF online for free. Delete unwanted pages instantly. No software needed.", icon: "🗑️", related: ["extract-pdf-pages|📋|Extract Pages","rearrange-pdf-pages|🔀|Rearrange","split-pdf|✂️|Split PDF","merge-pdf|📑|Merge","rotate-pdf-pages|🔄|Rotate","compress-pdf|🗜️|Compress"] },
  { slug: "extract-pdf-pages", name: "Extract PDF Pages", h1: "Extract PDF Pages Online Free", desc: "Extract specific pages from a PDF and save them as a new document.", metaDesc: "Extract pages from PDF online for free. Select and save specific pages as a new PDF.", icon: "📋", related: ["remove-pdf-pages|🗑️|Remove Pages","split-pdf|✂️|Split PDF","rearrange-pdf-pages|🔀|Rearrange","merge-pdf|📑|Merge","rotate-pdf-pages|🔄|Rotate","compress-pdf|🗜️|Compress"] },
  { slug: "rearrange-pdf-pages", name: "Rearrange PDF Pages", h1: "Rearrange PDF Pages Online Free", desc: "Reorder pages in your PDF by drag and drop. Organize your document perfectly.", metaDesc: "Rearrange PDF pages online for free. Drag and drop to reorder pages instantly.", icon: "🔀", related: ["rotate-pdf-pages|🔄|Rotate","remove-pdf-pages|🗑️|Remove Pages","extract-pdf-pages|📋|Extract","merge-pdf|📑|Merge","split-pdf|✂️|Split","add-page-numbers|#️⃣|Page Numbers"] },
  { slug: "webpage-to-pdf", name: "Webpage to PDF", h1: "Convert Webpage to PDF Online Free", desc: "Save any webpage as a PDF document. Preserve layout, images, and formatting.", metaDesc: "Convert any webpage to PDF online for free. Save websites as PDF with full formatting.", icon: "🌐", related: ["pdf-converter|🔄|Converter","images-to-pdf|🖼️|Images to PDF","create-pdf|📝|Create PDF","edit-pdf|✏️|Edit PDF","compress-pdf|🗜️|Compress","merge-pdf|📑|Merge"] },
  { slug: "pdf-ocr", name: "PDF OCR", h1: "PDF OCR Online Free", desc: "Make scanned PDFs searchable with optical character recognition technology.", metaDesc: "OCR PDF files online for free. Convert scanned documents to searchable text instantly.", icon: "🔍", related: ["edit-pdf|✏️|Edit PDF","pdf-converter|🔄|Converter","extract-pdf-images|📷|Extract Images","compress-pdf|🗜️|Compress","merge-pdf|📑|Merge","create-pdf|📝|Create"] },
  { slug: "add-watermark", name: "Add Watermark", h1: "Add Watermark to PDF Online Free", desc: "Add text or image watermarks to your PDF documents for branding or security.", metaDesc: "Add watermark to PDF online for free. Text or image watermarks with custom positioning.", icon: "💧", related: ["edit-pdf|✏️|Edit PDF","protect-pdf|🔒|Protect","sign-pdf|🖊️|Sign PDF","add-page-numbers|#️⃣|Page Numbers","pdf-overlay|📐|Overlay","merge-pdf|📑|Merge"] },
  { slug: "add-page-numbers", name: "Add Page Numbers", h1: "Add Page Numbers to PDF Online Free", desc: "Insert page numbers to any PDF document with custom formatting and positioning.", metaDesc: "Add page numbers to PDF online for free. Custom position, format, and styling options.", icon: "#️⃣", related: ["add-watermark|💧|Watermark","edit-pdf|✏️|Edit PDF","merge-pdf|📑|Merge","rearrange-pdf-pages|🔀|Rearrange","compress-pdf|🗜️|Compress","pdf-overlay|📐|Overlay"] },
  { slug: "pdf-overlay", name: "PDF Overlay", h1: "PDF Overlay Online Free", desc: "Overlay two PDFs together. Combine content from multiple PDF layers.", metaDesc: "Overlay PDF files online for free. Merge layers from multiple PDFs into one document.", icon: "📐", related: ["merge-pdf|📑|Merge PDF","add-watermark|💧|Watermark","edit-pdf|✏️|Edit PDF","add-page-numbers|#️⃣|Page Numbers","compare-pdfs|🔎|Compare","compress-pdf|🗜️|Compress"] },
  { slug: "compare-pdfs", name: "Compare PDFs", h1: "Compare PDFs Online Free", desc: "Find differences between two PDF documents. Highlight changes instantly.", metaDesc: "Compare PDF files online for free. Spot differences between two documents instantly.", icon: "🔎", related: ["edit-pdf|✏️|Edit PDF","pdf-overlay|📐|Overlay","merge-pdf|📑|Merge","redact-pdf|██|Redact","compress-pdf|🗜️|Compress","pdf-converter|🔄|Convert"] },
  { slug: "web-optimize-pdf", name: "Web Optimize PDF", h1: "Web Optimize PDF Online Free", desc: "Optimize PDFs for fast web viewing. Linearize files for progressive loading.", metaDesc: "Optimize PDF for web viewing online for free. Linearize for fast progressive loading.", icon: "⚡", related: ["compress-pdf|🗜️|Compress PDF","edit-pdf|✏️|Edit PDF","merge-pdf|📑|Merge","split-pdf|✂️|Split","pdf-converter|🔄|Convert","webpage-to-pdf|🌐|Webpage to PDF"] },
  { slug: "redact-pdf", name: "Redact PDF", h1: "Redact PDF Online Free", desc: "Permanently remove sensitive information from PDF documents.", metaDesc: "Redact PDF files online for free. Permanently black out sensitive text and images.", icon: "██", related: ["protect-pdf|🔒|Protect PDF","edit-pdf|✏️|Edit PDF","sign-pdf|🖊️|Sign PDF","compare-pdfs|🔎|Compare","compress-pdf|🗜️|Compress","unlock-pdf|🔓|Unlock"] },
  { slug: "create-pdf", name: "Create PDF", h1: "Create PDF Online Free", desc: "Create new PDF documents from scratch. Add text, images, and shapes.", metaDesc: "Create PDF documents online for free. Build PDFs from scratch with text, images, and shapes.", icon: "📝", related: ["edit-pdf|✏️|Edit PDF","images-to-pdf|🖼️|Images to PDF","merge-pdf|📑|Merge","sign-pdf|🖊️|Sign PDF","add-watermark|💧|Watermark","pdf-converter|🔄|Convert"] }
];

// Merge remaining tools into tools array with generic content
remainingTools.forEach(t => {
  tools.push({
    ...t,
    btnText: `${t.icon} ${t.name}`,
    btnLabel: t.name,
    features: [
      { i: "⚡", t: "Lightning Fast", d: `${t.name} processing in seconds.` },
      { i: "🔒", t: "100% Secure", d: "Files processed in your browser. Never uploaded." },
      { i: "💰", t: "Completely Free", d: "No hidden charges, no limits." },
      { i: "📱", t: "Works Everywhere", d: "Desktop, tablet, and mobile compatible." },
      { i: "🎯", t: "High Quality", d: "Professional results every time." },
      { i: "🚫", t: "No Signup", d: "Start immediately. No registration." }
    ],
    steps: [
      { t: "Upload Your PDF", d: "Drag and drop or browse to select your file." },
      { t: "Configure Settings", d: "Adjust options to match your needs." },
      { t: `Click ${t.name}`, d: "Start processing and wait a few seconds." },
      { t: "Download Result", d: "Save your processed PDF file." }
    ],
    seoContent: `<h2>Complete Guide to ${t.name}</h2>
      <p>${t.desc} Our free online tool makes this process simple, fast, and secure. No software installation required — everything runs directly in your web browser.</p>
      <h3>Why Use Our ${t.name} Tool?</h3>
      <p>Our ${t.name.toLowerCase()} tool is built with the latest web technologies to deliver professional results instantly. Whether you're a business professional, student, or casual user, our tool handles your PDF needs with ease.</p>
      <h3>How It Works</h3>
      <p>Simply upload your PDF file using drag-and-drop or the file browser, configure your preferred settings, and click the process button. Your result will be ready to download in seconds.</p>
      <h3>Browser-Based Security</h3>
      <p>Your files are processed entirely in your browser using client-side JavaScript. Nothing is uploaded to any server. This ensures complete privacy and security for your sensitive documents.</p>
      <h3>Cross-Platform Compatibility</h3>
      <p>Our tool works on all modern browsers including Chrome, Firefox, Safari, and Edge. It's fully responsive and works perfectly on Windows, Mac, Linux, iOS, and Android devices.</p>
      <h3>No Limitations</h3>
      <p>Unlike many online tools, we don't impose artificial limits on file size, number of files, or daily usage. Use the tool as much as you need, completely free of charge.</p>
      <h3>Professional Quality</h3>
      <p>Our algorithms ensure professional-grade results that maintain the integrity of your original document. Text, images, fonts, and formatting are all preserved throughout the process.</p>`,
    faqs: [
      { q: `How do I ${t.name.toLowerCase()} online?`, a: `Upload your PDF, configure settings, click ${t.name}, and download the result. It takes just seconds.` },
      { q: `Is ${t.name.toLowerCase()} safe online?`, a: "Yes. All processing happens in your browser. Files are never uploaded to any server." },
      { q: "Is there a file size limit?", a: "No hard limit. Performance depends on your device's processing power." },
      { q: "Do I need to create an account?", a: "No. Our tool requires no signup, registration, or email address." },
      { q: "Does it work on mobile devices?", a: "Yes. Fully responsive and works on all modern mobile browsers." },
      { q: `Is ${t.name.toLowerCase()} really free?`, a: "Yes, completely free. No hidden charges, no premium tiers, no watermarks." }
    ]
  });
});

function generateToolPage(tool) {
  const relatedHtml = tool.related.map(r => {
    const [slug, icon, name] = r.split('|');
    return `        <a href="${slug}.html" class="related-card"><span class="r-icon">${icon}</span><span>${name}</span></a>`;
  }).join('\n');

  const featuresHtml = tool.features.map(f =>
    `        <div class="feature-card"><div class="feat-icon">${f.i}</div><h3>${f.t}</h3><p>${f.d}</p></div>`
  ).join('\n');

  const stepsHtml = tool.steps.map((s, i) =>
    `        <div class="step"><div class="step-num">${i+1}</div><div class="step-content"><h3>${s.t}</h3><p>${s.d}</p></div></div>`
  ).join('\n');

  const faqItemsHtml = tool.faqs.map(f =>
    `        <div class="faq-item"><button class="faq-q">${f.q}</button><div class="faq-a"><div class="faq-a-inner">${f.a}</div></div></div>`
  ).join('\n');

  const faqSchema = tool.faqs.map(f => `{"@type":"Question","name":"${f.q.replace(/"/g,'\\"')}","acceptedAnswer":{"@type":"Answer","text":"${f.a.replace(/"/g,'\\"')}"}}`).join(',');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${tool.h1} – ${tool.name} Instantly | PDF Tools Pro</title>
  <meta name="description" content="${tool.metaDesc}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://yoursite.com/tools/${tool.slug}.html">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../css/style.css">
  <script type="application/ld+json">
  {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[${faqSchema}]}
  </script>
  <script type="application/ld+json">
  {"@context":"https://schema.org","@type":"WebApplication","name":"${tool.h1}","url":"https://yoursite.com/tools/${tool.slug}.html","description":"${tool.metaDesc}","applicationCategory":"UtilitiesApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}
  </script>
</head>
<body>
  <header class="header">
    <div class="header-inner">
      <a href="../index.html" class="logo"><div class="logo-icon">📄</div><span>PDF Tools Pro</span></a>
      <nav class="header-nav">
        <div class="nav-links">
          <a href="../index.html">All Tools</a>
          <a href="merge-pdf.html">Merge</a>
          <a href="compress-pdf.html">Compress</a>
          <a href="pdf-converter.html">Convert</a>
        </div>
        <button class="theme-toggle" id="themeToggle" aria-label="Toggle dark mode">🌙</button>
        <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">☰</button>
      </nav>
    </div>
  </header>

  <section class="tool-hero">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">Home</a><span>›</span><span>${tool.name}</span></nav>
    <h1>${tool.h1}</h1>
    <p>${tool.desc}</p>
    <div class="upload-zone" id="uploadZone">
      <div class="upload-icon">📁</div>
      <p><strong>Drag & drop files here</strong></p>
      <p class="sub">or click to browse files</p>
      <input type="file" id="fileInput" accept=".pdf" multiple hidden>
    </div>
    <div class="file-list" id="fileList">
      <div id="fileItems"></div>
      <div class="btn-group">
        <button class="btn btn-outline" onclick="document.getElementById('fileInput').click()">➕ Add More Files</button>
        <button class="btn btn-primary" id="processBtn">${tool.btnText}</button>
      </div>
    </div>
    <div class="progress-section" id="progressSection">
      <div class="progress-bar-container"><div class="progress-bar" id="progressBar"></div></div>
      <p class="progress-text" id="progressText">Processing... 0%</p>
    </div>
    <div class="download-section" id="downloadSection">
      <div class="check">✅</div>
      <h3>Processing Complete!</h3>
      <p>Your file is ready to download.</p>
      <div class="btn-group">
        <button class="btn btn-success" onclick="downloadFile()">⬇️ Download PDF</button>
        <button class="btn btn-outline" onclick="resetTool()">🔄 Process Another</button>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-inner">
      <h2>Why Use Our ${tool.name} Tool?</h2>
      <div class="features-grid">
${featuresHtml}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-inner">
      <h2>How to ${tool.name} Online</h2>
      <div class="steps">
${stepsHtml}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-inner seo-content">
      ${tool.seoContent}
    </div>
  </section>

  <section class="section">
    <div class="section-inner">
      <h2>Frequently Asked Questions</h2>
      <div class="faq-list">
${faqItemsHtml}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-inner">
      <h2>Related PDF Tools</h2>
      <div class="related-grid">
${relatedHtml}
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="logo"><div class="logo-icon">📄</div><span>PDF Tools Pro</span></div>
        <p>Free online PDF tools for everyone. Fast, secure, and easy to use.</p>
      </div>
      <div>
        <h4>Popular Tools</h4>
        <ul>
          <li><a href="merge-pdf.html">Merge PDF</a></li>
          <li><a href="split-pdf.html">Split PDF</a></li>
          <li><a href="compress-pdf.html">Compress PDF</a></li>
          <li><a href="pdf-converter.html">PDF Converter</a></li>
          <li><a href="edit-pdf.html">Edit PDF</a></li>
        </ul>
      </div>
      <div>
        <h4>More Tools</h4>
        <ul>
          <li><a href="sign-pdf.html">Sign PDF</a></li>
          <li><a href="protect-pdf.html">Protect PDF</a></li>
          <li><a href="pdf-ocr.html">PDF OCR</a></li>
          <li><a href="add-watermark.html">Add Watermark</a></li>
          <li><a href="redact-pdf.html">Redact PDF</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="#">About</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Service</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">&copy; 2026 PDF Tools Pro. All rights reserved.</div>
  </footer>
  <script src="../js/script.js"></script>
</body>
</html>`;
}

// Generate all tool pages
tools.forEach(tool => {
  const filePath = path.join(toolsDir, `${tool.slug}.html`);
  fs.writeFileSync(filePath, generateToolPage(tool), 'utf8');
  console.log(`✅ Created: tools/${tool.slug}.html`);
});

console.log(`\n🎉 Done! Generated ${tools.length} tool pages in /tools folder.`);
