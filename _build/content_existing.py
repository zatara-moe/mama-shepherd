# National edits for the original 18 Mama Shepherd topics.
# old.json is the content exported from mama-shepherd-app-v9.jsx.
import json, os, copy
HERE = os.path.dirname(__file__)

SLUG = {
  "feeding":"feeding", "sleep":"sleep-newborn", "recovery":"recovery",
  "gettingReady":"getting-ready", "isThisNormal":"is-this-normal",
  "mentalHealth02":"how-are-you-doing", "findingYourPeople":"finding-your-people",
  "yourIdentity":"identity", "moneyLoad":"money-and-mental-load",
  "bodyLongArc":"your-body-long-term", "yourPartner":"partner", "olderKids":"older-kids",
  "sleep24":"sleep-2-to-4-months", "solids":"starting-solids", "backToWork":"back-to-work",
  "movingAround":"moving-around", "wondering":"wondering", "almostOne":"almost-one",
}
FOR_YOU = ["mentalHealth02","findingYourPeople","yourIdentity","moneyLoad","bodyLongArc","yourPartner","olderKids"]

SHORT = {
 "feeding":["Newborns eat every 2 to 3 hours. Watch for hands to mouth and rooting before crying starts.","6 or more wet diapers a day by day 5 means feeding is working.","Breast, bottle, or both: a fed baby is the goal."],
 "sleep":["Newborns sleep 14 to 17 hours a day, in short pieces.","Always on their back, on a firm flat surface, with nothing else in the space.","Couches, armchairs, and adult beds are not safe for baby's sleep."],
 "recovery":["Bleeding fades from red to brown over about 4 to 6 weeks. Use pads, not tampons.","Rest is part of healing. Let the housework wait.","Soaking a pad an hour, fever, a bad headache, vision changes, chest pain, or one swollen leg: get help now."],
 "gettingReady":["A baby needs a safe place to sleep, a car seat, food, diapers, and you.","Install the car seat before the birth and have it checked. Checks are often free.","Buy small. You can get more once you know what your baby likes."],
 "isThisNormal":["Most newborn spit-up, hiccups, sneezes, and odd colors are normal.","Watch the pattern: feeding, wet diapers, weight, and how baby seems.","Deep yellow skin, hard to wake, won't feed, or a fever: call now."],
 "mentalHealth02":["Baby blues are common and usually lift by about 2 weeks.","Depression and anxiety can look like anger, numbness, or racing worry, not only tears.","Scary thoughts are common. Help works, and many treatments are fine while breastfeeding."],
 "findingYourPeople":["Close to half of new mothers feel lonely. It is about the world we mother in, not about you.","Start small: a library storytime, a stroller walk, one text.","On housebound days, online groups count fully."],
 "yourIdentity":["There is a word for this: matrescence, the change into motherhood.","You can love your baby and miss your old life at the same time.","Feeling in-between is not, by itself, depression."],
 "moneyLoad":["The invisible list you carry is real work. Naming it is the first step to sharing it.","Many working families qualify for WIC, Medicaid, or SNAP and never apply.","Call 2-1-1 to find out what fits your household."],
 "bodyLongArc":["Cleared at six weeks is not the same as healed.","Leaking, pressure, and painful sex are common and treatable. Pelvic floor therapy helps.","Tiredness that rest never touches is worth a blood test."],
 "yourPartner":["Most couples hit a rough patch after a baby, and most come through.","Small daily repairs beat one big talk.","Arguing more is normal. Being afraid of your partner is not."],
 "olderKids":["Regression and big feelings in the older child are normal.","Ten minutes of undivided time with each child goes a long way.","You do not have to love them the same way. Love each one for who they are."],
 "sleep24":["Sleep often gets harder around 4 months because the brain is maturing.","Many babies start one longer stretch at night. Some still wake to feed, and that is normal.","Back to sleep, every time, even once they can roll."],
 "solids":["Most babies are ready around 6 months: steady head, sitting with support, interest in food.","Offer peanut and egg early, in baby-safe forms. Ask first if there is severe eczema.","No honey before 12 months. Always sit upright and stay close."],
 "backToWork":["Federal law gives most workers break time and a private space, not a bathroom, to pump for a year.","Practice with the pump and build a small stash. A few days is plenty.","Start looking for childcare early."],
 "movingAround":["Babies crawl, scoot, or shuffle in their own order and time.","Babyproof at their level, one room at a time. Skip baby walkers.","Call if baby is not moving at all by about 9 months, or uses only one side."],
 "wondering":["Milestones are a range. Every baby gets there on their own timeline.","For children under 3, you can call your state's early intervention program yourself. No referral or diagnosis needed.","Asking early only ever helps."],
 "almostOne":["First words, first steps, and strong opinions about food are common now.","The 12-month checkup covers growth, development, and vaccines. Bring your questions.","Switch to whole milk around 12 months unless your doctor says otherwise."],
}

# Berean Standard Bible wording, checked against freescripture.org (Oct 2026).
VERSE = {
 "feeding":dict(ref="Isaiah 40:11",book="isaiah",ch=40,v=11,text="He gathers the lambs in His arms and carries them close to His heart. He gently leads the nursing ewes."),
 "sleep":dict(ref="Psalm 4:8",book="psalms",ch=4,v=8,text="I will lie down and sleep in peace, for You alone, O LORD, make me dwell in safety."),
 "recovery":dict(ref="Psalm 147:3",book="psalms",ch=147,v=3,text="He heals the brokenhearted and binds up their wounds."),
 "gettingReady":dict(ref="Psalm 139:13",book="psalms",ch=139,v=13,text="You knit me together in my mother's womb."),
 "isThisNormal":dict(ref="1 Peter 5:7",book="1-peter",ch=5,v=7,text="Cast all your anxiety on Him, because He cares for you."),
 "mentalHealth02":dict(ref="Psalm 139:12",book="psalms",ch=139,v=12,text="Even the darkness is not dark to You, but the night shines like the day."),
 "findingYourPeople":dict(ref="Psalm 68:6",book="psalms",ch=68,v=6,text="God settles the lonely in families."),
 "yourIdentity":dict(ref="Isaiah 43:1",book="isaiah",ch=43,v=1,text="I have called you by your name; you are Mine!"),
 "moneyLoad":dict(ref="Psalm 55:22",book="psalms",ch=55,v=22,text="Cast your burden upon the LORD and He will sustain you."),
 "bodyLongArc":dict(ref="Psalm 139:14",book="psalms",ch=139,v=14,text="I praise You, for I am fearfully and wonderfully made."),
 "yourPartner":dict(ref="Ecclesiastes 4:9–10",book="ecclesiastes",ch=4,v=9,text="Two are better than one, because they have a good return for their labor. For if one falls down, his companion can lift him up."),
 "olderKids":dict(ref="Matthew 11:28",book="matthew",ch=11,v=28,text="Come to Me, all you who are weary and burdened, and I will give you rest."),
 "sleep24":dict(ref="Psalm 121:3",book="psalms",ch=121,v=3,text="Your Protector will not slumber."),
 "solids":dict(ref="Psalm 34:8",book="psalms",ch=34,v=8,text="Taste and see that the LORD is good."),
 "backToWork":dict(ref="Deuteronomy 31:8",book="deuteronomy",ch=31,v=8,text="The LORD Himself goes before you; He will be with you."),
 "movingAround":dict(ref="Psalm 121:3",book="psalms",ch=121,v=3,text="He will not allow your foot to slip."),
 "wondering":dict(ref="1 Samuel 16:7",book="1-samuel",ch=16,v=7,text="The LORD sees the heart."),
 "almostOne":dict(ref="1 Samuel 1:27",book="1-samuel",ch=1,v=27,text="The LORD has granted me what I asked of Him."),
}

HELP = {
 "feeding":["wic","lactation"], "sleep":["pediatrician"], "recovery":["mmhh","healthcenter"],
 "gettingReady":["carseat","healthcenter"], "isThisNormal":["pediatrician"],
 "mentalHealth02":["mmhh","psi"], "findingYourPeople":["psi","211"], "yourIdentity":["psi"],
 "moneyLoad":["211","findhelp","wic","benefits"], "bodyLongArc":["pelvic"], "yourPartner":["dv","psi"],
 "olderKids":[], "sleep24":["pediatrician"], "solids":["wic"], "backToWork":["childcare","lactation"],
 "movingAround":["ei"], "wondering":["ei","ptic"], "almostOne":["pediatrician","ei"],
}
STATE_NOTE = {"wondering":"ei","moneyLoad":"medicaid","movingAround":"ei"}

BRIDGES = {
 "wondering":[dict(site="moex",path="/wondering",label="I'm starting to wonder"),dict(site="moex",path="/early-signs",label="Early signs of autism, explained gently")],
 "mentalHealth02":[dict(site="dlc",path="/pray/for/", path_es="/es/oracion/",label="Two-minute prayers for anxiety and what you're carrying")],
 "olderKids":[dict(site="fablepixels",path="/stories.html",label="Bible stories an older child can play through while you feed the baby")],
 "gettingReady":[dict(site="dlc",path="/pray/for/a-new-baby", path_es="/es/oracion/recien-nacido/",label="A prayer to welcome your baby"),dict(site="dlc",path="/about/baptism",label="Thinking about baptism? What it is, in plain words")],
}

SEO = {
 "feeding":("Newborn Feeding: How Often, How Much, and What's Normal","How often newborns eat, signs feeding is going well, latch help, and when to call the pediatrician. Plain answers from CDC and AAP guidance."),
 "sleep":("Newborn Sleep and Safe Sleep, 0 to 2 Months","How much newborns sleep, why they wake so often, and the safe sleep basics every parent needs, based on AAP and CDC guidance."),
 "recovery":("Postpartum Recovery: Your Body After Birth","Bleeding, soreness, and healing after vaginal or cesarean birth, plus the urgent warning signs to never ignore."),
 "gettingReady":("What You Actually Need Before Baby Arrives","The short list: a safe sleep space, a properly installed car seat, and less than the registry lists suggest."),
 "isThisNormal":("Is This Normal? Newborn Spit-Up, Jaundice, and Odd Things","Most newborn quirks are normal. What's usually fine, what to watch, and when to call your pediatrician."),
 "mentalHealth02":("Postpartum Depression, Anxiety, and Scary Thoughts","Baby blues, postpartum depression and anxiety, intrusive thoughts, and where to get help any hour. Free, plain, and kind."),
 "findingYourPeople":("Postpartum Loneliness: How to Find Your Mom Friends","Why new motherhood feels so lonely, and small, real ways to find your people, in person and online."),
 "yourIdentity":("Matrescence: When You Don't Feel Like Yourself After Baby","Loving your baby and missing your old life at the same time. The name for it, and how it eases."),
 "moneyLoad":("The Mental Load and Money After Baby: Help You May Qualify For","The invisible work mothers carry, how to share it, and benefits like WIC, Medicaid, and SNAP that many families miss."),
 "bodyLongArc":("Postpartum Body Months Later: Pelvic Floor, Diastasis, Hair Loss","Leaking, painful sex, ab separation, hair loss, and fatigue months after birth. What's common, what's treatable."),
 "yourPartner":("Relationship Strain After Baby: How Couples Come Through","Why most couples struggle after a baby, the small habits that protect you, and when conflict becomes something more."),
 "olderKids":("Second Baby: Helping Your Older Child Adjust (and Your Guilt)","Regression, jealousy, and mom guilt with a new sibling. What's normal and what helps everyone land."),
 "sleep24":("The 4-Month Sleep Regression: Sleep at 2 to 4 Months","Why sleep often gets harder around 4 months, what longer stretches look like, and safe sleep as babies start to roll."),
 "solids":("Starting Solid Foods: Signs Baby Is Ready and First Foods","When to start solids, readiness signs, introducing peanut and egg early, and choking safety, from AAP guidance."),
 "backToWork":("Going Back to Work After Baby: Pumping Rights and Childcare","Your federal right to pump at work, how to prepare, building a milk stash, and finding childcare."),
 "movingAround":("Crawling and Babyproofing: 6 to 9 Months","The wide normal for crawling and moving, how to babyproof in stages, and when to check with your doctor."),
 "wondering":("Worried About Your Baby's Development? Where to Start","Milestones are a range. When to ask, how free early intervention works in every state, and why asking early helps."),
 "almostOne":("Almost One: 12-Month Milestones and the One-Year Checkup","First words and steps, the 12-month checkup, and switching to whole milk."),
}

def load():
    d = json.load(open(os.path.join(HERE, "old.json")))
    T = copy.deepcopy(d["TOPICS"])
    lib = " Ask for it free at Flagstaff City-Coconino County Public Library"
    for k, t in T.items():
        for o in t["outlinks"]:
            o["source"] = o["source"].replace(lib, " Free to borrow at most public libraries")
        for f in ("safety","safetyTop"):
            if t.get(f): t[f] = t[f].replace(" at 833-852-6262", " at 1-833-852-6262 (call or text)").replace("(call or text) (free, day or night)", "(call or text, free, day or night)")
        if t.get("next"):
            t["next"]["note"] = t["next"]["note"].replace("the local listings here", "the help-near-you links").replace("The local listings here", "The help-near-you links").replace("the listings here", "the help-near-you links").replace("The listings here", "The help-near-you links")

    # How are you doing: crisis line is now national
    T["mentalHealth02"]["safety"] = T["mentalHealth02"]["safety"].replace(", or call the Flagstaff Guidance Center crisis line at 877-756-4090,", ",")
    T["mentalHealth02"]["outlinks"][6]["source"] = "Karen Kleiman and Molly McIntyre. Free to borrow at most public libraries"

    # Finding your people: national
    fp = T["findingYourPeople"]
    fp["know"][4] = dict(h="Your town has more doors than it looks", b="Public libraries run free baby lap-time and storytime. Many churches host MomCo groups (once called MOPS) with childcare. Home-visiting programs like Parents as Teachers and Healthy Families gather mothers in your exact season. Ask your library, or call 211, to find what meets near you.")
    fp["outlinks"] = [
      dict(title="Free online support groups, led by trained facilitators", source="Postpartum Support International", url="https://postpartum.net/get-help/"),
      dict(title="Peanut: an app for meeting other moms nearby (free)", source="Peanut", url="https://www.peanut-app.io/"),
      dict(title="Find a MomCo group near you (faith-based, all mothers welcome)", source="MomCo", url="https://www.themom.co/"),
    ]
    fp["safety"] = fp["safety"].replace(" The how-are-you-doing page has the local mental-health listings too.", " The How are you doing? page has more.")

    # Money and the mental load: national
    m = T["moneyLoad"]
    m["know"][1] = dict(h="You may qualify for more than you think", b="WIC, Medicaid, CHIP, and SNAP are not only for families in crisis. Many working families qualify and never apply. Most states let you apply for several at once online, and one call to 211 can tell you what fits your household.")
    m["know"][2] = dict(h="WIC is built for exactly this season", b="WIC supports pregnant, breastfeeding, and postpartum mothers, and children under five, with food, formula, breastfeeding help, and referrals. Eligibility is based on income, and if you get Medicaid or SNAP you may already qualify. Many offices can do appointments by phone.")
    m["know"][5] = dict(h="You do not have to figure out the maze alone", b="The benefit system is genuinely confusing. 211 and your county human services office exist to walk you through it. You can bring your questions messy and half-formed. That is what they are there for.")
    m["knowSource"] = "USDA, Medicaid.gov, and 211"
    m["outlinks"] = [
      dict(title="Find government benefits you may qualify for", source="USA.gov", url="https://www.usa.gov/benefits"),
      dict(title="Free help finding local programs by ZIP code (dial 2-1-1)", source="211", url="https://www.211.org/"),
      dict(title="How to apply for WIC", source="USDA Food and Nutrition Service", url="https://www.fns.usda.gov/wic/applicant-participant"),
      dict(title="Fair Play: making the invisible mental load visible and shared", source="Eve Rodsky. Free to borrow at most public libraries", url="https://www.goodreads.com/book/show/52530690"),
    ]
    m["safety"] = m["safety"].replace("call 211, or reach the Flagstaff Family Food Center in the listings below, and ask about WIC and emergency food", "call 211 and ask for the nearest food bank, and about WIC and emergency food").replace("Hotline at 833-852-6262, or 988", "Hotline at 1-833-852-6262, or call or text 988")

    # Wondering: national early intervention
    w = T["wondering"]
    w["know"][1] = dict(h="You do not need a diagnosis to get help", b="Every state has a free early intervention program for babies and toddlers from birth up to age 3. You can contact it yourself if you have a concern, before any diagnosis and without a doctor's referral. The evaluation is free. A question is reason enough to call. From age 3, your public school district does the evaluating.")
    w["outlinks"][3] = dict(title="Find your state's early intervention program", source="Early Childhood Technical Assistance Center (U.S. Department of Education)", url="https://ectacenter.org/contact/ptccoord.asp")
    w["safety"] = w["safety"].replace("You can also call Arizona Early Intervention directly with any concern.", "You can also call your state's early intervention program directly with any concern.")
    w["next"]["note"] = "If you are ready for a next step, the help-near-you links include your state's free early intervention program and parent-to-parent support from families who have been where you are. And if you just need a minute to sit with this, that is alright too."
    w["kicker"] = "Any age"
    w["know"][0] = dict(h="Milestones are a range, not a finish line", b="Every baby gets there on their own timeline. The CDC's checklists now show the age by which most children (about 3 in 4) reach each milestone, so a baby who is a little later than a friend's baby is often doing just fine. Checklists are a way to start a conversation with your child's doctor, more compass than scorecard. Watch the whole picture over time, more than any one box on one day.")
    sol = T["solids"]["know"][0]
    sol["b"] = sol["b"].replace("Starting much before 4 months is too early.", "Starting before 4 months is too early.")
    # Search keywords from the original app
    for row in d["TOPIC_SEARCH"]:
        T[row["key"]]["kw"] = row["kw"]

    FIX = {
      "https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/Returning-to-Work.aspx": "https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/Expressing-Breastmilk-on-the-Job.aspx",
      "https://www.momandmind.com/": "https://wellmindperinatal.com/momandmindpodcast/",
      "https://www.fns.usda.gov/wic/applicant-participant": "https://www.fna.usda.gov/wic/eligibility",
    }
    for t in T.values():
        for o in t["outlinks"]:
            o["url"] = FIX.get(o["url"], o["url"])
            if "Returning-to-Work" in o["url"] or "Expressing-Breastmilk" in o["url"]: o["title"] = "Pumping and breastfeeding after you go back to work"
            if o["source"] == "USDA Food and Nutrition Service": o["source"] = "USDA"
    out = {}
    for k, t in T.items():
        slug = SLUG[k]
        t["slug"] = slug
        t["key"] = k
        t["group"] = "for-you" if k in FOR_YOU else "baby"
        if k == "wondering": t["group"] = "baby"
        t["short"] = SHORT[k]
        v = VERSE[k]; v["label"] = t["verse"]["label"]; t["verse"] = v
        t["help"] = HELP[k]
        t["bridges"] = BRIDGES.get(k, [])
        if k in STATE_NOTE: t["state_note"] = STATE_NOTE[k]
        t["seo_title"], t["desc"] = SEO[k]
        # next paths -> slugs
        if t.get("next"):
            paths = []
            for p in t["next"]["paths"]:
                g = p["go"]
                if g == "support": tgt = "support"
                elif g.startswith("dir:"): tgt = "find-help"
                else: tgt = SLUG[g]
                paths.append((p["label"], tgt))
            t["next"]["paths"] = paths
        out[slug] = t
    return out, d
