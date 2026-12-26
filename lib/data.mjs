export const site = "https://healthcalcpro.netlify.app";
export const refs = {
  bmi: [
    "CDC · Adult BMI categories",
    "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html",
  ],
  waist: [
    "WHO · Waist and hip measurements",
    "https://www.who.int/publications/i/item/9789241501491",
  ],
  fat: [
    "Woolcott & Bergman · Relative fat mass",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC6054651/",
  ],
  ideal: [
    "Ideal body weight · A commentary",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC8646317/",
  ],
  cal: [
    "Mifflin et al. · Resting energy equation",
    "https://pubmed.ncbi.nlm.nih.gov/2305711/",
  ],
  food: [
    "WHO · Healthy eating",
    "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
  ],
  salt: [
    "WHO · Sodium reduction",
    "https://www.who.int/news-room/fact-sheets/detail/sodium-reduction",
  ],
  label: [
    "FDA · Percent Daily Value",
    "https://www.fda.gov/food/nutrition-facts-label/lows-and-highs-percent-daily-value-nutrition-facts-label",
  ],
  macro: [
    "USDA · Food and nutrition questions",
    "https://www.nal.usda.gov/programs/fnic",
  ],
  water: [
    "CDC · Water and healthier drinks",
    "https://www.cdc.gov/healthy-weight-growth/water-healthy-drinks/index.html",
  ],
  move: [
    "CDC · Adult activity guidelines",
    "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html",
  ],
  talk: [
    "CDC · Measuring intensity",
    "https://www.cdc.gov/physical-activity-basics/measuring/index.html",
  ],
  sleep: ["CDC · About sleep", "https://www.cdc.gov/sleep/about/"],
  rest: [
    "NHLBI · Healthy sleep habits",
    "https://www.nhlbi.nih.gov/health/sleep-deprivation/healthy-sleep-habits",
  ],
  loss: [
    "NIDDK · Choosing a weight management program",
    "https://www.niddk.nih.gov/health-information/weight-management/choosing-a-safe-successful-weight-loss-program",
  ],
  fast: [
    "NIDDK · Fasting and diabetes",
    "https://www.niddk.nih.gov/health-information/professionals/diabetes-discoveries-practice/intermittent-fasting",
  ],
  keto: [
    "NCBI Bookshelf · Low-carbohydrate diets",
    "https://www.ncbi.nlm.nih.gov/books/NBK537084/",
  ],
  yoga: [
    "NCCIH · Yoga and safety",
    "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety/",
  ],
  pulse: [
    "American Heart Association · Heart rate",
    "https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/all-about-heart-rate-pulse/",
  ],
  units: [
    "NIST · Unit conversions",
    "https://www.nist.gov/pml/owm/metric-si/unit-conversion",
  ],
};
export const groups = [
  "Body measurements",
  "Food & nutrition",
  "Walking & running",
  "Training",
  "Sleep & routines",
  "Unit conversions",
];
export const tools = [];
// Each tool includes an editable example and a calculation that can run without a server.
function add(group, id, name, source, desc, fields, rule, note, calc) {
  const inputs = fields.split("|").map((s) => {
    let [label, value, min = "0.01", max = "1000000"] = s.split(":");
    if (s.includes("time:") || s.startsWith("Sleep onset:"))
      value = s.slice(-5);
    return { label, value, min: +min, max: +max };
  });
  tools.push({
    group,
    id,
    name,
    source,
    desc,
    inputs,
    rule,
    note,
    calc,
    path: id === "bmi" ? "/" : "/tools/" + id + "-calculator/",
  });
}
const h = "Height (cm):170:100:250",
  w = "Weight (kg):70:25:500",
  sex = "Equation sex:Male",
  age = "Age (years):35:20:78",
  wa = "Waist (cm):82:35:250",
  km = "Distance (km):5:0.001:1000",
  min = "Time (minutes):30:0.01:10080",
  days = "Days:5:1:7",
  g = "Portion (g):150",
  kg = "Mass (kg):70",
  ml = "Volume (mL):250";
const bmi = (h, w) => Number(((w * 10000) / (h * h)).toPrecision(14));
const band = (n) =>
  n < 18.5
    ? "Underweight"
    : n < 25
      ? "Healthy weight"
      : n < 30
        ? "Overweight"
        : "Obesity";
const energy = (w, h, a, s) =>
  10 * w + 6.25 * h - 5 * a + (s === "Male" ? 5 : -161);
const pace = (t) =>
  Math.floor(Math.round(t * 60) / 60) +
  ":" +
  String(Math.round(t * 60) % 60).padStart(2, "0");
const clock = (m) => {
  m = ((Math.round(m) % 1440) + 1440) % 1440;
  return (
    String(Math.floor(m / 60)).padStart(2, "0") +
    ":" +
    String(m % 60).padStart(2, "0")
  );
};
const from = (t) => +t.split(":")[0] * 60 + +t.split(":")[1];
const span = (a, b) => (from(b) - from(a) + 1440) % 1440;
const check = (ok, msg) => {
  if (!ok) throw Error(msg);
};
add(
  0,
  "bmi",
  "BMI calculator",
  "bmi",
  "Calculate adult body mass index in metric or US units. See the screening category and how to interpret it.",
  h + "|" + w,
  "Divide weight in kilograms by height in metres squared. The category uses the unrounded result.",
  "For adults 20 and older. BMI cannot separate muscle from fat. Pregnancy, fluid retention and individual health history change interpretation.",
  (h, w) => [bmi(h, w), "kg/m²", band(bmi(h, w))],
);
add(
  0,
  "bmi-waist",
  "BMI with waist measurement",
  "waist",
  "Compare BMI with waist relative to height using one set of measurements.",
  h + "|" + w + "|" + wa,
  "Calculate BMI separately, then divide waist by height in the same units.",
  "Measure midway between the lowest rib and hip bone after a normal breath out. The two numbers describe different aspects of body size. For adults 20+ outside pregnancy.",
  (h, w, a) => [
    bmi(h, w),
    "kg/m²",
    "Waist-to-height ratio " + (a / h).toFixed(3),
  ],
);
add(
  0,
  "ideal-weight",
  "Ideal weight calculator",
  "ideal",
  "Compare the historical Devine estimate with the weight interval implied by adult BMI cutoffs.",
  "Height (cm):170:152.4:230|" + sex,
  "Start at 50 kg for men or 45.5 kg for women and add 2.3 kg per inch above 60 inches.",
  "The name is historical. This equation cannot determine a personal goal or medication dose. Limited here to adults 20+ at least five feet tall.",
  (h, s) => [
    (s === "Male" ? 50 : 45.5) + 2.3 * (h / 2.54 - 60),
    "kg",
    "BMI 18.5 to below 25 corresponds to roughly " +
      (18.5 * (h / 100) ** 2).toFixed(1) +
      " to under " +
      (25 * (h / 100) ** 2).toFixed(1) +
      " kg.",
  ],
);
add(
  0,
  "body-fat",
  "Body fat calculator",
  "fat",
  "Estimate relative fat mass using adult height and waist circumference. No neck measurement is required.",
  h + "|Waist at iliac crest (cm):85:35:250|" + sex,
  "Relative fat mass = 64 − 20 × height ÷ waist, plus 12 for the female equation.",
  "This version uses RFM. Place the tape horizontally just above the top of the hip bone. It differs from the previous tape method. Do not compare results across methods or use during pregnancy.",
  (h, a, s) => {
    let n = 64 - (20 * h) / a + (s === "Female" ? 12 : 0);
    check(
      n > 0 && n < 100,
      "This combination is outside the useful range of the equation.",
    );
    return [n, "%", "Estimated body fat in adults 20+."];
  },
);
add(
  0,
  "waist-hip-ratio",
  "Waist-to-hip ratio calculator",
  "waist",
  "Compare waist and hip circumference with a dimensionless ratio.",
  wa + "|Hips (cm):100:40:300",
  "Divide waist circumference by hip circumference.",
  "Keep the tape level at the widest part of the buttocks for hips. Tight clothing and a tilted tape can change the result.",
  (a, b) => [
    a / b,
    "ratio",
    "Waist is " + ((100 * a) / b).toFixed(1) + "% of hip circumference.",
  ],
);
add(
  0,
  "waist-height",
  "Waist-to-height ratio",
  "waist",
  "Express your waist as a fraction of standing height.",
  wa + "|" + h,
  "Divide waist by height, keeping both in centimetres.",
  "Use the same waist site each time. The result describes proportions and does not directly measure visceral fat.",
  (a, b) => [a / b, "ratio", "Half your height is " + b / 2 + " cm."],
);
add(
  0,
  "bmi-weight-range",
  "Adult BMI weight range",
  "bmi",
  "Translate the adult BMI category limits into a weight interval at one height.",
  h,
  "Multiply height in metres squared by 18.5 and by 25. The upper boundary is excluded.",
  "Boundaries are rounded here. This mathematical interval is for adults 20+ and is unsuitable for setting pregnancy or child growth goals.",
  (a) => [
    18.5 * (a / 100) ** 2,
    "kg lower boundary",
    "Upper boundary (exclusive) ≈ " + (25 * (a / 100) ** 2).toFixed(2) + " kg.",
  ],
);
add(
  0,
  "lean-mass",
  "Fat-free mass calculator",
  "fat",
  "Separate total mass into estimated fat and fat-free components.",
  w + "|Body fat (%):25:1:85",
  "Multiply weight by one minus the body fat fraction.",
  "Fat-free mass includes bone, organs and water. Hydration can affect body composition readings.",
  (a, b) => [
    a * (1 - b / 100),
    "kg fat-free",
    "Estimated fat mass " + ((a * b) / 100).toFixed(2) + " kg.",
  ],
);
add(
  0,
  "weight-change",
  "Weight change percentage",
  "loss",
  "Find the percentage change from a previous measurement, including its direction.",
  "Previous weight (kg):75|Current weight (kg):73",
  "Divide the difference by the earlier weight and multiply by 100.",
  "Use the same scale under similar conditions. A short change can reflect fluid. Discuss unexplained weight changes with a clinician.",
  (a, b) => [
    ((b - a) * 100) / a,
    "% change",
    (b - a).toFixed(2) + " kg difference",
  ],
);
add(
  0,
  "weekly-weight",
  "Seven-day weight average",
  "loss",
  "Summarise a week of readings and see the spread between the highest and lowest.",
  Array.from(
    { length: 7 },
    (_, i) =>
      "Day " + (i + 1) + " (kg):" + [72, 71.8, 72.3, 72, 71.5, 71.6, 71.9][i],
  ).join("|"),
  "Add all seven readings and divide by seven.",
  "Only use this if regular weighing is appropriate for you. Use consistent timing and avoid replacing a missing day with zero.",
  (...a) => [
    a.reduce((s, v) => s + v) / 7,
    "kg mean",
    "Range " + Math.min(...a) + " to " + Math.max(...a) + " kg",
  ],
);
add(
  1,
  "calorie",
  "Calorie calculator",
  "cal",
  "Estimate daily maintenance energy from resting expenditure and a chosen activity factor.",
  [w, h, age, sex, "Activity factor:1.4:1:2.5"].join("|"),
  "Multiply the Mifflin–St Jeor resting estimate by your chosen activity factor. A factor of 1.4 models 40% above rest.",
  "The multiplier is an assumption. This estimate is for nonpregnant adults, not a prescription for weight loss. Do not add exercise twice.",
  (w, h, a, s, f) => [
    energy(w, h, a, s) * f,
    "kcal/day",
    "Resting estimate " + Math.round(energy(w, h, a, s)) + " kcal/day.",
  ],
);
add(
  1,
  "resting-energy",
  "Resting energy calculator",
  "cal",
  "Estimate energy used at rest before movement and other daily demands.",
  [w, h, age, sex].join("|"),
  "10 × kg + 6.25 × cm − 5 × years, then add 5 for male or subtract 161 for female.",
  "Mifflin–St Jeor predicts resting expenditure from group data. It is not a minimum intake or a measure of daily activity.",
  (...a) => [energy(...a), "kcal/day at rest"],
);
add(
  1,
  "macro",
  "Macro calculator",
  "macro",
  "Convert your own calorie and percentage split into grams of protein, carbohydrate and fat.",
  "Energy (kcal):2000:1:15000|Protein (%):20:0:100|Carbohydrate (%):50:0:100",
  "Protein and carbohydrate use about 4 kcal/g and fat uses 9. The remaining percentage goes to fat.",
  "The sample split illustrates arithmetic. Individual needs vary. Use targets agreed with your dietitian if you have a prescribed diet.",
  (a, b, c) => {
    check(
      b + c <= 100,
      "Protein and carbohydrate cannot total more than 100%.",
    );
    return [
      (a * b) / 400,
      "g protein",
      ((a * c) / 400).toFixed(1) +
        " g carbohydrate · " +
        ((a * (100 - b - c)) / 900).toFixed(1) +
        " g fat",
    ];
  },
);
add(
  1,
  "macro-calories",
  "Calories from macros",
  "macro",
  "Check whether a label’s calorie count roughly matches the listed macronutrients.",
  "Protein (g):12:0|Carbs (g):30:0|Fat (g):8:0",
  "Add four times protein and carbs to nine times fat.",
  "Rounding, fibre, sugar alcohols and alcohol can explain differences. Use the printed value when tracking packaged food.",
  (p, c, f) => [
    4 * (p + c) + 9 * f,
    "kcal",
    "Fat contributes " + 9 * f + " kcal.",
  ],
);
add(
  1,
  "recipe",
  "Recipe nutrition per serving",
  "label",
  "Divide a batch’s energy and protein between equal portions.",
  "Batch energy (kcal):1800|Batch protein (g):90:0|Portions:6:1:500",
  "Divide each batch total by the portion count.",
  "Count ingredients including oil and sauces. If portions differ, weigh each serving and use the cooked yield instead.",
  (a, b, n) => [
    a / n,
    "kcal per serving",
    (b / n).toFixed(2) + " g protein per serving",
  ],
);
add(
  1,
  "cooked-yield",
  "Cooked portion calories",
  "label",
  "Use final cooked weight to estimate the calories in an uneven serving.",
  "Batch calories:1500|Cooked yield (g):1200|Serving (g):280",
  "Multiply total calories by the serving share of the finished dish.",
  "Weigh the finished dish without its pot. This assumes a uniform mixture. A stew with uneven meat portions can vary.",
  (a, b, c) => {
    check(c <= b, "Serving exceeds cooked yield.");
    return [
      (a * c) / b,
      "kcal",
      ((100 * a) / b).toFixed(1) + " kcal per 100 g",
    ];
  },
);
add(
  1,
  "serving-size",
  "Food label serving multiplier",
  "label",
  "Scale a packaged food’s stated calories to the amount you ate.",
  "Label serving (g):40|Calories per serving:160:0|" + g,
  "Portion grams divided by labelled grams gives the multiplier.",
  "A label serving describes a reference quantity. Use the same prepared or dry state for both weights.",
  (a, b, c) => [(b * c) / a, "kcal", (c / a).toFixed(2) + " label servings"],
);
add(
  1,
  "sodium",
  "Sodium to salt converter",
  "salt",
  "Express the sodium in a food as an approximate salt equivalent.",
  "Sodium (mg):600:0",
  "Multiply milligrams of sodium by 2.5 and divide by 1,000.",
  "Some sodium comes from additives other than table salt. Avoid counting both label values as separate amounts.",
  (a) => [a * 0.0025, "g salt equivalent"],
);
add(
  1,
  "daily-value",
  "Percent Daily Value calculator",
  "label",
  "Calculate a nutrient’s share of the reference value on your food label.",
  "Amount per serving (mg):280:0|Reference value (mg):2300|Servings:1.5",
  "Multiply amount by servings, divide by reference and multiply by 100.",
  "Use the same units for both inputs. A US label reference is a comparison aid and may differ from a personal limit.",
  (a, b, c) => [(100 * a * c) / b, "% DV", a * c + " mg in your portion"],
);
add(
  1,
  "fiber",
  "Fibre intake tally",
  "label",
  "Add fibre from three meals and snacks and compare with your chosen reference.",
  "Breakfast (g):5:0|Lunch (g):8:0|Dinner (g):9:0|Snacks (g):3:0|Reference (g):28",
  "Sum the grams of dietary fibre and divide by the chosen reference.",
  "Count fibre once. It may already be included in total carbohydrate. The reference is editable for different labels.",
  (a, b, c, d, r) => [
    a + b + c + d,
    "g fibre",
    (((a + b + c + d) * 100) / r).toFixed(1) + "% of reference",
  ],
);
add(
  1,
  "drink-sugar",
  "Sugar in a drink",
  "label",
  "Find total sugar in a bottle when the label lists grams per 100 mL.",
  "Sugars per 100 mL (g):9:0|Bottle volume (mL):330",
  "Multiply the printed number by volume divided by 100.",
  "Total and added sugars differ. Read the correct line before comparing two drinks.",
  (a, b) => [
    (a * b) / 100,
    "g sugars",
    "Half the bottle contains " + ((a * b) / 200).toFixed(2) + " g.",
  ],
);
add(
  1,
  "hydration",
  "Fluid intake tracker",
  "water",
  "Total water bottles, cups and other drinks in a day.",
  "Bottle size (mL):500|Bottles:2:0|Cup size (mL):250|Cups:3:0|Other fluids (mL):100:0",
  "Multiply each vessel size by its count and add other drinks.",
  "Food also contributes water. This is a tally only. Follow prescribed fluid restrictions if applicable.",
  (a, b, c, d, e) => [(a * b + c * d + e) / 1000, "L recorded"],
);
add(
  1,
  "protein-density",
  "Protein per 100 calories",
  "label",
  "Compare protein density when foods come in different portion sizes.",
  "Protein (g):17:0|Energy (kcal):150",
  "Divide protein by calories for the same portion and multiply by 100.",
  "Use this as one comparison. Also check ingredients, sodium, fibre, cost and the portion you actually eat.",
  (a, b) => [(100 * a) / b, "g per 100 kcal"],
);
add(
  1,
  "food-cost",
  "Cost per serving",
  "food",
  "Compare the price of usable portions after preparation losses.",
  "Total price:240|Edible weight (g):800|Serving (g):100",
  "Divide price by edible weight and multiply by serving size.",
  "Remove peel and bones before weighing. Use a consistent currency for comparisons.",
  (a, b, c) => [
    (a * c) / b,
    "per serving",
    (b / c).toFixed(2) + " servings in total",
  ],
);
add(
  1,
  "recipe-scale",
  "Recipe scaling calculator",
  "food",
  "Adjust an ingredient when cooking for a different number of people.",
  "Original servings:4|New servings:7|Ingredient (g):200",
  "Multiply ingredient weight by new servings divided by original servings.",
  "Adjust seasoning gradually. Cooking time and pan size do not usually scale in the same proportion.",
  (a, b, c) => [(c * b) / a, "g needed", "Scale factor " + (b / a).toFixed(3)],
);
add(
  2,
  "pace",
  "Running pace calculator",
  "talk",
  "Turn a recorded time and distance into minutes per kilometre and per mile.",
  km + "|" + min,
  "Divide minutes by kilometres. Multiply the pace by 1.609344 for miles.",
  "Include stops if you want elapsed pace. Seconds appear after the colon, so 5:30 means 5.5 minutes.",
  (a, b) => [pace(b / a), "min/km", pace((b / a) * 1.609344) + " min/mile"],
);
const pf = "Pace minutes per km:6:0:120|Extra seconds:15:0:59";
add(
  2,
  "finish-time",
  "Finish time calculator",
  "talk",
  "Estimate how long a route takes if you hold a given pace.",
  km + "|" + pf,
  "Multiply distance by pace expressed in seconds, then convert back to time.",
  "Add stops separately. Hills, weather and fatigue can change the pace you can sustain.",
  (a, b, c) => {
    check(b + c > 0, "Enter a positive pace.");
    return [pace(a * (b + c / 60)), "min:sec"];
  },
);
add(
  2,
  "treadmill",
  "Treadmill distance calculator",
  "move",
  "Combine warm-up and steady stages at different belt speeds.",
  "First speed (km/h):4|First minutes:5|Second speed (km/h):6|Second minutes:20",
  "Multiply each speed by minutes divided by 60 and add both distances.",
  "This assumes the belt holds each speed throughout. Incline affects effort even at identical distance.",
  (a, b, c, d) => [(a * b + c * d) / 60, "km", b + d + " minutes total"],
);
add(
  2,
  "steps-distance",
  "Steps to distance",
  "move",
  "Use your measured step length to estimate a walking route.",
  "Steps:6000|Step length (cm):70:1:250",
  "Multiply steps by centimetres per step and divide by 100,000.",
  "Use a single step, not a two-step stride. Your length can shorten on hills or crowded pavements.",
  (a, b) => [(a * b) / 1e5, "km"],
);
add(
  2,
  "step-length",
  "Walking step length",
  "move",
  "Calibrate your pedometer with a measured walking course.",
  "Measured distance (m):100|Counted steps:142",
  "Divide metres by steps and multiply by 100.",
  "Count both feet. Repeat at your usual speed and use a longer course to reduce start and stop errors.",
  (a, b) => [
    (100 * a) / b,
    "cm per step",
    ((a * 200) / b).toFixed(1) + " cm per two-step stride",
  ],
);
add(
  2,
  "cadence",
  "Step cadence calculator",
  "talk",
  "Estimate steps per minute from a short count.",
  "Steps counted:54|Counting time (s):30:1:3600",
  "Multiply the number of steps by 60 and divide by elapsed seconds.",
  "Counting one foot only halves the result. Compare similar terrain and use perceived effort alongside cadence.",
  (a, b) => [(a * 60) / b, "steps/min"],
);
add(
  2,
  "splits",
  "Even split calculator",
  "talk",
  "Plan equal checkpoint times for a walk or run.",
  km + "|" + min + "|Number of segments:5:2:100",
  "Divide distance and total time by the same number of segments.",
  "Use this on a flat course. Equal effort on a hill can yield very different split times.",
  (a, b, c) => [
    pace(b / c),
    "min:sec per split",
    (a / c).toFixed(3) + " km per split · halfway at " + pace(b / 2),
  ],
);
add(
  2,
  "lap-count",
  "Track lap calculator",
  "move",
  "Find complete laps and the remaining metres for a target distance.",
  km + "|Lap length (m):400",
  "Divide target metres by one lap and keep the remainder.",
  "Use the measured lane length. Outer lanes and paths around a field may be longer than the marked inside lap.",
  (a, b) => [
    Math.floor(Number(((a * 1000) / b).toPrecision(14))),
    "full laps",
    Math.max(
      0,
      a * 1000 - Math.floor(Number(((a * 1000) / b).toPrecision(14))) * b,
    ).toFixed(1) + " extra metres",
  ],
);
add(
  2,
  "walking-speed",
  "Walking speed calculator",
  "talk",
  "Check average walking speed over a measured distance.",
  km + "|" + min,
  "Divide kilometres by hours of walking.",
  "An average includes any stops in the recorded time. Speed alone does not tell you how strenuous the walk felt.",
  (a, b) => [
    (60 * a) / b,
    "km/h",
    ((60 * a) / b / 1.609344).toFixed(2) + " mph",
  ],
);
add(
  2,
  "route-grade",
  "Hill grade calculator",
  "talk",
  "Describe the steepness of a route using rise and horizontal distance.",
  "Net elevation gain (m):45:-5000|Horizontal run (m):900",
  "Divide elevation change by horizontal distance and multiply by 100.",
  "A net grade can hide alternating climbs and descents. Use one continuous hill for a more useful result.",
  (a, b) => [
    (100 * a) / b,
    "% grade",
    ((Math.atan(a / b) * 180) / Math.PI).toFixed(2) + " degrees",
  ],
);
add(
  2,
  "weekly-distance",
  "Weekly walking distance",
  "move",
  "Add recurring commute walks and a separate weekend outing.",
  "One-way distance (km):1.2|Return-trip days:5:1:7|Other walking (km):3:0",
  "Double the one-way distance, multiply by round-trip days and add other walks.",
  "Do not add a step tracker total to these trips if the tracker already includes them.",
  (a, b, c) => [2 * a * b + c, "km/week"],
);
add(
  3,
  "weekly-activity",
  "Weekly activity minutes",
  "move",
  "Combine moderate and vigorous minutes using adult aerobic guideline equivalents.",
  "Moderate minutes:90:0:10080|Vigorous minutes:30:0:10080",
  "Add moderate minutes to twice the vigorous minutes.",
  "Count each minute once. This comparison with the adult 150-minute benchmark does not assess muscle strengthening.",
  (a, b) => [
    a + 2 * b,
    "moderate-equivalent min",
    Math.max(0, 150 - a - 2 * b) + " minutes below 150, counting equivalents.",
  ],
);
add(
  3,
  "interval",
  "Interval session planner",
  "talk",
  "Calculate total work and recovery time without counting a final rest.",
  "Work (seconds):40|Rest (seconds):20:0|Rounds:8:1:200",
  "Count one work block per round and one fewer rest block.",
  "Warm-up and cool-down are separate. Choose an effort that suits your experience rather than racing the timer.",
  (a, b, c) => [
    pace((a * c + b * (c - 1)) / 60),
    "min:sec total",
    a * c + " seconds of work",
  ],
);
add(
  3,
  "lifting-volume",
  "Strength training volume",
  "move",
  "Compare external load across equal sets of the same exercise.",
  "Load per rep (kg):12|Reps per set:10|Sets:3",
  "Multiply the total external load by reps and sets.",
  "For two dumbbells moved together, enter their combined load. Compare only similar range of motion and technique.",
  (a, b, c) => [a * b * c, "kg lifted", b * c + " total reps"],
);
add(
  3,
  "barbell",
  "Barbell loading per side",
  "move",
  "Work out the mass of plates required on each end of a bar.",
  "Total load (kg):60|Bar (kg):20|Both collars (kg):0:0",
  "Subtract the bar and collars before dividing by two.",
  "Confirm actual equipment weights. This does not check available plate sizes, rack safety or your lifting ability.",
  (a, b, c) => {
    check(a >= b + c, "Total must include bar and collars.");
    return [(a - b - c) / 2, "kg per side"];
  },
);
add(
  3,
  "time-under-tension",
  "Rep tempo calculator",
  "move",
  "Estimate active time from lifting, lowering and pauses in one set.",
  "Lowering (s):3:0|Pause (s):1:0|Lifting (s):2:0|Repetitions:8",
  "Add the three phases and multiply by completed reps.",
  "Timing is a planning estimate. A pause with the load supported may involve little muscular tension.",
  (a, b, c, d) => [(a + b + c) * d, "seconds per set"],
);
add(
  3,
  "pulse",
  "Pulse count calculator",
  "pulse",
  "Convert a timed pulse count to beats per minute.",
  "Beats counted:36|Count duration (s):30:10:120",
  "Multiply counted beats by 60 and divide by the number of seconds.",
  "A short count magnifies missed beats. For an irregular rhythm, count a full minute and seek medical advice. This tool cannot assess heart rhythm.",
  (a, b) => [
    (60 * a) / b,
    "beats/min",
    "One beat changes this estimate by " + (60 / b).toFixed(2) + " bpm.",
  ],
);
add(
  3,
  "workout-time",
  "Workout time budget",
  "move",
  "See how much time remains for exercise after set-up and recovery.",
  "Available minutes:45|Warm-up (min):8:0|Cool-down (min):5:0|Transitions (min):4:0",
  "Subtract each reserved block from the time available.",
  "Keep travel and equipment changes in the estimate. Shorten the main work if the schedule is tight.",
  (a, b, c, d) => {
    check(a >= b + c + d, "Reserved time exceeds the available session.");
    return [a - b - c - d, "minutes available"];
  },
);
add(
  3,
  "session-load",
  "Session effort log",
  "talk",
  "Compare sessions using minutes and your own effort rating.",
  min + "|Overall effort (0–10):5:0:10",
  "Multiply duration by a subjective rating from zero to ten.",
  "The arbitrary score is for your own log. It cannot predict injury, calories burned or readiness to train.",
  (a, b) => [a * b, "effort units"],
);
const night = "Bedtime:23:00|Wake time:07:00";
add(
  4,
  "sleep-duration",
  "Sleep duration calculator",
  "sleep",
  "Subtract time awake from a sleep window that can cross midnight.",
  night +
    "|Time to fall asleep (min):20:0|Awake after falling asleep (min):10:0",
  "Count forward from bedtime to wake time and subtract both awake intervals.",
  "Use a window shorter than 24 hours. Clock changes and time zone shifts need manual adjustment.",
  (a, b, c, d) => {
    let n = span(a, b) - c - d;
    check(n > 0, "Check your times and minutes awake.");
    return [Math.floor(n / 60) + " h " + (n % 60), "min asleep"];
  },
);
add(
  4,
  "bedtime",
  "Bedtime planner",
  "rest",
  "Work backwards from an alarm and the hours of sleep you want.",
  "Wake time:07:00|Desired sleep (hours):8:1:18|Time to fall asleep (min):20:0:180",
  "Subtract desired sleep and expected time to fall asleep from the alarm.",
  "Allow additional time for winding down. This clock calculation makes no assumption about sleep cycles.",
  (a, b, c) => [clock(from(a) - 60 * b - c), "bedtime"],
);
add(
  4,
  "sleep-efficiency",
  "Sleep efficiency calculator",
  "rest",
  "Compare estimated time asleep with the full time spent in bed.",
  "Minutes asleep:420|Minutes in bed:480",
  "Divide sleeping minutes by time in bed and multiply by 100.",
  "Time spent reading in bed changes this measure. Neither a diary nor a wearable can diagnose a sleep disorder.",
  (a, b) => {
    check(a <= b, "Sleep cannot exceed time in bed.");
    return [(100 * a) / b, "% asleep", b - a + " min awake"];
  },
);
add(
  4,
  "sleep-average",
  "Weekly sleep average",
  "sleep",
  "Combine two different schedules into a weighted weekly average.",
  "Workday sleep (h):7:0:24|Workdays:5:1:7|Other days (h):8:0:24",
  "Multiply typical hours by days on each schedule and divide the sum by seven.",
  "Averages hide very short nights and differences in timing. Include naps consistently if you count them.",
  (a, b, c) => [(a * b + c * (7 - b)) / 7, "hours per day"],
);
add(
  4,
  "sleep-midpoint",
  "Sleep midpoint calculator",
  "rest",
  "Locate the midpoint between falling asleep and waking up.",
  "Sleep onset:23:30|Wake time:07:00",
  "Add half the forward time interval to sleep onset.",
  "This is the midpoint of the clock window. Long periods awake can shift the midpoint of actual sleep.",
  (a, b) => {
    check(a !== b, "Choose distinct times.");
    return [clock(from(a) + span(a, b) / 2), "midpoint"];
  },
);
add(
  4,
  "breaks",
  "Movement break planner",
  "move",
  "Plan short breaks within a fixed work period.",
  "Work window (min):240|Focus block (min):50|Break (min):5",
  "Count complete work-and-break pairs that fit inside the window.",
  "The last partial block has no scheduled break here. Adjust reminders around meetings and mobility needs.",
  (a, b, c) => [
    Math.floor(a / (b + c)),
    "complete breaks",
    Math.floor(a / (b + c)) * c + " minutes for movement",
  ],
);
add(
  4,
  "habit",
  "Habit consistency tracker",
  "rest",
  "Review how often you completed a planned habit over a chosen period.",
  "Planned occasions:14|Completed occasions:10:0",
  "Divide completed occasions by planned occasions and multiply by 100.",
  "Count only opportunities you planned. Three scheduled walks in seven days have a denominator of three.",
  (a, b) => {
    check(b <= a, "Completed exceeds planned.");
    return [(b * 100) / a, "% completed", a - b + " remaining"];
  },
);
add(
  5,
  "height",
  "Height converter",
  "units",
  "Convert feet and inches to centimetres for a measurement form.",
  "Feet:5:0:9|Inches:8:0:11.999",
  "Convert feet to inches and multiply total inches by 2.54.",
  "Five feet eight inches is not 5.8 feet. Enter the two numbers separately.",
  (a, b) => [(12 * a + b) * 2.54, "cm"],
);
add(
  5,
  "weight",
  "Weight converter",
  "units",
  "See kilograms in pounds and stones with remaining pounds.",
  kg,
  "One pound equals 0.45359237 kg. Fourteen pounds make one stone.",
  "Keep the original precision until the final display, especially when comparing small changes.",
  (a) => [
    a / 0.45359237,
    "lb",
    Math.floor(a / 0.45359237 / 14) +
      " st " +
      ((a / 0.45359237) % 14).toFixed(2) +
      " lb",
  ],
);
add(
  5,
  "temperature",
  "Temperature converter",
  "units",
  "Convert a Fahrenheit thermometer reading to Celsius.",
  "Fahrenheit:98.6:-459.67:2000",
  "Subtract 32 and multiply by five ninths.",
  "A conversion does not account for the measurement site or thermometer accuracy. Check the original unit first.",
  (a) => [((a - 32) * 5) / 9, "°C"],
);
add(
  5,
  "energy",
  "Kilojoules to calories",
  "units",
  "Read a kilojoule food label in dietary Calories.",
  "Energy (kJ):840:0",
  "Divide kilojoules by 4.184 for thermochemical kilocalories.",
  "A dietary Calorie is one kilocalorie. Match per-serving and per-100 g quantities before comparing labels.",
  (a) => [a / 4.184, "kcal"],
);
add(
  5,
  "volume",
  "Drink volume converter",
  "units",
  "Convert a drink volume to US and imperial fluid ounces.",
  ml,
  "Divide millilitres by 29.5735295625 for US fluid ounces or 28.4130625 for imperial.",
  "Fluid ounces measure volume. A kitchen scale measures mass, which depends on density.",
  (a) => [
    a / 29.5735295625,
    "US fl oz",
    (a / 28.4130625).toFixed(2) + " imperial fl oz",
  ],
);
add(
  5,
  "distance",
  "Miles to kilometres",
  "units",
  "Translate a route distance in miles to kilometres and metres.",
  "Miles:3.1",
  "Multiply international miles by 1.609344.",
  "A rounded race description can be misleading. Use the official distance when setting checkpoints.",
  (a) => [a * 1.609344, "km", (a * 1609.344).toFixed(1) + " metres"],
);
add(
  5,
  "speed",
  "Speed and pace converter",
  "units",
  "Translate a treadmill setting in mph into km/h and pace.",
  "Speed (mph):4:0.1:100",
  "Multiply mph by 1.609344 and divide 60 by that result for minutes per kilometre.",
  "Check whether the machine uses miles or kilometres before adjusting speed.",
  (a) => [a * 1.609344, "km/h", pace(60 / (a * 1.609344)) + " min/km"],
);
export function solve(t, v) {
  let args = t.inputs.map(({ label, min, max, value }, i) => {
    const x = v[i];
    if (value.includes(":")) {
      check(/^([01]\d|2[0-3]):[0-5]\d$/.test(x), "Choose a valid time.");
      return x;
    }
    if (value === "Male") {
      check(["Male", "Female"].includes(x), "Choose an equation.");
      return x;
    }
    check(
      (typeof x === "number" || typeof x === "string") &&
        String(x).trim() !== "" &&
        Number.isFinite(+x) &&
        +x >= min &&
        +x <= max,
      label + " must be between " + min + " and " + max + ".",
    );
    if (
      /^(Pace minutes per km|Extra seconds|Age |Feet$|Days$|Workdays$|Number of segments|Rounds|Sets|Reps per set|Repetitions|Steps$|Counted steps|Steps counted|Beats counted|Planned occasions|Completed occasions|Return-trip days|Time to fall asleep|Awake after)/.test(
        label,
      )
    )
      check(Number.isInteger(+x), label + " needs a whole number.");
    return +x;
  });
  const [n, unit, extra = ""] = t.calc(...args);
  check(
    typeof n === "string" || Number.isFinite(n),
    "Please recheck your numbers.",
  );
  if (["calorie", "resting-energy"].includes(t.id))
    check(n > 0, "The estimate is outside the useful range.");
  return [
    typeof n === "number"
      ? Number(n.toPrecision(6)).toLocaleString("en-US", {
          maximumFractionDigits: Math.abs(n) < 1 ? 5 : 2,
        })
      : n,
    unit,
    extra,
  ];
}
