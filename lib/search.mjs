const focus = {
  "author/sowrav-hasan": [
    "Sowrav Hasan | Creator of HealthCalcPro",
    "Meet Sowrav Hasan, the web developer behind HealthCalcPro. Learn why he built these calculators, how he tests them and how to report a correction.",
  ],
  bmi: [
    "Adult BMI Calculator | Body Mass Index in kg or lb",
    "Calculate BMI with height and weight in metric or US units. Check adult BMI categories, see a worked example and compare waist measurements separately.",
  ],
  "bmi-waist": [
    "BMI Calculator with Waist Measurement",
    "Calculate adult BMI and waist-to-height ratio side by side. See why two people with the same BMI can have different waist measurements.",
  ],
  "body-fat": [
    "Body Fat Calculator | Waist & Height RFM Estimate",
    "Estimate body fat percentage from waist and height with the relative fat mass formula. Check the measurement site and see how waist size affects the result.",
  ],
  "ideal-weight": [
    "Ideal Weight Calculator by Height | Devine Formula",
    "Calculate the historical Devine weight estimate for adults at least five feet tall. Compare the formula with BMI and understand why results are not personal targets.",
  ],
  "bmi-fitness-exercise-effects-body-mass-index": [
    "Does Exercise Change BMI? Tracking Fitness Beyond Weight",
    "See how to compare walking times and activity minutes when weight stays the same. Use the worked route example and weekly activity calculator.",
  ],
  "/tools/": [
    "58 Free Health & Fitness Calculators | BMI, Food & Sleep",
    "Find a health calculator by topic or measurement. Compare body fat, BMI with waist measurement, calories, macros, running pace and sleep duration.",
  ],
  "/blog/": [
    "Health Tips & Guides | Nutrition, Exercise and Sleep",
    "Work through everyday questions about BMI, food labels, exercise and sleep with practical examples, source links and interactive calculators.",
  ],
};
export function metadata(p) {
  const [heading, summary] = focus[p.id || p.path] || [
    p.name + (p.path.startsWith("/topics/") ? " calculators and guides" : ""),
    p.desc,
  ];
  const title = heading.length > 49 ? heading : heading + " | HealthCalcPro";
  const text =
    summary.length < 95
      ? summary +
        (p.inputs
          ? " Check the formula and try a worked example."
          : p.tool
            ? " Try the linked calculator."
            : " Read more at HealthCalcPro.")
      : summary;
  const description =
    text.length > 165 ? text.slice(0, 162).replace(/\s+\S*$/, "") + "…" : text;
  return {
    title,
    description,
    image:
      "/share/" + (p.path.slice(1, -1).replaceAll("/", "-") || "home") + ".jpg",
  };
}
export const questions = {
  bmi: [
    "Which health calculator should I start with?",
    "Height and weight are enough for adult BMI. Add a waist measurement to compare body proportions. If you are tracking fitness, a timed walk over a fixed distance can show changes that a scale misses. Choose the measure that matches your question.",
  ],
  "bmi-waist": [
    "Can waist size change BMI?",
    "At 170 cm and 70 kg, BMI is 24.22. A waist of 80 cm gives a waist-to-height ratio of 0.471. With a 90 cm waist the ratio becomes 0.529, while BMI stays at 24.22. Record both measurements separately so you can see which one changed.",
  ],
  "body-fat": [
    "Can a body fat calculator predict visible abs?",
    "This equation uses waist and height. It has no measurement of abdominal muscle thickness or local fat distribution. Two people can enter identical measurements and see the same result despite looking different. Use the same tape position each time and keep the original readings alongside the estimate.",
  ],
  "ideal-weight": [
    "Why do ideal weight calculators disagree?",
    "At 5 feet 6 inches the Devine formula adds 6 × 2.3 kg to its starting value. The male equation gives 63.8 kg. A BMI range uses height squared and returns an interval. Comparing one point with a range answers two different questions. Neither calculation accounts for an individual health history.",
  ],
  "/tools/": [
    "Which fitness calculator fits my goal?",
    "For a race, choose pace if you know your finish time, or finish time if you already know your pace. For meal planning, use recipe totals for the whole dish and serving size for one portion. To compare exercise routines, start with weekly activity minutes.",
  ],
};
