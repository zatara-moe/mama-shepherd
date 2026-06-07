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
  { id:"2_4",   short:"2 to 4 months",   full:"2 to 4 months",   note:"Settling in" },
  { id:"4_6",   short:"4 to 6 months",   full:"4 to 6 months",   note:"Finding a rhythm" },
  { id:"6_9",   short:"6 to 9 months",   full:"6 to 9 months",   note:"On the move" },
  { id:"9_12",  short:"9 to 12 months",  full:"9 to 12 months",  note:"Almost one" },
];

const TOPICS = {
  feeding: {
    band:"0_2", tint:C.blueBg, ink:C.blue,
    kicker:"0 to 2 months",
    title:"Feeding your baby",
    reassure:"However you feed your baby, breast or bottle or both, you are feeding them well. The early weeks are tiring and loud. That is normal. You are doing right by your baby.",
    know:[
      {h:"Newborns eat every 2 to 3 hours", b:"Watch for early hunger cues: hands to the mouth, rooting, lip-smacking. Crying is a late sign, so you can offer a feed before it gets there."},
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
    verse:{label:"For the night feeds", cite:"Isaiah 40:11", text:"He gently leads those that have young."},
    resCat:"Feeding",
    church:{head:"From your church family", body:"Some mothers at Shepherd of the Hill have been through the hard early weeks and offered to walk alongside new moms.", button:"Ask to be paired with a mentor mom"},
    next:{note:"Some moms read about sleep next, since feeding and sleep are tangled together right now. Others just need to close the screen and feed the baby. Both are right.", paths:[{label:"Sleep in the early weeks", go:"sleep"},{label:"How are you doing?", go:"support"}]},
  },
  sleep: {
    band:"0_2", tint:C.plumBg, ink:C.plum,
    kicker:"0 to 2 months",
    title:"Sleep in the early weeks",
    reassure:"If you are awake again at 3 a.m., take heart: this is just what these early nights look like. Newborns wake often because their tummies are small and they grow fast. Waking through the night is just what babies this age do.",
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
    verse:{label:"For the long nights", cite:"Psalm 4:8", text:"In peace I will lie down and sleep."},
    resCat:"Groups & classes",
    church:{head:"From your church family", body:"Some weeks the exhaustion is the hardest part. Shepherd of the Hill can arrange a meal or an hour of quiet so you can rest.", button:"Ask the care group for help"},
    next:{note:"If the nights have you worn thin, it may be worth a look at how you are doing, not just the baby. Or step away from the screen and rest while you can.", paths:[{label:"How are you doing?", go:"support"},{label:"Your body after birth", go:"recovery"}]},
  },
  recovery: {
    band:"0_2", tint:C.tealBg, ink:C.teal,
    kicker:"0 to 2 months",
    title:"Your body after birth",
    reassure:"A baby was just born, and so was a healing body. Whether you delivered vaginally or by cesarean, recovery takes weeks, not days. Going slowly is exactly what your body needs.",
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
    verse:{label:"While you heal", cite:"Psalm 147:3", text:"He heals the brokenhearted and binds up their wounds."},
    resCat:"Mental health",
    church:{head:"Your church is here", body:"Healing is hard to do while caring for a newborn. Shepherd of the Hill can bring a meal, hold the baby, or simply sit with you for an afternoon.", button:"Ask the care group for help"},
    next:{note:"Healing is slow, and slow is how it is meant to go. When you are ready, the local listings here can connect you with people nearby. And if your mind has felt heavy too, there is a page for that. For now, rest counts as doing something.", paths:[{label:"Find support near you", go:"dir:Mental health"},{label:"How are you doing?", go:"support"}]},
  },
  gettingReady: {
    band:"otw", tint:C.tealBg, ink:C.teal,
    kicker:"Before baby",
    title:"Getting ready at home",
    reassure:"A baby needs far less than the lists suggest: a safe place to sleep, a way to ride home, food, diapers, and you. The rest you can sort out as you go. Your home can be a mess the day baby comes, and that is perfectly fine. Babies only need you.",
    know:[
      {h:"A safe sleep space comes first", b:"Have one spot ready before baby arrives: a crib, bassinet, or play yard with a firm, flat mattress and a fitted sheet, and nothing else inside. No pillows, blankets, bumpers, or toys. This is the one setup worth getting right ahead of time."},
      {h:"The car seat has to be installed", b:"You cannot leave the hospital without a properly installed rear-facing car seat. Almost half are installed wrong, so it is worth having yours checked. Certified technicians often check it for free. Never put a rear-facing seat in front of an active airbag."},
      {h:"Start small on everything else", b:"Diapers, a few onesies, somewhere to feed, and a way to wash up cover the early weeks. Babies grow fast, so do not overbuy newborn sizes. You can always get more once you know what your baby actually likes."},
    ],
    knowSource:"AAP, CDC, and NHTSA guidance",
    outlinks:[
      {title:"How to find the right car seat for your baby", source:"NHTSA", url:"https://www.nhtsa.gov/vehicle-safety/car-seats-and-booster-seats"},
      {title:"Find a free car seat inspection station near you", source:"NHTSA", url:"https://www.nhtsa.gov/campaign/right-seat"},
      {title:"Car seat safety checkup: questions to consider", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/safety-prevention/on-the-go/Pages/Car-Safety-Seat-Checkup.aspx"},
      {title:"A parent's guide to safe sleep", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/a-parents-guide-to-safe-sleep.aspx"},
    ],
    safety:"Set up the car seat and a safe sleep space before baby comes home. A rear-facing seat goes in the back, never in front of an active airbag. The sleep space stays bare: firm flat mattress, fitted sheet, nothing else.",
    verse:{label:"While you wait", cite:"Psalm 139:13", text:"You knit me together in my mother's womb."},
    resCat:"Birth & prenatal",
    church:{head:"From your church family", body:"Getting ready can feel like a lot, especially if money is tight. Shepherd of the Hill may be able to help with gear, a meal train for the first weeks, or just an extra set of hands.", button:"Ask the care group for help"},
    next:{note:"When baby is here, feeding and safe sleep are the two things worth knowing first. They are waiting for you. For now, the nursery does not have to be finished.", paths:[{label:"Feeding your baby", go:"feeding"},{label:"Sleep in the early weeks", go:"sleep"}]},
  },
  isThisNormal: {
    band:"0_2", tint:C.blueBg, ink:C.blue,
    kicker:"0 to 2 months",
    title:"Is this normal?",
    reassure:"If you are here because something worried you, that instinct is a good one to trust. Here is the reassuring part: most of what a newborn does looks strange and turns out to be nothing. The hiccups, sneezes, spit-up, squeaks, blotchy skin, the eyes that cross for a second. When you are not sure, asking is always the right call. That is what your pediatrician is there for.",
    know:[
      {h:"Spit-up, hiccups, and sneezes are usually fine", b:"Most babies spit up, hiccup often, and sneeze to clear their tiny noses. As long as baby is feeding, having wet diapers, and gaining weight, these are normal. Spit-up that shoots out forcefully every feed, or a baby who seems in pain, is worth a call."},
      {h:"A little yellow is common in the first days", b:"More than half of newborns look slightly yellow in the first week as their liver catches up. This is called jaundice. It usually shows up day 2 to 4 and fades on its own, but every baby should be checked for it, and some need a quick follow-up after leaving the hospital."},
      {h:"Trust the pattern, not one odd moment", b:"One weird-looking diaper or a single fussy evening rarely means something is wrong. What matters is the overall pattern: feeding, wet diapers, weight, and how baby seems day to day. If that pattern shifts, call."},
    ],
    knowSource:"AAP and CDC guidance",
    outlinks:[
      {title:"Jaundice in newborns: what to watch for", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/Pages/jaundice.aspx"},
      {title:"Jaundice in newborns: symptoms and treatment", source:"Cleveland Clinic", url:"https://my.clevelandclinic.org/health/diseases/22263-jaundice-in-newborns"},
      {title:"Newborn jaundice, explained for parents", source:"Nemours KidsHealth", url:"https://kidshealth.org/en/parents/jaundice.html"},
      {title:"When to call your pediatrician", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/When-to-Call-the-Pediatrician.aspx"},
    ],
    safety:"Call your pediatrician right away if baby looks deeply yellow or the yellow reaches the legs, is hard to wake or very floppy, will not feed, has a fever, or seems to be getting worse rather than better. When something feels wrong, trust that feeling and call.",
    safetyTop:"Most of the time, none of this applies, and you can read on with an easy mind. But call your pediatrician right away if baby looks deeply yellow or the yellow reaches the legs, is hard to wake or very floppy, will not feed, has a fever, or seems to be getting worse rather than better. When something feels wrong, trust that feeling and call.",
    verse:{label:"When you are worried", cite:"1 Peter 5:7", text:"Cast all your anxiety on him because he cares for you."},
    resCat:"Doctors",
    church:{head:"From your church family", body:"The worry of these early weeks is real, and there are people ready to share it with you. Shepherd of the Hill can connect you with mothers who remember exactly how this feels.", button:"Ask to be paired with a mentor mom"},
    next:{note:"A lot of the worry in these weeks is really about feeding and sleep, so those pages might answer the next question. And if it is your own mind that feels loud, there is a page for that too.", paths:[{label:"Feeding your baby", go:"feeding"},{label:"How are you doing?", go:"support"}]},
  },
  mentalHealth02: {
    band:"0_2", tint:C.plumBg, ink:C.plum,
    kicker:"0 to 2 months",
    title:"How are you doing?",
    reassure:"Maybe you love the baby and still cry in the shower. Maybe a thought flashed through your mind that scared you, and you have not said it out loud to anyone. Most mothers have some version of this in the early weeks. You can love your baby with your whole heart and still feel this. It means you are a person whose body and whole life changed at once.",
    know:[
      {h:"The baby blues are common, and they lift", b:"For the first couple of weeks, tears that come from nowhere, moods that swing, feeling raw and weepy. Most new mothers feel some of this, and it usually eases by about two weeks. If it does not lift, or it sinks deeper, that is worth a call."},
      {h:"It does not always look like sadness", b:"Depression and anxiety after birth can show up as anger, numbness, racing worry, a pounding need to check on the baby, or trouble sleeping even when the baby finally sleeps. Struggling wears many faces, and tears are only one of them."},
      {h:"Scary thoughts are more common than anyone admits", b:"A sudden image of dropping the baby, or a what-if that horrifies you. For most mothers these are intrusive thoughts: unwanted, upsetting, and the opposite of what you want. The horror you feel about the thought is the very sign of how deeply you love your baby. They tend to loosen their grip once you stop facing them alone."},
      {h:"Getting help does not mean stopping nursing", b:"Many treatments for depression and anxiety can be used while breastfeeding. You can tend to your own mind and keep feeding your baby, both at once. Your doctor can help you weigh what fits."},
      {h:"It can arrive later, or only this time", b:"This can begin any time in the first year, not only the first weeks, and it can happen after one baby and not another. If this birth feels different in a way that worries you, that difference is worth saying out loud to someone."},
      {h:"There is a rarer kind that needs help today", b:"Now and then, a mother feels unable to sleep for days, deeply confused, certain of things that are not true, or feels the thoughts as commands. That is a medical emergency, and like any emergency it is treatable. The note below has the numbers to call right away."},
    ],
    knowSource:"AAP HealthyChildren.org and Postpartum Support International",
    outlinks:[
      {title:"Depression during and after pregnancy: you are not alone", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/prenatal/delivery-beyond/Pages/Understanding-Motherhood-and-Mood-Baby-Blues-and-Beyond.aspx"},
      {title:"Talking postpartum depression: short videos from real mothers", source:"Office on Women's Health", url:"https://www.womenshealth.gov/TalkingPPD"},
      {title:"Free helpline, online support groups, and a provider directory", source:"Postpartum Support International", url:"https://postpartum.net/get-help/"},
      {title:"Connect by PSI: a free app with support and crisis numbers in one tap", source:"Postpartum Support International", url:"https://postpartum.net/get-help/connect-by-psi/"},
      {title:"Mom and Mind: a gentle podcast on maternal mental health", source:"Dr. Katayune Kaeni, PMH-C", url:"https://www.momandmind.com/"},
      {title:"The Speak the Secret project, for the thoughts moms keep hidden", source:"The Postpartum Stress Center, Instagram @postpartumstress", url:"https://www.instagram.com/postpartumstress/"},
      {title:"Good Moms Have Scary Thoughts (illustrated guide)", source:"Karen Kleiman and Molly McIntyre. Ask for it free at Flagstaff City-Coconino County Public Library", url:"https://www.postpartumstress.com/books"},
      {title:"Postpartum depression and breastfeeding: you can do both", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/Postpartum-Depression-Breastfeeding.aspx"},
    ],
    safety:"Call your doctor, or call or text the National Maternal Mental Health Hotline at 833-852-6262 (free, day or night), if low mood, anxiety, or scary thoughts last more than two weeks, get worse, or make it hard to care for yourself or the baby. Some signs need help the same day: not sleeping at all for several days, seeing or hearing things others do not, believing things that are not true, thoughts that feel like commands, or any thought of harming yourself or the baby. For those, call or text 988, or call the Flagstaff Guidance Center crisis line at 877-756-4090, or go to the emergency room. The people who answer these lines hear from new mothers every day and are trained for exactly this.",
    verse:{label:"For the thoughts you have not said out loud", cite:"Psalm 139:12", text:"Even the darkness is not dark to you; the night shines like the day."},
    resCat:"Mental health",
    church:{head:"From your church family", body:"Shepherd of the Hill can quietly connect you with a mother who has come through postpartum depression herself, or arrange a few simple meals left at your door while you find your feet again.", button:"Ask about postpartum support"},
    next:{note:"If reading this stirred something up, the support page holds the lines that answer day or night, and the listings here can point you to people nearby. And if your body has felt as worn as your mind, there is a page for that too.", paths:[{label:"Find support near you", go:"dir:Mental health"},{label:"Your body after birth", go:"recovery"}]},
  },
  findingYourPeople: {
    band:"2_4", tint:C.tealBg, ink:C.teal,
    kicker:"For you",
    title:"Finding your people",
    reassure:"You can be holding the baby you wanted, in a house full of noise, and still feel more alone than you ever have. The long afternoons go quiet in a way that aches. Close to half of new mothers feel this, often. The loneliness is about the world we mother in now, and you are doing this just fine. The old way of mothering, inside a circle of other women, mostly disappeared, and no one warned you that you would have to go looking for your people on purpose.",
    know:[
      {h:"The village does not come built in", b:"For most of history, mothers raised babies inside a busy circle of other women. That circle is mostly gone now, and finding it again takes deliberate effort. Having to go looking is simply the water we all swim in now."},
      {h:"This is worth taking seriously", b:"Isolation is one of the strongest risk factors for postpartum depression and anxiety. Tending your connections is part of staying well, for you and for the baby."},
      {h:"Start smaller than you think", b:"Start as small as you like. A library lap-time, a stroller walk, one text to someone whose number you already have. Showing up once, even quietly, even leaving early, is the whole thing."},
      {h:"Some old friendships will change", b:"Friends on different paths may not understand the new shape of your days. Some will fade and some will deepen, and both are part of this. You are allowed to grieve the ones that drift without it meaning you failed them."},
      {h:"Flagstaff has more doors than it looks", b:"The library runs free baby lap-time and family storytime. MomCo, the group once called MOPS, meets at local churches with childcare. Parents as Teachers, Healthy Families, and the Flagstaff Mom Collective all gather mothers in exactly your season. The listings below have the days and numbers."},
      {h:"On a housebound day, a screen is still a hand", b:"When you cannot get out, an online group or an app like Peanut can be a real thread to other mothers. It counts, fully. Some weeks it is the thing that holds you."},
    ],
    knowSource:"Postpartum Support International and perinatal mental health research",
    outlinks:[
      {title:"Free online support groups, led by trained facilitators", source:"Postpartum Support International", url:"https://postpartum.net/get-help/"},
      {title:"Peanut: an app for meeting local mom friends (free)", source:"Peanut", url:"https://play.google.com/store/apps/details?id=com.teampeanut.peanut"},
      {title:"Flagstaff Mom Collective: local guides, events, and a community of moms", source:"Flagstaff Mom Collective", url:"https://flagstaffmom.com/"},
    ],
    safety:"Loneliness that lifts when you connect is normal. But if the low feeling does not move even on a good day, if things you used to enjoy have gone flat, or if you find yourself pulling away from everyone on purpose for more than two weeks, that can be depression rather than isolation. Call your doctor, or call or text the National Maternal Mental Health Hotline at 833-852-6262. The how-are-you-doing page has the local mental-health listings too.",
    verse:{label:"For the lonely afternoons", cite:"Psalm 68:6", text:"God sets the lonely in families."},
    resCat:"Groups & classes",
    church:{head:"From your church family", body:"Shepherd of the Hill has a gathering for mothers where you can show up without explaining yourself, baby in tow, and leave whenever you need to.", button:"Find the mothers' gathering"},
    next:{note:"If the loneliness sits next to a feeling of having lost yourself, the link between them is real. The listings here hold the local groups, and the how-are-you-doing page is always one tap away.", paths:[{label:"Find groups near you", go:"dir:Groups & classes"},{label:"How are you doing?", go:"support"}]},
  },
  yourIdentity: {
    band:"2_4", tint:C.plumBg, ink:C.plum,
    kicker:"For you",
    title:"Your identity",
    reassure:"You keep waiting to feel like yourself again, and quietly you have started to wonder if she is gone for good. You can love the baby and miss your old life at the very same time, and both are allowed. There is a name for this, and a shape to it. The shift into motherhood is its own developmental season, as real as adolescence, and like adolescence it is awkward and slow and eventually settles. You are still you, and you are becoming someone more.",
    know:[
      {h:"There is a word for this: matrescence", b:"Matrescence is the transition into motherhood, and it works like adolescence. Body, hormones, relationships, and sense of self all shift at once. Naming it does not fix it, but it can loosen the grip of feeling like the only one it happened to."},
      {h:"Two true things at once", b:"Adoring your baby and grieving your freedom can live side by side. Feeling both is part of being a loving mother. Dr. Alexandra Sacks, who popularized the term, describes it as a push and pull, like a rowboat going forward and back. The pull backward is simply human."},
      {h:"This is not the same as depression", b:"Many mothers who feel unmoored do not have postpartum depression. Matrescence is a transition that talking and time tend to ease. Depression tends to flatten everything and stay. If the low feeling does not move, the how-are-you-doing page is there. But feeling in-between is not, by itself, an illness."},
      {h:"Mom brain is a feature, not a fault", b:"Your brain physically rewires in pregnancy and early motherhood, sharpening how attuned you are to the baby. The forgetfulness and fog are part of that remodeling, and they settle."},
      {h:"You are not losing her, you are adding to her", b:"The person you were is still here, folded into someone larger. The parts of your old life that matter most tend to come back, often in new shapes. Keeping one small thread that is yours, a walk, a book, a friend, is how you stay whole."},
      {h:"Caring for yourself is part of mothering", b:"A mother who has one hour, one friend, or one thing that is hers usually has more to give, not less. If guilt makes that hard to believe, you are in good company, and it is still true."},
    ],
    knowSource:"Alexandra Sacks, MD, and matrescence research",
    outlinks:[
      {title:"The ambivalence of new motherhood: loving your baby and missing your old life", source:"Alexandra Sacks, MD, for TED", url:"https://ideas.ted.com/i-love-my-baby-but-sometimes-i-wish-i-had-my-own-life-back-the-ambivalence-of-new-motherhood/"},
      {title:"Matrescence: the name for the becoming-a-mother transition", source:"The Conversation", url:"https://theconversation.com/its-hard-to-describe-what-it-feels-like-to-become-a-mum-but-it-has-a-name-matrescence-267108"},
      {title:"What No One Tells You: a guide to the emotions of new motherhood (book)", source:"Alexandra Sacks and Catherine Birndorf, Simon & Schuster. Ask for it free at Flagstaff City-Coconino County Public Library", url:"https://www.simonandschuster.com/books/What-No-One-Tells-You/Alexandra-Sacks/9781501112560"},
      {title:"Her TED talk, the Motherhood Sessions podcast, and her essays in one place", source:"alexandrasacksmd.com", url:"https://www.alexandrasacksmd.com/"},
    ],
    safety:"Feeling unmoored, ambivalent, or not-yourself is part of this season, and it usually eases as you talk about it and time passes. But if the low feeling does not lift even on a good day, if you cannot feel pleasure in anything, if you are pulling away from everyone, or if you have any thought of harming yourself or the baby, that is past matrescence and worth a call. Reach your doctor, or call or text the National Maternal Mental Health Hotline at 833-852-6262. The how-are-you-doing page has more.",
    verse:{label:"For when you cannot find yourself", cite:"Isaiah 43:1", text:"I have called you by name; you are mine."},
    resCat:"Groups & classes",
    church:{head:"From your church family", body:"Shepherd of the Hill has a women's circle that is not about the baby at all, a place to be known as yourself for an hour. Ask whether childcare is on offer so you can actually go.", button:"Ask about the women's circle"},
    next:{note:"Identity and loneliness travel together, so finding your people is a natural next step. And if the not-yourself feeling has tipped into something heavier, the how-are-you-doing page is one tap away.", paths:[{label:"Finding your people", go:"findingYourPeople"},{label:"How are you doing?", go:"support"}]},
  },
  moneyLoad: {
    band:"2_4", tint:C.blueBg, ink:C.blue,
    kicker:"For you",
    title:"Money and the mental load",
    reassure:"You are the one who knows when the diapers run low, when the next appointment is, and what is left in the account after rent. You carry a running list in your head that never fully closes, and the math underneath it rarely adds up the way you hoped. Both of those are real weights, and both are mostly invisible. Being tired in a way that sleep does not fix often has more to do with this than anyone says out loud.",
    know:[
      {h:"The load you carry has a name", b:"Being the one who tracks everything, the appointments, the supplies, the small decisions, is real labor even though no one can see it. You are not disorganized or ungrateful. You are running a second full-time job in the background. Naming it is the first step to sharing it."},
      {h:"You may qualify for more than you think", b:"WIC, AHCCCS health coverage, KidsCare, SNAP, and cash assistance are not only for families in crisis. Many working families qualify and never apply. In Arizona you can apply for several at once through Health-e-Arizona Plus, and one call to 211 can tell you what fits your household."},
      {h:"WIC is built for exactly this season", b:"WIC supports pregnant, breastfeeding, and postpartum mothers, and children under five, with food, formula, breastfeeding help, and referrals. Eligibility is based on income alone. The Coconino County office can do it by phone or in person. The listings below have the number."},
      {h:"Sharing the load starts with making it visible", b:"If a partner is in the picture, the load tends to rebalance only after the invisible parts are named out loud and written down, not just felt. Eve Rodsky's Fair Play gives a concrete way to do that without it turning into a fight. If you are parenting solo, naming the load still helps you decide what you are allowed to drop."},
      {h:"The strain is not only about money", b:"Financial pressure and the mental load feed each other, and both raise the risk of depression and anxiety. Easing the practical weight, even a little, is part of caring for your mind. Asking for help here is strategy, plain and simple."},
      {h:"You do not have to figure out the maze alone", b:"The benefit system is genuinely confusing, by design more than by accident. 211 Arizona and the county office exist to walk you through it. You can bring your questions messy and half-formed. That is what they are there for."},
    ],
    knowSource:"AHCCCS, Coconino County Health and Human Services, and 211 Arizona",
    outlinks:[
      {title:"Apply once for AHCCCS health coverage, KidsCare, SNAP, and cash assistance", source:"Health-e-Arizona Plus (State of Arizona)", url:"https://www.healthearizonaplus.gov/"},
      {title:"Free help finding any local program by your ZIP code (dial 2-1-1)", source:"211 Arizona", url:"https://211arizona.org/"},
      {title:"Fair Play: making the invisible mental load visible and shared", source:"Eve Rodsky. Ask for it free at Flagstaff City-Coconino County Public Library", url:"https://www.goodreads.com/book/show/52530690"},
    ],
    safety:"If money worries have you skipping meals so the baby can eat, or you are out of formula or food right now, that is something you can solve today: call 211, or reach the Flagstaff Family Food Center in the listings below, and ask about WIC and emergency food. And if the weight has tipped into feeling hopeless, numb, or like the people you love would be better off without you, that is depression speaking, not truth. Call or text the National Maternal Mental Health Hotline at 833-852-6262, or 988. You are worth helping.",
    verse:{label:"For the weight you carry", cite:"Psalm 55:22", text:"Cast your burden on the Lord, and he will sustain you."},
    resCat:"Food & money",
    church:{head:"From your church family", body:"Shepherd of the Hill can sit with you and help sort out which benefits to apply for, and sometimes help with a practical need while you wait for things to come through.", button:"Ask for a hand sorting it out"},
    next:{note:"The local listings here gather the food, benefits, and emergency help in one place. And if the load is straining things with a partner, that is worth its own care, and the how-are-you-doing page is here whenever you need it.", paths:[{label:"Find local help", go:"dir:Food & money"},{label:"How are you doing?", go:"support"}]},
  },
  bodyLongArc: {
    band:"2_4", tint:C.tealBg, ink:C.teal,
    kicker:"For you",
    title:"Your body, the long arc",
    reassure:"Months in, you may catch yourself in the mirror and not quite recognize the body looking back. Softer, scarred, leaking when you sneeze, or just not yours in the old way. The six-week check told you that you were cleared, and somehow that got heard as healed, which is not the same thing. Bodies take far longer than six weeks, and a lot of what feels off is both common and treatable. You are allowed to want to feel at home in your own skin again.",
    know:[
      {h:"Cleared is not the same as healed", b:"The six-week visit is one snapshot. Tissues, core, and pelvic floor keep recovering for many months, sometimes a year or more. If something still hurts or feels wrong well past six weeks, that is worth raising, not pushing through."},
      {h:"Leaking and painful sex are common, not your new normal", b:"Bladder leaks, a feeling of heaviness or pressure, and pain during sex are common after birth, and they are also treatable. Pelvic floor physical therapy helps, often a great deal, even months or years later. You can ask your provider about it directly. The links below help you find a therapist near you."},
      {h:"If your belly still domes or looks pregnant", b:"The abdominal muscles separate in nearly every pregnancy, and for many they knit back together over months. If you see a ridge or doming when you sit up, that is diastasis recti. It is common and harmless, and pelvic floor PT can help it close. Go easy on hard crunches and twisting until then."},
      {h:"The hair, the dryness, the missing libido", b:"Around three to five months, many mothers lose hair in handfuls. Estrogen drops, especially while breastfeeding, which can bring vaginal dryness and a libido gone quiet. These are hormonal, they are usually temporary, and they pass."},
      {h:"When the exhaustion is medical, not just newborn life", b:"Bone-deep fatigue, hair loss, feeling cold, low mood, or a racing heart can point to thyroid trouble or anemia, both common after birth and both easy to test. If rest does not touch the tiredness, ask for bloodwork. You deserve more than being told it is just motherhood."},
      {h:"Making peace with a body that changed", b:"The goal is feeling strong and at home in the body you have now. Try to be as gentle with it as you would be with a friend who had just been through what you have. Slow counts. Showing up counts."},
    ],
    knowSource:"ACOG and APTA Pelvic Health",
    outlinks:[
      {title:"Exercise after pregnancy: when it is safe and how to begin", source:"ACOG", url:"https://www.acog.org/womens-health/faqs/exercise-after-pregnancy"},
      {title:"Find a pelvic floor physical therapist near you", source:"APTA Pelvic Health PT Locator", url:"https://www.aptapelvichealth.org/ptlocator"},
      {title:"Diastasis recti: what it is and how therapy helps it close", source:"University of Utah Health", url:"https://healthcare.utah.edu/womens-health/postpartum/pelvic-floor-disorders/diastasis-recti"},
    ],
    safety:"Some symptoms need a call, not a wait: bleeding that soaks a pad an hour, a fever, a hot or painful spot in your breast or leg, a cesarean or tear scar that reopens or oozes, or a feeling that something is falling or bulging out of you, which can be a sign of prolapse. And if pain or leaking is keeping you from daily life, that alone is reason enough to be seen. Call your doctor for these. For an emergency, call 911.",
    verse:{label:"For the body in the mirror", cite:"Psalm 139:14", text:"I am fearfully and wonderfully made."},
    resCat:"Doctors",
    church:{head:"From your church family", body:"Healing takes appointments and a little time to yourself, which is hard to find with a baby in arms. Shepherd of the Hill can help with a ride or an hour of childcare so you can get to the ones that matter.", button:"Ask for help getting to appointments"},
    next:{note:"How you feel about your body and how you feel about yourself are tangled together, so the identity page is a gentle next step. And if you are still in the early weeks, the recovery page covers what to expect first.", paths:[{label:"Your identity", go:"yourIdentity"},{label:"Your body after birth", go:"recovery"}]},
  },
  yourPartner: {
    band:"2_4", tint:C.plumBg, ink:C.plum,
    kicker:"For you",
    title:"You and your partner",
    reassure:"By nine at night you can be a flawless team at keeping a small human alive and near strangers to each other. The conversations shrank down to logistics. Someone is keeping a quiet tally of who is more tired, and someone is quietly resentful, and it might be both of you. If becoming parents pulled the two of you apart instead of closer, you have landed in the season that strains nearly every couple, and there are real ways through it.",
    know:[
      {h:"Most couples hit this, and most come through", b:"In the Gottman research, about two thirds of couples grew unhappy with each other in the first years after a baby. That is the strain of a hard season, and it is workable. The couples who came through did it on purpose, protecting the friendship in small ways while everything around them was loud."},
      {h:"You are both working harder and feeling less seen", b:"After a baby, both partners usually do more and feel thanked less, and resentment grows in that gap. Naming what each of you is actually carrying, out loud and specifically, does more than any silent scorekeeping ever will."},
      {h:"Small repairs beat the big talk", b:"You will not fix this in one exhausted midnight conversation. What helps is small and frequent: a real thank you, a long hug, ten minutes a day about anything other than the baby. Turning toward each other in little moments is what the research found sets apart the couples who make it."},
      {h:"Closeness may look different for a while", b:"Desire often drops in the first year, especially with nursing and broken sleep, and that is physiology, plain and simple. Closeness can be a hand on the back, a shared laugh, five minutes sitting together. The rest tends to return as sleep and your own sense of self come back."},
      {h:"If there is no partner in the picture", b:"Maybe you are parenting solo, or your partner is more weight than help right now. This season can be even lonelier for you. Your friends, your family, a counselor, and your church can be the team instead. Finding your people, and the how-are-you-doing page, are both here for you."},
      {h:"Conflict is normal; fear is not", b:"Arguing more is part of this season. Feeling afraid of your partner is not. If conflict has turned into control, threats, or anything that makes you feel unsafe, that is a different thing, and the note below has a confidential line you can call any hour."},
    ],
    knowSource:"The Gottman Institute",
    outlinks:[
      {title:"Why most couples hit a rough patch after baby, and what protects the ones who do not", source:"The Gottman Institute", url:"https://www.gottman.com/blog/bringing-baby-home-the-research/"},
      {title:"And Baby Makes Three: keeping your bond through the transition (book)", source:"John and Julie Gottman. Ask for it free at Flagstaff City-Coconino County Public Library", url:"https://www.goodreads.com/book/show/1222665"},
      {title:"Balancing the parent role with your relationship needs", source:"University of Missouri Extension", url:"https://extension.missouri.edu/news/balancing-the-parent-role-with-relationship-needs"},
    ],
    safety:"Disagreeing more in this season is normal. Being afraid of your partner is not. If your partner controls the money or where you go, threatens you, or hurts you, or if you simply are not sure whether what is happening counts, you can talk it through confidentially, any hour, with the National Domestic Violence Hotline at 1-800-799-7233 (or text START to 88788). In immediate danger, call 911. Postpartum can be a time when this begins or worsens, and reaching out is never an overreaction.",
    verse:{label:"On not carrying it alone", cite:"Ecclesiastes 4:9-10", text:"Two are better than one. If either falls, one can help the other up."},
    resCat:"Mental health",
    church:{head:"From your church family", body:"Shepherd of the Hill can point you toward marriage support, couples who have weathered the new-baby strain, or simply a counselor if that is what you need. You are welcome to reach out long before anything feels like a crisis.", button:"Ask about couples support"},
    next:{note:"So much of the strain is really the invisible labor piling up, so the money-and-load page sits right next to this one. And if you are carrying it without a partner, finding your people and the how-are-you-doing page are here.", paths:[{label:"Money and the mental load", go:"moneyLoad"},{label:"How are you doing?", go:"support"}]},
  },
  olderKids: {
    band:"2_4", tint:C.blueBg, ink:C.blue,
    kicker:"For you",
    title:"If there are older kids",
    reassure:"You wanted this baby, and you still find yourself grieving the way it used to be with your first. The undivided afternoons. The version of you that had two hands for one child. Now you are splitting yourself into pieces and feeling like no one gets a whole one of you, least of all you. That guilt is one of the quietest, heaviest parts of a second baby, and almost no one says it out loud. Loving the new one does not erase the missing of how it was.",
    know:[
      {h:"You are allowed to grieve the way it was", b:"Missing the one-on-one closeness you had with your first is not ingratitude toward your second. Two true things at once again: joy at the new baby, grief for the old rhythm. Naming it quietly, even just to yourself, takes some of the weight off it."},
      {h:"The older one falling apart is normal", b:"Potty accidents, baby talk, extra clinginess, new defiance. Regression is how a young child says this is a lot. It is common, it is part of how young children adjust, and it usually eases as they find their footing in the new shape of the family."},
      {h:"Let the big feelings be said", b:"Wanting the baby gone, even saying they hate the baby, is normal for an older child to feel. Feelings allowed out loud tend to do less damage than feelings pushed down. You can hold the limit, we are gentle with the baby, while welcoming the feeling, you wish he would go back, and I get it."},
      {h:"A few minutes alone with each is worth more than hours together", b:"Even ten minutes of undivided attention, where the older one has you all to themselves, refills something the new baby has been draining. It does not have to be elaborate. It just has to be theirs."},
      {h:"You do not have to love them the same", b:"Trying to be perfectly equal exhausts you and convinces no one. Children feel more secure loved uniquely, each for who they are, than measured against each other. You can put down the scorekeeping."},
      {h:"Some days everyone gets a piece of you, and that is enough", b:"You will not give either child your undivided best every day, and that is simply the math of more than one. Good enough, spread thin, returned to with tenderness, is what raises secure kids. Try to be as gentle with yourself as you are trying to be with them."},
    ],
    knowSource:"Adele Faber and Elaine Mazlish, and child development guidance",
    outlinks:[
      {title:"Helping your older child adjust to a new sibling", source:"Michigan State University Extension", url:"https://www.canr.msu.edu/news/helping_children_adjust_to_a_new_sibling"},
      {title:"Siblings Without Rivalry: conflicting feelings and loving each child uniquely (book)", source:"Adele Faber and Elaine Mazlish. Ask for it free at Flagstaff City-Coconino County Public Library", url:"https://www.goodreads.com/book/show/12816644-siblings-without-rivalry"},
      {title:"Helping your kids adjust to life with the new baby", source:"Janet Lansbury", url:"https://www.janetlansbury.com/2013/04/helping-kids-adjust-to-life-with-the-new-baby/"},
    ],
    safety:"A little rough handling is common, but a young child should not be left alone with the baby, even for a minute, until you are sure. If an older child's aggression toward the baby is intense or constant, or a usually-steady child becomes withdrawn, stops eating or sleeping, or talks about hurting themselves or the baby, check in with your pediatrician. And if you feel your own anger spike in the chaos in a way that scares you, that is worth a call too, to your doctor or the National Maternal Mental Health Hotline at 833-852-6262. Stretched thin is normal. Frightened of your own reactions is a signal to reach for support.",
    verse:{label:"For the days you are stretched thin", cite:"Matthew 11:28", text:"Come to me, all who are weary, and I will give you rest."},
    resCat:"Groups & classes",
    church:{head:"From your church family", body:"Sometimes the older one just needs somewhere to be a kid for an hour while you tend the baby. Shepherd of the Hill can help with childcare, or a familiar face to give your first some attention that is all theirs.", button:"Ask about help with the older one"},
    next:{note:"Splitting yourself between children wears on your own sense of self, so the identity and how-are-you-doing pages are close by. And other mothers of more than one are some of the best company there is, which is what finding your people is for.", paths:[{label:"Your identity", go:"yourIdentity"},{label:"Finding your people", go:"findingYourPeople"}]},
  },
  sleep24: {
    band:"2_4", tint:C.plumBg, ink:C.plum,
    kicker:"2 to 4 months",
    title:"Sleep, 2 to 4 months",
    reassure:"If sleep got harder right when you thought it would get easier, trust what you are seeing, and know your good work still holds. Around 4 months a baby's sleep changes for good reasons: their brain is growing up. It can mean more waking for a few weeks. This is a step forward, even when it does not feel like one.",
    know:[
      {h:"Real sleep cycles arrive around 4 months", b:"Newborn sleep is chaotic by design. Around 4 months, babies start moving through sleep cycles more like adults do, which is why many wake more between cycles for a few weeks. It usually settles. It is a sign of growth."},
      {h:"Longer stretches start to show up", b:"Many babies this age begin sleeping one longer stretch at night, often 4 to 6 hours, with naps during the day. Every baby is different, and some, especially breastfed babies, still wake to feed. That is still within normal."},
      {h:"Safe sleep rules do not change", b:"Back to sleep, every time. Firm flat surface, fitted sheet, nothing else in the space. As babies start to roll, keep placing them on their back to start, and keep the space bare."},
    ],
    knowSource:"AAP and National Sleep Foundation guidance",
    outlinks:[
      {title:"Getting your baby to sleep", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/getting-your-baby-to-sleep.aspx"},
      {title:"Sleep for 4- to 7-month-olds", source:"Nemours KidsHealth", url:"https://kidshealth.org/en/parents/sleep47m.html"},
      {title:"How to keep your sleeping baby safe", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/a-parents-guide-to-safe-sleep.aspx"},
      {title:"Safe sleep tips for tired parents", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/Safe-Sleep-Tips-for-Sleep-Deprived-Parents.aspx"},
    ],
    safety:"Keep placing baby on their back for every sleep, on a firm flat surface with nothing else in it. Couches, armchairs, and adult beds are not safe for sleep. Call your pediatrician if baby is very hard to wake, will not feed, or seems unusually drowsy.",
    verse:{label:"For the in-between nights", cite:"Psalm 121:3", text:"He who watches over you will not slumber."},
    resCat:"Groups & classes",
    church:{head:"From your church family", body:"A rough sleep stretch wears a person down. Shepherd of the Hill can arrange a meal or an hour of quiet so you can rest, even briefly.", button:"Ask the care group for help"},
    next:{note:"Around this age, solid food starts to come up as a question, even if you are not there yet. And if the broken sleep is wearing on you, checking in with yourself is always worth it.", paths:[{label:"Starting solid foods", go:"solids"},{label:"How are you doing?", go:"support"}]},
  },
  solids: {
    band:"4_6", tint:C.blueBg, ink:C.blue,
    kicker:"4 to 6 months",
    title:"Starting solid foods",
    reassure:"The first bite can come in its own time, and any gentle first food is a fine one. Around 6 months, when your baby can hold their head steady and sit with support, you can begin. The early weeks of solids are messy practice more than real nutrition. Breast milk or formula is still doing the heavy lifting.",
    know:[
      {h:"Watch for readiness, usually around 6 months", b:"Look for the signs, not just the calendar: baby can hold their head up, sit with support, and shows interest in your food. Starting much before 4 months is too early. Breast milk or formula stays the main source of nutrition through the first year."},
      {h:"One new food at a time", b:"Start with simple single foods like iron-fortified infant cereal, or a smooth puree of vegetable, fruit, or meat. Try one new food at a time and wait about 3 days before the next, so if there is a reaction you know the cause."},
      {h:"Offer common allergens early, on purpose", b:"Newer guidance is to introduce foods like peanut and egg early, in baby-safe forms, rather than holding off. Early, regular exposure can lower allergy risk. If your baby has severe eczema or a known food allergy, talk to your pediatrician about how to do this safely."},
    ],
    knowSource:"AAP guidance",
    outlinks:[
      {title:"Starting solid foods: signs of readiness", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/feeding-nutrition/Pages/Starting-Solid-Foods.aspx"},
      {title:"When to introduce peanut, egg, and other allergens", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/healthy-living/nutrition/Pages/when-to-introduce-egg-peanut-butter-and-other-common-food-allergens-to-your-baby-food-allergy-prevention-tips.aspx"},
      {title:"Breastfeeding and solid foods, working together", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/Working-Together-Breastfeeding-and-Solid-Foods.aspx"},
      {title:"Baby food and feeding basics", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/healthy-living/growing-healthy/Pages/baby-food-and-feeding.aspx"},
    ],
    safety:"Always feed solids with baby sitting upright, never lying back, and stay with them while they eat. Skip choking hazards like whole nuts, popcorn, whole grapes, and chunks of hard food. Honey is not safe before 12 months. Stop a new food and call your pediatrician if you see a rash, vomiting, or diarrhea.",
    verse:{label:"At the table", cite:"Psalm 34:8", text:"Taste and see that the Lord is good."},
    resCat:"Feeding",
    church:{head:"From your church family", body:"New stages bring new questions. Shepherd of the Hill can pair you with mothers a little further down the road who have been through this one.", button:"Ask to be paired with a mentor mom"},
    next:{note:"If returning to work is on the horizon, that page covers pumping and childcare. Otherwise, there is no rush. The next bite can wait until tomorrow.", paths:[{label:"Going back to work", go:"backToWork"},{label:"Wondering about development", go:"wondering"}]},
  },
  backToWork: {
    band:"4_6", tint:C.tealBg, ink:C.teal,
    kicker:"4 to 6 months",
    title:"Going back to work",
    reassure:"Going back to work can carry every feeling at once: relief, guilt, dread, and missing your baby before you have even left. All of it can be true together. Whatever you are feeling about it, you are a good mother through all of it. A plan helps, and so does knowing your rights.",
    know:[
      {h:"You have the right to pump at work", b:"Federal law (the PUMP Act) requires most employers to give you reasonable break time and a private space that is not a bathroom to pump, for up to one year after birth. Talk with your employer before you return so the logistics are settled in writing."},
      {h:"A little preparation goes a long way", b:"Practice with your pump before your first day, build a small stash of milk (a few days is plenty, not a freezer full), and introduce a bottle once breastfeeding is going well so baby is used to it. Plan when and where you will pump during the day."},
      {h:"Childcare takes time to choose", b:"Whether it is a center, a home provider, or family, start looking early since good spots fill up. Visit, ask questions, and trust how a place feels. Babies often adjust faster than parents expect."},
    ],
    knowSource:"CDC, Office on Women's Health, and AAP guidance",
    outlinks:[
      {title:"Breastfeeding and returning to your workplace", source:"CDC", url:"https://www.cdc.gov/infant-toddler-nutrition/breastfeeding/returning-to-your-workplace.html"},
      {title:"Breastfeeding and going back to work", source:"Office on Women's Health", url:"https://womenshealth.gov/breastfeeding/breastfeeding-home-work-and-public/breastfeeding-and-going-back-work"},
      {title:"Returning to work while breastfeeding", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/Returning-to-Work.aspx"},
      {title:"Breast milk storage and handling", source:"CDC", url:"https://www.cdc.gov/breastfeeding/breast-milk-preparation-and-storage/handling-breastmilk.html"},
    ],
    safety:"Follow safe storage for pumped milk: clean hands and parts, label with the date, refrigerate or freeze promptly, and use older milk first. If pumping causes pain, redness, or you feel feverish, call your doctor or a lactation consultant.",
    verse:{label:"For the hard goodbyes", cite:"Deuteronomy 31:8", text:"The Lord himself goes before you and will be with you."},
    resCat:"Feeding",
    church:{head:"From your church family", body:"This transition is harder than people admit. Shepherd of the Hill can connect you with mothers who have gone back to work and come out the other side.", button:"Ask to be paired with a mentor mom"},
    next:{note:"If feeding logistics are the worry, the feeding page has the storage and pumping basics. If it is the goodbye that sits heavy, that part is real too, and worth tending to, not pushing past.", paths:[{label:"Feeding your baby", go:"feeding"},{label:"How are you doing?", go:"support"}]},
  },
  movingAround: {
    band:"6_9", tint:C.plumBg, ink:C.plum,
    kicker:"6 to 9 months",
    title:"Moving around",
    reassure:"Once your baby starts to move, the whole house looks different, and so does your day. Rolling, scooting, crawling, pulling up: babies get there in their own order and their own time, and some skip steps entirely. Your job is simply to make the space around them safe enough to explore.",
    know:[
      {h:"There is a wide normal for moving", b:"Many babies crawl somewhere between 7 and 10 months, and some scoot, roll, or bottom-shuffle instead. How a baby moves matters far less than that they are moving and using both sides of their body. Pulling up to stand usually comes by around 12 months."},
      {h:"Babyproof in stages, at their level", b:"Get down on the floor and look at what your baby can reach. Use gates at stairs, anchor heavy furniture to the wall, cover outlets, and move anything sharp, small, or breakable. You do not need to do the whole house at once: start with the rooms they are in daily."},
      {h:"Make one easy yes-space", b:"A safe area where baby can move freely without hearing no every minute helps both of you. A clear floor, stable furniture, and a basket of safe toys lets them explore and lowers your stress at the same time."},
    ],
    knowSource:"AAP and CDC guidance",
    outlinks:[
      {title:"Safety for your child: 6 to 12 months", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/Pages/Safety-for-Your-Child-6-to-12-Months.aspx"},
      {title:"Movement milestones: 8 to 12 months", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/Pages/Movement-8-to-12-Months.aspx"},
      {title:"Important milestones: your baby by nine months", source:"CDC", url:"https://www.cdc.gov/act-early/milestones/9-months.html"},
      {title:"Developmental milestones: 12 months", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/Pages/Developmental-Milestones-12-Months.aspx"},
    ],
    safety:"Do not use a baby walker, which the AAP advises against because of falls and burns. Keep stairs gated, heavy furniture anchored, and hot drinks far from edges. Talk to your pediatrician if your baby is not moving at all by around 9 months, is very stiff or very floppy, or seems to use only one side of the body.",
    verse:{label:"As they explore", cite:"Psalm 37:23", text:"The Lord makes firm the steps of the one who delights in him."},
    resCat:"Neurodivergence & development",
    church:{head:"From your church family", body:"Watching your baby grow is joyful, and sometimes it raises questions. Shepherd of the Hill walks alongside families at every stage, however development unfolds.", button:"Ask the care group for help"},
    next:{note:"The first birthday is coming up faster than it seems. That page covers the year-one visit and what changes. If a question about development is nagging at you, there is a gentle page for exactly that.", paths:[{label:"Almost one", go:"almostOne"},{label:"Wondering about development", go:"wondering"}]},
  },
  wondering: {
    band:"6_9", tint:C.tealBg, ink:C.teal,
    kicker:"Any age",
    title:"When you are wondering about development",
    reassure:"If you have started to wonder whether your baby is growing a little differently, noticing is good mothering, and trusting that instinct is wise. Babies grow on their own timelines, and very often a difference is just a difference. But no one knows your child the way you do. If something has been sitting on your mind, this is a good place to start. Any time is a good time to ask, and asking only ever helps.",
    know:[
      {h:"Milestones are a range, not a finish line", b:"The ages on a checklist are averages, which means half of all babies reach a given milestone later than the listed age and are doing beautifully. Checklists are a way to start a conversation with your child's doctor, more compass than scorecard. Watch the whole picture over time, more than any one box on one day."},
      {h:"You do not need a diagnosis to get help", b:"In Arizona, you can contact the Early Intervention Program (AzEIP) yourself if you have a concern, before any diagnosis and without a doctor's referral. It serves children from birth up to age 3, and the evaluation is free. A question is reason enough to call."},
      {h:"Asking early helps, and waiting costs more than calling", b:"When there is a delay, the single biggest thing that helps is starting support early, while the brain is growing fastest. If everything turns out typical, you have lost nothing but a phone call. If it does not, you will be so glad you did not wait. Trusting your gut is exactly the right instinct."},
    ],
    knowSource:"AAP and CDC guidance",
    outlinks:[
      {title:"Concerned about your child's development? Start here", source:"CDC Learn the Signs. Act Early.", url:"https://www.cdc.gov/act-early/families/concerned.html"},
      {title:"Free milestone checklists and tracker app", source:"CDC Learn the Signs. Act Early.", url:"https://www.cdc.gov/act-early/milestones/index.html"},
      {title:"Developmental delays: parents do not cause them", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/toddler/Pages/Assessing-Developmental-Delays.aspx"},
      {title:"How to refer your child to Arizona Early Intervention", source:"Arizona DES (AzEIP)", url:"https://des.az.gov/services/developmental-disabilities/early-intervention/refer-a-child-to-azeip"},
    ],
    safety:"Some signs are worth a call to your pediatrician sooner rather than later, not as an emergency, just a conversation: your child loses a skill they once had, does not respond to their name or to sounds, does not make eye contact or share smiles, or is not babbling, pointing, or using gestures by around their first birthday. You can also call Arizona Early Intervention directly with any concern. Trust what you are seeing.",
    verse:{label:"Held as they are", cite:"Psalm 139:14", text:"I am fearfully and wonderfully made."},
    resCat:"Neurodivergence & development",
    church:{head:"You are not walking this alone", body:"Whatever you are noticing or wondering, Shepherd of the Hill walks alongside families at every stage and every ability. We can sit with you, pray with you, and help you find the next step, on your timeline, not anyone else's.", button:"Reach out to the care group"},
    next:{note:"If you are ready for a next step, the local listings here include Arizona's free early intervention program and parent-to-parent support from families who have been exactly where you are. And if you just need a minute to sit with this, that is alright too.", paths:[{label:"Find support near you", go:"dir:Neurodivergence & development"},{label:"How are you doing?", go:"support"}]},
  },
  almostOne: {
    band:"9_12", tint:C.blueBg, ink:C.blue,
    kicker:"9 to 12 months",
    title:"Almost one",
    reassure:"You made it to the edge of the first year. That is no small thing, for your baby or for you. Around now you may see first words, first steps, and a baby with strong opinions about food. There is a one-year checkup ahead, and a few changes to know about. None of it has to be perfect.",
    know:[
      {h:"Milestones come in their own order", b:"By their first birthday many babies pull to stand, cruise along furniture, wave, point, and say a word or two beyond mama and dada. Every baby is on their own timeline. Share what you are seeing, and any concerns, with your pediatrician."},
      {h:"The 12-month checkup covers a lot", b:"At the one-year visit the doctor checks growth and development, updates vaccines, and may test for anemia or lead. It is a good time to ask about tantrums, feeding, sleep, and anything that has been on your mind. Bring your questions."},
      {h:"New foods and a switch to whole milk", b:"Around 12 months most babies can move from formula to whole milk (keep it whole, not low-fat, until age 2 unless your doctor says otherwise) and eat more of what the family eats. Skip sugary drinks. Offer water and plain milk."},
    ],
    knowSource:"AAP and CDC guidance",
    outlinks:[
      {title:"Checkup checklist: first birthday (12 months)", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/Your-Childs-Checkups/Pages/Your-Checkup-Checklist-12-Months-Old.aspx"},
      {title:"Developmental milestones: 12 months", source:"HealthyChildren.org (AAP)", url:"https://www.healthychildren.org/English/ages-stages/baby/Pages/Developmental-Milestones-12-Months.aspx"},
      {title:"Milestones by 1 year (Learn the Signs)", source:"CDC", url:"https://www.cdc.gov/act-early/milestones/1-year.html"},
      {title:"The 1-year well-child checkup, explained", source:"Nemours KidsHealth", url:"https://kidshealth.org/en/parents/checkup-1-yr.html"},
    ],
    safety:"Keep whole milk, not low-fat, until age 2 unless your pediatrician advises otherwise, and avoid sugary drinks. Tell your doctor if your baby has lost skills they once had, or is not pointing, babbling, or trying to stand by their first birthday. Early questions are always worth asking.",
    verse:{label:"At the first year", cite:"1 Samuel 1:27", text:"For this child I prayed, and the Lord granted what I asked."},
    resCat:"Doctors",
    church:{head:"From your church family", body:"A first birthday is worth celebrating, and so is everything you carried to get here. Shepherd of the Hill would love to mark this milestone with your family.", button:"Ask the care group for help"},
    next:{note:"You have reached the far edge of what these pages cover, which means you have come a long way. If a question about how your little one is growing is on your mind, there is a gentle page for that. So is a moment to just be proud.", paths:[{label:"Wondering about development", go:"wondering"},{label:"How are you doing?", go:"support"}]},
  },
};

// Search index for topics: maps the words a mother actually types to a topic page.
// title + kicker are auto-included; `kw` adds the natural synonyms search would otherwise miss.
const TOPIC_SEARCH = [
  { key:"feeding",      kw:"feed breast bottle nurse nursing latch formula milk hungry cluster spit pump" },
  { key:"sleep",        kw:"sleep nap night waking wakes awake bassinet crib swaddle safe sleep tired 3am" },
  { key:"recovery",     kw:"recovery healing bleeding lochia stitches c-section cesarean postpartum sore body pad cramps" },
  { key:"gettingReady", kw:"prepare prep nursery car seat carseat hospital bag essentials before baby expecting due gear registry" },
  { key:"isThisNormal", kw:"normal jaundice yellow spit up hiccup hiccups sneeze rash blotchy worried scared eyes cross poop diaper" },
  { key:"sleep24",      kw:"sleep regression 4 month four month longer stretch schedule cycles nap" },
  { key:"solids",       kw:"solids solid food eating puree spoon cereal allergen peanut egg starting first foods six months" },
  { key:"backToWork",   kw:"work job pump pumping daycare childcare leave return maternity care provider" },
  { key:"movingAround", kw:"crawl crawling roll rolling scoot pull up stand cruise babyproof baby proof gate move moving" },
  { key:"wondering",    kw:"development developmental milestone milestones delay autism asd neurodivergent neurodivergence behind concern concerned early intervention azeip diagnosis speech not talking" },
  { key:"almostOne",    kw:"one year first birthday twelve month 12 month whole milk first words walking checkup vaccines toddler" },
  // For you — the mother-centered pages. These are not tied to an age band, so
  // without these lines a search for how she feels would never reach them.
  { key:"mentalHealth02",    kw:"postpartum depression ppd baby blues anxiety scary thoughts intrusive thoughts mood numb angry rage racing worry psychosis mental health emotions feelings struggling not okay" },
  { key:"findingYourPeople", kw:"lonely loneliness alone isolated isolation friends mom friends making friends village community support group meet other moms peanut connection no one" },
  { key:"yourIdentity",      kw:"identity matrescence lost myself who am i mom brain forgetful old life miss my old self becoming changed don't recognize myself unmoored" },
  { key:"moneyLoad",         kw:"money tight broke afford benefits wic snap food stamps bills mental load invisible labor chores who does more division of labor budget overwhelmed" },
  { key:"bodyLongArc",       kw:"pelvic floor leaking incontinence painful sex diastasis recti ab separation hair loss dryness libido thyroid anemia exhausted body changed prolapse months out" },
  { key:"yourPartner",       kw:"partner husband wife spouse relationship marriage couple resentment fighting arguing conflict intimacy distant roommates solo single parent" },
  { key:"olderKids",         kw:"older kids sibling siblings second baby toddler jealousy regression dividing attention guilt new baby adjustment two kids firstborn" },
];

// Topic cards shown per band
const BAND_TOPICS = {
  otw: [
    {icon:"home", title:"Getting ready at home", desc:"What you actually need before baby arrives. And what you can wait on.", go:"gettingReady"},
    {icon:"stethoscope", title:"Finding a doctor", desc:"Prenatal care and pediatricians near you in Flagstaff.", go:"dir:Birth & prenatal"},
  ],
  "0_2": [
    {icon:"droplet", title:"Feeding your baby", desc:"How often, how much, and what to do when latching is hard.", go:"feeding"},
    {icon:"moon", title:"Sleep in the early weeks", desc:"Safe sleep and why waking every few hours is normal right now.", go:"sleep"},
    {icon:"pulse", title:"Your body after birth", desc:"Bleeding, soreness, and when to call your doctor.", go:"recovery"},
    {icon:"heart", title:"How are you doing?", desc:"Baby blues, the harder days, and the scary thoughts no one warns you about.", go:"mentalHealth02"},
    {icon:"question", title:"Is this normal?", desc:"Spitting up, hiccups, sneezes, odd colors. Most of it is.", go:"isThisNormal"},
  ],
  "2_4": [
    {icon:"moon", title:"Sleep", desc:"What longer stretches look like and what is realistic to expect.", go:"sleep24"},
    {icon:"heart", title:"How are you doing?", desc:"Checking in with yourself a few weeks after birth.", go:"support"},
  ],
  "4_6": [
    {icon:"bowl", title:"Starting solid foods", desc:"When to begin, what is safe, and how to go slowly.", go:"solids"},
    {icon:"briefcase", title:"Going back to work", desc:"Pumping, childcare, and the feelings that come with it.", go:"backToWork"},
    {icon:"hands", title:"Wondering about development", desc:"If something feels different, a gentle place to start and where to turn.", go:"wondering"},
  ],
  "6_9": [
    {icon:"sprout", title:"Moving around", desc:"Crawling, babyproofing, and exploring safely.", go:"movingAround"},
    {icon:"hands", title:"Wondering about development", desc:"If something feels different, a gentle place to start and where to turn.", go:"wondering"},
  ],
  "9_12": [
    {icon:"sprout", title:"Almost one", desc:"New foods, first words, and what the year-one visit covers.", go:"almostOne"},
    {icon:"hands", title:"Wondering about development", desc:"If something feels different, a gentle place to start and where to turn.", go:"wondering"},
  ],
};

// For you — mother-centered topics, persistent across the whole journey.
// These do not belong to a single age band; the bands point into them.
const FOR_YOU = [
  {icon:"heart",  ink:C.plum, tint:C.plumBg, label:"How are you doing?", desc:"Baby blues, the harder days, and the scary thoughts no one warns you about.", go:"mentalHealth02"},
  {icon:"hands",  ink:C.teal, tint:C.tealBg, label:"Finding your people", desc:"The loneliness no one warns you about, and where mothers meet in Flagstaff.", go:"findingYourPeople"},
  {icon:"sprout", ink:C.plum, tint:C.plumBg, label:"Your identity", desc:"The you that feels lost, and the season that has a name: matrescence.", go:"yourIdentity"},
  {icon:"shield", ink:C.blue, tint:C.blueBg, label:"Money and the mental load", desc:"The invisible weight you carry, and the help you may not know you qualify for.", go:"moneyLoad"},
  {icon:"pulse",  ink:C.teal, tint:C.tealBg, label:"Your body, the long arc", desc:"Months out and still not quite yours. What is normal, what is treatable, and where to turn.", go:"bodyLongArc"},
  {icon:"home",   ink:C.plum, tint:C.plumBg, label:"You and your partner", desc:"The team that stopped talking about anything but the baby, and how couples find each other again.", go:"yourPartner"},
  {icon:"people", ink:C.blue, tint:C.blueBg, label:"If there are older kids", desc:"Dividing yourself, the guilt no one admits, and helping the older one land.", go:"olderKids"},
];
const FOR_YOU_KEYS = FOR_YOU.map(p => p.go);

const SUPPORT = {
  kicker:"Support",
  title:"You don't have to carry this alone",
  lede:"You belong here, whatever kind of day it is.",
  crisisHead:"If you need someone right now",
  crisisBody:"Both lines are free, confidential, and answered by people who understand this specific season.",
  crisisLines:[
    {label:"Maternal Mental Health Hotline", phone:"8338526262"},
    {label:"Arizona Postpartum Warmline", phone:"8884346667"},
  ],
  verse:{label:"When your heart is heavy", cite:"Psalm 34:18", text:"The Lord is near to the brokenhearted."},
  resCat:"Mental health",
  church:{head:"Your church is here", body:"Shepherd of the Hill has a care group for mothers. Come exactly as you are.", button:"Reach the care group"},
};

const DISTRESS = "sad cry crying depress anxious anxiety overwhelm too much alone help cant lonely hopeless ppd hard heavy".split(" ");

// ── Real Coconino County directory ──────────────────────────────────────
const DIR = [
  {name:"Coconino County WIC", cat:"Feeding", badge:"free", desc:"Nutrition help, breastfeeding support, and healthy foods for pregnant, breastfeeding & postpartum moms and kids under 5.", addr:"2625 N. King St, Flagstaff", phone:"9286797250", note:"Walk-in hours available; eligibility by income."},
  {name:"FMC Lactation Services", cat:"Feeding", badge:"ins", desc:"Hospital lactation consultants, breast pump sales & rentals, supplies, and gift packages.", addr:"Flagstaff Medical Center", phone:"9282142605", note:"Outpatient appointments by phone."},
  {name:"Flagstaff Breastfeeding Center", cat:"Feeding", badge:"ins", desc:"Lactation consultant & breastfeeding resources in a home-like setting. All insurance accepted, including AHCCCS.", addr:"401 W Aspen Ave, Flagstaff", phone:"9285560000", note:"At the Flagstaff Birth & Women's Center."},
  {name:"High Country Lactation Care", cat:"Feeding", badge:"slide", desc:"Northern Arizona's only non-profit lactation center. Consults for latch, bottle, returning to work, plus a donor milk depot.", addr:"Flagstaff Birth Collective", phone:"", note:"Weekly support group & group classes.", url:"https://highcountrylactation.org/"},
  {name:"Lactation Solutions of N. AZ", cat:"Feeding", badge:"ins", desc:"In-home lactation consults with an IBCLC; many insurance plans cover 100% through The Lactation Network.", addr:"In-home · within 10 mi of Flagstaff", phone:"", note:"Prenatal and follow-up consults available.", url:"https://www.lactationsolutionsnaz.com/"},
  {name:"Native Americans for Community Action", cat:"Feeding", badge:"free", desc:"WIC services and holistic family health programs serving Native families in the Flagstaff area.", addr:"1500 E Cedar Ave, Flagstaff", phone:"9285262968", note:"Family-centered, culturally grounded care.", url:"https://nacainc.org/"},
  {name:"North Country Postpartum Group", cat:"Mental health", badge:"free", desc:"Free pregnancy & postpartum support class. Share your story, listen, or just be with others who understand.", addr:"2920 N 4th St, Flagstaff", phone:"9286396157", note:"2nd Wednesday monthly, 5:30 to 6:30 PM. Babies welcome."},
  {name:"AZ Postpartum Warmline", cat:"Mental health", badge:"free", desc:"A listening line for mothers struggling during or after pregnancy. Not a crisis line, but a real person who gets it.", addr:"Phone · statewide", phone:"8884346667", note:"For urgent concerns, see the Support tab."},
  {name:"PSI Arizona Chapter", cat:"Mental health", badge:"free", desc:"Perinatal mental-health directory, peer mentor program, and online support groups across Arizona.", addr:"Online · statewide", phone:"8009444773", note:"Call or text; English & Español."},
  {name:"North Country HealthCare", cat:"Mental health", badge:"slide", desc:"Behavioral health and primary care regardless of ability to pay. Accepts AHCCCS and uninsured patients.", addr:"2920 N 4th St, Flagstaff", phone:"9285229400", note:"Sliding-scale community health center."},
  {name:"A Mother's Journey", cat:"Mental health", badge:"free", desc:"Local peer support group facilitated by mothers trained in perinatal mental health, including Health Start.", addr:"Flagstaff", phone:"9286459400", note:"Free weekly group, Wednesdays 1:30 to 3 PM at North Country Healthcare. Reach it through the Health Start program. Please confirm the current time."},
  {name:"The Guidance Center Crisis Line", cat:"Mental health", badge:"free", desc:"A 24-hour crisis line and walk-in stabilization for anyone in Coconino County in mental health distress, new mothers included. Free, day or night.", addr:"2187 N Vickey St, Flagstaff", phone:"8777564090", note:"Answered 24/7. A mobile crisis team can come to you."},
  {name:"National Maternal Mental Health Hotline", cat:"Mental health", badge:"free", desc:"Free, confidential support for pregnant and new mothers by call or text, in English and Spanish, with interpreters in many languages.", addr:"Phone & text · nationwide", phone:"8338526262", note:"Call or text 24/7. Also known as 1-833-TLC-MAMA."},
  {name:"Flagstaff Birth Collective", cat:"Birth & prenatal", badge:"ins", desc:"Midwifery, prenatal & postpartum care, lactation, acupuncture, chiropractic, and pelvic-floor PT under one roof.", addr:"2717 N Steves Blvd #11, Flagstaff", phone:"", note:"Holistic, family-centered care team.", url:"https://flagbirthcollective.com/"},
  {name:"Womancare Birth & Breastfeeding", cat:"Birth & prenatal", badge:"ins", desc:"Home birth midwifery, postpartum support, newborn care, and lactation help. Serving Flagstaff since 1985.", addr:"3305 S Lindsey Loop, Flagstaff", phone:"9287796064", note:"Home birth, water birth, VBAC."},
  {name:"Flagstaff Birth & Women's Center", cat:"Birth & prenatal", badge:"ins", desc:"Birth center and women's health, including the breastfeeding center. All insurance accepted including AHCCCS.", addr:"401 W Aspen Ave, Flagstaff", phone:"9285560000", note:"Out-of-hospital birth option."},
  {name:"Health Start (Coconino County)", cat:"Birth & prenatal", badge:"free", desc:"A free home-visiting program for pregnant women and moms of babies under 2. A trained community health worker visits you, helps you find prenatal care, and screens for postpartum depression.", addr:"In-home · Coconino County", phone:"9286459400", note:"Free and confidential. Also reachable at 877-679-7272."},
  {name:"Mountain View Pediatrics", cat:"Doctors", badge:"ins", desc:"Pediatric care from birth through young adulthood, including newborn well-checks. Accepting new patients.", addr:"77 W Forest Ave #304, Flagstaff", phone:"9282143600", note:"Call ahead to confirm they take your plan."},
  {name:"North Country HealthCare, Pediatrics", cat:"Doctors", badge:"slide", desc:"Primary and pediatric care regardless of ability to pay; same-day appointments may be available.", addr:"2920 N 4th St, Flagstaff", phone:"9285229400", note:"AHCCCS and uninsured welcome."},
  {name:"FMC OB/GYN & Newborn Care", cat:"Doctors", badge:"ins", desc:"Hospital labor & delivery and newborn screening. All new mothers are screened for perinatal mood disorders before discharge.", addr:"1200 N Beaver St, Flagstaff", phone:"9287793366", note:"Where most Flagstaff babies are born."},
  {name:"Flagstaff OB/GYN (Genesis)", cat:"Doctors", badge:"ins", desc:"Board-certified OB/GYN care through pregnancy and after, with deliveries at Flagstaff Medical Center. Accepting new patients.", addr:"1100 N San Francisco St #B, Flagstaff", phone:"9287797851", note:"Medicare & Medicaid accepted; call to confirm your plan."},
  {name:"WIC (Women, Infants & Children)", cat:"Food & money", badge:"free", desc:"Food, infant formula, breastfeeding support, and referrals for pregnant, breastfeeding, and postpartum mothers and children under five. Eligibility is based on income alone.", addr:"2625 N King St, Flagstaff (and Page, Williams, Grand Canyon)", phone:"9286797250", note:"Call to schedule a phone, virtual, or in-person appointment."},
  {name:"Flagstaff Family Food Center", cat:"Food & money", badge:"free", desc:"Food bank, free hot meals daily, food boxes twice a month, and home delivery if you can't get there.", addr:"Flagstaff", phone:"9285262211", note:"Hot meals daily 4:00 to 5:30 PM; boxes Tue to Sat."},
  {name:"County Financial Assistance", cat:"Food & money", badge:"free", desc:"Help with rent, utilities, and referrals for low-income families, plus case management.", addr:"2625 N. King St, Flagstaff", phone:"9286797425", note:"Make an appointment; ask what to bring."},
  {name:"SNAP / Food Stamps (county)", cat:"Food & money", badge:"free", desc:"Apply for SNAP food benefits through Coconino County Community Services.", addr:"2625 N. King St, Flagstaff", phone:"9286797425", note:"Eligibility based on household income."},
  {name:"Catholic Charities, Flagstaff", cat:"Food & money", badge:"free", desc:"Help that can range from food and shelter to gas vouchers and grocery gift cards.", addr:"1500 E Cedar Ave #56, Flagstaff", phone:"9285262968", note:"Call to ask what's currently available."},
  {name:"Healthy Families Arizona", cat:"Groups & classes", badge:"free", desc:"Free voluntary home-visiting from pregnancy to age 5. A specialist visits weekly to support parenting, bonding, and development.", addr:"Within 50 mi of Flagstaff", phone:"9286797208", note:"Through Coconino County; voluntary & free."},
  {name:"Parents as Teachers (CPLC)", cat:"Groups & classes", badge:"free", desc:"Parent education and monthly visits with the Parents as Teachers curriculum, plus a Family Resource Center community hub.", addr:"Flagstaff", phone:"9287739133", note:"Weekly classes & social events."},
  {name:"Library Baby Laptime", cat:"Groups & classes", badge:"free", desc:"Songs, stories, fingerplays, and knee bounces for ages 0 to 2. A gentle way to get out of the house and meet other parents.", addr:"300 W Aspen Ave, Flagstaff", phone:"", note:"Mondays 9:15 AM during sessions.", url:"https://www.flagstaffpubliclibrary.org/services/youth/storytimes"},
  {name:"Family Storytime", cat:"Groups & classes", badge:"free", desc:"All-ages storytime with songs, puppets, and books at the public library. Bring the whole family.", addr:"300 W Aspen Ave, Flagstaff", phone:"", note:"Thursdays 10:00 AM during sessions.", url:"https://www.flagstaffpubliclibrary.org/services/youth/storytimes"},
  {name:"Coconino Coalition for Children & Youth", cat:"Groups & classes", badge:"free", desc:"Local resource guides, webinars, and a mailing list to help families find what their kids need across the county.", addr:"Coconino County", phone:"9286797318", note:"Resource guides for Flagstaff & beyond.", url:"https://coconinokids.org/"},
  // ---- Childcare & groups (expanded) ----
  {name:"Arizona Child Care Resource & Referral", cat:"Groups & classes", badge:"free", desc:"Free one-on-one help finding licensed child care that fits your family, plus info on cost assistance and quality ratings.", addr:"Statewide · phone & online", phone:"8003089000", note:"Mon to Fri, 7 AM to 6 PM. Referrals, not recommendations."},
  {name:"First Things First (Coconino)", cat:"Groups & classes", badge:"free", desc:"Early childhood support: child care quality, family resources, and developmental guidance for children birth to age 5.", addr:"Coconino Region", phone:"", note:"Statewide early-childhood agency.", url:"https://www.firstthingsfirst.org/regions/coconino/"},
  {name:"MomCo (formerly MOPS)", cat:"Groups & classes", badge:"slide", desc:"A faith-based group for mothers of young children that meets at local churches, with childcare during meetings. All mothers are welcome, whatever you believe.", addr:"Local churches, Flagstaff", phone:"", note:"A Flagstaff group meets regularly. Small annual membership; ask about the local group.", url:"https://www.themom.co/groups/flagstaffmopsmomsnextthursday"},
  {name:"Flagstaff Mom Collective", cat:"Groups & classes", badge:"free", desc:"A local community of Flagstaff moms, with neighborhood guides, family events, and a way to find others in your same season.", addr:"Flagstaff · online & local events", phone:"", note:"Free to follow. Local events posted year-round.", url:"https://flagstaffmom.com/"},
  {name:"Safe Kids Coconino, Car Seat Checkups", cat:"Groups & classes", badge:"free", desc:"Certified technicians check that your car seat is the right fit and installed correctly, and can help if you need a seat. By appointment.", addr:"2625 N. King St, Flagstaff", phone:"9286797262", note:"Mon to Fri, 9 AM to 4 PM. Appointment required."},
  {name:"Children Are Priceless Passengers (CAPP)", cat:"Groups & classes", badge:"slide", desc:"A two-hour car-seat safety class in English or Spanish, taught by certified technicians. You install your own seat and have it checked.", addr:"2625 N. King St, Flagstaff", phone:"9286797262", note:"Class fee helps families who need a seat. Register by phone."},
  // ---- Neurodivergence & development ----
  {name:"Arizona Early Intervention Program (AzEIP)", cat:"Neurodivergence & development", badge:"free", desc:"Free statewide support for babies and toddlers birth to age 3 who may not be meeting developmental milestones. A service coordinator calls within two days of a referral.", addr:"2915 N. Fourth St, Flagstaff", phone:"9287791679", note:"Serves Coconino County. No diagnosis needed to ask."},
  {name:"Encircle Families (Raising Special Kids)", cat:"Neurodivergence & development", badge:"free", desc:"Free parent-to-parent support for families of children with disabilities or special health needs, birth to 26. You are matched with a parent who has walked a similar path.", addr:"Northern Arizona · Flagstaff", phone:"9284448834", note:"English & Español. Also at 800-237-3007."},
  {name:"Mountain View Pediatrics, Early Signs", cat:"Neurodivergence & development", badge:"ins", desc:"Pediatric developmental screening and an early-intervention toolkit for families noticing early signs of autism or delay.", addr:"77 W Forest Ave #304, Flagstaff", phone:"9282143600", note:"Talk to your pediatrician about any concern, early."},
  {name:"Hopebridge Autism Therapy", cat:"Neurodivergence & development", badge:"ins", desc:"Diagnostic assessments and ABA, occupational, and speech therapy for children with autism or developmental delay, starting around 15 months.", addr:"Flagstaff", phone:"", note:"Ask whether your insurance plan is accepted.", url:"https://www.hopebridge.com/centers/flagstaff-az/"},
  {name:"The Treetop ABA Therapy", cat:"Neurodivergence & development", badge:"ins", desc:"In-home ABA therapy for children with an autism diagnosis, ages 2 to 18. The team helps navigate the insurance and intake process.", addr:"In-home · Flagstaff", phone:"", note:"Requires a medical diagnosis and prescription."},
  {name:"Disability Rights Arizona", cat:"Neurodivergence & development", badge:"free", desc:"A nonprofit public-interest law firm protecting the rights of people with disabilities, including help with school and IEP questions.", addr:"Flagstaff · statewide", phone:"6022746287", note:"Free legal help, including school and IEP questions. Formerly the Arizona Center for Disability Law.", url:"https://disabilityrightsaz.org/"},
  {name:"Learn the Signs. Act Early. (CDC)", cat:"Neurodivergence & development", badge:"free", desc:"Free CDC milestone checklists and a tracker app to help you see how your child is growing and know when to ask about a concern.", addr:"Online · CDC", phone:"", note:"Trusted milestone tool. Free, no account.", url:"https://www.cdc.gov/act-early/milestones/index.html"},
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
  people:<><circle cx="9" cy="9" r="3"/><path d="M3.5 20a5.5 5.5 0 0111 0"/><path d="M16 7.2a3 3 0 010 5.6"/><path d="M18.8 20a5.5 5.5 0 00-2.8-4.8"/></>,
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
function H2({ children, style, id }) {
  return <h2 id={id} style={{ fontFamily: DISPLAY, fontSize: 27, fontWeight: 500, color: C.ink, margin: "0 0 12px", lineHeight: 1.2, letterSpacing: -0.2, scrollMarginTop: 70, ...style }}>{children}</h2>;
}
function P({ children, large, muted, style }) {
  return <p style={{ fontFamily: BODY, fontSize: large ? 18 : 16, lineHeight: 1.7, color: muted ? C.ink3 : C.ink2, margin: "0 0 14px", ...style }}>{children}</p>;
}
function Btn({ children, onClick, secondary }) {
  return (
    <button onClick={onClick} className={secondary ? "ms-btn ms-btn--secondary" : "ms-btn"} style={{
      fontFamily: LABEL, fontSize: 14, fontWeight: 600, padding: "13px 28px", borderRadius: 999, cursor: "pointer",
      border: secondary ? `1.5px solid ${C.borderStr}` : "none",
      background: secondary ? "transparent" : C.blue,
      color: secondary ? C.ink2 : "#fff",
      letterSpacing: 0.2,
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
  return (
    <div onClick={onClick} role={onClick ? "button" : undefined} tabIndex={onClick ? 0 : undefined}
      className={onClick ? "ms-card" : ""}
      style={{
        background: C.card, border: `1px solid ${C.border}`, borderRadius: 18,
        cursor: onClick ? "pointer" : "default",
        boxShadow: "0 2px 10px rgba(44,40,36,0.04)",
        ...style,
      }}>{children}</div>
  );
}

function TopicCard({ icon, tint, ink, title, desc, soon, onClick }) {
  return (
    <Hoverable onClick={onClick} style={{ padding: "22px 22px", opacity: soon ? 0.72 : 1 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <div style={{ width: 44, height: 44, borderRadius: 14, background: tint, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Glyph name={icon} color={ink} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 500, color: C.ink }}>{title}</span>
            {soon && <span style={{ fontFamily: LABEL, fontSize: 9.5, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", color: C.ink4, border: `1px solid ${C.border}`, borderRadius: 999, padding: "2px 8px" }}>Writing this now</span>}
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
        <span style={{ fontFamily: LABEL, fontSize: 10.5, fontWeight: 600, color: b.c, background: b.bg, borderRadius: 999, padding: "3px 10px", whiteSpace: "nowrap", flexShrink: 0 }}>{b.t}</span>
      </div>
      <P style={{ fontSize: 14, margin: "0 0 10px", color: C.ink2 }}>{r.desc}</P>
      <div style={{ fontFamily: BODY, fontSize: 12.5, color: C.ink4, marginBottom: r.note ? 4 : 0 }}>{r.addr}</div>
      {r.note && <div style={{ fontFamily: BODY, fontSize: 12.5, color: C.ink4, fontStyle: "italic", marginBottom: 10 }}>{r.note}</div>}
      {(r.phone || r.url) && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16, marginTop: 2 }}>
          {r.phone && (
            <a href={`tel:${r.phone}`} style={{ display: "inline-flex", alignItems: "center", gap: 7, fontFamily: LABEL, fontSize: 13, fontWeight: 600, color: C.blue, textDecoration: "none" }}>
              <Glyph name="phone" size={15} color={C.blue} /> {r.phone.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3")}
            </a>
          )}
          {r.url && (
            <a href={r.url} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: LABEL, fontSize: 13, fontWeight: 600, color: C.blue, textDecoration: "none" }}>
              Visit site <Glyph name="arrow" size={14} color={C.blue} />
            </a>
          )}
        </div>
      )}
    </Hoverable>
  );
}

// Guardrail: "ref" is reserved by React. This wrapper strips it so verse
// data can use either "ref" or "cite" and never crash rendering.
function Verse(props) {
  const p = props || {};
  const cite = p.cite != null ? p.cite : p.ref;
  return <VerseImpl label={p.label} cite={cite} text={p.text} />;
}
function VerseImpl({ label, cite: vref, text }) {
  return (
    <div style={{ background: C.blueBg, borderRadius: 18, padding: "26px 28px", textAlign: "center" }}>
      {label && <div style={{ fontFamily: LABEL, fontSize: 11, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", color: C.blue, marginBottom: 12 }}>{label}</div>}
      <div style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 500, fontStyle: "italic", color: C.ink, lineHeight: 1.4, marginBottom: 10 }}>“{text}”</div>
      <div style={{ fontFamily: LABEL, fontSize: 13, fontWeight: 600, color: C.ink3 }}>{vref}</div>
    </div>
  );
}

function ChurchBlock({ head, body, button }) {
  return (
    <div style={{ background: C.plumBg, borderRadius: 18, padding: "24px 26px", display: "flex", gap: 16, alignItems: "flex-start" }}>
      <div style={{ width: 40, height: 40, borderRadius: 14, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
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
    <div style={{ display: "flex", gap: 11, alignItems: "flex-start", background: C.amberBg, borderRadius: 16, padding: "16px 18px", border: `1px solid #E8D9B8` }}>
      <span style={{ flexShrink: 0, marginTop: 1 }}><Glyph name="shield" size={18} color={C.amber} /></span>
      <span style={{ fontFamily: BODY, fontSize: 14, color: "#6E5212", lineHeight: 1.55 }}>{children}</span>
    </div>
  );
}

// =========================================================================
// NAV — bottom tab bar (kept from MS prototype) + top wordmark
// =========================================================================
const TABS = [
  { id:"home", label:"Home", icon:"home" },
  { id:"explore", label:"Topics", icon:"book" },
  { id:"foryou", label:"For you", icon:"sprout" },
  { id:"local", label:"Local help", icon:"pin" },
  { id:"support", label:"Support", icon:"heart" },
];

function Wordmark({ size = 21 }) {
  return (
    <span style={{ fontFamily: DISPLAY, fontSize: size, letterSpacing: -0.3 }}>
      <span style={{ fontWeight: 300, color: C.ink }}>Mama</span>{" "}
      <span style={{ fontWeight: 600, color: C.teal }}>Shepherd</span>
    </span>
  );
}

function TopBar({ go }) {
  return (
    <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, position: "sticky", top: 0, zIndex: 30 }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div onClick={() => go("home")} style={{ cursor: "pointer" }}>
          <Wordmark />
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
            <button key={t.id} onClick={() => go(t.id)} className="ms-nav" style={{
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
  const topicHits = ql.length > 1
    ? TOPIC_SEARCH
        .map(t => {
          const tp = TOPICS[t.key];
          const hay = (tp.title + " " + tp.kicker + " " + t.kw).toLowerCase();
          const words = ql.split(/\s+/).filter(w => w.length > 1);
          let wordHits = 0;
          for (const w of words) if (hay.includes(w)) wordHits += 1;
          const phrase = words.length > 1 && hay.includes(ql);
          // score: phrase match dominates; otherwise count of matching words
          const score = (phrase ? 10 : 0) + wordHits;
          // pass if: single-word query with a hit, OR phrase match, OR most words land
          const pass = words.length <= 1
            ? wordHits >= 1
            : phrase || wordHits >= Math.ceil(words.length * 0.6);
          return { t, score, pass };
        })
        .filter(x => x.pass)
        .sort((a, b) => b.score - a.score)
        .slice(0, 4)
        .map(x => x.t)
    : [];
  const hits = ql.length > 1
    ? DIR.filter(r => (r.name + " " + r.desc + " " + r.cat).toLowerCase().includes(ql)).slice(0, 3)
    : [];
  const anyResult = distress || topicHits.length > 0 || hits.length > 0;
  return (
    <div style={{ position: "relative" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 18, padding: "13px 16px" }}>
        <Glyph name="search" size={18} color={C.ink4} />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search: feeding, a rough night, milestones…"
          style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: BODY, fontSize: 15.5, color: C.ink }} />
      </div>
      {anyResult && (
        <div style={{ marginTop: 8, background: C.card, border: `1px solid ${C.border}`, borderRadius: 18, overflow: "hidden" }}>
          {distress && (
            <button onClick={() => go("support")} style={{ width: "100%", textAlign: "left", border: "none", borderBottom: (topicHits.length || hits.length) ? `1px solid ${C.border}` : "none", background: C.blueBg, cursor: "pointer", padding: "16px 18px" }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 16, fontWeight: 500, color: C.ink, marginBottom: 3 }}>Some days need a real voice.</div>
              <div style={{ fontFamily: BODY, fontSize: 13.5, color: C.ink2 }}>The Support page has people who understand. &rarr;</div>
            </button>
          )}
          {topicHits.map((t, i) => {
            const tp = TOPICS[t.key];
            const last = i === topicHits.length - 1 && hits.length === 0;
            return (
              <button key={"t" + i} onClick={() => go("topic:" + t.key)} style={{ width: "100%", textAlign: "left", border: "none", borderBottom: last ? "none" : `1px solid ${C.border}`, background: "transparent", cursor: "pointer", padding: "13px 18px", display: "flex", alignItems: "center", gap: 11 }}>
                <span style={{ flexShrink: 0 }}><Glyph name="book" size={15} color={tp.ink} /></span>
                <span>
                  <span style={{ display: "block", fontFamily: BODY, fontSize: 14.5, fontWeight: 600, color: C.ink }}>{tp.title}</span>
                  <span style={{ display: "block", fontFamily: BODY, fontSize: 12.5, color: C.ink4 }}>Read &middot; {tp.kicker}</span>
                </span>
              </button>
            );
          })}
          {hits.map((r, i) => (
            <button key={"d" + i} onClick={() => go("local")} style={{ width: "100%", textAlign: "left", border: "none", borderBottom: i < hits.length - 1 ? `1px solid ${C.border}` : "none", background: "transparent", cursor: "pointer", padding: "13px 18px", display: "flex", alignItems: "center", gap: 11 }}>
              <span style={{ flexShrink: 0 }}><Glyph name="pin" size={15} color={C.blue} /></span>
              <span>
                <span style={{ display: "block", fontFamily: BODY, fontSize: 14.5, fontWeight: 600, color: C.ink }}>{r.name}</span>
                <span style={{ display: "block", fontFamily: BODY, fontSize: 12.5, color: C.ink4 }}>{r.cat} &middot; Flagstaff</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Which bands have real content built
const BAND_READY = { otw: true, "0_2": true, "2_4": true, "4_6": true, "6_9": true, "9_12": true };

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
            className="ms-band"
            style={{
              border: `1.5px solid ${on ? C.blue : C.border}`,
              background: on ? C.blueBg : C.card,
              cursor: "pointer",
              borderRadius: 16,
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

  // Verse rotates gently with the time of day
  const verse = hour < 12
    ? { text: "He gently leads those that have young.", cite: "Isaiah 40:11" }
    : hour < 17
    ? { text: "The Lord is your keeper.", cite: "Psalm 121:5" }
    : { text: "In peace I will lie down and sleep.", cite: "Psalm 4:8" };

  const paths = [
    { icon:"droplet", ink:C.blue, tint:C.blueBg, label:"Feeding", desc:"How much, how often, what's normal.", go:() => go("topic:feeding") },
    { icon:"moon", ink:C.plum, tint:C.plumBg, label:"Sleep", desc:"Safe sleep and why babies wake.", go:() => go("topic:sleep") },
    { icon:"pulse", ink:C.teal, tint:C.tealBg, label:"Your body", desc:"Recovery, healing, what to watch for.", go:() => go("topic:recovery") },
    { icon:"hands", ink:C.blue, tint:C.blueBg, label:"Wondering about your baby", desc:"When something feels different and you're not sure why.", go:() => go("topic:wondering") },
  ];

  const greetWord = hour < 12 ? "Good morning"
                 : hour < 17 ? "Good afternoon"
                 : "Good evening";

  return (
    <Wrap>
      {/* ABOVE THE FOLD — one breath */}
      <Section style={{ paddingTop: 52, paddingBottom: 0 }}>
        <Reveal>
          <div style={{ textAlign: "center" }}>
            <H1 style={{ fontSize: 32, marginBottom: 8, letterSpacing: -0.3 }}>{greetWord}, <span style={{ fontWeight: 300 }}>mama.</span></H1>
            <P muted style={{ fontSize: 13.5, margin: 0 }}><span style={{ color: C.teal, fontWeight: 500 }}>Shepherd</span> of the Hill · Flagstaff</P>
          </div>
        </Reveal>
      </Section>

      {/* PATHS — single column, fast to scan */}
      <Section style={{ paddingTop: 28, paddingBottom: 0 }}>
        <div style={{ maxWidth: 420, margin: "0 auto", display: "grid", gap: 10 }}>
          {paths.map((p, i) => (
            <Reveal key={i} delay={0.06 + i * 0.04}>
              <Hoverable onClick={p.go} style={{ padding: "16px 20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 14, background: p.tint,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <Glyph name={p.icon} color={p.ink} size={20} />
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

          {/* NEED SOMEONE — always last, lavender */}
          <Reveal delay={0.22}>
            <Hoverable onClick={() => go("support")} style={{
              padding: "16px 20px",
              background: C.plumBg, border: `1px solid ${C.border}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 14, background: "rgba(255,255,255,0.65)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                  <Glyph name="heart" color={C.plum} size={20} />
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

      {/* SEARCH — lifted above the fold: the universal shortcut */}
      <Section style={{ paddingTop: 20, paddingBottom: 0 }}>
        <Reveal delay={0.26}>
          <div style={{ maxWidth: 420, margin: "0 auto" }}>
            <div style={{ fontFamily: LABEL, fontSize: 11, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", color: C.ink4, marginBottom: 8 }}>Looking for something specific?</div>
            <SearchBar go={go} />
          </div>
        </Reveal>
      </Section>

      {/* VERSE — ambient presence, not a section */}
      <Section style={{ paddingTop: 28, paddingBottom: 8 }}>
        <Reveal delay={0.3}>
          <div style={{ textAlign: "center", maxWidth: 340, margin: "0 auto" }}>
            <div style={{ width: 32, height: 1, background: C.border, margin: "0 auto 18px" }} />
            <div style={{ fontFamily: DISPLAY, fontSize: 15, fontWeight: 500, fontStyle: "italic", color: C.ink4, lineHeight: 1.55 }}>
              “{verse.text}”
            </div>
            <div style={{ fontFamily: LABEL, fontSize: 11, color: C.ink4, marginTop: 6 }}>{verse.cite}</div>
          </div>
        </Reveal>
      </Section>

      {/* FOR YOU — co-equal with browse-by-age, the mother-centered door */}
      <Section style={{ paddingTop: 8, paddingBottom: 8 }}>
        <Reveal>
          <div style={{ maxWidth: 420, margin: "0 auto" }}>
            <Hoverable onClick={() => go("foryou")} style={{ padding: "16px 20px", background: C.plumBg, border: `1px solid ${C.border}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 14, background: "rgba(255,255,255,0.65)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                  <Glyph name="sprout" color={C.plum} size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: DISPLAY, fontSize: 16, fontWeight: 500, color: C.ink }}>For you</div>
                  <div style={{ fontFamily: BODY, fontSize: 12.5, color: C.ink3, marginTop: 2 }}>Your mind, your people, and who you are becoming.</div>
                </div>
                <Glyph name="arrow" size={16} color={C.ink4} />
              </div>
            </Hoverable>
          </div>
        </Reveal>
      </Section>

      {/* BELOW THE FOLD — browse by age + local help */}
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
            <Hoverable onClick={() => go("local")} style={{ padding: "16px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 14, background: C.blueBg,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                  <Glyph name="pin" color={C.blue} size={20} />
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
          {cards.length === 0 && <P muted>More for this stage is on the way. We are writing as fast as we can.</P>}
        </div>
      </Section>
    </Wrap>
  );
}

function Topic({ topicId, go }) {
  const t = TOPICS[topicId];
  if (!t) return <Wrap><Section><P>We are still writing this one. It will be here soon.</P><Btn onClick={() => go("explore")}>Take me back</Btn></Section></Wrap>;
  const local = DIR.filter(r => r.cat === t.resCat).slice(0, 3);
  return (
    <Wrap>
      <Section style={{ paddingTop: 36, paddingBottom: 0 }}>
        <Reveal>
          <button onClick={() => go("explore")} style={{ border: "none", background: "none", cursor: "pointer", fontFamily: LABEL, fontSize: 13, fontWeight: 600, color: C.ink3, padding: 0, marginBottom: 16, display: "block" }}>Take me back</button>
          <Kicker style={{ display: "block", marginBottom: 10 }}>{t.kicker}</Kicker>
          <H1 style={{ marginTop: 0 }}>{t.title}</H1>
        </Reveal>
        <Reveal delay={0.06}>
          <div style={{ borderLeft: `3px solid ${t.ink}`, paddingLeft: 20, marginBottom: 8 }}>
            <p style={{ fontFamily: BODY, fontSize: 16.5, fontWeight: 400, lineHeight: 1.7, color: C.ink2, margin: 0 }}>
              {t.reassure}
            </p>
          </div>
        </Reveal>
        {t.safetyTop && <Reveal delay={0.1}><div style={{ marginTop: 16 }}><SafetyLine>{t.safetyTop}</SafetyLine></div></Reveal>}
      </Section>

      {/* JUMP LINKS — quick scroll to the sections below */}
      <Section style={{ paddingTop: 24, paddingBottom: 0 }}>
        <Reveal delay={0.12}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[{ id: "ms-know", label: "What to know" }, { id: "ms-experts", label: "From the experts" }, { id: "ms-local", label: t.resCat + " help" }].map(s => (
              <button
                type="button"
                key={s.id}
                onClick={() => { const el = document.getElementById(s.id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                style={{ background: C.blueBg, border: `1px solid ${C.border}`, borderRadius: 999, padding: "8px 16px", fontFamily: LABEL, fontSize: 13, fontWeight: 600, color: C.blueDk, cursor: "pointer", letterSpacing: 0.2 }}
              >{s.label}</button>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section style={{ paddingTop: 28, paddingBottom: 8 }}>
        <Reveal>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
            <H2 id="ms-know" style={{ margin: 0, fontSize: 22 }}>What to know</H2>
            <span style={{ fontFamily: LABEL, fontSize: 11, color: C.ink4, fontStyle: "italic" }}>{t.knowSource}</span>
          </div>
          <div style={{ display: "grid", gap: 14 }}>
            {t.know.map((k, i) => (
              <div key={i} style={{ background: t.tint, borderRadius: 18, padding: "22px 24px", borderLeft: `3px solid ${t.ink}`, boxShadow: "0 2px 10px rgba(44,40,36,0.03)" }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 500, color: C.ink, marginBottom: 6 }}>{k.h}</div>
                <P style={{ fontSize: 14.5, margin: 0 }}>{k.b}</P>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, fontFamily: LABEL, fontSize: 12, fontWeight: 600, color: t.ink, opacity: 0.7 }}>
            Expert sources below
          </div>
        </Reveal>
      </Section>

      {/* Curated outlinks — the product strategy */}
      <Section style={{ paddingTop: 20, paddingBottom: 8 }}>
        <Reveal>
          <H2 id="ms-experts" style={{ fontSize: 20, marginBottom: 4 }}>From the experts</H2>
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
          <H2 id="ms-local" style={{ fontSize: 20, marginBottom: 14 }}>{t.resCat} help near you</H2>
          <div style={{ display: "grid", gap: 12 }}>
            {local.map((r, i) => <ResourceCard key={i} r={r} />)}
          </div>
          <button onClick={() => go("local:" + t.resCat)} style={{ marginTop: 14, border: "none", background: "none", cursor: "pointer", fontFamily: LABEL, fontSize: 13.5, fontWeight: 600, color: C.blue, padding: 0 }}>
            See all {t.resCat.toLowerCase()} resources near you →
          </button>
        </Reveal>
      </Section>

      <Section style={{ paddingTop: 16, paddingBottom: 56 }}><Reveal><ChurchBlock {...t.church} /></Reveal></Section>

      {t.next && (
        <Section style={{ paddingTop: 0, paddingBottom: 64 }}>
          <Reveal>
            <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 32 }}>
              <Kicker color={C.ink4}>What next?</Kicker>
              <P style={{ fontSize: 16, lineHeight: 1.65, color: C.ink2, margin: "12px 0 18px" }}>{t.next.note}</P>
              <div style={{ display: "grid", gap: 8 }}>
                {t.next.paths.map((p, i) => (
                  <Hoverable key={i} onClick={() => {
                    if (p.go.startsWith("dir:")) go("local:" + p.go.slice(4));
                    else if (p.go === "support") go("support");
                    else go("topic:" + p.go);
                  }} style={{ padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                    <span style={{ fontFamily: BODY, fontSize: 15, fontWeight: 600, color: C.ink }}>{p.label}</span>
                    <Glyph name="arrow" size={17} color={C.blue} />
                  </Hoverable>
                ))}
              </div>
              <button onClick={() => go("explore")} style={{ marginTop: 18, border: "none", background: "none", cursor: "pointer", fontFamily: LABEL, fontSize: 13.5, fontWeight: 600, color: C.ink3, padding: 0 }}>
                Or take me back to all topics
              </button>
            </div>
          </Reveal>
        </Section>
      )}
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
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 16, padding: "12px 15px", marginBottom: 14 }}>
            <Glyph name="search" size={17} color={C.ink4} />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search local listings…"
              style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: BODY, fontSize: 15, color: C.ink }} />
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {CATS.map(c => {
              const on = cat === c;
              return (
                <button key={c} onClick={() => setCat(c)} className="ms-pill" style={{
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
        <div style={{ display: "grid", gap: 12 }}>
          {list.map((r, i) => (
            <Reveal key={r.name} delay={Math.min(i, 6) * 0.03}><ResourceCard r={r} /></Reveal>
          ))}
          {list.length === 0 && <P muted>Nothing here, but that's okay. Try a different category, or clear the search and start fresh.</P>}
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
          <div style={{ background: C.card, border: `1.5px solid ${C.blue}`, borderRadius: 18, padding: "24px 26px" }}>
            <div style={{ fontFamily: DISPLAY, fontSize: 20, fontWeight: 500, color: C.ink, marginBottom: 6 }}>{s.crisisHead}</div>
            <P style={{ fontSize: 14.5, marginBottom: 16 }}>{s.crisisBody}</P>
            <div style={{ display: "grid", gap: 10 }}>
              {s.crisisLines.map((c, i) => (
                <a key={i} href={`tel:${c.phone}`} style={{ textDecoration: "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: C.blueBg, borderRadius: 16, padding: "14px 18px" }}>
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
// FOR YOU — the mother-centered layer, a destination of its own
// =========================================================================
function ForYou({ go }) {
  return (
    <Wrap>
      <Section style={{ paddingTop: 52, paddingBottom: 0 }}>
        <Reveal>
          <div style={{ textAlign: "center", maxWidth: 460, margin: "0 auto" }}>
            <Kicker color={C.plum}>For you</Kicker>
            <H1 style={{ fontSize: 30, margin: "12px 0 10px", letterSpacing: -0.3 }}>This part is about <span style={{ fontWeight: 300 }}>you.</span></H1>
            <P muted style={{ fontSize: 14, margin: 0, lineHeight: 1.65 }}>
              Not the baby, not the feeding schedule. You. The mind, the friendships, and the self that all of this is reshaping.
            </P>
          </div>
        </Reveal>
      </Section>

      <Section style={{ paddingTop: 28, paddingBottom: 0 }}>
        <div style={{ maxWidth: 420, margin: "0 auto", display: "grid", gap: 10 }}>
          {FOR_YOU.map((p, i) => (
            <Reveal key={p.go} delay={0.06 + i * 0.04}>
              <Hoverable onClick={() => go("topic:" + p.go)} style={{ padding: "16px 20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 14, background: p.tint,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <Glyph name={p.icon} color={p.ink} size={20} />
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
        </div>
      </Section>

      <Section style={{ paddingTop: 22, paddingBottom: 8 }}>
        <Reveal delay={0.2}>
          <div style={{ maxWidth: 420, margin: "0 auto", textAlign: "center" }}>
            <div style={{ width: 32, height: 1, background: C.border, margin: "0 auto 16px" }} />
            <P muted style={{ fontSize: 13, margin: "0 0 10px" }}>If you need someone right now, you do not have to look far.</P>
            <button onClick={() => go("support")} style={{ border: "none", background: "none", cursor: "pointer", fontFamily: LABEL, fontSize: 13.5, fontWeight: 600, color: C.plum, padding: 0 }}>
              Go to support &rarr;
            </button>
          </div>
        </Reveal>
      </Section>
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

  const tab = route.startsWith("topic:")
    ? (FOR_YOU_KEYS.includes(route.split(":")[1]) ? "foryou" : "explore")
    : route.startsWith("local") ? "local" : route;

  return (
    <div style={{ fontFamily: BODY, background: C.paper, color: C.ink, height: "100vh", display: "flex", flexDirection: "column" }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,500&family=Libre+Franklin:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <TopBar go={go} />

      <div ref={scroller} style={{ flex: 1, overflowY: "auto" }}>
        {route === "home"    && <Home go={go} setBand={setBand} />}
        {route === "explore" && <Explore go={go} band={band} setBand={setBand} />}
        {route === "foryou"  && <ForYou go={go} />}
        {route.startsWith("local") && <Local key={route} go={go} initialCat={route.includes(":") ? route.split(":")[1] : "All"} />}
        {route === "support" && <Support go={go} />}
        {route.startsWith("topic:") && <Topic topicId={route.split(":")[1]} go={go} />}

        <footer style={{ borderTop: `1px solid ${C.border}`, padding: "32px 24px 36px", textAlign: "center" }}>
          <div style={{ marginBottom: 14 }}><Wordmark size={16} /></div>
          <P muted style={{ fontSize: 12.5, maxWidth: 460, margin: "0 auto 16px", color: C.ink4, lineHeight: 1.7 }}>
            A ministry of <span style={{ color: C.teal, fontWeight: 500 }}>Shepherd</span> of the Hill, Flagstaff AZ.<br />
            This app shares information. It is not medical advice.<br />
            For a medical emergency, call 911.
          </P>
          <div style={{ borderTop: `1px solid ${C.border}`, maxWidth: 280, margin: "0 auto", paddingTop: 16 }}>
            <div style={{ fontFamily: BODY, fontSize: 13, color: C.ink3, marginBottom: 6 }}>
              Made with <span style={{ color: "#C0645A" }}>&#9829;</span> in Flagstaff
            </div>
            <a href="https://www.sothflagstaff.org/WP/" target="_blank" rel="noreferrer" style={{
              fontFamily: LABEL, fontSize: 11.5, fontWeight: 600, letterSpacing: 0.5,
              color: C.ink4, textDecoration: "none",
            }}>
              Shepherd of the Hill · Flagstaff
            </a>
          </div>
        </footer>
      </div>

      <BottomNav tab={tab} go={go} />
    </div>
  );
}
