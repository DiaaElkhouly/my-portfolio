/**
 * Generates an ATS-friendly, text-selectable A4 CV.
 * Run with: node scripts/generate-cv.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const esc = (s) =>
  s
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x20-\x7E]/g, "");

const W = 595.28;
const H = 841.89;
const M = 42;
const ops = [];
let y = H - M;

const text = (str, x, size, options = {}) => {
  const {
    color = "0.12 0.12 0.12",
    font = "F1",
    yPos = y,
  } = options;
  ops.push(
    `BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x.toFixed(2)} ${yPos.toFixed(
      2,
    )} Tm (${esc(str)}) Tj ET`,
  );
};

const line = (yy, color = "0.78 0.78 0.78", width = 0.55) => {
  ops.push(
    `${color} RG ${width} w ${M} ${yy} m ${W - M} ${yy} l S`,
  );
};

const wrap = (str, maxChars) => {
  const words = str.trim().split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    if ((current ? `${current} ${word}` : word).length <= maxChars) {
      current = current ? `${current} ${word}` : word;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
};

const sectionHeading = (title) => {
  y -= 10;
  text(title.toUpperCase(), M, 9.2, {
    font: "F2",
    color: "0.18 0.18 0.18",
  });
  y -= 8;
  line(y, "0.42 0.42 0.42", 0.8);
  y -= 13;
};

const paragraph = (str, size = 9, indent = M, leading = 12.5, maxChars = 112) => {
  for (const item of wrap(str, maxChars)) {
    text(item, indent, size);
    y -= leading;
  }
};

const bullet = (str, size = 8.8, maxChars = 103) => {
  for (let i = 0; i < wrap(str, maxChars).length; i += 1) {
    if (i === 0) text("•", M + 2, size, { color: "0.28 0.28 0.28" });
    text(wrap(str, maxChars)[i], M + 14, size);
    y -= 11.5;
  }
};

// Header
text("DIAA ELKHOULY", M, 26, { font: "F2", yPos: y });
y -= 32;
text("FULL-STACK WEB DEVELOPER", M, 10.5, {
  font: "F2",
  color: "0.28 0.28 0.28",
});
y -= 19;
text(
  "+20 120 144 9924  |  Egypt  |  diaaelkhouly8@gmail.com",
  M,
  8.8,
);
y -= 13;
text(
  "LinkedIn: linkedin.com/in/diaa-elkhouly-42abb4339",
  M,
  8.8,
);
y -= 13;
text("GitHub: github.com/DiaaElkhouly", M, 8.8);
y -= 13;
text("Portfolio: diaaelkhouly.vercel.app", M, 8.8);
y -= 16;
line(y, "0.24 0.24 0.24", 1.1);
y -= 12;

// Professional Summary
sectionHeading("Professional Summary");
paragraph(
  "Full-Stack Web Developer with 3 years of hands-on experience building responsive, maintainable, and user-focused web applications. Strong experience in React, Next.js, TypeScript, Node.js, REST APIs, PostgreSQL, and Prisma, with additional work in ERP workflows, e-commerce, role-based access control, and brand platforms. Experienced in taking products from requirements and system design through implementation, testing, deployment, and maintenance.",
  8.8,
  M,
  12,
  112,
);
y -= 3;

// Core Skills
sectionHeading("Core Skills");
const skillRows = [
  ["Frontend", "React, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS"],
  ["Backend", "Node.js, Laravel, REST APIs, GraphQL"],
  ["Databases", "PostgreSQL, Prisma, MongoDB, MySQL"],
  ["Architecture", "Role-Based Access Control, API Design, Responsive UI, System Integration"],
  ["Tools", "Git, GitHub, CI/CD, AWS, Linux, Vercel, Figma"],
];
for (const [label, value] of skillRows) {
  text(label, M, 8.7, { font: "F2" });
  const valueLines = wrap(value, 86);
  text(valueLines[0], M + 72, 8.7);
  y -= 11.5;
  for (const item of valueLines.slice(1)) {
    text(item, M + 72, 8.7);
    y -= 11.5;
  }
}
y -= 3;

// Experience
sectionHeading("Professional Experience");
text("Full-Stack Web Developer", M, 10.2, { font: "F2" });
text("Independent Project Work  |  3 Years", M + 288, 8.8, {
  color: "0.38 0.38 0.38",
});
y -= 14;
bullet("Delivered responsive React and Next.js applications for business, manufacturing, healthcare, and brand use cases.");
bullet("Designed database-backed workflows, reusable components, dashboard interfaces, and role-based permission systems.");
bullet("Built and deployed production-ready projects on Vercel and GitHub Pages, with attention to accessibility, maintainability, and performance.");
bullet("Collaborated through Git and GitHub, reviewed requirements, estimated implementation work, and shipped complete features.");
y -= 4;

// Selected Projects
sectionHeading("Selected Projects");

const projects = [
  {
    name: "IMS Manufacturing ERP",
    role: "Full-Stack Developer",
    details:
      "Built an integrated manufacturing ERP for inventory, warehouses, BOM, MRP, production, purchasing, sales, reporting, and role-based access control.",
    tech: "Next.js 15, React 19, TypeScript, Prisma, PostgreSQL, NextAuth.js",
  },
  {
    name: "Dr. Mohamed Awad Pharmacy",
    role: "Full-Stack Developer",
    details:
      "Developed an Arabic e-commerce storefront with 22 products across 8 categories, pricing and stock states, shopping cart, checkout, and admin entry.",
    tech: "Next.js 16, React 19, JavaScript, Tailwind CSS 4",
  },
  {
    name: "Cadenza and NEFER",
    role: "Frontend Developer",
    details:
      "Created multi-page premium product-brand experiences with collection navigation, product details, team, contact, and brand-story sections.",
    tech: "React 19, Vite 7, React Router 7, Material UI, Framer Motion",
  },
];

for (const project of projects) {
  text(project.name, M, 9.7, { font: "F2" });
  text(project.role, W - M - 116, 8.5, { color: "0.38 0.38 0.38" });
  y -= 12.5;
  paragraph(project.details, 8.7, M, 11.5, 112);
  text(`Technologies: ${project.tech}`, M, 8.1, {
    color: "0.34 0.34 0.34",
  });
  y -= 15;
}

// Languages
sectionHeading("Languages");
text("Arabic: Native  |  English: B1  |  French: A2", M, 8.8);
y -= 16;

// Education
sectionHeading("Education");
text("Education details available upon request", M, 8.8, {
  color: "0.38 0.38 0.38",
});

text("References and portfolio links available upon request", M, 7.8, {
  color: "0.42 0.42 0.42",
  yPos: M + 8,
});

const content = ops.join("\n");

const objects = [];
objects.push("<< /Title (Diaa Elkhouly - Full-Stack Web Developer CV) /Author (Diaa Elkhouly) >>");
objects.push("<< /Type /Catalog /Pages 3 0 R >>");
objects.push("<< /Type /Pages /Kids [4 0 R] /Count 1 >>");
objects.push(
  "<< /Type /Page /Parent 3 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 6 0 R /F2 7 0 R >> >> /Contents 5 0 R /Annots [8 0 R 9 0 R 10 0 R 11 0 R] >>",
);
objects.push(
  `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}\nendstream`,
);
objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
objects.push("<< /Type /Annot /Subtype /Link /Rect [42 744 250 756] /Border [0 0 0] /A << /S /URI /URI (mailto:diaaelkhouly8@gmail.com) >> >>");
objects.push("<< /Type /Annot /Subtype /Link /Rect [42 731 300 743] /Border [0 0 0] /A << /S /URI /URI (https://www.linkedin.com/in/diaa-elkhouly-42abb4339) >> >>");
objects.push("<< /Type /Annot /Subtype /Link /Rect [42 718 245 730] /Border [0 0 0] /A << /S /URI /URI (https://github.com/DiaaElkhouly) >> >>");
objects.push("<< /Type /Annot /Subtype /Link /Rect [42 705 265 717] /Border [0 0 0] /A << /S /URI /URI (https://diaaelkhouly.vercel.app) >> >>");

let pdf = "%PDF-1.4\n";
const offsets = [];

for (let i = 0; i < objects.length; i += 1) {
  offsets.push(Buffer.byteLength(pdf, "latin1"));
  pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
}

const xrefStart = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const offset of offsets) {
  pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 2 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

const out = resolve("public/Diaa-Elkhouly-CV.pdf");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, Buffer.from(pdf, "latin1"));
console.log(`Wrote ${out} (${Buffer.byteLength(pdf, "latin1")} bytes)`);
