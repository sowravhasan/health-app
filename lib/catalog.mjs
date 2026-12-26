import { tools, groups } from "./data.mjs";
import { articles } from "./guides.mjs";
export const info = [
  [
    "author/sowrav-hasan",
    "Sowrav Hasan",
    "I’m a web developer and AI automation specialist based in Bangladesh. I built HealthCalcPro to help people understand the numbers behind everyday health questions.",
    "Why I built HealthCalcPro",
    "A calculator can give you a precise-looking answer while leaving the most important question unanswered. What does that number actually tell you? Two people can have the same BMI and different waist measurements. Someone can walk a familiar route faster than last month and still see the same number on the scale. I wanted a place where the calculation and its limits were easy to see together.",
    "From electronics to web development",
    "I studied electronics at Dhaka Polytechnic Institute and went on to study computer science and engineering at Canadian University of Bangladesh. My work spans WordPress development, Next.js, interface design and workflow automation. I also build browser-based tools for students, households and creators.",
    "What my other calculators taught me",
    "A student checking a CGPA needs to know which grading scale was used. A household estimating an electricity bill needs to see how the units were charged. I brought the same approach here. Each tool shows its inputs, a worked example and the method behind the result so you can check it for yourself.",
    "How I build and test the tools",
    "I use sample inputs to check calculations, test invalid entries and check the layout on small screens. Calculations run in your browser without an account. For a quick check, try the sample values first, then change one measurement at a time. You can see what changed without sharing your own health history.",
    "My editorial role and its limits",
    "I develop the tools and maintain the educational material with AI assistance. My background is in software development. The calculations and guides have not undergone independent clinical review. I include references so you can check the underlying guidance and discuss personal decisions with a qualified health professional.",
    "Help me improve a calculation",
    "If you spot a mistake, send the page address, the units and a made-up example that reproduces it. A link to the original equation or publication is especially helpful. Please leave out medical records and personal health information.",
  ],
  [
    "about",
    "About Health Calculator Pro",
    "Health Calculator Pro is an independent project by Sowrav Hasan. It pairs small calculators with practical explanations of what the numbers mean.",
    "How to use the library",
    "Start with a question, choose the right unit and compare the worked example against your own calculation. You can use the tools without an account.",
    "Who it serves",
    "The guides address general adult education. For pregnancy, children, eating disorders or an individual treatment decision, consult a qualified professional.",
  ],
  [
    "editorial-policy",
    "Methods and editorial policy",
    "Each calculator describes its arithmetic and provides a reproducible example. Clinical estimates are identified by method.",
    "Evidence and review",
    "We link to public health guidance and research so readers can inspect assumptions. Some tools use ordinary arithmetic with a contextual reading link. The material includes AI-assisted writing and has not been independently medically reviewed.",
    "Corrections",
    "Send the page URL, a non-sensitive example and a primary reference to the contact address. Please exclude names, reports and personal medical details.",
  ],
  [
    "privacy-policy",
    "Privacy policy",
    "Calculation inputs stay in the current page. This build does not transmit them to a calculation server or save a personal history.",
    "Hosting and links",
    "Netlify handles requests and may process IP addresses, requested paths and technical logs. External resources follow their own privacy policies when you visit them.",
    "Your choices",
    "Clear resets the form. The language menu stores your preference locally. On-device translation may download language files. Opening Google Translate shares the public page URL with Google. No advertising scripts run in this version. Browser autofill and downloaded or printed pages are under your control. Sending an email shares your address and message.",
  ],
  [
    "terms-conditions",
    "Terms of use",
    "These tools provide estimates and educational examples. They cannot diagnose conditions, determine medication doses or replace personal medical advice.",
    "Appropriate use",
    "Check units and assumptions before using a result. For urgent symptoms contact local emergency services. Do not delay care based on a calculation.",
    "Availability",
    "Equations and content may change. Record the method and original inputs if you need to compare results over time. External resources are managed by their publishers.",
  ],
  [
    "contact",
    "Contact and corrections",
    "Report a calculation issue, broken link or unclear instruction to Sowrav Hasan.",
    "What to include",
    "Include the page address, selected units, a fictional input, the result you saw and what you expected. For a display issue include the browser and device.",
    "Keep medical details private",
    "Please do not send prescriptions, test reports or other personal health records. This inbox offers website support only.",
  ],
].map(([id, name, desc, ...text]) => ({
  id,
  name,
  desc,
  text,
  path: "/" + id + "/",
}));
export const hubs = groups.map((g, i) => ({
  name: g,
  group: i,
  path:
    "/topics/" +
    ["body", "nutrition", "walking", "training", "sleep", "units"][i] +
    "/",
  desc: [
    "Start with BMI for a height and weight screen, waist ratios for proportions or a series of readings for change over time.",
    "Read a nutrition label, divide a batch into portions or compare the energy in different foods.",
    "Plan checkpoints, estimate a route from steps or compare pace with the effort you felt.",
    "Separate active minutes, strength volume and rest when planning a session.",
    "Work back from your alarm or estimate actual sleep after time spent awake.",
    "Move between familiar measurements and the units used on forms, food labels and exercise equipment.",
  ][i],
}));
export const pages = [
  ...tools,
  ...articles,
  ...hubs,
  ...info,
  {
    path: "/tools/",
    name: "Health calculators",
    desc: "Search adult BMI, body fat, food, fitness, sleep and conversion tools by name or measurement.",
  },
  {
    path: "/blog/",
    name: "Health guides",
    desc: "Explore practical health tips with worked examples, measurement checks and linked sources.",
  },
];
