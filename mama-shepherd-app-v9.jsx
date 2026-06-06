import { useState, useEffect, useRef } from "react";

// =========================================================================
// Mama Shepherd — v1 "Pathways spine" edition
//
// Design lineage:
//   • Component framework + motion: ported from gerah.app v13
//     (Reveal scroll-ins, hairline rules, editorial cards, SectionBreak)
//   • Information architecture: Pathways.org — AGE BANDS as the browse spine,
//     a "Why trust us" credibility block, a "Popular resources" icon grid.
//   • Voice, palette, fonts, real content: Mama Shepherd prototype v2.
//
// Aesthetic: warm, calm, editorial. Not clinical, not a startup. Built for a
// tired postpartum reader. Generous space, slow fades, nothing shouting.
//
// SAFETY (unchanged, deliberate):
//   • No generative chatbot. distressWords only surface the Support card.
//   • Support screen renders crisis lines FIRST, structurally.
//   • Every topic = warm framing + curated outlinks + verse + local + church.
// =========================================================================

// ── Palette (from Mama Shepherd CSS variables) ──────────────────────────
const C = {
  blue:    "#5783A8",   // primary dusty blue (--sage/--clay)
  blueBg:  "#E8F0F6",
  blueDk:  "#3F6388",
  plum:    "#736FA8",   // soft lavender
  plumBg:  "#ECEBF5",
  teal:    "#4F8A8A",   // muted teal
  tealBg:  "#E4F1F0",
  paper:   "#F1ECE3",   // warm oat background
  card:    "#FBFAF6",
  ink:     "#2C2824",
  ink2:    "#5A534A",
  ink3:    "#857C70",
  ink4:    "#A89E8E",
  border:  "#E3DBCD",
  borderStr:"#D2C8B4",
  amber:   "#9A6B1E",
  amberBg: "#F4ECD9",
};

const DISPLAY = "'Fraunces', Georgia, serif";          // wordmark, titles, verse
const LABEL   = "'Libre Franklin', system-ui, sans-serif"; // kickers, nav, buttons
const BODY    = "'DM Sans', system-ui, sans-serif";    // body

// ── Reveal-on-scroll (from Gerah) ───────────────────────────────────────
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}
function Reveal({ children, delay = 0, style }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(20px)",
      transition: `opacity .7s cubic-bezier(.22,1,.36,1) ${delay}s, transform .7s cubic-bezier(.22,1,.36,1) ${delay}s`,
      ...style,
    }}>{children}</div>
  );
}

// =========================================================================
// CONTENT — real Mama Shepherd data, restructured by AGE BAND
// =========================================================================

// Age bands are the spine. Each maps to topics + a directory category focus.
// Age bands are the spine. Each maps to topics + a directory category focus.
const BANDS = [
  { id:"otw",   short:"Before baby",     full:"Before baby",     note:"You're expecting" },
  { id:"0_2",   short:"0 to 2 months",   full:"0 to 2 months",   note:"Newborn" },
  { id:"2_4",   short:"2 to 4 months",   full:"2 to 4 months",   note:"" },
  { id:"4_6",   short:"4 to 6 months",   full:"4 to 6 months",   note:"" },
  { id:"6_9",   short:"6 to 9 months",   full:"6 to 9 months",   note:"" },
  { id:"9_12",  short:"9 to 12 months",  full:"9 to 12 months",  note:"" },
];

const TOPICS = {
  feeding: {
    band:"0_2", tint:C.blueBg, ink:C.blue,
    kicker:"0 to 2 months",
    title:"Feeding your baby",
    reassure:"However you feed your baby, breast or bottle or both, you are feeding them well. The early weeks are tiring and loud. That is normal. It is not a sign you are failing.",
    know:[
      {h:"Newborns eat every 2 to 3 hours", b:"Watch for early hunger cues: hands to the mouth, rooting, lip-smacking. Crying is a late sign. You do not have to wait for it."},
      {h:"Wet diapers tell you it is working", b:"By day 5, expect 6 or more wet diapers a day. Steady weight gain at checkups is the other sign things are going well."},
    ],
    knowSource:"CDC and AAP guidance",
    outlinks:[
      {title:"Latching and breastfeeding positions", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/ensuring-proper-latch-on.aspx"},
      {title:"Cluster feeding: what it is and what to do", source:"Cleveland Clinic", url:"https://my.clevelandclinic.org/health/articles/cluster-feeding"},
      {title:"Breast milk storage guidelines", source:"CDC", url:"https://www.cdc.gov/breastfeeding/breast-milk-preparation-and-storage/handling-breastmilk.html"},
      {title:"First-month feeding and nutrition", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/feeding-nutrition/Pages/The-First-Month-Feeding-and-Nutrition.aspx"},
      {title:"Signs of a good latch", source:"WIC Breastfeeding Support (USDA)", url:"https://wicbreastfeeding.fns.usda.gov/steps-and-signs-good-latch"},
    ],
    safety:"Call your pediatrician if baby has fewer than 6 wet diapers a day, will not wake to feed, or seems to be losing weight.",
    verse:{label:"For the night feeds", ref:"Isaiah 40:11", text:"He gently leads those that have young."},
    resCat:"Feeding",
    church:{head:"From your church family", body:"Some mothers at Shepherd of the Hill have been through the hard early weeks and offered to walk alongside new moms.", button:"Ask to be paired with a mentor mom"},
  },
  sleep: {
    band:"0_2", tint:C.plumBg, ink:C.plum,
    kicker:"0 to 2 months",
    title:"Sleep",
    reassure:"If you are awake again at 3 a.m., you are not doing anything wrong. Newborns wake often because their tummies are small and they grow fast. Waking through the night is what babies this age are supposed to do.",
    know:[
      {h:"Newborns sleep a lot, in short pieces", b:"Most newborns sleep 14 to 17 hours across a whole day, but only 30 minutes to 3 hours at a time. The long stretches come later, usually not before about 3 months."},
      {h:"Always place baby on their back", b:"For every nap and every night, lay baby down on their back on a firm, flat surface. Back sleeping is the single biggest thing that lowers the risk of sleep-related death."},
      {h:"A bare space is a safe space", b:"Crib, bassinet, or play yard with a fitted sheet and nothing else. No pillows, blankets, bumpers, or stuffed toys. If baby is cold, a wearable blanket or one extra layer is safer than a loose blanket."},
    ],
    knowSource:"CDC and AAP guidance",
    outlinks:[
      {title:"How to keep your sleeping baby safe", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/a-parents-guide-to-safe-sleep.aspx"},
      {title:"Helping babies sleep safely", source:"CDC", url:"https://www.cdc.gov/sudden-infant-death/sleep-safely/index.html"},
      {title:"Sleep in your baby's first year", source:"Cleveland Clinic", url:"https://my.clevelandclinic.org/health/articles/14300-sleep-in-your-babys-first-year"},
      {title:"Getting your baby to sleep", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/Getting-Your-Baby-to-Sleep.aspx"},
      {title:"Safe sleep tips for tired parents", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/Safe-Sleep-Tips-for-Sleep-Deprived-Parents.aspx"},
    ],
    safety:"Babies should always sleep alone, on their back, in a bare crib or bassinet. Couches, armchairs, and adult beds are not safe for sleep. Call your pediatrician if baby is hard to wake, will not feed, or seems unusually drowsy.",
    verse:{label:"For the long nights", ref:"Psalm 4:8", text:"In peace I will lie down and sleep."},
    resCat:"Groups & classes",
    church:{head:"From your church family", body:"Some weeks the exhaustion is the hardest part. Shepherd of the Hill can arrange a meal or an hour of quiet so you can rest.", button:"Ask the care group for help"},
  },
  recovery: {
    band:"0_2", tint:C.tealBg, ink:C.teal,
    kicker:"0 to 2 months",
    title:"Your body after birth",
    reassure:"A baby was just born, and so was a healing body. Whether you delivered vaginally or by cesarean, recovery takes weeks, not days. Going slowly is not falling behind. It is exactly what your body needs.",
    know:[
      {h:"Bleeding is normal, and it changes", b:"Bleeding called lochia is heaviest the first few days, then fades from red to pink to brown to a creamy color over about 4 to 6 weeks. It can last up to 8 weeks. Use pads, not tampons, while you heal."},
      {h:"Rest is part of the treatment", b:"Soreness, cramping when you feed, and tiredness are all expected. Take help when it is offered, keep water and snacks nearby, and let the housework wait."},
      {h:"Your 6-week visit matters", b:"Even if you feel fine, keep your postpartum checkup. It is when your provider makes sure everything is healing and checks in on how you are doing, body and mind."},
    ],
    knowSource:"CDC and ACOG guidance",
    outlinks:[
      {title:"Lochia: what postpartum bleeding looks like", source:"Cleveland Clinic", url:"https://my.clevelandclinic.org/health/body/22485-lochia"},
      {title:"Physical changes after delivery", source:"Cleveland Clinic", url:"https://my.clevelandclinic.org/health/articles/9682-pregnancy-physical-changes-after-delivery"},
      {title:"Know the urgent maternal warning signs", source:"CDC HEAR HER", url:"https://www.cdc.gov/hearher/index.html"},
      {title:"Support for after pregnancy", source:"CDC HEAR HER", url:"https://www.cdc.gov/hearher/caring/"},
    ],
    safety:"Some symptoms need care right away. Call your doctor now, or go to the ER, if you soak more than one pad an hour, pass clots bigger than a golf ball, have a fever, a bad headache that will not go away, changes in your vision, trouble breathing, chest pain, or swelling and pain in one leg. Always mention you gave birth recently. Trust your gut: if something feels wrong, get help.",
    verse:{label:"While you heal", ref:"Psalm 147:3", text:"He heals the brokenhearted and binds up their wounds."},
    resCat:"Mental health",
    church:{head:"Your church is here", body:"Healing is hard to do while caring for a newborn. Shepherd of the Hill can bring a meal, hold the baby, or simply sit with you for an afternoon.", button:"Ask the care group for help"},
  },
};

// Topic cards shown per band
const BAND_TOPICS = {
  otw: [
    {icon:"home", title:"Getting ready at home", desc:"What you actually need before baby arrives. And what you can wait on.", go:null},
    {icon:"stethoscope", title:"Finding a doctor", desc:"Prenatal care and pediatricians near you in Flagstaff.", go:"dir:Birth & prenatal"},
  ],
  "0_2": [
    {icon:"droplet", title:"Feeding your baby", desc:"How often, how much, and what to do when latching is hard.", go:"feeding"},
    {icon:"moon", title:"Sleep", desc:"Safe sleep and why waking every few hours is normal right now.", go:"sleep"},
    {icon:"pulse", title:"Your body after birth", desc:"Bleeding, soreness, and when to call your doctor.", go:"recovery"},
    {icon:"question", title:"Is this normal?", desc:"Spitting up, hiccups, sneezes, odd colors. Most of it is.", go:null},
  ],
  "2_4": [
    {icon:"moon", title:"Sleep", desc:"What longer stretches look like and what is realistic to expect.", go:null},
    {icon:"heart", title:"How are you doing?", desc:"Checking in with yourself a few weeks after birth.", go:"support"},
  ],
  "4_6": [
    {icon:"bowl", title:"Starting solid foods", desc:"When to begin, what is safe, and how to go slowly.", go:null},
    {icon:"briefcase", title:"Going back to work", desc:"Pumping, childcare, and the feelings that come with it.", go:null},
    {icon:"hands", title:"Development & milestones", desc:"How your baby is growing, and where to turn if something feels off.", go:"dir:Neurodivergence & development"},
  ],
  "6_9": [
    {icon:"sprout", title:"Moving around", desc:"Crawling, babyproofing, and exploring safely.", go:null},
    {icon:"hands", title:"Development & milestones", desc:"How your baby is growing, and where to turn if something feels off.", go:"dir:Neurodivergence & development"},
  ],
  "9_12": [
    {icon:"sprout", title:"Almost one", desc:"New foods, first words, and what the year-one visit covers.", go:null},
    {icon:"hands", title:"Development & milestones", desc:"How your baby is growing, and where to turn if something feels off.", go:"dir:Neurodivergence & development"},
  ],
};

const SUPPORT = {
  kicker:"Support",
  title:"You don't have to carry this alone",
  lede:"There is no wrong reason to be here. Whatever kind of day it is.",
  crisisHead:"If you need someone right now",
  crisisBody:"Both lines are free, confidential, and answered by people who understand this specific season.",
  crisisLines:[
    {label:"Maternal Mental Health Hotline", phone:"8334435746"},
    {label:"Arizona Postpartum Warmline", phone:"8884346667"},
  ],
  verse:{ref:"Psalm 34:18", text:"The Lord is near to the brokenhearted."},
  resCat:"Mental health",
  church:{head:"Your church is here", body:"Shepherd of the Hill has a care group for mothers. You do not have to explain yourself to show up.", button:"Reach the care group"},
};

const DISTRESS = "sad cry crying depress anxious anxiety overwhelm too much alone help cant lonely hopeless ppd hard heavy".split(" ");

// ── Real Coconino County directory ──────────────────────────────────────
const DIR = [
  {name:"Coconino County WIC", cat:"Feeding", badge:"free", desc:"Nutrition help, breastfeeding support, and healthy foods for pregnant, breastfeeding & postpartum moms and kids under 5.", addr:"2625 N. King St, Flagstaff", phone:"9286797250", note:"Walk-in hours available; eligibility by income."},
  {name:"FMC Lactation Services", cat:"Feeding", badge:"ins", desc:"Hospital lactation consultants, breast pump sales & rentals, supplies, and gift packages.", addr:"Flagstaff Medical Center", phone:"9282142605", note:"Outpatient appointments by phone."},
  {name:"Flagstaff Breastfeeding Center", cat:"Feeding", badge:"ins", desc:"Lactation consultant & breastfeeding resources in a home-like setting. All insurance accepted, including AHCCCS.", addr:"401 W Aspen Ave, Flagstaff", phone:"9285560000", note:"At the Flagstaff Birth & Women's Center."},
  {name:"High Country Lactation Care", cat:"Feeding", badge:"slide", desc:"Northern Arizona's only non-profit lactation center. Consults for latch, bottle, returning to work, plus a donor milk depot.", addr:"Flagstaff Birth Collective", phone:"", note:"Weekly support group & group classes."},
  {name:"Lactation Solutions of N. AZ", cat:"Feeding", badge:"ins", desc:"In-home lactation consults with an IBCLC; many insurance plans cover 100% through The Lactation Network.", addr:"In-home · within 10 mi of Flagstaff", phone:"", note:"Prenatal and follow-up consults available."},
  {name:"Native Americans for Community Action", cat:"Feeding", badge:"free", desc:"WIC services and holistic family health programs serving Native families in the Flagstaff area.", addr:"1500 E Cedar Ave, Flagstaff", phone:"", note:"Family-centered, culturally grounded care."},
  {name:"North Country Postpartum Group", cat:"Mental health", badge:"free", desc:"Free pregnancy & postpartum support class. Share your story, listen, or just be with others who understand.", addr:"2920 N 4th St, Flagstaff", phone:"9286396157", note:"2nd Wednesday monthly, 5:30–6:30 PM. Babies welcome."},
  {name:"AZ Postpartum Warmline", cat:"Mental health", badge:"free", desc:"A listening line for mothers struggling during or after pregnancy. Not a crisis line, but a real person who gets it.", addr:"Phone · statewide", phone:"8884346667", note:"For urgent concerns, see the Support tab."},
  {name:"PSI Arizona Chapter", cat:"Mental health", badge:"free", desc:"Perinatal mental-health directory, peer mentor program, and online support groups across Arizona.", addr:"Online · statewide", phone:"8009444773", note:"Call or text; English & Español."},
  {name:"North Country HealthCare", cat:"Mental health", badge:"slide", desc:"Behavioral health and primary care regardless of ability to pay. Accepts AHCCCS and uninsured patients.", addr:"2920 N 4th St, Flagstaff", phone:"9285229400", note:"Sliding-scale community health center."},
  {name:"A Mother's Journey", cat:"Mental health", badge:"free", desc:"Local peer support group facilitated by mothers trained in perinatal mental health, including Health Start.", addr:"Flagstaff", phone:"", note:"Peer-led; you are not alone in this."},
  {name:"Flagstaff Birth Collective", cat:"Birth & prenatal", badge:"ins", desc:"Midwifery, prenatal & postpartum care, lactation, acupuncture, chiropractic, and pelvic-floor PT under one roof.", addr:"2717 N Steves Blvd #11, Flagstaff", phone:"", note:"Holistic, family-centered care team."},
  {name:"Womancare Birth & Breastfeeding", cat:"Birth & prenatal", badge:"ins", desc:"Home birth midwifery, postpartum support, newborn care, and lactation help. Serving Flagstaff since 1985.", addr:"3305 S Lindsey Loop, Flagstaff", phone:"9287796064", note:"Home birth, water birth, VBAC."},
  {name:"Flagstaff Birth & Women's Center", cat:"Birth & prenatal", badge:"ins", desc:"Birth center and women's health, including the breastfeeding center. All insurance accepted including AHCCCS.", addr:"401 W Aspen Ave, Flagstaff", phone:"9285560000", note:"Out-of-hospital birth option."},
  {name:"Health Start (Coconino County)", cat:"Birth & prenatal", badge:"free", desc:"A free home-visiting program for pregnant women and moms of babies under 2. A trained community health worker visits you, helps you find prenatal care, and screens for postpartum depression.", addr:"In-home · Coconino County", phone:"9286459400", note:"Free and confidential. Also reachable at 877-679-7272."},
  {name:"Mountain View Pediatrics", cat:"Doctors", badge:"ins", desc:"Pediatric care from birth through young adulthood, including newborn well-checks. Accepting new patients.", addr:"77 W Forest Ave #304, Flagstaff", phone:"9282143600", note:"Call ahead to confirm they take your plan."},
  {name:"North Country HealthCare – Pediatrics", cat:"Doctors", badge:"slide", desc:"Primary and pediatric care regardless of ability to pay; same-day appointments may be available.", addr:"2920 N 4th St, Flagstaff", phone:"9285229400", note:"AHCCCS and uninsured welcome."},
  {name:"FMC OB/GYN & Newborn Care", cat:"Doctors", badge:"ins", desc:"Hospital labor & delivery and newborn screening. All new mothers are screened for perinatal mood disorders before discharge.", addr:"1200 N Beaver St, Flagstaff", phone:"9287793366", note:"Where most Flagstaff babies are born."},
  {name:"Flagstaff OB/GYN (Genesis)", cat:"Doctors", badge:"ins", desc:"Board-certified OB/GYN care through pregnancy and after, with deliveries at Flagstaff Medical Center. Accepting new patients.", addr:"1100 N San Francisco St #B, Flagstaff", phone:"9287797851", note:"Medicare & Medicaid accepted; call to confirm your plan."},
  {name:"Flagstaff Family Food Center", cat:"Food & money", badge:"free", desc:"Food bank, free hot meals daily, food boxes twice a month, and home delivery if you can't get there.", addr:"Flagstaff", phone:"9285262211", note:"Hot meals daily 4:00–5:30 PM; boxes Tue–Sat."},
  {name:"County Financial Assistance", cat:"Food & money", badge:"free", desc:"Help with rent, utilities, and referrals for low-income families, plus case management.", addr:"2625 N. King St, Flagstaff", phone:"9286797425", note:"Make an appointment; ask what to bring."},
  {name:"SNAP / Food Stamps (county)", cat:"Food & money", badge:"free", desc:"Apply for SNAP food benefits through Coconino County Community Services.", addr:"2625 N. King St, Flagstaff", phone:"9286797425", note:"Eligibility based on household income."},
  {name:"Catholic Charities – Flagstaff", cat:"Food & money", badge:"free", desc:"Help that can range from food and shelter to gas vouchers and grocery gift cards.", addr:"1500 E Cedar Ave #56, Flagstaff", phone:"9285262968", note:"Call to ask what's currently available."},
  {name:"Healthy Families Arizona", cat:"Groups & classes", badge:"free", desc:"Free voluntary home-visiting from pregnancy to age 5. A specialist visits weekly to support parenting, bonding, and development.", addr:"Within 50 mi of Flagstaff", phone:"9286797208", note:"Through Coconino County; voluntary & free."},
  {name:"Parents as Teachers (CPLC)", cat:"Groups & classes", badge:"free", desc:"Parent education and monthly visits with the Parents as Teachers curriculum, plus a Family Resource Center community hub.", addr:"Flagstaff", phone:"9287739133", note:"Weekly classes & social events."},
  {name:"Library Baby Laptime", cat:"Groups & classes", badge:"free", desc:"Songs, stories, fingerplays, and knee bounces for ages 0–2. A gentle way to get out of the house and meet other parents.", addr:"300 W Aspen Ave, Flagstaff", phone:"", note:"Mondays 9:15 AM during sessions."},
  {name:"Family Storytime", cat:"Groups & classes", badge:"free", desc:"All-ages storytime with songs, puppets, and books at the public library. Bring the whole family.", addr:"300 W Aspen Ave, Flagstaff", phone:"", note:"Thursdays 10:00 AM during sessions."},
  {name:"Coconino Coalition for Children & Youth", cat:"Groups & classes", badge:"free", desc:"Local resource guides, webinars, and a mailing list to help families find what their kids need across the county.", addr:"Coconino County", phone:"", note:"Resource guides for Flagstaff & beyond."},
  // ---- Childcare & groups (expanded) ----
  {name:"Arizona Child Care Resource & Referral", cat:"Groups & classes", badge:"free", desc:"Free one-on-one help finding licensed child care that fits your family, plus info on cost assistance and quality ratings.", addr:"Statewide · phone & online", phone:"8003089000", note:"Mon to Fri, 7 AM to 6 PM. Referrals, not recommendations."},
  {name:"First Things First (Coconino)", cat:"Groups & classes", badge:"free", desc:"Early childhood support: child care quality, family resources, and developmental guidance for children birth to age 5.", addr:"Coconino Region", phone:"", note:"Statewide early-childhood agency."},
  {name:"MOPS (Mothers of Preschoolers)", cat:"Groups & classes", badge:"slide", desc:"A faith-based group for mothers of young children that meets at local churches. Childcare is provided during meetings.", addr:"Local churches, Flagstaff", phone:"", note:"Small annual membership; ask your church about a local group."},
  {name:"Safe Kids Coconino – Car Seat Checkups", cat:"Groups & classes", badge:"free", desc:"Certified technicians check that your car seat is the right fit and installed correctly, and can help if you need a seat. By appointment.", addr:"2625 N. King St, Flagstaff", phone:"9286797262", note:"Mon to Fri, 9 AM to 4 PM. Appointment required."},
  {name:"Children Are Priceless Passengers (CAPP)", cat:"Groups & classes", badge:"slide", desc:"A two-hour car-seat safety class in English or Spanish, taught by certified technicians. You install your own seat and have it checked.", addr:"2625 N. King St, Flagstaff", phone:"9286797262", note:"Class fee helps families who need a seat. Register by phone."},
  // ---- Neurodivergence & development ----
  {name:"Arizona Early Intervention Program (AzEIP)", cat:"Neurodivergence & development", badge:"free", desc:"Free statewide support for babies and toddlers birth to age 3 who may not be meeting developmental milestones. A service coordinator calls within two days of a referral.", addr:"2915 N. Fourth St, Flagstaff", phone:"9287791679", note:"Serves Coconino County. No diagnosis needed to ask."},
  {name:"Encircle Families (Raising Special Kids)", cat:"Neurodivergence & development", badge:"free", desc:"Free parent-to-parent support for families of children with disabilities or special health needs, birth to 26. You are matched with a parent who has walked a similar path.", addr:"Northern Arizona · Flagstaff", phone:"9284448834", note:"English & Español. Also at 800-237-3007."},
  {name:"Mountain View Pediatrics – Early Signs", cat:"Neurodivergence & development", badge:"ins", desc:"Pediatric developmental screening and an early-intervention toolkit for families noticing early signs of autism or delay.", addr:"77 W Forest Ave #304, Flagstaff", phone:"9282143600", note:"Talk to your pediatrician about any concern, early."},
  {name:"Hopebridge Autism Therapy", cat:"Neurodivergence & development", badge:"ins", desc:"Diagnostic assessments and ABA, occupational, and speech therapy for children with autism or developmental delay, starting around 15 months.", addr:"Flagstaff", phone:"", note:"Ask whether your insurance plan is accepted."},
  {name:"The Treetop ABA Therapy", cat:"Neurodivergence & development", badge:"ins", desc:"In-home ABA therapy for children with an autism diagnosis, ages 2 to 18. The team helps navigate the insurance and intake process.", addr:"In-home · Flagstaff", phone:"", note:"Requires a medical diagnosis and prescription."},
  {name:"Arizona Center for Disability Law", cat:"Neurodivergence & development", badge:"free", desc:"A nonprofit public-interest law firm protecting the rights of people with disabilities, including help with school and IEP questions.", addr:"Flagstaff · statewide", phone:"", note:"Free legal help; email center@azdisabilitylaw.org."},
  {name:"Learn the Signs. Act Early. (CDC)", cat:"Neurodivergence & development", badge:"free", desc:"Free CDC milestone checklists and a tracker app to help you see how your child is growing and know when to ask about a concern.", addr:"Online · CDC", phone:"", note:"Trusted milestone tool. Free, no account."},
];
const CATS = ["All","Feeding","Mental health","Neurodivergence & development","Birth & prenatal","Doctors","Food & money","Groups & classes"];
const BADGE = { free:{t:"Free", c:C.teal, bg:C.tealBg}, slide:{t:"Sliding scale", c:C.amber, bg:C.amberBg}, ins:{t:"Takes insurance", c:C.blue, bg:C.blueBg} };

// ── Icons (line, calm) ──────────────────────────────────────────────────
const I = {
  droplet:<path d="M12 3l5 8a5 5 0 11-10 0z"/>,
  moon:<path d="M21 12.8A8 8 0 1111.2 3 6.5 6.5 0 0021 12.8z"/>,
  pulse:<path d="M3 12h4l2-6 4 12 2-6h6"/>,
  question:<><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 113.4 2.3c-.8.4-1.4 1-1.4 1.9M12 17h.01"/></>,
  home:<path d="M3 11l9-7 9 7M5 10v10h14V10"/>,
  stethoscope:<path d="M6 3v6a4 4 0 008 0V3M19 13a2 2 0 11-4 0v-1a4 4 0 00-4-4"/>,
  bowl:<path d="M4 11h16a8 8 0 01-16 0zM12 11V4"/>,
  briefcase:<><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2"/></>,
  sprout:<path d="M12 22V10M12 14c-4 0-7-2-7-6 4 0 7 2 7 6zM12 12c0-4 3-6 7-6 0 4-3 6-7 6z"/>,
  heart:<path d="M12 21s-7-5.5-7-11a4 4 0 017-2 4 4 0 017 2c0 5.5-7 11-7 11z"/>,
  pin:<><path d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></>,
  search:<><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></>,
  phone:<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>,
  arrow:<path d="M5 12h14M12 5l7 7-7 7"/>,
  book:<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM19 3v18"/>,
  shield:<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
  hands:<path d="M11 13V5a2 2 0 014 0v8M7 13V7a2 2 0 014 0M3 13v5a6 6 0 006 6h2a8 8 0 008-8v-3"/>,
  trail:<><path d="M5 21h14"/><path d="M12 21V8"/><path d="M9 8h6l-1.5-2.5L15 3H9z"/></>,
};
function Glyph({ name, size = 22, color = C.ink, stroke = 1.6 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {I[name]}
    </svg>
  );
}

// ── Atoms (from Gerah, retuned to MS) ───────────────────────────────────
function Wrap({ children, wide }) {
  return <div style={{ maxWidth: wide ? 1000 : 720, margin: "0 auto", padding: "0 24px" }}>{children}</div>;
}
function Kicker({ children, color = C.blue, style }) {
  return <span style={{ fontFamily: LABEL, fontSize: 11.5, fontWeight: 600, color, letterSpacing: 2, textTransform: "uppercase", ...style }}>{children}</span>;
}
function H1({ children, style }) {
  return <h1 style={{ fontFamily: DISPLAY, fontSize: 42, fontWeight: 500, color: C.ink, margin: "0 0 16px", lineHeight: 1.12, letterSpacing: -0.4, ...style }}>{children}</h1>;
}
function H2({ children, style }) {
  return <h2 style={{ fontFamily: DISPLAY, fontSize: 27, fontWeight: 500, color: C.ink, margin: "0 0 12px", lineHeight: 1.2, letterSpacing: -0.2, ...style }}>{children}</h2>;
}
function P({ children, large, muted, style }) {
  return <p style={{ fontFamily: BODY, fontSize: large ? 18 : 16, lineHeight: 1.7, color: muted ? C.ink3 : C.ink2, margin: "0 0 14px", ...style }}>{children}</p>;
}
function Btn({ children, onClick, secondary }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{
      fontFamily: LABEL, fontSize: 14, fontWeight: 600, padding: "13px 24px", borderRadius: 8, cursor: "pointer",
      border: secondary ? `1.5px solid ${C.borderStr}` : "none",
      background: secondary ? (h ? C.card : "transparent") : (h ? C.blueDk : C.blue),
      color: secondary ? C.ink2 : "#fff",
      transition: "all .2s", letterSpacing: 0.2,
    }}>{children}</button>
  );
}
function Section({ children, style }) {
  return <section style={{ padding: "52px 0", ...style }}>{children}</section>;
}
function SectionBreak({ label }) {
  return (
    <Wrap>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ flex: 1, height: 1, background: C.border }} />
        {label && <Kicker color={C.ink4}>{label}</Kicker>}
        <div style={{ flex: 1, height: 1, background: C.border }} />
      </div>
    </Wrap>
  );
}

// ── Card primitives ─────────────────────────────────────────────────────
function Hoverable({ children, style, onClick }) {
  const [h, setH] = useState(false);
  return (
    <div onClick={onClick} role={onClick ? "button" : undefined} tabIndex={onClick ? 0 : undefined}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        background: C.card, border: `1px solid ${h ? C.borderStr : C.border}`, borderRadius: 12,
        cursor: onClick ? "pointer" : "default",
        transform: h && onClick ? "translateY(-2px)" : "none",
        boxShadow: h && onClick ? "0 8px 24px rgba(44,40,36,.07)" : "0 1px 0 rgba(44,40,36,.02)",
        transition: "all .25s cubic-bezier(.22,1,.36,1)", ...style,
      }}>{children}</div>
  );
}

function TopicCard({ icon, tint, ink, title, desc, soon, onClick }) {
  return (
    <Hoverable onClick={onClick} style={{ padding: "22px 22px", opacity: soon ? 0.72 : 1 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <div style={{ width: 44, height: 44, borderRadius: 10, background: tint, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Glyph name={icon} color={ink} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 500, color: C.ink }}>{title}</span>
            {soon && <span style={{ fontFamily: LABEL, fontSize: 9.5, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", color: C.ink4, border: `1px solid ${C.border}`, borderRadius: 4, padding: "2px 6px" }}>Writing this now</span>}
          </div>
          <div style={{ fontFamily: BODY, fontSize: 14.5, color: C.ink3, lineHeight: 1.55 }}>{desc}</div>
        </div>
        {!soon && <span style={{ color: C.ink4, marginTop: 12 }}><Glyph name="arrow" size={18} color={C.ink4} /></span>}
      </div>
    </Hoverable>
  );
}

function ResourceCard({ r, onCall }) {
  const b = BADGE[r.badge] || BADGE.free;
  return (
    <Hoverable style={{ padding: "18px 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start", marginBottom: 6 }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 500, color: C.ink, lineHeight: 1.25 }}>{r.name}</span>
        <span style={{ fontFamily: LABEL, fontSize: 10.5, fontWeight: 600, color: b.c, background: b.bg, borderRadius: 5, padding: "3px 8px", whiteSpace: "nowrap", flexShrink: 0 }}>{b.t}</span>
      </div>
      <P style={{ fontSize: 14, margin: "0 0 10px", color: C.ink2 }}>{r.desc}</P>
      <div style={{ fontFamily: BODY, fontSize: 12.5, color: C.ink4, marginBottom: r.note ? 4 : 0 }}>{r.addr}</div>
      {r.note && <div style={{ fontFamily: BODY, fontSize: 12.5, color: C.ink4, fontStyle: "italic", marginBottom: 10 }}>{r.note}</div>}
      {r.phone && (
        <a href={`tel:${r.phone}`} style={{ display: "inline-flex", alignItems: "center", gap: 7, fontFamily: LABEL, fontSize: 13, fontWeight: 600, color: C.blue, textDecoration: "none" }}>
          <Glyph name="phone" size={15} color={C.blue} /> {r.phone.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3")}
        </a>
      )}
    </Hoverable>
  );
}

function Verse({ label, ref: vref, text }) {
  return (
    <div style={{ background: C.blueBg, borderRadius: 12, padding: "26px 28px", textAlign: "center" }}>
      {label && <div style={{ fontFamily: LABEL, fontSize: 11, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", color: C.blue, marginBottom: 12 }}>{label}</div>}
      <div style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 500, fontStyle: "italic", color: C.ink, lineHeight: 1.4, marginBottom: 10 }}>“{text}”</div>
      <div style={{ fontFamily: LABEL, fontSize: 13, fontWeight: 600, color: C.ink3 }}>{vref}</div>
    </div>
  );
}

function ChurchBlock({ head, body, button }) {
  return (
    <div style={{ background: C.plumBg, borderRadius: 12, padding: "24px 26px", display: "flex", gap: 16, alignItems: "flex-start" }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Glyph name="hands" color={C.plum} />
      </div>
      <div>
        <div style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 500, color: C.ink, marginBottom: 6 }}>{head}</div>
        <P style={{ fontSize: 14.5, margin: "0 0 14px" }}>{body}</P>
        <Btn secondary>{button}</Btn>
      </div>
    </div>
  );
}

function SafetyLine({ children }) {
  return (
    <div style={{ display: "flex", gap: 11, alignItems: "flex-start", background: C.amberBg, borderRadius: 10, padding: "14px 16px", border: `1px solid #E8D9B8` }}>
      <span style={{ flexShrink: 0, marginTop: 1 }}><Glyph name="shield" size={18} color={C.amber} /></span>
      <span style={{ fontFamily: BODY, fontSize: 14, color: "#6E5212", lineHeight: 1.55 }}>{children}</span>
    </div>
  );
}

// Sister-site handoff to MOEx. Appears only where a parent is already wondering
// about development. MOEx's lavender-purple signals "this is the sister site,"
// but the words stay in Mama Shepherd's quiet voice.
const MOEX_PURPLE = "#8B5CC8";
const MOEX_PURPLE_BG = "#F1EBFA";
function SisterCard() {
  return (
    <a href="https://ilovemoe.com" target="_blank" rel="noreferrer" style={{ textDecoration: "none", display: "block" }}>
      <div style={{
        background: MOEX_PURPLE_BG, borderRadius: 12, padding: "20px 22px",
        border: `1px solid #E4D9F4`, display: "flex", gap: 15, alignItems: "flex-start",
      }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Glyph name="trail" color={MOEX_PURPLE} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: LABEL, fontSize: 10.5, fontWeight: 600, letterSpacing: 1.2, textTransform: "uppercase", color: MOEX_PURPLE, marginBottom: 5 }}>Our sister guide</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 500, color: C.ink, marginBottom: 6 }}>If you've started to wonder how your child is growing</div>
          <P style={{ fontSize: 14, margin: "0 0 10px" }}>Noticing is not paranoia. It is the first good step. MOEx is made for families a little further down this same trail, with guides for kids who think and feel differently.</P>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: LABEL, fontSize: 13, fontWeight: 600, color: MOEX_PURPLE }}>
            Visit MOEx <Glyph name="arrow" size={15} color={MOEX_PURPLE} />
          </span>
        </div>
      </div>
    </a>
  );
}

// =========================================================================
// NAV — bottom tab bar (kept from MS prototype) + top wordmark
// =========================================================================
const TABS = [
  { id:"home", label:"Home", icon:"home" },
  { id:"explore", label:"Topics", icon:"book" },
  { id:"local", label:"Local help", icon:"pin" },
  { id:"support", label:"Support", icon:"heart" },
];

function TopBar({ go }) {
  return (
    <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, position: "sticky", top: 0, zIndex: 30 }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div onClick={() => go("home")} style={{ cursor: "pointer" }}>
          <span style={{ fontFamily: DISPLAY, fontSize: 21, fontWeight: 500, color: C.ink, letterSpacing: -0.2 }}>Mama Shepherd</span>
        </div>
        <span style={{ fontFamily: LABEL, fontSize: 11.5, color: C.ink4, letterSpacing: 0.3 }}>Flagstaff, AZ</span>
      </div>
    </div>
  );
}

function BottomNav({ tab, go }) {
  return (
    <div style={{ position: "sticky", bottom: 0, zIndex: 30, background: C.card, borderTop: `1px solid ${C.border}` }}>
      <div style={{ maxWidth: 540, margin: "0 auto", display: "flex" }}>
        {TABS.map(t => {
          const on = tab === t.id;
          return (
            <button key={t.id} onClick={() => go(t.id)} style={{
              flex: 1, border: "none", background: "none", cursor: "pointer",
              padding: "10px 0 12px", display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            }}>
              <Glyph name={t.icon} size={21} color={on ? C.blue : C.ink4} stroke={on ? 1.9 : 1.6} />
              <span style={{ fontFamily: LABEL, fontSize: 11, fontWeight: on ? 600 : 500, color: on ? C.blue : C.ink4 }}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// =========================================================================
// SEARCH (distress-aware, from MS prototype) — surfaces support gently
// =========================================================================
function SearchBar({ go }) {
  const [q, setQ] = useState("");
  const ql = q.trim().toLowerCase();
  const distress = ql && DISTRESS.some(w => ql.includes(w));
  const hits = ql.length > 1
    ? DIR.filter(r => (r.name + " " + r.desc + " " + r.cat).toLowerCase().includes(ql)).slice(0, 4)
    : [];
  return (
    <div style={{ position: "relative" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "13px 16px" }}>
        <Glyph name="search" size={18} color={C.ink4} />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search: feeding, sleep, a rough night…"
          style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: BODY, fontSize: 15.5, color: C.ink }} />
      </div>
      {(distress || hits.length > 0) && (
        <div style={{ marginTop: 8, background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
          {distress && (
            <button onClick={() => go("support")} style={{ width: "100%", textAlign: "left", border: "none", borderBottom: hits.length ? `1px solid ${C.border}` : "none", background: C.blueBg, cursor: "pointer", padding: "16px 18px" }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 16, fontWeight: 500, color: C.ink, marginBottom: 3 }}>Some days need a real voice.</div>
              <div style={{ fontFamily: BODY, fontSize: 13.5, color: C.ink2 }}>The Support page has people who understand. →</div>
            </button>
          )}
          {hits.map((r, i) => (
            <button key={i} onClick={() => go("local")} style={{ width: "100%", textAlign: "left", border: "none", borderBottom: i < hits.length - 1 ? `1px solid ${C.border}` : "none", background: "transparent", cursor: "pointer", padding: "13px 18px" }}>
              <div style={{ fontFamily: BODY, fontSize: 14.5, fontWeight: 600, color: C.ink }}>{r.name}</div>
              <div style={{ fontFamily: BODY, fontSize: 12.5, color: C.ink4 }}>{r.cat} · Flagstaff</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Which bands have real content built
const BAND_READY = { otw: false, "0_2": true, "2_4": false, "4_6": false, "6_9": false, "9_12": false };

// =========================================================================
// AGE BAND SELECTOR — 2-column tap grid
// =========================================================================
function BandRow({ active, onPick, compact }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: compact ? "repeat(auto-fill, minmax(140px, 1fr))" : "1fr 1fr",
      gap: 10,
      maxWidth: compact ? "none" : 480,
      margin: compact ? 0 : "0 auto",
    }}>
      {BANDS.map(b => {
        const on = active === b.id;
        const ready = BAND_READY[b.id];
        return (
          <button
            key={b.id}
            onClick={() => onPick(b.id)}
            style={{
              border: `1.5px solid ${on ? C.blue : C.border}`,
              background: on ? C.blueBg : C.card,
              cursor: "pointer",
              borderRadius: 12,
              padding: "14px 16px",
              textAlign: "left",
              transition: "all .2s",
              minHeight: 64,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 6,
            }}
          >
            <span style={{
              fontFamily: LABEL,
              fontSize: 14,
              fontWeight: 600,
              color: on ? C.blueDk : C.ink,
              lineHeight: 1.2,
            }}>{b.short}</span>
            <span style={{
              fontFamily: BODY,
              fontSize: 12,
              color: on ? C.blue : (ready ? C.teal : C.ink4),
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}>
              {b.note
                ? b.note
                : ready
                  ? <><span style={{ fontSize: 10 }}>&#9679;</span> Topics ready</>
                  : <><span style={{ fontSize: 10 }}>&#9675;</span> Writing now</>
              }
            </span>
          </button>
        );
      })}
    </div>
  );
}

// =========================================================================
// PAGES
// =========================================================================
function Home({ go, setBand }) {
  // Time-aware greeting — three states, same pattern
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning, mama."
                 : hour < 17 ? "Good afternoon, mama."
                 : "Good evening, mama.";

  // Verse rotates gently with the time of day
  const verse = hour < 12
    ? { text: "He gently leads those that have young.", ref: "Isaiah 40:11" }
    : hour < 17
    ? { text: "The Lord is your keeper.", ref: "Psalm 121:5" }
    : { text: "In peace I will lie down and sleep.", ref: "Psalm 4:8" };

  const paths = [
    { icon:"droplet", ink:C.blue, tint:C.blueBg, label:"Feeding", desc:"How much, how often, what's normal.", go:() => go("topic:feeding") },
    { icon:"moon", ink:C.plum, tint:C.plumBg, label:"Sleep", desc:"Safe sleep and why babies wake.", go:() => go("topic:sleep") },
    { icon:"pulse", ink:C.teal, tint:C.tealBg, label:"Your body", desc:"Recovery, healing, what to watch for.", go:() => go("topic:recovery") },
  ];

  return (
    <Wrap>
      {/* ABOVE THE FOLD — one breath */}
      <Section style={{ paddingTop: 52, paddingBottom: 0 }}>
        <Reveal>
          <div style={{ textAlign: "center" }}>
            <H1 style={{ fontSize: 32, marginBottom: 8, letterSpacing: -0.3 }}>{greeting}</H1>
            <P muted style={{ fontSize: 13.5, margin: 0 }}>Shepherd of the Hill · Flagstaff</P>
          </div>
        </Reveal>
      </Section>

      {/* PATHS — single column, one per line */}
      <Section style={{ paddingTop: 28, paddingBottom: 0 }}>
        <div style={{ maxWidth: 420, margin: "0 auto", display: "grid", gap: 10 }}>
          {paths.map((p, i) => (
            <Reveal key={i} delay={0.06 + i * 0.04}>
              <Hoverable onClick={p.go} style={{ padding: "15px 18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 9, background: p.tint,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <Glyph name={p.icon} color={p.ink} size={18} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: DISPLAY, fontSize: 16, fontWeight: 500, color: C.ink }}>{p.label}</div>
                    <div style={{ fontFamily: BODY, fontSize: 12.5, color: C.ink3, marginTop: 2 }}>{p.desc}</div>
                  </div>
                  <Glyph name="arrow" size={16} color={C.ink4} />
                </div>
              </Hoverable>
            </Reveal>
          ))}

          {/* NEED SOMEONE — always fourth, lavender */}
          <Reveal delay={0.22}>
            <Hoverable onClick={() => go("support")} style={{
              padding: "15px 18px",
              background: C.plumBg, border: `1px solid ${C.border}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 9, background: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                  <Glyph name="heart" color={C.plum} size={18} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: DISPLAY, fontSize: 16, fontWeight: 500, color: C.ink }}>Need someone?</div>
                  <div style={{ fontFamily: BODY, fontSize: 12.5, color: C.ink3, marginTop: 2 }}>Real people who understand.</div>
                </div>
                <Glyph name="arrow" size={16} color={C.ink4} />
              </div>
            </Hoverable>
          </Reveal>
        </div>
      </Section>

      {/* VERSE — ambient presence, not a section */}
      <Section style={{ paddingTop: 28, paddingBottom: 8 }}>
        <Reveal delay={0.3}>
          <div style={{ textAlign: "center", maxWidth: 340, margin: "0 auto" }}>
            <div style={{ width: 32, height: 1, background: C.border, margin: "0 auto 18px" }} />
            <div style={{ fontFamily: DISPLAY, fontSize: 15, fontWeight: 500, fontStyle: "italic", color: C.ink4, lineHeight: 1.55 }}>
              "{verse.text}"
            </div>
            <div style={{ fontFamily: LABEL, fontSize: 11, color: C.ink4, marginTop: 6 }}>{verse.ref}</div>
          </div>
        </Reveal>
      </Section>

      {/* BELOW THE FOLD — for returning users who know what they want */}
      <Section style={{ paddingTop: 32, paddingBottom: 8 }}>
        <Reveal>
          <div style={{ maxWidth: 420, margin: "0 auto" }}>
            <SearchBar go={go} />
          </div>
        </Reveal>
      </Section>

      <Section style={{ paddingTop: 8, paddingBottom: 8 }}>
        <Reveal>
          <div style={{ maxWidth: 420, margin: "0 auto" }}>
            <div style={{ fontFamily: LABEL, fontSize: 11, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", color: C.ink4, marginBottom: 12 }}>Browse by age</div>
            <BandRow active={null} onPick={(id) => { setBand(id); go("explore"); }} compact />
          </div>
        </Reveal>
      </Section>

      <Section style={{ paddingTop: 8, paddingBottom: 8 }}>
        <Reveal>
          <div style={{ maxWidth: 420, margin: "0 auto" }}>
            <Hoverable onClick={() => go("local")} style={{ padding: "14px 18px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 9, background: C.blueBg,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                  <Glyph name="pin" color={C.blue} size={18} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: DISPLAY, fontSize: 16, fontWeight: 500, color: C.ink }}>Local help</div>
                  <div style={{ fontFamily: BODY, fontSize: 12.5, color: C.ink3, marginTop: 2 }}>All {DIR.length} Flagstaff resources in one place.</div>
                </div>
                <Glyph name="arrow" size={16} color={C.ink4} />
              </div>
            </Hoverable>
          </div>
        </Reveal>
      </Section>
    </Wrap>
  );
}


function Explore({ go, band, setBand }) {
  const meta = BANDS.find(b => b.id === band) || BANDS[1];
  const cards = BAND_TOPICS[band] || [];
  const tintFor = ["#E8F0F6", "#ECEBF5", "#E4F1F0", "#EDEBE4"];
  const inkFor = [C.blue, C.plum, C.teal, "#7A7064"];
  return (
    <Wrap>
      <Section style={{ paddingTop: 40, paddingBottom: 20 }}>
        <Reveal>
          <Kicker>{meta.note || "By age"}</Kicker>
          <H1 style={{ marginTop: 12 }}>{meta.full}</H1>
          <P muted large>Pick a topic below.</P>
        </Reveal>
        <Reveal delay={0.06} style={{ marginTop: 18 }}>
          <BandRow active={band} onPick={setBand} compact />
        </Reveal>
      </Section>

      <Section style={{ paddingTop: 8 }}>
        <div style={{ display: "grid", gap: 14 }}>
          {cards.map((c, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <TopicCard
                icon={c.icon} tint={tintFor[i % 4]} ink={inkFor[i % 4]}
                title={c.title} desc={c.desc} soon={!c.go}
                onClick={c.go ? () => {
                  if (c.go.startsWith("dir:")) go("local:" + c.go.slice(4));
                  else if (c.go === "support") go("support");
                  else go("topic:" + c.go);
                } : undefined}
              />
            </Reveal>
          ))}
          {cards.length === 0 && <P muted>More topics for this stage are coming soon.</P>}
        </div>
      </Section>
    </Wrap>
  );
}

function Topic({ topicId, go }) {
  const t = TOPICS[topicId];
  if (!t) return <Wrap><Section><P>This topic is being written now.</P><Btn onClick={() => go("explore")}>Back to topics</Btn></Section></Wrap>;
  const local = DIR.filter(r => r.cat === t.resCat).slice(0, 3);
  return (
    <Wrap>
      <Section style={{ paddingTop: 36, paddingBottom: 0 }}>
        <Reveal>
          <button onClick={() => go("explore")} style={{ border: "none", background: "none", cursor: "pointer", fontFamily: LABEL, fontSize: 13, fontWeight: 600, color: C.ink3, padding: 0, marginBottom: 18 }}>Back to topics</button>
          <Kicker>{t.kicker}</Kicker>
          <H1 style={{ marginTop: 12 }}>{t.title}</H1>
        </Reveal>
        <Reveal delay={0.06}>
          <div style={{ fontFamily: DISPLAY, fontSize: 21, fontWeight: 500, lineHeight: 1.45, color: C.ink, background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "24px 26px", marginBottom: 8 }}>
            {t.reassure}
          </div>
        </Reveal>
      </Section>

      <Section style={{ paddingTop: 28, paddingBottom: 8 }}>
        <Reveal>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
            <H2 style={{ margin: 0, fontSize: 22 }}>What to know</H2>
            <span style={{ fontFamily: LABEL, fontSize: 11, color: C.ink4, fontStyle: "italic" }}>{t.knowSource}</span>
          </div>
          <div style={{ display: "grid", gap: 12 }}>
            {t.know.map((k, i) => (
              <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 20px" }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 500, color: C.ink, marginBottom: 5 }}>{k.h}</div>
                <P style={{ fontSize: 14.5, margin: 0 }}>{k.b}</P>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Curated outlinks — the product strategy */}
      <Section style={{ paddingTop: 20, paddingBottom: 8 }}>
        <Reveal>
          <H2 style={{ fontSize: 20, marginBottom: 4 }}>From the experts</H2>
          <P muted style={{ fontSize: 14, marginBottom: 14 }}>These go straight to the source.</P>
          <div style={{ display: "grid", gap: 8 }}>
            {t.outlinks.map((o, i) => (
              <a key={i} href={o.url} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <Hoverable onClick={() => {}} style={{ padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                  <div>
                    <div style={{ fontFamily: BODY, fontSize: 15, fontWeight: 600, color: C.ink }}>{o.title}</div>
                    <div style={{ fontFamily: LABEL, fontSize: 11.5, color: C.ink4, marginTop: 2 }}>{o.source}</div>
                  </div>
                  <Glyph name="arrow" size={17} color={C.blue} />
                </Hoverable>
              </a>
            ))}
          </div>
        </Reveal>
      </Section>

      {t.safety && <Section style={{ paddingTop: 12, paddingBottom: 8 }}><Reveal><SafetyLine>{t.safety}</SafetyLine></Reveal></Section>}

      <Section style={{ paddingTop: 16, paddingBottom: 8 }}><Reveal><Verse {...t.verse} /></Reveal></Section>

      {/* Local resources auto-pulled by category — "layer 7" */}
      <Section style={{ paddingTop: 16, paddingBottom: 8 }}>
        <Reveal>
          <H2 style={{ fontSize: 20, marginBottom: 14 }}>{t.resCat} help near you</H2>
          <div style={{ display: "grid", gap: 12 }}>
            {local.map((r, i) => <ResourceCard key={i} r={r} />)}
          </div>
          <button onClick={() => go("local:" + t.resCat)} style={{ marginTop: 14, border: "none", background: "none", cursor: "pointer", fontFamily: LABEL, fontSize: 13.5, fontWeight: 600, color: C.blue, padding: 0 }}>
            See all {t.resCat.toLowerCase()} resources near you →
          </button>
        </Reveal>
      </Section>

      <Section style={{ paddingTop: 16, paddingBottom: 56 }}><Reveal><ChurchBlock {...t.church} /></Reveal></Section>
    </Wrap>
  );
}

function Local({ go, initialCat = "All" }) {
  const validCat = CATS.includes(initialCat) ? initialCat : "All";
  const [cat, setCat] = useState(validCat);
  const [q, setQ] = useState("");
  const ql = q.trim().toLowerCase();
  const list = DIR.filter(r =>
    (cat === "All" || r.cat === cat) &&
    (!ql || (r.name + " " + r.desc + " " + r.cat).toLowerCase().includes(ql))
  );
  return (
    <Wrap>
      <Section style={{ paddingTop: 40, paddingBottom: 18 }}>
        <Reveal>
          <Kicker>Local help · Coconino County</Kicker>
          <H1 style={{ marginTop: 12 }}>Real help, close to home</H1>
          <P muted large style={{ marginBottom: 18 }}>Every listing is a real Coconino County resource. Cost is marked on each one.</P>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: "12px 15px", marginBottom: 14 }}>
            <Glyph name="search" size={17} color={C.ink4} />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search local listings…"
              style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: BODY, fontSize: 15, color: C.ink }} />
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {CATS.map(c => {
              const on = cat === c;
              return (
                <button key={c} onClick={() => setCat(c)} style={{
                  border: `1.5px solid ${on ? C.blue : C.border}`, background: on ? C.blue : C.card,
                  color: on ? "#fff" : C.ink2, cursor: "pointer", borderRadius: 999, padding: "7px 14px",
                  fontFamily: LABEL, fontSize: 12.5, fontWeight: 600, transition: "all .2s",
                }}>{c}</button>
              );
            })}
          </div>
        </Reveal>
      </Section>
      <Section style={{ paddingTop: 4, paddingBottom: 56 }}>
        {cat === "Neurodivergence & development" && (
          <Reveal style={{ marginBottom: 16 }}>
            <SisterCard />
          </Reveal>
        )}
        <div style={{ display: "grid", gap: 12 }}>
          {list.map((r, i) => (
            <Reveal key={r.name} delay={Math.min(i, 6) * 0.03}><ResourceCard r={r} /></Reveal>
          ))}
          {list.length === 0 && <P muted>Nothing found for that. Try a different category or clear the search.</P>}
        </div>
      </Section>
    </Wrap>
  );
}

function Support({ go }) {
  const s = SUPPORT;
  const local = DIR.filter(r => r.cat === s.resCat).slice(0, 3);
  return (
    <Wrap>
      <Section style={{ paddingTop: 40, paddingBottom: 10 }}>
        <Reveal>
          <Kicker color={C.plum}>{s.kicker}</Kicker>
          <H1 style={{ marginTop: 12 }}>{s.title}</H1>
          <P large muted>{s.lede}</P>
        </Reveal>
      </Section>

      {/* CRISIS LINES FIRST — structural, never reordered */}
      <Section style={{ paddingTop: 8, paddingBottom: 8 }}>
        <Reveal>
          <div style={{ background: C.card, border: `1.5px solid ${C.blue}`, borderRadius: 14, padding: "24px 26px" }}>
            <div style={{ fontFamily: DISPLAY, fontSize: 20, fontWeight: 500, color: C.ink, marginBottom: 6 }}>{s.crisisHead}</div>
            <P style={{ fontSize: 14.5, marginBottom: 16 }}>{s.crisisBody}</P>
            <div style={{ display: "grid", gap: 10 }}>
              {s.crisisLines.map((c, i) => (
                <a key={i} href={`tel:${c.phone}`} style={{ textDecoration: "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: C.blueBg, borderRadius: 10, padding: "14px 18px" }}>
                    <div>
                      <div style={{ fontFamily: BODY, fontSize: 14.5, fontWeight: 600, color: C.ink }}>{c.label}</div>
                      <div style={{ fontFamily: LABEL, fontSize: 13, color: C.blueDk, marginTop: 2 }}>{c.phone.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3")}</div>
                    </div>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: LABEL, fontSize: 13, fontWeight: 600, color: C.blue }}>
                      <Glyph name="phone" size={16} color={C.blue} /> Call
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      <Section style={{ paddingTop: 12, paddingBottom: 8 }}><Reveal><Verse {...s.verse} /></Reveal></Section>

      <Section style={{ paddingTop: 12, paddingBottom: 8 }}>
        <Reveal>
          <H2 style={{ fontSize: 20, marginBottom: 14 }}>People near you</H2>
          <div style={{ display: "grid", gap: 12 }}>
            {local.map((r, i) => <ResourceCard key={i} r={r} />)}
          </div>
          <button onClick={() => go("local:Mental health")} style={{ marginTop: 14, border: "none", background: "none", cursor: "pointer", fontFamily: LABEL, fontSize: 13.5, fontWeight: 600, color: C.blue, padding: 0 }}>
            See all mental health resources →
          </button>
        </Reveal>
      </Section>

      <Section style={{ paddingTop: 12, paddingBottom: 56 }}><Reveal><ChurchBlock {...s.church} /></Reveal></Section>
    </Wrap>
  );
}

// =========================================================================
// APP
// =========================================================================
export default function MamaShepherd() {
  const [route, setRoute] = useState("home");  // "home" | "explore" | "local" | "support" | "topic:feeding"
  const [band, setBand] = useState("0_2");
  const scroller = useRef(null);

  const go = (r) => setRoute(r);
  useEffect(() => { if (scroller.current) scroller.current.scrollTo({ top: 0, behavior: "instant" }); }, [route]);

  const tab = route.startsWith("topic:") ? "explore" : route.startsWith("local") ? "local" : route;

  return (
    <div style={{ fontFamily: BODY, background: C.paper, color: C.ink, height: "100vh", display: "flex", flexDirection: "column" }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,500&family=Libre+Franklin:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <TopBar go={go} />

      <div ref={scroller} style={{ flex: 1, overflowY: "auto" }}>

        {route === "home"    && <Home go={go} setBand={setBand} />}
        {route === "explore" && <Explore go={go} band={band} setBand={setBand} />}
        {route.startsWith("local") && <Local key={route} go={go} initialCat={route.includes(":") ? route.split(":")[1] : "All"} />}
        {route === "support" && <Support go={go} />}
        {route.startsWith("topic:") && <Topic topicId={route.split(":")[1]} go={go} />}

        <footer style={{ borderTop: `1px solid ${C.border}`, padding: "32px 24px 36px", textAlign: "center" }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 16, fontWeight: 500, color: C.ink3, marginBottom: 14 }}>Mama Shepherd</div>
          <P muted style={{ fontSize: 12.5, maxWidth: 460, margin: "0 auto 16px", color: C.ink4, lineHeight: 1.7 }}>
            A ministry of Shepherd of the Hill, Flagstaff AZ.<br />
            This app shares information. It is not medical advice.<br />
            For a medical emergency, call 911.
          </P>
          <P muted style={{ fontSize: 12.5, maxWidth: 460, margin: "0 auto 16px", color: C.ink4, lineHeight: 1.7 }}>
            A companion to <a href="https://ilovemoe.com" target="_blank" rel="noreferrer" style={{ color: MOEX_PURPLE, textDecoration: "none", fontWeight: 600 }}>MOEx</a>, for families a little further down the trail.
          </P>
          <div style={{ borderTop: `1px solid ${C.border}`, maxWidth: 280, margin: "0 auto", paddingTop: 16 }}>
            <div style={{ fontFamily: BODY, fontSize: 13, color: C.ink3 }}>
              Made with <span style={{ color: "#C0645A" }}>&#9829;</span> in Flagstaff
            </div>
          </div>
        </footer>
      </div>

      <BottomNav tab={tab} go={go} />
    </div>
  );
}
