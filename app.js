const RESUME="https://drive.google.com/file/d/1VrRqFKc6IPqCook7ONCt2nzTI61pbtyh/view?usp=sharing";
const EMAIL="devanshi9193@gmail.com";

/* Project thumbnails (from the previous portfolio) */
const THUMB_JASPER_COLIN="assets/images/jasper-colin-hero.jpg";
const THUMB_RUNWAY="assets/images/thumb-runway.jpg?v=2";
const THUMB_TOP_BRASS="assets/images/thumb-top-brass.jpg?v=2";
const THUMB_USER_TESTING="assets/images/thumb-user-testing.jpg";
const THUMB_SYNDICATE_RESEARCH="assets/images/syndicate-hero.webp";
const THUMB_RAAHI="assets/images/raahi-hero.webp";
const THUMB_AWB="assets/images/thumb-awb.jpg";
/* Hero: Devanshi's cartoon, standing in a tall photo frame. She leans toward the cursor; clicking the photo takes a picture and she changes pose. */
const ME=`<div class="me" data-p="shy" role="img" aria-label="A cartoon of Devanshi, standing and smiling">
<span class="me-shadow" aria-hidden="true"></span>
<div class="me-pose">${["shy","peace","think","tada"].map(p=>`<img class="me-fig me-${p}" src="assets/images/me/me-${p}.webp" alt="" draggable="false">`).join("")}</div>
<span class="me-cheese" aria-hidden="true">say cheese!</span>
<span class="me-spk k1" aria-hidden="true">${'<svg viewBox="0 0 40 40"><path d="M20 34 C6 24 4 16 8 11 C12 6 18 8 20 13 C22 8 28 6 32 11 C36 16 34 24 20 34Z" fill="#AFC5E4" stroke="#26334D" stroke-width="2" stroke-linejoin="round"/></svg>'}</span>
<span class="me-spk k2" aria-hidden="true">${'<svg viewBox="0 0 40 40"><path d="M20 34 C6 24 4 16 8 11 C12 6 18 8 20 13 C22 8 28 6 32 11 C36 16 34 24 20 34Z" fill="#FBE6B0" stroke="#26334D" stroke-width="2" stroke-linejoin="round"/></svg>'}</span>
<span class="me-spk k3" aria-hidden="true">${'<svg viewBox="0 0 40 40"><path d="M20 34 C6 24 4 16 8 11 C12 6 18 8 20 13 C22 8 28 6 32 11 C36 16 34 24 20 34Z" fill="#AFC5E4" stroke="#26334D" stroke-width="2" stroke-linejoin="round"/></svg>'}</span>
<span class="me-flash" aria-hidden="true"></span>
</div>`;
const PROJECTS=[
 {img:THUMB_JASPER_COLIN,card:"assets/images/cards/jasper-colin.jpg",name:"Jasper Colin",line:"Two live brand sites for a research group.",kind:"web",bg:"#ece8f6",ac:"#d6402f",live:true,url:"https://jaspercolin.com/"},
 {img:THUMB_RUNWAY,card:"assets/images/cards/runway.jpg",name:"Runway",line:"Research synthesis to final UI.",kind:"web",bg:"#e4ebe0",ac:"#7f9b7a",live:true,url:"https://www.figma.com/proto/shbnTI7CjzTks3PYA5WuaC/Case-Study?node-id=18-26103&viewport=-30%2C265%2C0.26&t=p9tf1Bqnwc6Unyb0-1&scaling=scale-down-width&content-scaling=fixed&page-id=17%3A423",featured:true},
 {img:THUMB_TOP_BRASS,card:"assets/images/cards/signal-intelligence.jpg",name:"Signal Intelligence",line:"A clear, confident product experience.",kind:"mobile",bg:"#f3e9dc",ac:"#c99b6d",url:"https://www.figma.com/proto/shbnTI7CjzTks3PYA5WuaC/Case-Study---Top-Brass?node-id=8-1038&viewport=275%2C283%2C0.04&t=R0ETUvIOAq97g7IW-1&scaling=min-zoom&content-scaling=fixed&page-id=8%3A178",featured:true},
 {img:THUMB_USER_TESTING,card:"assets/images/cards/user-testing.jpg",name:"User Testing",line:"Every kind of usability test, one calm flow.",kind:"dash",bg:"#ece6fb",ac:"#6c47e8"},
 {img:THUMB_SYNDICATE_RESEARCH,card:"assets/images/cards/syndicate-research.jpg",name:"Syndicate Research",line:"Dense research data, made readable.",kind:"dash",bg:"#ece8f6",ac:"#8f80c9",url:"https://www.figma.com/proto/KfNsoV9MnCYPkGO8w3L33U/Veritas-Research?node-id=877-200656&viewport=660%2C426%2C0.04&t=I2jSdbvsvdfr9XOs-1&scaling=scale-down-width&content-scaling=fixed&page-id=618%3A88314",featured:true},
 {img:THUMB_RAAHI,card:"assets/images/cards/navstar.jpg",name:"Raahi",line:"An AI travel planner without the tab chaos.",kind:"mobile",bg:"#e3eef2",ac:"#6f9db0",url:"https://www.figma.com/proto/ZFHkIu2gDVVyH2KSpL3Mvg/navstar--AI-travel-application?node-id=420-30775&viewport=304%2C472%2C0.15&t=NGlJmzCJWhhzdw1T-1&scaling=scale-down-width&content-scaling=fixed&page-id=264%3A155"},
 {img:THUMB_AWB,card:"assets/images/cards/awb.jpg",name:"Approval Workflow Builder",line:"Complex approvals, set up in five calm steps.",kind:"flow",bg:"#e6ecf8",ac:"#4F75E8"},
 {img:"assets/images/flightmate-hero.jpg?v=2",name:"Flightmate",line:"Share the ride home with people from your flight.",kind:"mobile",bg:"#e7ecf1",ac:"#0B5470"}
];
/* Case study mockup images for the rotating cards (6 slots). */
/* Rotating mockups (built from Devanshi's Figma screens): Raahi, Runway, Syndicate Research, Top Brass, Approval Workflow Builder */
/* Skills and tools section: [name, area]. Areas are the filter buttons. */
const SKILL_AREAS={product:"Product",research:"Research &amp; Architecture",interaction:"Interaction &amp; Systems",collab:"Collaboration &amp; Delivery",tools:"Tools &amp; AI-assisted Workflows"};
const SKILLS=[
 ...["Product Thinking","Systems Thinking","AI Product Design","Concept to Release","Post-Release Effectiveness Measurement"].map(n=>[n,"product"]),
 ...["UX Research","Human-Centered Design (HCD)","Design Thinking","User Interviews (IDIs)","Questionnaires &amp; Surveys (CATI)","Usability Testing","Qualitative &amp; Quantitative Analysis","Insight Synthesis","Competitive Analysis","UX Audits","Information Architecture","Journey Mapping","User Flows","UX Flows"].map(n=>[n,"research"]),
 ...["Interaction Design","Visual Interface Design","Wireframing","Interactive Prototyping","Design Systems","Reusable UI Components","UI Consistency","Responsive Design","Mobile Product Design","Accessibility (WCAG)","Inclusive Design"].map(n=>[n,"interaction"]),
 ...["Design Critique","Stakeholder Alignment","Cross-functional Collaboration","User Acceptance Testing (UAT)","Design QA"].map(n=>[n,"collab"]),
 ...["Figma","FigJam","Figma Make","Adobe Creative Suite","Adobe Photoshop","Adobe After Effects","Jira","Notion","ChatGPT","Claude","Claude Code","Gemini","Miro","AI-Assisted Design","Generative AI","Prompt Engineering"].map(n=>[n,"tools"])];
const POSTS=[
 {slug:"job-hunt-tracking",t:"The Job Hunt Has a Tracking Problem",cat:"Concept",d:"A smarter job hunt space to track applications, recruiter outreach, and follow-ups in one place.",tint:"#e4ebe0",body:[
  ["h","The problem"],
  ["p","This is a problem I personally experienced while being on a job hunt."],
  ["p","As I started applying to more and more opportunities, I noticed that the challenge wasn't just finding jobs or applying to them — it was keeping track of everything that happened afterwards."],
  ["p","Some applications went through LinkedIn or company career pages, while others happened through cold emails to recruiters and hiring managers. After a while, I found myself struggling to remember which companies I had contacted, which role I had applied for, who I had emailed, whether they had replied, and when I should follow up."],
  ["p","Like many job seekers, I ended up relying on spreadsheets, emails, and my own memory. But as the number of applications increased, this became difficult to manage and easy to lose track of."],
  ["p","That made me think:"],
  ["q","What if the job search itself could be tracked automatically?"],
  ["h","The solution"],
  ["p","I explored the idea of a job-hunt assistant that connects the entire application journey in one place."],
  ["p","Instead of manually entering every application, the product could connect with Gmail and recognize job-related emails — identifying the company, role, recruiter, and date automatically. Applications from job portals or company websites could also be added to the tracker."],
  ["p","The product could then help users:"],
  ["ul",["Track applications and cold outreach in one place","Detect duplicate applications or emails","Automatically identify recruiter responses","Move applications through stages such as Applied → Replied → Interview → Offer","Remind users when it's time to follow up","Draft personalised follow-up emails for approval","Show insights into which job-search methods are generating more responses"]],
  ["p","The idea isn't just to build another job tracker. It's about reducing the mental effort of managing a job search, so people can spend more time finding the right opportunities and less time remembering what they already did."]]},
 {slug:"blinkit-room",t:"What if Blinkit had a room for roommates?",cat:"Redesign",d:"A shared Blinkit space where flatmates can shop together and split the bill automatically.",tint:"#f3e9dc",body:[
  ["h","The problem"],
  ["p","Living with flatmates often means shared grocery orders, but the process isn't really shared."],
  ["p","Someone asks on WhatsApp, “Anyone wants anything from Blinkit?” Everyone replies at different times, one person places the order, and then comes the difficult part - figuring out who owes what."],
  ["p","The grocery order might take five minutes, but tracking everyone's items and settling the bill later can turn into another task altogether."],
  ["h","The solution"],
  ["p","What if Blinkit had a shared Room for people living together?"],
  ["p","A user could create a room for their flat, invite their flatmates, and start a shared order directly from the Blinkit homepage. Everyone could add their own items to the group bag, see what others are ordering, or simply respond with “I'm good.”"],
  ["p","Once the order is ready, Blinkit could automatically calculate each person's share based on the items they added. Instead of one person paying the entire bill and settling it later through Splitwise, everyone pays their own share at checkout."],
  ["q","One room. One order. One less thing to split later."]]},
 {slug:"good-vs-addictive-ux",t:"When Does Good UX Become Addictive UX?",cat:"Essay",d:"Exploring the fine line between creating helpful experiences and designing for addiction, engagement, and attention.",tint:"#ece8f6",body:[
  ["lead","Good UX is designed to help. Addictive UX is designed to keep you coming back. But where do we draw the line?"],
  ["p","Engagement is often treated as the definition of a successful product, but that's worth questioning: what are we actually designing for? More clicks, longer sessions, and frequent returns can look like signs of great UX, but engagement alone doesn't mean an experience is good for the user."],
  ["p","Good UX should make things easier, clearer, more accessible, and more meaningful. It should help users accomplish what they came to do while giving them a sense of control."],
  ["p","Addictive UX takes a different approach: it uses psychological triggers like endless scrolling, notifications, social validation, streaks, and FOMO to keep people coming back."],
  ["p","The line isn't always obvious. The same design pattern can build a healthy habit, or turn into something that keeps users engaged longer than they intended."],
  ["q","I don't think good UX should avoid engagement. I think it should earn it."],
  ["p","As designers, we have the ability to influence behavior through the experiences we create. That makes me believe we should look beyond “How do we make users stay?” and ask “Why should users want to stay?”"],
  ["p","If someone returns to a product because it genuinely helps them, solves a problem, or brings value to their life, that's meaningful engagement."],
  ["p","But if they return because they're afraid of missing something, breaking a streak, or simply because the product has been designed to capture their attention, I think it's worth questioning."],
  ["p","For me, good UX isn't about holding someone's attention for as long as possible. It's about respecting their attention while making every interaction worth it."],
  ["q","Engagement is a metric. Trust is a relationship. Good UX should protect both."]]},
 {slug:"feature-trap",t:"The Feature Trap",cat:"Essay",d:"More features don't always create more value. Sometimes, the best product experience comes from knowing what not to add.",tint:"#e3eef2",body:[
  ["h","When more becomes too much"],
  ["p","When a product starts growing, there's always something new to add. A user asks for something. A competitor launches something. A new trend appears. The team discovers another opportunity."],
  ["p","So we add. And then we add again. Eventually, a product can become a collection of features rather than a clear solution to a problem."],
  ["p","Think about a travel app. It might begin with a simple purpose: find places, plan a trip, build an itinerary. Then come AI recommendations, social sharing, saved posts, travel deals, weather alerts, currency conversion, packing lists, loyalty points, and more."],
  ["p","Individually, these features might be useful. But together, they can make the original task harder. The product can do more, while the user becomes less certain about what to do next."],
  ["p","That's the hidden cost of features. A feature isn't just another button. It introduces more choices, more states, more edge cases, and more cognitive load."],
  ["p","So before asking \"What should we add?\", I think we should ask: \"What problem are we actually solving?\" And then: \"Does solving it make the core experience better?\""],
  ["p","Not every user request needs to become a feature. Not every competitor feature needs to be copied. And not every good idea needs to make it into the product. Sometimes, the most useful answer is simply no."],
  ["h","The value of less"],
  ["p","Good product design isn't about giving users everything. It's about giving them what they need without making them work to find it."],
  ["p","There is a certain confidence in a product that knows what it doesn't need."],
  ["ul",["Removing an unnecessary step.","Simplifying a navigation.","Hiding an option until it's relevant.","Getting rid of a feature that creates more confusion than value."]],
  ["p","These decisions might not look impressive on a feature list, but they can make a much bigger difference to the actual experience."],
  ["q","Simplicity isn't the absence of functionality. It's the presence of clarity."],
  ["p","For me, the real measure of a feature isn't whether we can build it. It's whether the experience is better because it exists."],
  ["p","A product doesn't become more valuable simply because it can do more. It becomes more valuable when it helps users do what matters with less friction, less confusion, and more confidence."],
  ["p","As designers, we're often encouraged to think about what's next. But I think we should also be willing to look at what's already there and ask: Does this still need to exist?"],
  ["p","Sometimes, the best feature is the one we choose not to add. And sometimes, the best design decision is knowing what to leave out."]]}
];
const POSTMAP=Object.fromEntries(POSTS.map(p=>[p.slug,p]));
/* Testimonials: placeholders until the real quotes arrive. Edit name, role and quote. */
const TESTIMONIALS=[
 {name:"Paras Rawat",role:"Group Principal, Product Design · managed Devanshi",quote:"I would hire her again onto any team I run. When a brief changed midway, she simply adjusted and kept going, and if she needed a new skill, she learned it and came back with the work done.",initials:"PR",tint:"#D5EBF7"},
 {name:"Neel Suman Raj",role:"Lead Product Designer · mentor",quote:"On a research product with multiple personas and portals, she was open to feedback, picked things up quickly and grew more confident every month. Thoughtful, detail-minded and easy to collaborate with.",initials:"NR",tint:"#ece8f6"},
 {name:"Ayush Jaiswal",role:"Product Owner · same team",quote:"What stood out was her curiosity and commitment. She asks the right questions, takes feedback well and works to get better every day. Any team would be fortunate to have her.",initials:"AJ",tint:"#e3eef2"},
 {name:"Navin Sah",role:"Senior Product Designer, Jasper Colin",quote:"Her research background gives her an analytical edge in UX. On a complex research platform, she kept turning intricate workflows into intuitive designs.",initials:"NS",tint:"#f3e9dc"},
 {name:"Suraj Rawat",role:"Product Designer · same team",quote:"Creative, dedicated and always positive. Running a workshop together was a highlight; she brings meaningful ideas and a user-first approach to every project.",initials:"SR",tint:"#e4ebe0"},
 {name:"Pradyume Kumar",role:"Assistant Project Manager, Jasper Colin · managed Devanshi",quote:"Hard-working and really creative, and always on the lookout to help someone.",initials:"PK",tint:"#f4e4e0"}
];
const STEPS=[["Discover","Understand people, context and the real problem."],["Define","Shape priorities, flows and structure."],["Design","Wireframes, UI and systems that feel clear."],["Test & refine","Validate, iterate, hand off with care."]];
const WORDS=["RESEARCH","EMPATHY","DEFINE","SKETCH","WIREFRAME","PROTOTYPE","TEST","ITERATE","SIMPLIFY","DESIGN","LEARN","BUILD","THINK","LISTEN","REFINE","SHIP"];
/* Sketchbook: placeholder doodles; set img to a scan of each drawing to replace them. */
/* Real images (embedded) */
const IMG_PORTRAIT="assets/images/portrait.jpg";
const IMG_AVATAR="assets/images/avatar.jpg";
const IMG_DRAW1="assets/images/drawing-1.jpg";
const IMG_DRAW2="assets/images/drawing-2.jpg";
const IMG_DRAW3="assets/images/drawing-3.jpg";
const IMG_DRAW4="assets/images/drawing-4.jpg";
const IMG_DRAW5="assets/images/drawing-5.jpg";
const IMG_DRAW6="assets/images/drawing-6.jpg";
const IMG_DRAW7="assets/images/drawing-7.jpg";
const IMG_DRAW8="assets/images/drawing-8.jpg";
/* Sketchbook wall: a wire grid with paintings, polaroids, quotes and charms pinned to it.
   t: d = painting, p = polaroid (img:"" shows an empty "Your photo" slot), q = quote card, c = charm, claw = hair clip.
   x/y/w = desktop position and width in % of the wall, r = tilt. m = [x,y,w] on phones, or null to hide it there. */
const WALL=[
 {t:"claw",x:84,y:-5.85,w:10,r:-14,m:[68,-2.24,22]},
 {t:"c",c:"star",x:3,y:2.25,w:6,r:5,m:[58,28.93,11]},
 {t:"d",img:IMG_DRAW2,x:11,y:9,w:10,r:-9,m:[74,27.07,22]},
 {t:"q",q:1,x:24,y:3.6,w:13,r:7,m:[10,23.33,40]},
 {t:"d",img:IMG_DRAW1,x:54,y:2.7,w:13,r:10,m:[4,2.8,44]},
 {t:"c",c:"heart",x:70,y:2.25,w:5.5,r:-4,m:null},
 {t:"d",img:IMG_DRAW3,x:77,y:10.8,w:9.5,r:-8,m:[9,70,26]},
 {t:"d",img:IMG_DRAW4,x:16,y:40.5,w:14,r:6,m:[50,45.73,42]},
 {t:"q",q:2,x:33,y:50.4,w:12,r:-7,m:[5,46.67,40]},
 {t:"d",img:IMG_DRAW5,x:62,y:36,w:14,r:-5,m:[40,68.13,40]},
 {t:"c",c:"tag",x:80,y:43.2,w:8,r:4,m:[84,67.2,13]},
 {t:"c",c:"cloud",x:91,y:36,w:5.5,r:-3,m:null},
 /* her flower, cartoon and power-line paintings, fitted into the gaps along the bottom (wall is 1 row taller for them) */
 {t:"d",img:IMG_DRAW6,x:18,y:67,w:11,r:-6,m:[3,85.5,21]},
 {t:"d",img:IMG_DRAW8,x:47.5,y:74,w:8.8,r:6,m:[70,85,20]},
 {t:"d",img:IMG_DRAW7,x:61,y:68,w:17,r:-3,m:[27,87.5,38]}
];
const QUOTES={
 1:`<span class="gw-q-a">an eye for</span><span class="gw-q-b">detail.</span><span class="gw-q-a">a mind for</span><span class="gw-q-b">people.</span><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 L23 16 L36 20 L23 24 L20 37 L17 24 L4 20 L17 16Z"/></svg>`,
 2:`<span class="gw-q-a">make it</span><span class="gw-q-b">simple.</span><span class="gw-q-a">make it</span><span class="gw-q-b">kind.</span>`
};
const PINS=["#AFC5E4","#FBE6B0","#F3C9D3","#FFFDF8"];
const PIN=c=>`<span class="gw-pin" aria-hidden="true"><svg viewBox="0 0 14 34"><rect x="1" y="1" width="12" height="32" rx="3" fill="${c}" stroke="#26334D" stroke-width="1.6"/><path d="M7 3v28" stroke="#26334D" stroke-width="1.1"/><circle cx="7" cy="13" r="2" fill="#fff" stroke="#26334D" stroke-width="1.1"/></svg></span>`;
const CHARMS={
 star:`<svg viewBox="0 0 60 170"><circle cx="30" cy="11" r="8" fill="none" stroke="#26334D" stroke-width="2.6"/><rect x="25" y="18" width="10" height="20" rx="5" fill="#E1EAF6" stroke="#26334D" stroke-width="1.8"/><path d="M30 38 V100" stroke="#26334D" stroke-width="1.6"/><circle cx="30" cy="50" r="5" fill="#F3C9D3" stroke="#26334D" stroke-width="1.6"/><circle cx="30" cy="63" r="6" fill="#fff" stroke="#26334D" stroke-width="1.6"/><circle cx="30" cy="76" r="5" fill="#AFC5E4" stroke="#26334D" stroke-width="1.6"/><circle cx="30" cy="89" r="4" fill="#fff" stroke="#26334D" stroke-width="1.6"/><path d="M30 99 L37.6 118 L58 119.5 L42.3 132.5 L47.6 152.5 L30 141.3 L12.4 152.5 L17.7 132.5 L2 119.5 L22.4 118Z" fill="#FBE6B0" stroke="#26334D" stroke-width="2" stroke-linejoin="round"/><circle cx="25" cy="127" r="1.8" fill="#26334D"/><circle cx="35" cy="127" r="1.8" fill="#26334D"/><path d="M26 133 Q30 137 34 133" fill="none" stroke="#26334D" stroke-width="1.6" stroke-linecap="round"/></svg>`,
 heart:`<svg viewBox="0 0 60 170"><circle cx="30" cy="11" r="8" fill="none" stroke="#26334D" stroke-width="2.6"/><rect x="25" y="18" width="10" height="20" rx="5" fill="#E1EAF6" stroke="#26334D" stroke-width="1.8"/><path d="M30 38 V100" stroke="#26334D" stroke-width="1.6"/><circle cx="30" cy="50" r="5" fill="#fff" stroke="#26334D" stroke-width="1.6"/><circle cx="30" cy="62" r="5" fill="#fff" stroke="#26334D" stroke-width="1.6"/><circle cx="30" cy="74" r="5" fill="#fff" stroke="#26334D" stroke-width="1.6"/><path d="M22 92 L30 98 L38 92 L38 104 L30 98 L22 104Z" fill="#F3C9D3" stroke="#26334D" stroke-width="1.6" stroke-linejoin="round"/><path d="M30 156 C8 140 4 126 10 117 C16 108 26 110 30 119 C34 110 44 108 50 117 C56 126 52 140 30 156Z" fill="#AFC5E4" stroke="#26334D" stroke-width="2" stroke-linejoin="round"/><path d="M15 122 C16 118 19 116 22 117" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
 cloud:`<svg viewBox="0 0 60 150"><circle cx="30" cy="11" r="8" fill="none" stroke="#26334D" stroke-width="2.6"/><rect x="25" y="18" width="10" height="20" rx="5" fill="#E1EAF6" stroke="#26334D" stroke-width="1.8"/><path d="M30 38 V100" stroke="#26334D" stroke-width="1.6"/><circle cx="30" cy="50" r="5" fill="#FBE6B0" stroke="#26334D" stroke-width="1.6"/><circle cx="30" cy="63" r="5" fill="#fff" stroke="#26334D" stroke-width="1.6"/><path d="M14 132 C5 132 4 119 13 117 C12 106 26 102 31 110 C36 101 51 105 49 117 C58 118 57 132 47 132Z" fill="#fff" stroke="#26334D" stroke-width="2" stroke-linejoin="round"/><circle cx="25" cy="123" r="1.6" fill="#26334D"/><circle cx="35" cy="123" r="1.6" fill="#26334D"/><path d="M27 127 Q30 130 33 127" fill="none" stroke="#26334D" stroke-width="1.5" stroke-linecap="round"/></svg>`,
 tag:`<svg viewBox="0 0 80 190"><circle cx="40" cy="11" r="8" fill="none" stroke="#26334D" stroke-width="2.6"/><rect x="31" y="18" width="18" height="50" rx="4" fill="#4A6FA5" stroke="#26334D" stroke-width="1.8"/><path d="M35 24 V62 M45 24 V62" stroke="#AFC5E4" stroke-width="1.2" stroke-dasharray="3 3"/><rect x="6" y="62" width="68" height="122" rx="14" fill="#26334D" stroke="#26334D" stroke-width="2"/><rect x="14" y="72" width="52" height="42" rx="7" fill="#E1EAF6"/><text x="40" y="99" text-anchor="middle" font-family="Caveat, cursive" font-size="17" fill="#26334D">devanshi</text><path d="M40 128 L43 142 L56 146 L43 150 L40 164 L37 150 L24 146 L37 142Z" fill="#FBE6B0"/></svg>`
};
const CLAW=`<svg viewBox="0 0 100 70" aria-hidden="true"><g fill="none" stroke-linecap="round">${[14,26,38,50,62,74,86].map((x,i)=>`<path d="M${x} 30 C${x-4} 42 ${x-2} 54 ${x+3} 64" stroke="#26334D" stroke-width="9"/><path d="M${x} 30 C${x-4} 42 ${x-2} 54 ${x+3} 64" stroke="#8FB0DE" stroke-width="5.4"/>`).join("")}</g><path d="M10 34 C14 8 86 8 90 34" fill="none" stroke="#26334D" stroke-width="12" stroke-linecap="round"/><path d="M10 34 C14 8 86 8 90 34" fill="none" stroke="#7FA3D8" stroke-width="8" stroke-linecap="round"/><rect x="6" y="26" width="88" height="12" rx="6" fill="#AFC5E4" stroke="#26334D" stroke-width="2"/><path d="M24 15 C34 10 46 9 56 10" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/></svg>`;

function art(p){
  const a=p.ac, ink="#2b2c27"; let ui="";
  if(p.kind==="mobile"){
    const phone=(x,y,r,inner)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect width="170" height="340" rx="28" fill="#fff" stroke="#e3e1d9"/><rect x="62" y="12" width="46" height="8" rx="4" fill="#ecebe5"/>${inner}</g>`;
    ui=phone(160,50,-5,`<rect x="16" y="40" width="138" height="86" rx="14" fill="${a}" opacity=".85"/><rect x="16" y="140" width="90" height="10" rx="5" fill="${ink}" opacity=".8"/><rect x="16" y="158" width="120" height="8" rx="4" fill="${ink}" opacity=".25"/><rect x="16" y="184" width="138" height="48" rx="12" fill="#f2f1ec"/><rect x="16" y="240" width="138" height="48" rx="12" fill="#f2f1ec"/>`)+
       phone(320,70,5,`<circle cx="85" cy="100" r="44" fill="none" stroke="#efeee8" stroke-width="12"/><circle cx="85" cy="100" r="44" fill="none" stroke="${a}" stroke-width="12" stroke-dasharray="190 300" stroke-linecap="round"/><rect x="24" y="170" width="122" height="10" rx="5" fill="${ink}" opacity=".8"/><rect x="24" y="188" width="80" height="8" rx="4" fill="${ink}" opacity=".25"/><rect x="24" y="270" width="122" height="36" rx="18" fill="${ink}"/>`);
  }else if(p.kind==="flow"){
    const lvl=(y,t,who,c)=>`<rect x="252" y="${y}" width="190" height="64" rx="12" fill="#fff" stroke="#e3e1d9"/><rect x="266" y="${y+14}" width="74" height="9" rx="4.5" fill="${ink}" opacity=".75"/><rect x="266" y="${y+32}" width="${who}" height="18" rx="9" fill="${c}" opacity=".9"/><rect x="${266+who+8}" y="${y+32}" width="60" height="18" rx="9" fill="#f2f1ec"/>`;
    ui=`<rect x="60" y="40" width="520" height="340" rx="20" fill="#fff" stroke="#e3e1d9"/><rect x="61" y="41" width="150" height="338" rx="19" fill="#f7f6f2"/>${["Basics","Purpose","Roles","Rules","Review"].map((t,i)=>`<circle cx="86" cy="${80+i*36}" r="9" fill="${i<3?a:'#fff'}" stroke="${i<3?a:'#cfcdc4'}"/><rect x="104" y="${76+i*36}" width="${i===3?78:58}" height="8" rx="4" fill="${ink}" opacity="${i===3?.8:.25}"/>`).join("")}<rect x="232" y="62" width="150" height="12" rx="6" fill="${ink}" opacity=".85"/><rect x="232" y="82" width="210" height="8" rx="4" fill="${ink}" opacity=".22"/>${lvl(110,"L1",50,a)}<path d="M347 176 v18" stroke="#cfcdc4" stroke-width="2" stroke-dasharray="3 4"/>${lvl(196,"L2",70,"#28A879")}<rect x="252" y="278" width="190" height="34" rx="10" fill="none" stroke="#cfcdc4" stroke-dasharray="4 4"/><rect x="306" y="291" width="82" height="8" rx="4" fill="${ink}" opacity=".3"/><rect x="462" y="62" width="100" height="250" rx="14" fill="${p.bg}"/>${[0,1,2,3].map(i=>`<circle cx="512" cy="${96+i*54}" r="10" fill="${i===3?'#28A879':i===0?'#fff':a}" stroke="${i===0?a:'none'}" stroke-width="2"/>${i<3?`<path d="M512 ${108+i*54} v30" stroke="${a}" stroke-width="2" opacity=".5"/>`:""}`).join("")}<rect x="232" y="330" width="96" height="30" rx="15" fill="#f2f1ec"/><rect x="456" y="330" width="106" height="30" rx="15" fill="${ink}"/>`;
  }else if(p.kind==="dash"){
    const bars=[70,110,86,140,118,170,132].map((v,i)=>`<rect x="${238+i*44}" y="${350-v}" width="24" height="${v}" rx="6" fill="${a}" opacity="${i===5?1:.35}"/>`).join("");
    ui=`<rect x="60" y="40" width="520" height="340" rx="20" fill="#fff" stroke="#e3e1d9"/><rect x="61" y="41" width="140" height="338" rx="19" fill="#f7f6f2"/><rect x="82" y="66" width="70" height="10" rx="5" fill="${ink}" opacity=".8"/>${[100,124,148,172].map((y,i)=>`<rect x="82" y="${y}" width="${i===1?96:80}" height="8" rx="4" fill="${i===1?a:ink}" opacity="${i===1?1:.22}"/>`).join("")}<rect x="224" y="62" width="160" height="60" rx="12" fill="#f2f1ec"/><rect x="398" y="62" width="160" height="60" rx="12" fill="#f2f1ec"/><rect x="240" y="80" width="60" height="10" rx="5" fill="${ink}" opacity=".6"/><rect x="240" y="98" width="90" height="12" rx="6" fill="${a}"/><rect x="414" y="80" width="60" height="10" rx="5" fill="${ink}" opacity=".6"/><rect x="414" y="98" width="70" height="12" rx="6" fill="${ink}" opacity=".2"/>${bars}`;
  }else{
    ui=`<rect x="60" y="40" width="520" height="340" rx="20" fill="#fff" stroke="#e3e1d9"/><circle cx="86" cy="64" r="5" fill="#ecebe5"/><circle cx="102" cy="64" r="5" fill="#ecebe5"/><circle cx="118" cy="64" r="5" fill="#ecebe5"/><rect x="96" y="112" width="230" height="22" rx="6" fill="${ink}" opacity=".85"/><rect x="96" y="142" width="170" height="22" rx="6" fill="${a}"/><rect x="96" y="180" width="200" height="9" rx="4.5" fill="${ink}" opacity=".22"/><rect x="96" y="196" width="160" height="9" rx="4.5" fill="${ink}" opacity=".22"/><rect x="96" y="228" width="110" height="34" rx="17" fill="${ink}"/><rect x="356" y="100" width="190" height="200" rx="16" fill="${p.bg}"/><circle cx="451" cy="180" r="44" fill="${a}" opacity=".75"/><rect x="390" y="248" width="122" height="10" rx="5" fill="${ink}" opacity=".25"/><rect x="96" y="296" width="110" height="56" rx="12" fill="#f2f1ec"/><rect x="216" y="296" width="110" height="56" rx="12" fill="#f2f1ec"/>`;
  }
  return `<svg viewBox="0 0 640 400" role="img" aria-label="${p.name} interface preview">${ui}</svg>`;
}
/* the smiling star from the favicon, used wherever the site shows its little star */
const CUTE_STAR=cls=>`<svg class="${cls}" viewBox="8 9 48 48" aria-hidden="true"><path d="M32.0 12.0 L39.3 24.9 L53.9 27.9 L43.9 38.9 L45.5 53.6 L32.0 47.5 L18.5 53.6 L20.1 38.9 L10.1 27.9 L24.7 24.9Z" fill="#FBE6B0" stroke="#26334D" stroke-width="3.6" stroke-linejoin="round"/><circle cx="26.6" cy="35" r="2.3" fill="#26334D"/><circle cx="37.4" cy="35" r="2.3" fill="#26334D"/><ellipse cx="22.5" cy="40" rx="2.8" ry="1.7" fill="#F2A7B5"/><ellipse cx="41.5" cy="40" rx="2.8" ry="1.7" fill="#F2A7B5"/><path d="M29.4 39.6q2.6 2.6 5.2 0" fill="none" stroke="#26334D" stroke-width="2" stroke-linecap="round"/></svg>`;
const FD={heart:`<svg viewBox="0 0 40 40"><path d="M20 34 C6 24 4 16 8 11 C12 6 18 8 20 13 C22 8 28 6 32 11 C36 16 34 24 20 34Z" fill="#AFC5E4" stroke="#1f201c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`,spark:`<svg viewBox="0 0 40 40"><path d="M20 3 L23 16 L36 20 L23 24 L20 37 L17 24 L4 20 L17 16Z" fill="#FBE6B0" stroke="#1f201c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`,coffee:`<svg viewBox="0 0 40 40"><path d="M15 10 C13 8 17 6 15 3 M22 10 C20 8 24 6 22 3" fill="none" stroke="#1f201c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M29 19 C35 19 35 28 29 28" fill="none" stroke="#1f201c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 15 H30 V26 C30 32 26 36 20 36 H18 C12 36 8 32 8 26 Z" fill="#ebdcc9" stroke="#1f201c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="19" cy="15" rx="11" ry="2.6" fill="#7a4e3a" stroke="#1f201c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`,pencil:`<svg viewBox="0 0 40 40"><g transform="rotate(-40 20 20)"><rect x="4" y="15.5" width="5" height="9" rx="1.5" fill="#d98e86" stroke="#1f201c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><rect x="9" y="15.5" width="18" height="9" fill="#ebdcc9" stroke="#1f201c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M27 15.5 L36 20 L27 24.5 Z" fill="#f3e6d6" stroke="#1f201c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M32.5 18.25 L36 20 L32.5 21.75 Z" fill="#3b261c"/></g></svg>`};
const PORTRAIT=`<svg viewBox="0 0 300 300" aria-hidden="true"><rect width="300" height="300" fill="#e4ebe0"/><circle cx="235" cy="70" r="46" fill="#cdc4ea" opacity=".55"/><g fill="none" stroke="#1f201c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M88 300 C88 248 112 228 150 228 C188 228 212 248 212 300"/><path d="M104 132 C96 82 128 60 154 62 C190 64 204 100 196 146 C192 168 186 188 176 200"/><path d="M104 132 C100 162 112 188 142 202 C156 208 168 206 176 200"/><path d="M104 132 C126 122 156 102 168 80"/><path d="M126 150 Q131 145 136 150"/><path d="M158 150 Q163 145 168 150"/><path d="M146 162 C144 168 147 172 152 170"/><path d="M138 184 Q148 191 158 184"/><path d="M138 204 L136 228 M162 204 L164 228"/></g><circle cx="124" cy="170" r="7" fill="#f1c7ac"/><circle cx="172" cy="170" r="7" fill="#f1c7ac"/></svg>`;
const inlineSketch=s=>s.replace(/class="s"/g,'fill="none" stroke="#2b2a26" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"').replace(/class="t"/g,'opacity=".6"');
const slugOf=n=>n.toLowerCase().replace(/[^a-z]+/g,"-");
const IMGICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>';
const slot=(src,alt,hint="Cover image")=>src?`<img src="${src}" alt="${alt}" loading="lazy">`:`<div class="slot" role="img" aria-label="${alt}"><i>${IMGICON}${hint}</i></div>`;
/* project cards: just the Figma thumbnail (card), no name on the card; the name stays as the link's accessible label */
const pcard=p=>`<a class="pcard reveal" href="#${slugOf(p.name)}" aria-label="${p.name} case study"><div class="art">${slot(p.card||p.img,p.name+" thumbnail")}${p.live?'<span class="pc-live"><i></i>live</span>':""}</div></a>`;
/* Workshops & speaking: sessions Devanshi led for her colleagues at Jasper Colin (own home section, after About) */
const TALKS=[
 {date:"3 April 2026",kind:"Speaker talk",t:"User Research: driving design decisions",
  p:"An introduction to user research for my colleagues, taken past the theory and into real design work: what research is, why it matters, and how it shapes the decisions we make. I broke every idea down into simple, clear explanations, we studied a product together, and we closed with an open Q&amp;A.",
  meta:[["Format","Talk · product study · open Q&amp;A"],["Audience","Jasper Colin colleagues"]],
  note:"explaining research simply made me understand it better, and made me a more confident presenter",
  url:"https://www.linkedin.com/feed/update/urn:li:activity:7446061802297413632/",
  ph:[["research-poster.jpg","The session poster: User Research, driving design decisions, speaker Devanshi Sharma, 3rd April","tall"],["research-talk.jpg","Devanshi presenting the Introduction to User Research slide to colleagues"],["research-room.jpg","Colleagues around the meeting table during the user research talk"]]},
 {date:"May 2026",kind:"Friday Design Workshop",t:"Good UX vs. Addictive UX",
  p:"A workshop on designing for user success, and on the line between products that genuinely help people and products built mainly to keep them hooked. Good UX rests on usability, accessibility, trust and satisfaction. Addictive UX leans on psychological triggers that push engagement and retention.",
  meta:[["Format","Co-hosted workshop · discussion"],["Audience","Jasper Colin colleagues"]],
  note:"the best part was the room: so many different views on where digital experiences are heading",
  url:"https://www.linkedin.com/feed/update/urn:li:activity:7461337312694759424/",essay:"good-vs-addictive-ux",
  ph:[["ux-stage.jpg","The Good UX vs Addictive UX title slide at the Friday Design Workshop","wide"],["ux-good.jpg","Devanshi presenting the Good UX slide"],["ux-profile.jpg","Devanshi listening during the workshop discussion"]]},
];
/* Workshops & speaking (Nov 2026 redesign, at her request): ruled rows like the case study pages. Date and kind on the left,
   write-up, meta and takeaway on the right, then a straight photo strip where every photo keeps its own shape at one height. */
const TALK_RATIO={"research-poster.jpg":"800/1071","research-room.jpg":"4/3","research-talk.jpg":"4/3","ux-stage.jpg":"4/3","ux-good.jpg":"3/4","ux-profile.jpg":"3/4"};
const talk=w=>`<article class="tk2 reveal">
  <div class="tk2-side"><span class="tk2-date">${w.date}</span><span class="tk2-kind">${w.kind}</span></div>
  <div class="tk2-main">
    <h3>${w.t}</h3><p class="tk2-p">${w.p}</p>
    <dl class="tk2-meta">${w.meta.map(m=>`<div><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join("")}<div class="tk2-take"><dt>What I took away</dt><dd>${w.note.charAt(0).toUpperCase()+w.note.slice(1)}.</dd></div></dl>
    <div class="tk2-links"><a class="link-arrow" href="${w.url}" target="_blank" rel="noopener">View on LinkedIn <span>↗</span></a>${w.essay?`<a class="link-arrow" href="#${w.essay}">Read my essay on it <span>→</span></a>`:""}</div>
  </div>
  <div class="tk2-ph">${w.ph.map(p=>{const r=TALK_RATIO[p[0]]||"4/3",[x,y]=r.split("/");return `<figure style="aspect-ratio:${r};flex:${(x/y).toFixed(3)}"><img src="assets/images/talks/${p[0]}" alt="${p[1]}" loading="lazy" decoding="async"></figure>`}).join("")}</div>
</article>`;
const jcard=p=>`<a class="jcard reveal" href="#${p.slug}"><span class="label">${p.cat}</span><h3>${p.t}</h3><p class="jd">${p.d}</p><span class="go">Read · ${readTime(p)} min ↗</span></a>`;
const readTime=p=>Math.max(1,Math.round(p.body.map(b=>Array.isArray(b[1])?b[1].join(" "):b[1]).join(" ").split(/\s+/).length/200));
const tcard=t=>`<article class="tcard" style="--tint:${t.tint}"><blockquote>“${t.quote}”</blockquote><div class="who"><span class="avatar">${t.initials}</span><div><b>${t.name}</b><span>${t.role}</span></div></div></article>`;
const head=(label,title,right)=>`<div class="sec-head"><div><span class="label tape-label">${label}</span><h2 class="h2">${title}<svg class="squiggle" viewBox="0 0 200 14" aria-hidden="true"><path d="M3 9 C30 2 45 13 70 7 S115 2 140 8 S180 12 197 5"/></svg></h2></div>${right?`<div class="sec-aside">${right}</div>`:""}</div>`;


/* ---------- case studies (copy taken from Devanshi's Figma case studies) ---------- */
const CASES={
"jasper-colin":{year:"2024 – 2025",kicker:"Brand & web · Live project",title:"Two live brand sites", grey:"for a research group.",
 intro:"The public web presence for Jasper Colin and its sister company Robin & Berry, designed and shipped by a small team. I worked on both as a Junior UI/UX Designer.",
 meta:[["Role","Devanshi Sharma, Junior UI/UX Designer"],["Team","Designers, marketing and developers"],["Timeline","2024 – 2025"],["Platform","Responsive web"],["Status","Live · <a href=\"https://jaspercolin.com/\" target=\"_blank\" rel=\"noopener\">jaspercolin.com ↗</a> · <a href=\"https://robinandberry.com/\" target=\"_blank\" rel=\"noopener\">robinandberry.com ↗</a>"]],
 chips:["Live","Brand refresh","AI-assisted workflow"],
 overview:["Two audiences, two brands, one visual language.",`<span class="grey">Jasper Colin set the system. Robin & Berry was built on top of it.</span>`],
 problem:{h:"A research group without a shared visual language.",items:[["Inconsistent touchpoints","Without an agreed brand system, every new page and product site drifted further apart."],["Two different audiences","Jasper Colin sells B2B research and analytics; Robin & Berry sells research infrastructure, audience panels and dashboards."],["Speed without a studio","Each site had to go from design to live quickly, with a small in-house team."]]},
 blocks:[{type:"media",side:["Walkthrough","Both sites, in seventeen seconds."],p:"Every screen is a capture from the live sites: the Jasper Colin corporate site first, then Robin & Berry.",items:["assets/images/jasper-colin/site-walkthrough.mp4|assets/images/jasper-colin/site-walkthrough-poster.jpg"]},
  {type:"media",side:["Jasper Colin · 2024","The parent brand, and the language the next site inherited."],p:"The corporate site and a full brand identity refresh. Brand first: one visual language across every customer touchpoint, so the sites that followed could be assembled rather than invented.",items:["assets/images/jasper-colin/fig-jc-hero.jpg","assets/images/jasper-colin/jc-data-to-decision.jpg"]},
  {type:"media",side:["Robin & Berry · 2025","Better decisions begin with better data."],p:"A Jasper Colin sister company: research infrastructure, audience panels and decision dashboards. Much of the design workflow was AI-assisted; problem framing, states, edge cases and design QA stayed with the team.",items:["assets/images/jasper-colin/fig-rb-hero.jpg","assets/images/jasper-colin/rb-cards.jpg"]}],
 process:[["Brand first","Settle the visual language before drawing a single page."],["System","Type, colour, radius and components agreed up front."],["Design & build","Pages assembled from the system, with AI-assisted drafts reviewed by the team."],["QA & launch","Design QA, states and edge cases, then handed to developers to deploy."]],
 decisions:{h:"What kept two sites consistent.",items:[["One shared language","Robin & Berry inherits Jasper Colin's system instead of starting from scratch."],["System before pages","With the system settled, page design becomes assembly, not invention."],["AI drafts, human review","AI sped up the drafts; careful review made them shippable."],["Real and public","Both sites are live, so every screen here is the real thing."]]},
 screens:["assets/images/jasper-colin/fig-jc-insights.jpg"],
 learnings:[],
 quote:"Get the brand right first, and every site after it gets faster."},

"runway":{year:"2025",kicker:"Internal platform · Jasper Colin Research",title:"One place for", grey:"every workday.",
 intro:"An internal employee-management platform that brings attendance, leave, referrals and HR communications into one connected workspace.",
 meta:[["Company","Jasper Colin Research"],["Role","UI/UX Designer"],["Product","Employee-management platform"],["Scale","500+ employees"],["Status","Live · used daily by Jasper Colin employees · <a href=\"https://runway.jaspercolin.com/login\" target=\"_blank\" rel=\"noopener\">runway.jaspercolin.com ↗</a>"]],
 chips:["Attendance","Referral tracker","HR hub"],
 overview:["A broad HR platform had grown into a set of separate tasks.",`<span class="grey">The goal was to turn it into a connected daily workspace.</span>`],
 problem:{h:"Many employee needs. One coherent experience.",items:[["No clear starting point","A broad HR platform needs clear routes into both frequent and occasional tasks."],["Invisible request status","Referrals and leave requests needed visible progress, not just a submit button."],["Action and information mixed","Payroll, events and newsletters needed a home without competing with daily tasks."]]},
 blocks:[{type:"media",side:["Walkthrough","Runway, in daily use."],p:"A recording of the live platform: the employee dashboard, attendance, leave, referrals, reimbursements, salary slips, HR policies and the manager view. Private details are blurred.",items:["assets/images/runway/runway-walkthrough.mp4|assets/images/runway/runway-walkthrough-poster.jpg"]},
  {type:"steps",side:["Opportunity","Orient, act, follow through."],items:[["Orient","A shared dashboard collects attendance, requests and updates in one starting point."],["Act","Focused task spaces keep forms and context close to the task."],["Follow through","Every submission links to a clear status and detail view."]]},
  {type:"tree",side:["Information architecture","One starting point. Clear paths from there."],root:"Employee dashboard",groups:[["Daily work",["Attendance","Leave management","Payroll access"]],["Requests & progress",["Employee referrals","Request history","Performance appraisal","Resignation requests"]],["Company information",["HR announcements","Events & newsletters"]]]}],
 process:[["Read the visual language","Keep the original login artwork and translate its depth, contrast and rounded controls."],["Organise around intent","Group daily work, requests and company info into legible task spaces."],["Connect states to details","Show submission status next to the record that created it."],["Adapt the story","Reflow dense views from desktop to mobile without losing hierarchy."]],
 decisions:{h:"Four spaces. One consistent shell.",items:[["Unified dashboard","A workday starts with orientation: daily status first, then requests and company news."],["Referral tracker","A referral is a journey, not a form. A timeline names, dates and orders each stage."],["HR communication hub","Newsletters, events and payroll live together without the noise."],["Everyday HR workflows","Leave balance before the form; attendance pairs check-in with a monthly calendar."]]},
 system:{colors:[["Canvas","#050505"],["Graphite","#1D1E25"],["Coral","#FF4558"],["Support","#B4B3C8"]],type:"Restrained sans-serif",note:"Original brand artwork reused, not redrawn. Coral is the primary action colour."},
 stats:[["500+","Employees in one workspace"],["25%","Less admin work for referral and leave requests"],["End-to-end","Referral progress, no chasing outside the platform"]],
 learnings:[["A shared shell scales","Early navigation, card and status conventions kept every task space consistent."],["Status is the product","What happens after submission matters as much as the submission."],["Brand restraint builds trust","Reusing the original artwork kept the visual language honest."]],
 quote:"Scope shapes structure more than style does."},

"signal-intelligence":{year:"2026",kicker:"Enterprise SaaS · Social listening",title:"One listening platform,", grey:"two ways of reading the web.",
 intro:"Signal Intelligence, part of the Research Intelligence Suite: a B2B listening product with two analysis tracks. Topic explains everything said about a subject; Brand measures a brand on its own and against competitors.",
 meta:[["Role","Devanshi Sharma, Junior UI/UX Designer"],["Team","Multiple designers, with a PM and engineers"],["Timeline","1 year (my time on the project)"],["Product","B2B social listening &amp; brand intelligence"],["Platform","Enterprise SaaS · desktop web"],["Status","Design stage · not built yet"]],
 mine:{h:"What I worked on, over one year.",p:"Signal Intelligence was designed by the product team, led by a senior product designer, with a PM and engineers. I joined as a Junior UI/UX Designer and worked on it for a year.",items:[["Popups and overlays","Designed the product's popups: the dialogs, drawers and confirmations that sit on top of the analysis pages."],["Dashboard screens","Designed dashboard screens, built from the shared card anatomy so every card behaves the same way."],["Two modules","Designed two of the product's modules, from layout to the cards inside them."],["User Testing","Worked on User Testing, the suite's module for usability studies. <a href=\"#user-testing\">See that case study →</a>"]],learned:"Working under a senior designer on a product this size taught me how much structure, requirements and edge cases sit behind every screen."},
 chips:["2 analysis tracks","15 analysis areas","Split-screen drill-down"],
 overview:["Research, brand and PR teams stitch together social listening, news monitoring and spreadsheets to answer one question: what's being said, where, and why.",`<span class="grey">Inside the tools themselves, a smaller problem hits analysts many times a day: opening a widget's detail covers the rest of the page.</span>`],
 problem:{h:"A patchwork of tools, and detail that covers the page.",items:[["Slow insight cycles","Analysts spend their time stitching sources together instead of finding signals."],["Shallow competitor context","Comparing a brand with its peers across channels and time is manual work."],["Limited actionability","Spikes and emerging themes are spotted late, and the next step isn't clear."],["Inconsistent reporting","Stakeholders want reliable dashboards and summaries; output is put together by hand."],["Governance gaps","Plans, quotas and source entitlements are hard to manage in one place."],["Detail that hides the page","In the tools we benchmarked, opening a widget's detail covers half the screen, so moving to another number means close, find and open again."]]},
 blocks:[
  {type:"note",side:["Design question","How might one product explore topics and judge brands, and let an analyst dig into any number without losing sight of the others?"]},
  {type:"group",side:["Project overview","Two questions that needed two different products."],p:"Signal Intelligence is part of the Research Intelligence Suite. It collects public mentions from social, news, blogs, forums and more. Topic and Brand studies use the same sources with a different mindset: Topic is exploratory and neutral; Brand is evaluative and comparative.",parts:[
   {type:"tracks",items:[{name:"Topic · analyse a subject",q:"“What is being said about this topic, and why?”",rows:[["Used for","Mentions, trends, spikes, sentiment and emotion, themes, influencers and search interest around a topic, keyword set or event"],["Setup","5 steps: Study Basics · Topic Setup · Sources · Filters · Preview"],["Analysis","Overview · Media Coverage Trend · Topic Associations · Conversation · Influencer and Author Impact · Search Trends, plus Forecasting (scope open)"],["Compares","Current vs previous period, and topic vs topic"]]},{name:"Brand · evaluate a brand",q:"“How is my brand performing, and how do we compare?”",rows:[["Used for","Brand health, reputation and crisis risk, media and campaigns, content, channels and customer care, alone or against competitors"],["Setup","6 steps: adds Output Type, brand details and Competitors (up to 5)"],["Analysis","8 modules, from Brand Health to Digital Care"],["Compares","Self-Brand, Competitor-Only or Self + Competitor"]]}]},
   {type:"figures",sh:"At a glance",items:[["2","Analysis tracks on one shared workspace"],["15","Analysis areas: 7 Topic sections and 8 Brand modules"],["~1,650","Requirements in the FRD, reconciled with the designs"],["5,880","Variants across 456 component sets in the library"]]},
   {type:"text",sh:"Who we worked with",p:"The product owner and the engineering team wrote the functional requirements document. Design worked against it and was reconciled with it line by line."}]},
  {type:"media",side:["The product","One listening platform, two ways of reading the web."],p:"Topic studies explain everything said about a subject. Brand studies measure a brand on its own and against competitors. Same sources, two different questions.",items:["assets/images/top-brass/50-hero-scene.webp"]},
  {type:"competitors",side:["Research","Where established tools leave users stuck."],p:"Four listening tools, compared across 15 capability areas, with 18 pain points mapped on the project's FigJam board and checked against the requirements. This was desk research; interviews come first in the validation plan.",items:[["Sprinklr","All-in-one CX, publishing and care","Enterprises, CX teams","Breadth, governance, automation","Overbuilt for analytics-only users, slow to set up"],["Brandwatch","Enterprise consumer intelligence","CMOs, analysts, CPG","NLP, personas, deep dashboards","Steep learning curve, slow for quick analysis"],["Meltwater","PR, media, social and sales","PR and comms teams","News wires, journalist data","Dated interface, cost"],["Brand24","Affordable real-time listening","SMBs, startups","Price, speed, simple UX","Shallow insights, no prediction"]],note:"As recorded during research. These products change often, so details may have moved on since.",tools:["Meltwater","Brand24","Brandwatch","Sprinklr"],pains:[["Complex onboarding, steep learning curve",[1,0,1,1],"Guided setup, three query levels, live preview","Designed"],["Volume shown without the reason",[1,1,1,1],"Spike Analysis and card-level AI Summary","Designed"],["Shallow influencer analytics",[1,1,0,1],"Influencer and Author Impact section","Designed"],["Weak sentiment layering",[1,1,0,1],"Sentiment and emotion by source, region and time","Designed"],["No demographic and affinity view",[1,1,1,0],"Audience profession and interest cards","Partly designed"],["No trend forecasting",[1,1,0,1],"Forecasting tab designed; its place in scope is open","Open"]],quote:"Designed like a research tool, not a publishing tool with add-ons.",take:"The position we took from it: faster to set up than the enterprise suites, deeper than the budget tools. Publishing, scheduling, reply inboxes and ticketing stay out."},
  {type:"group",side:["Users &amp; journey","Four roles, and the analyst's path through the product."],p:"The roles come from the audience list and segment-fit ratings on the research board. They're assumptions, not yet validated with interviews.",parts:[
   {type:"roles",sh:"Four roles",items:[["Research &amp; insights analyst","Primary. Goes deep: explores a subject, finds patterns and causes, collects evidence.",["Topic","Brand"],"Tell me what people are saying about X, what changed, and why."],["Brand &amp; marketing manager","Primary for Brand. Tracks brand health, campaigns and channels against competitors.",["Brand"],"Show me how my brand is doing against competitors, and where to act."],["PR &amp; comms lead","Secondary; the board rates the fit as partial. Watches coverage and needs early warning of spikes.",["Brand","Secondary"],"Warn me before a spike becomes a crisis."],["Executive / CMO","Reads dashboards and AI overviews, rarely drills down. Shallow, frequent visits.",["Dashboards","AI Overview"],"What's happening, and what should we do?"]]},
   {type:"trade",h:"Open question.",p:"The board rates customer experience teams a poor fit, yet the requirements include a Digital Care module. That needs settling with the PM before the module is designed."},
   {type:"journey",sh:"The analyst's journey, from a new study to an explained spike",items:[["Set up","Defines keywords, sources and filters","“Will my query catch the right conversation?”","Boolean syntax, long onboarding","Three query levels and a live preview"],["Read the overview","Scans KPIs, the trend and sentiment","“What's the headline?”","Cluttered, all-in-one interfaces","One question per section, one card anatomy"],["Spot a change","Notices a spike or a shift in sentiment","“Is this real, and why now?”","Volume without the reason","A spike marker that opens Spike Analysis"],["Investigate","Opens a widget's detail, then the next","“How does this relate to the other numbers?”","The overlay covers the other widgets","Expanded and collapsed widgets"],["Explain and share","Collects evidence, adds cards to a dashboard","“Can I trust this enough to share it?”","AI answers not tied to the data","Card-scoped AI Summary, Add to dashboard"]]}]},
  {type:"group",side:["Goals &amp; scope","What the design had to achieve, and what's in or out."],p:"Four goals from the requirements, each with the measure to track. Targets get set after the first usability baseline.",parts:[
   {type:"cards",sh:"Goals",items:[["Guided, unified setup","Topic and Brand studies set up with the same pattern.","Time to the first launched study, and studies launched without later query edits"],["Evidence behind every number","Sections that each answer one question, down to the individual post.","Time to find the posts behind a number"],["Explainable changes","Spikes explained where they appear, with AI at page and card level.","Share of spikes explained without leaving the page"],["Dashboards that just work","A default dashboard on first run, built from cards users already know.","Dashboards revisited each week per user"]]},
   {type:"scope",sh:"Scope",cols:[["Designed",[["Topic setup","5 steps"],["Topic Insights sections","6 + Forecasting"],["Drill-down, expanded and collapsed","Shared"],["AI Overview, AI Summary, Spike Analysis","Shared"],["Dashboards and Manage Widgets","Shared"],["Configure: sources, filters, dashboards","Shared"],["Brand Health and Campaign Benchmark","Brand"]]],["Specified, still to design",[["Brand setup screens","Brand"],["Media &amp; Advertisement, Channel Optimization, Digital Care","Brand"],["Loading and error states","Shared"],["AI confidence states","Shared"],["Alert builder","Shared"],["Add Competitor flow","Brand"]]],["Out of scope",[["Publishing and scheduling",""],["Reply inbox and community management",""],["CRM, ticketing and SLAs",""],["Paid media buying",""],["Long-range forecasting",""]]]]}]},
  {type:"media",side:["Walkthrough","The whole product, in about three minutes."],p:"Seven short chapters with on-screen guidance: Topic setup and insights, the signature drill-down, AI, dashboards, the Brand track and the shared workspace. Built from 31 designed screens and 11 overlays, with sample data.",items:["assets/images/top-brass/58-product-walkthrough.mp4"]},
  {type:"decisions"},
  {type:"group",side:["Signature solution","Drill-downs that don't cover the page."],p:"Every widget is designed in two variants, Expanded and Collapsed. Opening a drill-down reshapes the page instead of covering it.",parts:[
   {type:"cards",items:[["The problem","In the listening tools we benchmarked, including Sprinklr, clicking a widget opens a side overlay. It covers everything on the right of the screen, so moving to another widget means closing the panel, finding the widget and opening it again."],["What we did","The clicked widget stays expanded as the active one. Every other widget switches to its collapsed variant: a thumbnail of its type (line graph, pie chart, bar chart, table, post or blog). The page makes room for the panel, and closing it expands everything back."]]},
   {type:"img",items:["assets/images/top-brass/55-before-after.webp"],alt:"Before and after: an overlay drawer covering the page, and the split screen with collapsed widgets",cap:"The “Before” panel is a reconstruction of the common pattern, built from our own screens."},
   {type:"options",sh:"Options weighed",items:[["Overlay drawer","The common pattern, and the one V2.0 used. Plenty of room for detail, but it covers half the page.",false],["Inline expansion","The card grows in place. It keeps context above it, but pushes widgets below down the page and limits the detail to the card's space.",false],["Split screen, expanded + collapsed","The panel gets its own space; the page keeps every widget in place, in a compact form one click away.",true]]},
   {type:"chain",sh:"How it works",items:[["All widgets expanded","Every widget shows its full content"],["Click a widget","The drill-down opens beside it; the rest collapse"],["Switch from a thumbnail","It becomes the active widget"],["Close the drill-down","Everything expands back"]]},
   {type:"img",items:["assets/images/top-brass/11-drilldown-mentions.webp"],alt:"Mentions drill-down beside collapsed widgets",cap:"The active widget stays highlighted; collapsed thumbnails keep each widget's place, title and type; the panel has a breadcrumb, date range and current vs previous period; a drag handle resizes the page and panel."},
   {type:"chain",sh:"Drill-down levels",items:[["L0","Widget"],["L1","Breakdown"],["L2","Cluster"],["L3","Post, blog, news or author"]]},
   {type:"trade",p:"Collapsed widgets show their type, not their values, so side-by-side number comparison still happens in the panel or on a dashboard. And every widget type needs two designed variants, a cost paid once per type and shared by both tracks."},
   {type:"figures",sh:"An estimate of the time saved",items:[["5.3 s","Overlay: six operators to move between two drill-downs"],["2.65 s","Expanded and collapsed: three operators"]]},
   {type:"text",p:"Keystroke-Level Model, with Card, Moran and Newell operator times (M = 1.35 s, P = 1.1 s, click = 0.2 s). Loading and scrolling aren't included. An estimate to check in the comparison test, not a measured result."}]},
  {type:"media",side:["IA &amp; user flows","Two branches from one “Create new study”."],p:"Both tracks share Setup, Insights, Dashboard and Configure; what's inside Insights makes them different products. Topic branches on query mode, Brand on output type. Paid sources never stop setup: they join as “Pending purchase”. Both flows end in the same drill-down loop.",items:["assets/images/top-brass/53-sitemap.webp","assets/images/top-brass/54-user-flows.webp"]},
  {type:"group",side:["Topic track","Analysing everything around a topic."],p:"From defining the topic to explaining a spike in its conversation.",parts:[
   {type:"chain",items:[["Study Basics",""],["Topic Setup",""],["Sources",""],["Filters",""],["Preview",""],["Insights",""]]},
   {type:"text",sh:"Study Basics: the result is visible while it's built",p:"A progress rail keeps the whole setup in view, and a live preview on the right fills in with every choice."},
   {type:"img",items:["assets/images/top-brass/02-setup-study-basics.webp"],alt:"Study Basics step with the live preview"},
   {type:"modes",sh:"Topic Setup: the same query at three levels of difficulty",p:"Boolean syntax is where non-specialists drop off, so nobody has to start with the hardest option.",items:[["Basic","Include and exclude keywords and hashtags as chips.","For everyone"],["Advanced","A Boolean query field with an operator reference.","For experts"],["AI query generator","“Describe what you want to track”, then review and insert the query.","For a quick start"]]},
   {type:"img",items:["assets/images/top-brass/03-setup-topic-query.webp"],alt:"Topic Setup with the query levels"},
   {type:"cards",items:[["Sources and Filters","Sources are grouped by what the plan includes; a paid source joins as “Pending purchase” instead of stopping setup. Filters narrow by region and language."],["Preview: a review, not a surprise","Configuration, AI-suggested terms, cost and a launch-readiness checklist on one screen."]]},
   {type:"trade",p:"Five steps is slower for an expert with a query ready. Advanced mode lets them paste it in one go; for everyone else, the preview catches mistakes before any data is collected."},
   {type:"cards",sh:"Insights: each section answers one question",items:[["Overview","The headline"],["Media Coverage Trend","What publishers say"],["Topic Associations","Brands and themes that come up"],["Conversation","What people feel"],["Influencer and Author Impact","Who drives it"],["Search Trends","What people search"],["Forecasting","Scope open"]]},
   {type:"img",items:["assets/images/top-brass/01-hero-insights-overview.webp"],alt:"Topic Insights overview"},
   {type:"text",sh:"The cards that explain the conversation",p:"Themes show what it's about, news clusters group coverage into stories, and top posts bring the loudest voices forward."},
   {type:"img",items:["assets/images/top-brass/30-widget-themes.webp","assets/images/top-brass/42-topic-top-posts.webp"],alt:"Themes and top posts cards"}]},
  {type:"group",side:["Brand track","Evaluating a brand, alone and against competitors."],p:"The same sources, read from the brand owner's side: health, reputation, media, campaigns, content, channels and care.",parts:[
   {type:"chain",sh:"Setup starts with one question: whose performance are we measuring?",items:[["Study Basics","Name, description, cover"],["Brand Setup","New · output type, brand details, keywords"],["Sources","As in Topic"],["Competitors","New · up to 5, direct or indirect"],["Filters","Skippable"],["Preview","Includes competitors"]]},
   {type:"cards",items:[["Output type, chosen first","Self-Brand analyses the user's own brand, optionally with competitors. Competitor skips the self-brand details and analyses only competitors. Asking first means the rest of setup shows only the fields that matter."],["A query built from the brand","Alongside Basic and Advanced, the AI generator gets a “Create Brand Query” path: enter the brand and its products or services, and the query is drafted from them."]]},
   {type:"modes",sh:"Comparison is a mode of the whole study, not a separate tool",p:"Each card declares which data it shows, and the mode decides what appears.",items:[["Self-Brand","Your brand's KPIs first, with competitor data as a secondary comparison.","[S]"],["Competitor-Only","Only competitors, compared with each other. Self-only metrics are hidden.","[C]"],["Self + Competitor","Both side by side from the start, with a toggle between views.","[S+C]"]]},
   {type:"trade",p:"Tagging every Brand card as [S], [C] or [S+C] adds work to each one. In return, no card ever shows a comparison that doesn't make sense for the chosen mode."},
   {type:"cards",sh:"Eight modules, from overall health to customer care",items:[["Brand Health","Awareness, engagement, perception, reputation and loyalty in one score"],["Media &amp; Advertisement","Coverage volume and quality, share of voice"],["Campaign Benchmark","Reach, engagement and resonance against competitors"],["Content Intelligence","Themes, tone, formats, virality and timing"],["Influencer &amp; Author","Advocates, detractors and high-impact creators"],["Channel Optimization","Presence and efficiency per platform"],["Digital Care","Care volume, response and contact drivers"],["Search Trends","Search interest in the brand and its categories"]]},
   {type:"text",sh:"Brand Health: one score, then the reasons behind it",p:"A composite score across five pillars, benchmarked against the competitor average and best in class, then each pillar broken down. The other modules reuse the same cards: different questions, the same card anatomy and the same expanded and collapsed variants as the Topic track."},
   {type:"trade",h:"Where it stands.",p:"Brand Health and Campaign Benchmark are designed in depth, Content Intelligence in part, and Influencer &amp; Author reuses the Topic design. Media &amp; Advertisement, Channel Optimization and Digital Care are specified and mostly still to be designed."}]},
  {type:"group",side:["Shared workspace","Curated Insights to explore, personal Dashboards to keep."],p:"Whether a study is Topic or Brand, the header, dashboards, search and Configure work the same way. The Brands selector appears only in Brand studies.",parts:[
   {type:"cards",items:[["Header and toolbar","Insights and Dashboard tabs, AI Overview, then Search, Duration, Filter and Configure."],["Dashboards: choose and order, don't configure","A dashboard is a list of cards the user already knows."],["Duration","Every KPI compares the chosen period with the previous period of the same length."],["Configure: everything in one place","Sources, Saved Filters, Alerts, Dashboards and, for Brand studies, Competitors. Source connections are account-wide: one login serves every study."],["Saved Filters and Dashboards","Reusable filter sets for repeat analysis, and templates alongside the user's own dashboards."]]}]},
  {type:"group",side:["AI across the journey","AI answers the question where it comes up."],p:"AI isn't a separate assistant. It's attached to the three moments an analyst asks something, in both tracks.",parts:[
   {type:"cards",items:[["“Why did this spike happen?”","Spike Analysis, from the marker on a trend line: time, volume, change against average, and the clusters behind it."],["“What does this card mean?”","AI Summary, scoped to the card it was opened from, so every statement can be checked. Regenerate, copy and export."],["“What does this page say?”","AI Overview from the header: highlights, each linked to its card, and which cards moved most."]]},
   {type:"trade",p:"Three entry points mean three scopes to keep consistent. The requirements also ask for confidence scores and a low-confidence state on every AI output; that's the next thing to design."}]},
  {type:"group",side:["Design system","One system under both tracks."],p:"The libraries every card comes from, whether it sits in a Topic section, a Brand module or a dashboard.",parts:[
   {type:"figures",items:[["456","Component sets, 5,880 variants (V2.0 library)"],["245","Component sets, 2,151 variants (revamp library)"],["274","Variables in 18 collections"],["1,033","Icons in the final icon set"]]},
   {type:"swatches",sh:"Colour",colors:[["Purple 500","#6346E5"],["Purple 700","#3013B2"],["Purple 800","#170099"],["Chart line","#876DFF"],["Grey 900","#101828"],["Grey 600","#475467"],["Grey 200","#E4E7EC"],["Page","#F2F4F7"],["Success","#00880D"],["Error","#F04438"],["Warning","#F79009"],["Coral","#FF0EAB"]]},
   {type:"cards",sh:"Typography · Fira Sans (Regular, Medium, SemiBold); the revamp introduced Inter",items:[["Page title","24 · SemiBold"],["Card title","18 · SemiBold"],["Body and table text","14 · Regular"],["Axis labels, captions","12 · Regular"]]},
   {type:"cards",sh:"Card anatomy, in both tracks",p:"Once a user has learned one card, they know them all. Each widget type also has a collapsed variant.",items:[["Title","Names what the card answers."],["Chart switcher","A default view and alternatives."],["AI Summary","Scoped to this card."],["Menu","Add to dashboard, set an alert."],["Locked dimension","With a sortable metric."],["Insight marker","On values worth a look."],["See All","The way into the drill-down."]]},
   {type:"trade",h:"Next system work.",p:"Some screens still mix the two typefaces, and the tokens need a semantic layer (text-primary, surface, border). Consolidating both comes before build."}]},
  {type:"group",side:["Design process","Four generations of the design."],p:"The drill-down is the clearest thread through them: from a drawer over the page to a split screen that keeps the page visible, with inline expansion explored along the way.",parts:[
   {type:"chain",items:[["Rough work","First analysis pages at 1280px, such as Brand Associations"],["V2.0","Full product at 1920px; drill-down in a drawer over the page"],["Revamp","Left Insights menu, Manage Widgets, vertical setup wizard, alert templates"],["Latest","Full-width cards, expanded and collapsed widgets, resizable panel, native post cards"]]},
   {type:"img",items:["assets/images/top-brass/52-dark-scene.webp"],alt:"Signal Intelligence screens"}]},
  {type:"group",side:["Requirements, states &amp; accessibility","Designing while the requirements were still moving."],p:"The PM and engineers wrote the requirements while design was under way. Reconciling them line by line changed a few assumptions. Two are already fixed in the screens; the rest are next.",parts:[
   {type:"table",head:["Area","The design assumed","The requirements settled on","UI change"],rows:[["Data freshness","Live monitoring, syncing every 5 minutes","Manual refresh, at least 24 hours apart",["To do","“Last updated”, a Refresh control and the next refresh time"]],["Competitors","A Brands selector on Topic screens","Competitors belong to the Brand track only, at most five",["Done","Brands selector removed from Topic screens; Brand keeps it"]],["Comparison period","“Current / Past Session” tabs","The previous period of the same length",["Done","Renamed to Current period and Previous period"]],["Paid sources","Payment inside the setup wizard","Sources join as “Pending purchase”, paid for later",["To do","Remove payment from Preview; setup never stops for it"]],["Topic sections","7 tabs, including Forecasting","6 sections, with no separate Forecasting section",["Open","Whether Forecasting stays a tab"]],["Brand modules","7 modules","8, adding Search Trends and renaming two",["To do","Align module names on screen; design Search Trends"]]]},
   {type:"scope",sh:"States",cols:[["Designed",[["Search before typing: quick access and recent searches",""],["Empty Data Sources step: “Add Sources”",""],["Empty Add Competitors step",""],["Drill-down empty state",""],["A source that needs re-authorising",""]]],["Still to design",[["Loading skeletons for widgets, drawers and AI",""],["Errors: sync failure, API limit, AI generation failure",""],["No data for a filter or period; no search results",""],["Confirmations: delete, reset, unsaved changes",""]]]]},
   {type:"chain",sh:"A study's lifecycle, in both tracks",items:[["Draft","Setup not finished"],["Pending activation","Waiting on a login or first collection"],["Active","Collecting"],["Paused","By the user or the system"],["Deleted","Restorable"]]},
   {type:"cards",sh:"Accessibility and screen sizes · to specify before handoff",items:[["Not colour alone","Sentiment and competitor charts always carry a label and a percentage next to the colour."],["Keyboard drill-down","Opening a drill-down moves focus into the panel, Esc closes it and returns focus to the widget, and each collapsed thumbnail is a button named after its widget."],["Dense data on laptops","The drag handle and widget resizing are designed. Layouts at 1280 and 1440px still need specifying."]]}]},
  {type:"group",side:["Validation plan","How we'd test it before build."],p:"Ordered by risk: the decisions that would be most expensive to get wrong go first. Pass marks are proposals, to agree with the PM.",parts:[
   {type:"tests",items:[["Drill-down comparison test","First","Both patterns as prototypes, in counterbalanced order. Task: move between three widgets' details and explain a change.",[["With","6 research analysts"],["Measure","Time on task, errors, Single Ease Question (1–7)"],["Pass","Faster median time and an average ease score of 5.5 or more"]]],["Topic setup usability test","Second","Create a study from a written brief, starting in Basic mode.",[["With","6 analysts: 3 new to listening tools, 3 experienced"],["Measure","Completion, time to launch, query errors caught at Preview"],["Pass","At least 5 of 6 launch without help"]]],["Brand comparison modes","Third","First-click and comprehension tasks on the three modes, plus short interviews to validate the roles.",[["With","5 brand and marketing managers"],["Measure","Correct mode chosen for a given question"],["Pass","Correct first click in at least 4 of 5 tasks"]]],["After launch","Ongoing","Product analytics tied to the four goals.",[["Track","Time to first launched study; spikes explained in-page; time to evidence; weekly dashboard revisits; mode chosen by Brand users"]]]]}]}
 ],
 process:[["Rough work","First analysis pages at 1280px."],["V2.0","The full product at 1920px, with the drill-down in a drawer over the page."],["Revamp","A new shell, the vertical setup wizard and Manage Widgets."],["Latest","Split-screen drill-down with expanded and collapsed widgets."]],
 decisions:{h:"The rules behind the screens.",items:[["Drill-downs that don't cover the page","Every widget has an expanded and a collapsed variant. The clicked widget stays open, the others shrink to thumbnails of their type, and the page makes room for the panel."],["Two tracks, one workspace","Topic and Brand are separate tracks that share setup, dashboards, search and Configure."],["Three levels of query","Basic keyword chips, an Advanced Boolean field and an AI query generator, with a live preview."],["AI where the question is","Spike Analysis on the trend line, AI Summary on each card and AI Overview for the page."],["Comparison as a study mode","Self-Brand, Competitor-Only or Self + Competitor. Each card declares which data it shows."]]},
 learnings:[["Separate the questions before designing the screens","Treating Topic and Brand as one study type with options would have mixed exploratory and evaluative analysis in every card."],["Question the pattern everyone accepts","Big tools accept that a drill-down covers the page. Two variants per widget removed that trade-off instead of living with it."],["Put AI where the question is","Tying each answer to a card or a spike makes it checkable, which matters more than making it clever."],["What we'd do differently","Reconcile with the requirements earlier and more often, and settle the Brand setup and comparison modes before designing the Brand modules, since every module card depends on them."]],
 quote:"Explore a topic, judge a brand: one product, two mindsets."},

"user-testing":{year:"2026",kicker:"Signal Intelligence · Usability research",title:"Every kind of user test,", grey:"in one calm flow.",
 intro:"A redesign of User Testing, the Signal Intelligence module where research teams build usability studies, send them to participants and read the results, from first click to AI summary.",
 meta:[["Role","Devanshi Sharma, UI/UX Designer · redesigned the module end to end"],["Team","Part of the Signal Intelligence product team, with a PM and engineers"],["Platform","Enterprise SaaS · desktop web"],["Domain","Usability research"]],
 chips:["9 tests · 7 surveys","Logic jumps","AI insights"],
 overview:["User Testing lets a researcher test anything from a Figma prototype to a live site, a mobile app or an information structure.",`<span class="grey">The redesign had to make nine test types and seven kinds of question and survey feel like one product.</span>`],
 problem:{h:"Many methods, one researcher.",items:[["Different test types","Prototype, live website, mobile app, first click, 5-second, navigation, card sort, tree and preference tests, plus five standard usability surveys."],["Setup that sprawls","Study details, participant pitch, screeners, technical needs, tests, follow-up questions and branching all had to fit one flow."],["Results in many shapes","Success rates, heatmaps, card groupings, survey scores and hours of session video all needed a readable home."]]},
 blocks:[
  {type:"media",side:["Walkthrough","The whole flow, in thirty seconds."],p:"From setting up a study to reading AI insights: Setup, the test library, building a test, results and AI analysis.",items:["assets/images/user-testing/walkthrough.mp4|assets/images/user-testing/walkthrough-poster.jpg"]},
  {type:"media",side:["The flow","Four steps, always in view."],p:"Every study moves through Setup, Create, Recruit and Insights, shown as tabs at the top of the page so researchers always know where they are. Setup collects the study name, dates, language, duration, cover image and what participants need: webcam, audio or screen recording.",items:["assets/images/user-testing/setup-pitch.jpg"]},
  {type:"media",side:["Test library","Every method, one picker."],p:"“Add Test” groups everything into Tests and Questions & Surveys. Each option says in one line what it checks, so choosing a method doesn't need a research glossary. A “Know more” panel explains each one in depth.",items:["assets/images/user-testing/add-test.jpg"]},
  {type:"media",side:["Building a test","The same shape for every method."],p:"Every test uses the same structure: title and instructions, the thing being tested, then follow-up questions. A sidebar keeps the whole study in order, from welcome screen to thank-you screen. Prototype tests can be a task flow with a goal screen or free exploration. Logic jumps send participants to different questions based on their answers.",items:["assets/images/user-testing/prototype-task.jpg","assets/images/user-testing/first-click.jpg"]},
  {type:"cards",side:["Methods","What each test answers."],items:[["Prototype, website & app","Can people complete a task, and where do they get stuck?"],["First click & 5-second","Is the first impression right, and does the first click land in the right place?"],["Navigation & tree test","Can people find things in the menus and the structure?"],["Card sort","How do people expect content to be grouped, open or closed?"],["Preference test","Which design do people choose, and why?"],["SUS, PSSUQ, SUPR-Q, ALFQ, AUS","Standard scored surveys that measure usability, including for assistive technologies."]]},
  {type:"media",side:["Insights","Overview first, detail on demand."],p:"The activity overview shows completion, drop-off and time for the whole study. Each test then gets results suited to its type: goal success, clicks and heatmaps for a prototype; grades, factor scores and question-level notes for SUS.",items:["assets/images/user-testing/ins-overview.jpg","assets/images/user-testing/ins-prototype.jpg","assets/images/user-testing/ins-sus.jpg"]},
  {type:"media",side:["AI analysis","From hours of video to the moments that matter."],p:"An AI summary pulls pain points, positive feedback, suggestions and patterns from across the study. In session videos, a coloured timeline marks positive, neutral and negative moments, and quotes are listed with timestamps and highlighted by sentiment.",items:["assets/images/user-testing/ins-ai-summary.jpg","assets/images/user-testing/ins-video-ai.jpg"]}],
 process:[["Understand","Learned the existing module and the research methods behind each test type."],["Structure","Mapped the study flow into Setup, Create, Recruit and Insights, with one pattern for every test."],["Design","Designed setup, every test builder, logic jumps, overlays and the results views."],["Systemise","Built shared components for tests, questions, charts and modals so new methods slot in."]],
 decisions:{h:"The rules behind every screen.",items:[["One shape for every test","Title, instructions, the thing being tested, then questions. Learn one test and you know them all."],["Explain in place","One-line descriptions and “Know more” panels instead of research jargon."],["The study, always in view","A sidebar shows every block in order, from welcome screen to thank-you screen."],["Results that match the method","Each test type gets the charts that answer its own question, under one shared overview."]]},
 learnings:[],
 quote:"Sixteen methods, one pattern. Researchers should learn the tool once and then forget about it."},

"syndicate-research":{year:"2026",kicker:"Market research & technology",title:"From research questions", grey:"to better decisions.",
 intro:"A clearer research experience, on web and mobile, that helps enterprise product and marketing teams discover, understand and choose the right research approach.",
 meta:[["Timeline","Sept 2025 – Jun 2026"],["Role","UX research, UX strategy, UI / platform design"],["Platform","Web platform + mobile responsive"],["Industry","Market research & technology"]],
 chips:["Decision-first","4 research modes","Web + mobile"],
 overview:["Syndicate brings tracking, deep research, quick answers and shared surveys together in one platform.",`<span class="grey">The interface had to answer one question first: what kind of research do I actually need?</span>`],
 problem:{h:"Many approaches under one roof felt confusing.",items:[["Different needs","Some teams need week-over-week tracking, others deep strategy, fast directional answers or low-cost validation."],["Catalogue thinking","Listing every approach side by side made the product feel like a catalogue, not a guide."],["Hidden tradeoffs","Users needed to compare approaches and understand tradeoffs before committing budget and time."]]},
 blocks:[{type:"modes",side:["Research","Understanding how people choose research."],items:[["Tracker","Continuous market monitoring over long periods, with automated reporting.","Weekly data updates"],["Research","Deep strategic insight with comprehensive surveys, custom cohorts and advanced analytics.","Detailed research report"],["Quick Research","Fast directional insight for urgent internal loops, copy tests and rapid validation.","24–72 hour turnaround"],["Omnibus","Shared-sample studies that split cost but keep high-fidelity demographic targeting.","Cost-effective validation"]]},
  {type:"shot",img:"assets/images/syndicate/sr-modes.jpg"},
  {type:"decisions"},
  {type:"img",side:["Key screens","Main screen"],p:"Clear hierarchy and the four modes up front, so people pick an approach before browsing.",items:["assets/images/syndicate/sr-home.jpg"],alt:"Syndicate Research · Main screen"},
  {type:"img",side:["","Dashboard"],p:"“What do you want to learn today?”, popular prompts for your industry and continue where you left off.",items:["assets/images/syndicate/sr-dashboard.jpg"],alt:"Syndicate Research · Dashboard"},
  {type:"img",side:["","Tracker landing"],p:"Explains continuous research at a glance: live stats, featured trackers and industries covered.",items:["assets/images/syndicate/sr-tracker-landing.jpg"],alt:"Syndicate Research · Tracker landing"},
  {type:"img",side:["","Tracker detail"],p:"Release dates, pricing, what you get and who it's for, all before adding to cart.",items:["assets/images/syndicate/sr-tracker.jpg"],alt:"Syndicate Research · Tracker detail"},
  {type:"img",side:["","AI study builder"],p:"A chat turns plain questions into structured survey questions, with live counts and timing.",items:["assets/images/syndicate/sr-quick.jpg"],alt:"Syndicate Research · AI study builder"},
  {type:"img",side:["","My Library"],p:"Every purchased tracker, study and request in one place, with progress and status.",items:["assets/images/syndicate/sr-library.jpg"],alt:"Syndicate Research · My Library"},
  {type:"cards",side:["Mobile","The same platform, in one hand."],items:[["Same four modes","Tracker, Research, Quick Research and Omnibus keep the same entry points on a 393px screen."],["Stacked, scannable cards","Stats, study cards and library counts stack into one column with clear status."],["AI study builder on the go","Omnibus and Quick Research keep the chat-led flow, sized for thumbs."],["Library and profile","Purchased research and account settings stay one tap away."]]},
  {type:"phone",side:["",""],imgs:["assets/images/syndicate/sr-m-dashboard.jpg","assets/images/syndicate/sr-m-tracker-landing.jpg","assets/images/syndicate/sr-m-tracker.jpg"]},
  {type:"phone",side:["",""],imgs:["assets/images/syndicate/sr-m-library.jpg","assets/images/syndicate/sr-m-profile.jpg","assets/images/syndicate/sr-m-omnibus.jpg","assets/images/syndicate/sr-m-quick.jpg"]}],
 process:[["Discover","Market and competitor analysis, plus user research on how people choose research."],["Define","Key issues identified and turned into clear design goals."],["Develop","Idea generation, wireframes and prototypes for each research journey."],["Deliver","Refined UX/UI and a UI kit for web and mobile."]],
 decisions:{h:"The rules behind every screen.",items:[["Decision first, catalogue second","Users choose an approach by need and timeline before they see a single study."],["Tradeoffs in plain sight","Each mode states its purpose, turnaround and output so comparing is easy."],["Pick up where you left off","Recent studies and recommendations cut navigation for returning users."],["AI that structures, not replaces","The chat drafts survey questions; researchers keep, edit or undo every change."]]},
 system:{colors:[["Light grey","#F4F5F7"],["Blue","#2F37F5"],["Grey","#65676B"],["Black","#303237"],["White","#FFFFFF"]],type:"Inter",note:"Built for clean organisation and precise quantitative data, without extra ornament."},
 learnings:[],
 quote:"Research shouldn't feel like a catalogue. It should feel like a guided choice."},

"raahi":{year:"2026",kicker:"AI product · Travel",title:"Your trip starts", grey:"with a feeling.",
 intro:"An AI travel companion that understands how you want to travel before asking where, personalised from saved Reels, vibe and preferences.",
 meta:[["Role","Product Designer"],["Timeline","4 days"],["Platform","iOS mobile app"],["Tools","Figma · Claude"]],
 chips:["92% match","AI itinerary","Group trips"],
 overview:["The trip isn't the problem.",`<span class="grey">Planning it is. Travellers jump between 7+ apps for a single trip.</span>`],
 problem:{h:"Where the friction lives.",items:[["Destination uncertainty","People know the feeling they want, not the place."],["Decision overload","Hotels, transport and plans in a row cause analysis paralysis."],["Fragmented tools","Bouncing between apps just to finish one booking."],["Group coordination","Budgets, styles and dates rarely live in one place."],["Rigid itineraries","Plans are dry PDFs or too hard to change on the go."]]},
 blocks:[{type:"flow",side:["Key insight","Flip the first question."],lanes:[["Old way",["Destination","Search","Compare","Book","Plan","Coordinate"],false],["Raahi",["Understand","Recommend","Personalise","Generate","Experience"],true]],qOld:"“Where do you want to go?”",qNew:"“What kind of trip do you want?”"},
  {type:"persona",side:["Persona","Meet Pradyum."],initials:"PK",name:"Pradyum Kumar, 28 · Delhi",text:"Planning a 5-day mountain trip with 4 friends on ₹30,000 per person. He knows the kind of trip he wants but not where, where to stay, or what to do.",quote:"He knows the vibe, but hates the coordination."},
  {type:"decisions"},
  {type:"phone",side:["Onboarding","Preferences before places."],imgs:["assets/images/raahi/raahi-basics.jpg","assets/images/raahi/raahi-prefs.jpg"],p:"Raahi starts by understanding the traveller: trip type, who's coming, dates, interests, pace and budget, before it ever asks where to go."},
  {type:"phone",side:["Destinations","Places that fit your vibe."],imgs:["assets/images/raahi/raahi-picks.jpg"],p:"Recommendations come with a match score, a budget per person and whether the place fits the length of the trip, so choosing feels like narrowing down, not starting over."},
  {type:"phone",side:["Booking","Stay and travel in one flow."],imgs:["assets/images/raahi/raahi-hotel.jpg","assets/images/raahi/raahi-flight.jpg"],p:"Hotels and travel modes are picked inside the same trip, with the trip's budget and dates already applied, instead of bouncing between apps to finish one booking."},
  {type:"phone",side:["Personalisation","An itinerary built from your Reels."],imgs:["assets/images/raahi/raahi-insta.jpg","assets/images/raahi/raahi-itinerary.jpg"],p:"Connecting Instagram lets Raahi read saved Reels (cafés, scenic spots, food) and build them into a day-by-day itinerary that fits the budget and duration."},
  {type:"phone",side:["AI trip chat","Change the plan by asking."],imgs:["assets/images/raahi/raahi-chat.jpg"],p:"Instead of editing a rigid plan, travellers tell Raahi what they want changed, like a more adventurous Day 2, and apply the suggestion in one tap."},
  {type:"phone",side:["Live trip mode","The trip, while it's happening."],imgs:["assets/images/raahi/raahi-today.jpg","assets/images/raahi/raahi-trips.jpg"],p:"On the road, Raahi shows today's plan, where you are, completed stops and auto check-ins, and keeps every trip in one place afterwards.",q:"Every feature exists to reduce decision fatigue and keep the entire trip connected."}],
 process:[["Discover","Travellers, planning habits and the decisions that make trips hard."],["Define","A focused problem statement and opportunity framework."],["Ideate","Simpler, collaborative ways to discover, book and plan."],["Design","A connected mobile interface, design system and AI journey."]],
 decisions:{h:"From blank trip to ready-to-live.",items:[["Preference-first onboarding","Trip type, travellers, interests, pace and budget before any destination."],["Matched destinations","Recommendations with a match score, budget per person and fit for trip length."],["AI itinerary","Uses saved Reels, budget and duration; tweak it by chatting."],["Live trip mode","Today's plan, completed places and auto check-ins while travelling."]]},
 learnings:[],
 quote:"Raahi makes travel planning feel less like a task and more like the start of the journey."},

"approval-workflow-builder":{year:"2026",kicker:"Design assignment · YoekiSoft",title:"A simpler way to configure", grey:"complex approval workflows.",
 intro:"A UX/UI assignment for YoekiSoft: a builder that lets an office admin decide who approves a visit, and in what order, without any technical knowledge.",
 meta:[["Role","UI/UX Designer"],["Timeline","5 days"],["Platform","Desktop web"],["Tools","Figma + AI assistance"]],
 chips:["Plain-language AND/OR","Live preview","Save Draft anywhere"],
 overview:["How might we make it obvious who approves, and when?",`<span class="grey">Rules that make sense to a non-developer, and workflows that are right the first time.</span>`],
 problem:{h:"Four friction points in today's approval setup.",items:[["Complex approval logic","AND/OR conditions and approval levels are hard to set up, and easy to get wrong."],["Missing context","Approvers may not understand what they are meant to verify."],["Delayed approvals","Busy or unavailable approvers can block time-sensitive visits."],["Workflow interruptions","Setup often waits on other teams, and closing the builder can lose work."]]},
 blocks:[{type:"persona",side:["Who it's for","Meet Priya."],initials:"PN",name:"Priya Nair, 34 · Office Administrator",text:"Runs the front office: visitor passes, meeting rooms and now visit approvals. Comfortable with email and Excel, but words like “condition” or “AND/OR” make her pause. She won't ask for help, so every screen has to explain itself. (A hypothetical persona, built from the brief and desk research.)",quote:"If I close this, will I lose everything?"},
  {type:"logic",side:["Approval logic","AND/OR is who. Levels are when."],levels:[["Level 01 · HR","Any one can approve",["HR Manager","HR Executive"],"or"],["Level 02 · Finance","Everyone must approve",["Finance Manager","Finance Lead"],"and"]]},
  {type:"options",side:["Ideation","Three directions, one chosen."],items:[["Separate pages","Six screens, easy to lose your place.",false],["One long form","Everything at once, hard to scan.",false],["Large multi-step modal","Five guided steps without leaving the dashboard.",true]]},
  {type:"insights",side:["Synthesis","Insights into decisions."],items:[["Who vs when gets confusing","Conditions live inside each level"],["Rules are invisible until something breaks","A live preview of the approval path"],["Setup gets interrupted","Save Draft on every step"],["People guess instead of asking","Plain words, and a Review step"]]}],
 process:[["Research","Desk review of Jotform, Kissflow, ServiceNow and monday.com."],["Ideate & flows","One main path, with safe exits along the way."],["Paper wireframes","Sketched by hand first to try ideas quickly."],["UI & prototype","High-fidelity screens, edge states and a clickable prototype."]],
 decisions:{h:"Five short steps in one focused modal.",items:[["Basics → Purpose → Roles → Rules → Review","The same modal shell for every step; only the middle changes."],["Plain-language cards","“Everyone must approve” and “Any one can approve” instead of a technical dropdown."],["Live workflow preview","Updates with every change and repeats on Review, so nothing is a surprise."],["Safe exits","Save Draft anywhere, a warning before closing, and errors pinned to the exact level."]]},
 system:{colors:[["Primary","#4F75E8"],["Ink","#202638"],["Muted","#7B8496"],["Tint","#EDF3FF"],["Success","#28A879"],["Error","#DC6B70"]],type:"Inter",note:"Contrast was checked as part of the work; a few low-contrast pairs are listed as fixes for the next pass."},
 stats:[["5","Days, solo"],["28","Screens and states designed"],["4","Usability tasks planned: build, predict, fix, resume"]],
 learnings:[["Plain words beat AND/OR","Cards that read like sentences did more than any logic control."],["Design the unhappy paths","Drafts, unsaved-change warnings and pinpointed errors matter as much as the main flow."],["Not tested yet","A short test plan is ready; next up are the approver side and templates."]],
 quote:"Next time, I'd talk to users on day one."},
"flightmate":{year:"2026",kicker:"Mobile · Travel",title:"Share the ride",grey:"from the airport.",
 intro:"A cab-sharing app that matches passengers from the same flight heading the same way, with verified profiles, ratings and a fair fare split.",
 meta:[["Role","UX/UI Design"],["Platform","iOS app"],["Year","2026"],["Tools","Figma"]],
 chips:["4 flightmates","1 cab","₹300 your share"],
 overview:["Flightmate is a cab-sharing app for international arrivals.",`<span class="grey">Passengers add their flight number and are matched with verified co-riders from the same flight who are heading the same way, then split one cab fairly, by distance.</span>`],
 problem:{h:"Same flight, same way, separate cabs.",items:[["One cab each","Every overnight flight lands hundreds of people at Delhi's Terminal 3 at once. Each one books, waits for and pays for a separate cab: ₹1,200 for a ride that could cost ₹300 shared."],["No way to find each other","Strangers who would happily share have no way to find each other."],["No idea who you'd ride with","There's no way to know who you'd be riding with at midnight."],["No promise the bags fit","Four people can mean seven bags, and nothing guarantees they'll fit."]]},
 blocks:[
  {type:"lead",side:["Goal","Find co-riders you trust, before you land."],p:"Help passengers from the same flight find co-riders they trust and split one cab fairly, before they even land."},
  {type:"cards",side:["Design process","Discover, define, design, then validate."],items:[["Discover","Competitive analysis, user personas and empathy maps."],["Define","Problem statement, how might we, and the user flow."],["Design","Wireframes, visual design, a component library and an interactive prototype."],["Validate (next)","Usability testing at T3, iterating on the findings, then developer hand-off."]]},
  {type:"group",side:["Research","What we found."],p:"We reviewed six ways out of Delhi Airport today and built empathy maps for four travellers off the same flight.",parts:[
   {type:"figures",items:[["1 cab","instead of four, when passengers from one flight share"],["~75%","lower fare per person: ₹300 shared vs ₹1,200 solo"],["0 of 6","options today match co-riders using their flight"]]},
   {type:"cards",sh:"Four insights",items:[["Trust has to show first","Verified ID and ratings before riders confirm, not after."],["Luggage picks the car","Four people can mean seven bags, so the bag count decides sedan or SUV."],["Waiting is the hidden cost","A clear wait limit and live status keep sharing worth it."],["Fair means your own distance","Equal splits feel unfair when drop-offs differ."]]},
   {type:"rivals",sh:"Six ways out of Delhi Airport today",p:"How passengers get from the arrivals hall into the city right now, and where each option falls short for strangers who'd like to share.",items:[
    ["Direct competitor","Uber Share at T3","Launched in May 2026 with the Delhi government. Riders walk to the T3 car park, choose “Share”, and Uber pairs them with others going the same way.",["Huge driver network and a familiar app","Government-backed and visible at T3","Upfront prices in the app"],["Matching starts only after you leave the terminal","Pairs by direction, not by flight or arrival time","Luggage capped at one large bag + one carry-on per seat","T3 pickup zone only; Delhi destinations only"]],
    ["Default choice","Solo cabs: Uber, Ola, Rapido","Book a private cab from the app pickup zone. Uber, Ola and Rapido together dominate India's ride-hailing market.",["Always available, door to door","Live tracking and in-app safety tools","Bigger cars (e.g. XL) for groups"],["One passenger pays the whole fare","Surge pricing at peak hours","Extra airport pickup charges"]],
    ["Carpool platform","Quick Ride","Carpool, bike-pool and taxi-pool app with a strong Delhi-NCR presence, built around verified professionals and workplace groups.",["Verified profiles build trust","Carpool groups by company or tech park","Lean ~6% commission on carpool payments"],["Built for daily commutes, not arrivals","No way to find people from your flight","Airport offer is mainly pre-booked taxis"]],
    ["Airline add-on","Airline cab booking","Airlines like IndiGo (with MojoBoxx) let you book an airport cab alongside your ticket; SpiceJet has even let flyers book mid-air.",["Linked to your flight, easy to cancel if delayed","Confirmed cab waiting on arrival","Booked in the same flow as the ticket"],["Private cab only, no sharing","Separate flow for every airline","No saving for travelling together"]],
    ["Official counter","Prepaid taxi booths","Fixed-fare counters inside arrivals, run with the Delhi Traffic Police. Pay at the booth and hand the slip to your driver.",["Fixed fare, no surge","Trusted by first-time visitors","No app or Indian SIM needed"],["Long queues after big arrivals","Often older, non-AC cars","No sharing, tracking or ratings"]],
    ["Public transport","Airport Express Metro","Orange Line from a station right under T3 to central Delhi in about 20 minutes: the cheapest fast option.",["Cheapest option by far","Skips road traffic","Station directly under T3"],["Not door to door; South Delhi needs a line change","Hard work with lots of luggage","Stops running around 11 pm"]]]},
   {type:"matrix",sh:"How they compare",cols:["Flightmate (concept)","Uber Share","Solo cabs","Quick Ride","Airline cabs","Prepaid taxi","Airport Metro"],rows:[
    ["Low cost per person","yynpnpy"],["Door-to-door drop","yyyyyyn"],["Matches co-riders by flight","yn-n---"],["Group formed before landing","yn-n---"],["Co-rider trust signals (ID, ratings)","y?-y---"],["Vehicle picked to fit luggage","yppppnn"],["Works for late-night arrivals","y?yyyyn"],["Fixed price shown upfront","yypyyyy"]],
    note:"Sources: Uber Share at T3 launch coverage (May 2026); Uber Delhi Airport pages; Quick Ride app listing and founder interview; IndiGo cab booking page; Delhi Airport transport guides (2026). Ratings reflect publicly available information as of Nov 2026."},
   {type:"opp",sh:"The opportunity",h:"Nobody uses the flight itself as the matching signal.",p:"Uber Share proves there's demand for shared rides at T3, but riders only meet their co-passengers after they've walked out, with no say in who they ride with or whether the bags will fit. Flightmate forms the group while everyone is still in the air.",items:[["Match mid-air","Use the flight number to group passengers before they land."],["Trust before you commit","Verified badges and ratings for every co-rider, shown up front."],["Fit the bags, split it fairly","Vehicle chosen by bag count; fares split by distance travelled."]]}]},
  {type:"group",side:["Users","Four flightmates."],p:"Strangers on the same overnight flight from New York to Delhi, landing at 23:15, all heading to South Delhi, each wanting something different from a shared ride.",parts:[
   {type:"trip",route:"JFK → DEL",meta:"Overnight flight · lands 23:15 · Terminal 3",riders:[["RM","Rajesh","to Saket"],["MT","Mark","to Hauz Khas"],["AS","Ananya","to Malviya Nagar"],["VR","Vikram","to Vasant Kunj"]]},
   {type:"personas",sh:"User personas",items:[
    {av:"RM",name:"Rajesh Malhotra",who:"44 · NRI software engineer · New Jersey",tag:"The homecomer",q:"After 16 hours in the air, I just want to get home, not play Tetris with my suitcases.",facts:[["Heading to","Saket"],["Luggage","3 large bags + cabin"],["Pays with","US card or UPI"],["Phone","US number, roaming"]],bio:"Has lived in the US for 15 years. Flying in for his cousin's wedding with gifts for the whole family. His parents are waiting up for him.",goals:["Get home fast after a long flight","Fit all his luggage without stress","Keep family updated on his arrival"],frus:["Cabs that can't take all his bags","Waiting around in the arrivals hall","Surprise airport charges at night"],needs:["Bag count at booking picks the car size","Live ETA shared with family","Short, predictable wait for co-riders"],m:[2,3,4,5]},
    {av:"MT",name:"Mark Thompson",who:"34 · Marketing manager · Chicago",tag:"The first-timer",q:"I've read the scam stories. I just want a fair price and to know I'm getting into the right car.",facts:[["Heading to","Hauz Khas (hotel)"],["Luggage","1 suitcase + backpack"],["Pays with","International card"],["Phone","Wi-Fi only, no SIM"]],bio:"On his first trip to India, two weeks of travel. Has no Indian SIM or UPI yet and is relying on airport Wi-Fi to sort out his ride.",goals:["A ride he can trust at a known price","Reach his hotel without getting lost","Get local tips from people on the way"],frus:["Touts and unclear taxi prices","Apps that need an Indian number or UPI","Not knowing where the pickup point is"],needs:["Pay by card; fares in ₹ and $","Passport-based verification on Wi-Fi","Step-by-step directions to the meeting point"],m:[3,5,3,4]},
    {av:"AS",name:"Ananya Sharma",who:"23 · MS Data Science graduate · Boston",tag:"The graduate",q:"Saving money matters, but not if I have to sit in a car at midnight with three men I know nothing about.",facts:[["Heading to","Malviya Nagar"],["Luggage","2 large bags + backpack"],["Pays with","UPI"],["Phone","Indian SIM"]],bio:"Moving back home for good after two years of study. On a student budget, and her parents are anxious about her late-night arrival.",goals:["Save money on the airport ride","Feel safe with co-riders at night","Let her parents follow the trip"],frus:["No information about who she'll share with","Being the last passenger alone with the driver","Solo cabs that eat her budget"],needs:["Verified profiles and ratings before confirming","A women-only co-rider option","Live trip sharing and an SOS button"],m:[4,5,2,3]},
    {av:"VR",name:"Vikram Rao",who:"29 · Product analyst · Vasant Kunj",tag:"The light packer",q:"I'm out of immigration in 20 minutes. Don't make me wait an hour for strangers at the baggage belt.",facts:[["Heading to","Vasant Kunj"],["Luggage","Cabin bag only"],["Pays with","UPI"],["Phone","Indian SIM"]],bio:"Back from a two-week holiday across the US. Uses cab apps every day, hunts for deals, and hates uncertainty.",goals:["The cheapest ride home","Leave the airport quickly","Pay only for his share of the distance"],frus:["Waiting for others at baggage claim","Paying an equal share for a shorter trip","Rides falling apart at the last minute"],needs:["A max-wait timer with a “go solo” fallback","Live co-rider status (“at belt 4”)","Fare split by distance"],m:[5,2,5,1]}]},
   {type:"empathy",sh:"Empathy maps",p:"What each flightmate says, thinks, does and feels between landing at T3 and getting into a cab.",items:[
    {av:"RM",name:"Rajesh · The homecomer",ctx:"Waiting at the baggage belt for three suitcases, phone buzzing with family calls.",says:["“Which belt are our bags on?”","“Will all of this fit in the boot?”","“Mummy, I've landed. 45 minutes.”"],thinks:["I'm too tired to haggle with anyone.","Sharing is fine if it doesn't slow me down.","Hope the others don't have this much luggage."],does:["Waits at the belt for three suitcases","Calls family the moment he lands","Compares app fares with the prepaid counter"],feels:["Exhausted after 16+ hours","Excited to see his family","Anxious about luggage space"],pains:["Long wait for bags","Cramped car","Unclear airport charges"],gains:["Right-size car booked automatically","Family sees a live ETA","Saves ~₹900 for wedding costs"]},
    {av:"MT",name:"Mark · The first-timer",ctx:"Standing in a busy arrivals hall on airport Wi-Fi, with touts calling out “taxi, sir?”",says:["“Is this the official taxi?”","“What should this cost in dollars?”","“Where exactly is the pickup point?”"],thinks:["Am I being overcharged?","Are these people who they say they are?","I should've sorted out a SIM before flying."],does:["Connects to airport Wi-Fi","Searches “Delhi airport taxi scam”","Walks past touts in the arrivals hall"],feels:["Curious and excited","Overwhelmed by the crowds","Wary of strangers"],pains:["No Indian SIM or UPI","No idea what a fair price is","Confusing pickup zones"],gains:["Verified co-riders who know the city","Upfront price in ₹ and $","Clear walking directions"]},
    {av:"AS",name:"Ananya · The graduate",ctx:"Clearing customs close to midnight, texting her parents every few minutes.",says:["“Papa, I'll send you the car number.”","“Who are the other people in the cab?”","“Is there a women-only option?”"],thinks:["It's nearly midnight. Is this safe?","₹300 vs ₹1,200 is a big deal for me.","I don't want to be the last one in the car."],does:["Shares her live location with parents","Checks co-rider profiles and ratings","Screenshots the driver and car details"],feels:["Relieved to be home","Cautious and alert","Budget-conscious"],pains:["Little information about co-riders","Late-night arrival","Worried family"],gains:["Verified women co-riders","Trip shared live with parents","An affordable ride home"]},
    {av:"VR",name:"Vikram · The light packer",ctx:"Already outside the terminal with his cabin bag, while the others are still at the belt.",says:["“I'm already outside. Where is everyone?”","“Why do I pay the same as the guy going further?”","“Just give me a time limit.”"],thinks:["I could've been home by now.","Is waiting worth the ₹900 I save?","Hope nobody cancels at the last minute."],does:["Clears immigration first","Checks the app every two minutes","Considers booking a solo cab instead"],feels:["Impatient","Price-savvy and in control","Frustrated by uncertainty"],pains:["Unknown wait times","Unfair equal split","Last-minute dropouts"],gains:["A clear max-wait timer","Distance-based fare","Live co-rider status"]}]},
   {type:"cards",sh:"What we learned",items:[["Trust has to show before you commit","Ananya and Mark will only share if they can see who's in the car: verified ID and ratings before they confirm, not after."],["Luggage picks the car, not headcount","Four people off an international flight can mean seven bags. Bag count at booking should decide sedan vs SUV."],["Waiting is the hidden cost of sharing","Vikram's ₹900 saving shrinks with every minute at the belt. A clear wait limit and live co-rider status keep the deal fair."],["Fair means paying for your own distance","Equal splits feel unfair when drop-offs differ. Distance-based fares with a clear breakdown build confidence."]]}]},
  {type:"group",side:["The idea","How might we…"],p:"…help passengers from the same flight find co-riders they trust, and split one cab fairly, before they even land?",parts:[
   {type:"steps",items:[["Add your flight","Enter your flight number and drop-off. Flightmate finds passengers landing with you."],["Get matched","See verified co-riders heading your way, ratings and bags included, before you confirm."],["Split the fare","Ride together, then pay only for your share of the distance."]]},
   {type:"uflow",wide:true,rows:[4,4,5],sh:"User flow",p:"The happy path from landing to rating your flightmates, and what happens when things don't go to plan.",steps:[
    ["end","Lands at T3"],["step","01","Add flight"],["q","Flight found?","Flight not found","Check the flight number or add arrival details manually.","Back to Add flight"],
    ["step","02","Drop-off &amp; bags"],["step","03","Preferences"],["q","Group found?","No match yet","Wait for more riders from the flight, or book a solo cab."],
    ["step","04","Review group"],["step","05","Meet at pickup"],["q","Everyone in time?","Someone's late","Group leaves at the max wait. Fare is re-split among riders present.","Then on to On the ride"],
    ["step","06","On the ride"],["step","07","Fare split"],["step","08","Rate co-riders"],["end","Trip done"]],
    notes:[["Flight delayed?","Matches and the wait timer update automatically."],["Safety, always on","SOS and live trip sharing from pickup to drop-off."]]}]},
  {type:"phone",wide:true,side:["Feature 01","Start with your flight."],imgs:["assets/images/flightmate/fm-home.jpg","assets/images/flightmate/fm-flight.jpg"],p:"One flight number is all it takes. Flightmate pulls in the arrival time and terminal, and asks for drop-off and bags up front.",pts:["A flight number replaces a pickup address","Delays update matches and timers automatically","Bag count picks a car that fits everyone"]},
  {type:"phone",wide:true,side:["Feature 02","See who you'll ride with."],imgs:["assets/images/flightmate/fm-prefs.jpg","assets/images/flightmate/fm-group.jpg"],p:"Riders choose who they're comfortable with, then see every co-rider before they commit.",pts:["Verified profiles and ratings on every co-rider","Women-only rides for late-night arrivals","Your share and drop order shown before you join"]},
  {type:"phone",wide:true,side:["Feature 03","Meet up, ride safe."],imgs:["assets/images/flightmate/fm-meet.jpg","assets/images/flightmate/fm-ride.jpg"],p:"A shared timer keeps the group on track, and safety tools stay on from pickup to drop-off.",pts:["Max-wait timer with live co-rider status","Directions to the exact pickup zone","SOS and live trip sharing, one tap away"]},
  {type:"phone",wide:true,side:["Feature 04","Pay your share, rate your mates."],imgs:["assets/images/flightmate/fm-fare.jpg","assets/images/flightmate/fm-rate.jpg"],p:"Fares are split by distance, not headcount, and ratings keep the next flight safe for everyone.",pts:["Distance-based split with a clear breakdown","Savings shown against a solo cab","Quick ratings and tags after every ride"]},
  {type:"decisions"},
  {type:"group",side:["Style guide","Design system."],p:"Inter throughout: Bold 700 for headings, Semibold 600 for labels and buttons, Regular 400 for body text, on a type scale of 32 · 24 · 17 · 15 · 13 · 11 px.",parts:[
   {type:"swatches",sh:"Base",colors:[["Ink","#111111"],["Grey","#6B6B6B"],["Soft","#F4F4F4"],["White","#FFFFFF"]]},
   {type:"swatches",sh:"Icons &amp; status",colors:[["Flight","#2F80ED"],["Bags","#F2994A"],["Place · SOS","#E5484D"],["Safety","#12A150"],["People","#8E4EC6"],["Share","#0EA5A4"],["Time","#F59E0B"],["Rating","#F5A800"]]},
   {type:"comps",sh:"Components",p:"The building blocks used across the eight screens. Each one is a Figma component with variants.",groups:[["Buttons","Primary for the main action on a screen, secondary for the alternative, destructive for safety actions."],["Selection controls","Toggles for on/off preferences, radio buttons for picking one option, the segmented control for short choices, and the stepper for counts."],["Tags &amp; chips","Chips let riders pick feedback; status tags show live state at a glance; the badge marks verified profiles."]]}]}],
 process:[],
 decisions:{h:"Ideas I left behind.",items:[["Split by distance","Instead of splitting the fare equally, every rider's share and kilometres are shown before paying."],["Match while still in the air","Instead of matching at the kerb after landing, Flightmate matches by flight number and confirms the group before landing."],["Live status, not a group chat","Instead of an open chat between riders, live updates like “At belt 6”, with no personal details shared."]]},
 learnings:[],
 quote:"Share the ride home with people from your flight."}
};
const projBySlug=slug=>PROJECTS.find(p=>slugOf(p.name)===slug);
/* case study section: centred eyebrow, heading, optional lead paragraph and body */
const vsec=(eyebrow,h,body,lead="")=>`<section class="fx-row reveal"><div class="wrap"><div class="fx-grid"><span class="fx-label">${eyebrow||""}</span><div class="fx-main">${h?`<h2 class="fx-h">${h}</h2>`:""}${lead?`<p class="fx-p">${lead}</p>`:""}${body?`<div class="vt-body">${body}</div>`:""}</div></div></div></section>`;
const vcards=(items,cols)=>`<div class="vt-cards" style="--cols:${cols||(items.length%3===0?3:2)}">${items.map(it=>`<div class="vt-card"><h3>${it[0]}</h3><p>${it[1]}</p>${it[2]?`<p class="vt-why"><b>${it[3]||"Measure"}</b>${it[2]}</p>`:""}</div>`).join("")}</div>`;
/* research & thinking blocks, drawn as diagrams (media blocks are handled in renderCase) */
/* Flightmate user flow as a connected diagram (Nov 2026, her ask: laid out like an app-flow map she sent).
   Row one runs left to right, turns down at the end, row two runs back right to left. Screens are solid pills,
   decisions outlined pills with a diamond, start/end rounded outlines, and each "No" branch a faded dashed pill
   under its decision with a dashed line back into the flow. Drawn as SVG; scrolls sideways on narrow screens. */
/* Flightmate components (Nov 2026, her ask): live HTML samples in the app's own colours, framed in the site's UI, instead of the Figma frame image */
function fmComps(b){
  const I={back:'<svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5"/></svg>',minus:'<svg viewBox="0 0 16 16"><path d="M3 8h10"/></svg>',plus:'<svg viewBox="0 0 16 16"><path d="M3 8h10M8 3v10"/></svg>',
    call:'<svg viewBox="0 0 16 16"><path d="M5.2 2.5 3 3.2c-.6 4.6 5.2 10.4 9.8 9.8l.7-2.2-2.7-1.6-1.4 1.2C7.6 9.7 6.3 8.4 5.6 6.6l1.2-1.4z"/></svg>',nav:'<svg viewBox="0 0 16 16"><path d="M13.5 2.5 2.5 7l4.8 1.7 1.7 4.8z"/></svg>',check:'<svg viewBox="0 0 16 16"><path d="m5 8.2 2 2 4-4.2"/></svg>'};
  const it=(l,h,c)=>`<div class="fm-ci${c?" "+c:""}"><span class="fm-cl">${l}</span><div class="fm-cx">${h}</div></div>`;
  const btn=(t,v)=>`<span class="fmc-btn ${v}">Button</span>`;
  const g=[
    it("Button",`<div class="fmc-bgrid"><em>Primary</em><em>Secondary</em><em>Destructive</em>${btn(0,"pri")}${btn(0,"sec")}${btn(0,"dst")}${btn(0,"pri off")}${btn(0,"sec off")}${btn(0,"dst off")}</div>`,"wide")
    +it("Button, small",`<span class="fmc-sm pri">${I.nav}Directions</span><span class="fmc-sm dst">SOS</span>`)
    +it("Icon button",`<span class="fmc-ib back" aria-label="Back">${I.back}</span><span class="fmc-ib minus" aria-label="Minus">${I.minus}</span><span class="fmc-ib plus" aria-label="Plus">${I.plus}</span><span class="fmc-ib call" aria-label="Call">${I.call}</span>`)
    +it("Link button",`<span class="fmc-link">See other options</span>`),
    it("Toggle",`<span class="fmc-tg on" aria-label="On"></span><span class="fmc-tg" aria-label="Off"></span>`)
    +it("Radio button",`<span class="fmc-rd on" aria-label="Selected"></span><span class="fmc-rd" aria-label="Unselected"></span>`)
    +it("Segmented control",`<span class="fmc-seg"><b>30 min</b><span>45 min</span></span>`)
    +it("Stepper",`<span class="fmc-step"><span class="fmc-ib minus">${I.minus}</span><b>2</b><span class="fmc-ib plus">${I.plus}</span></span>`),
    it("Chip",`<span class="fmc-chip on">On time</span><span class="fmc-chip">On time</span>`)
    +it("Status tag",`<span class="fmc-tag ok">Ready</span><span class="fmc-tag">On the way</span>`)
    +it("Verified badge",`<span class="fmc-vb" aria-label="Verified">${I.check}</span>`)];
  return `<div class="fm-comps">${b.groups.map((x,i)=>`<article class="fm-cg"><h4>${x[0]}</h4><p>${x[1]}</p><div class="fm-ctray">${g[i]}</div></article>`).join("")}</div>`;
}
function ufDiagram(b){
  const esc=t=>t.replace(/&amp;/g,"&").replace(/&/g,"&amp;"), tw=t=>Math.round(esc(t).replace(/&amp;/g,"&").length*6.9+30);
  const items=b.steps.map(x=>x[0]==="end"?{k:"end",t:x[1]}:x[0]==="step"?{k:"step",n:x[1],t:x[2]}:{k:"q",t:x[1],alt:x[2],altp:x[3],back:x[4]});
  items.forEach(it=>it.w=tw(it.t)+(it.k==="q"?16:it.k==="step"?22:0));
  const rows=b.rows||[items.length], H=38, gap=34, P=24, RS=206;
  let at=0, prev=null; const rowOf=[];
  rows.forEach((n,r)=>{ const dir=r%2?-1:1, list=items.slice(at,at+n); list.forEach(it=>{ it.r=r; it.dir=dir; it.y=P+r*RS; });
    let edge;
    list.forEach((it,k)=>{ if(k===0){ it.x=prev?prev.x+prev.w/2-it.w/2:P; edge=dir>0?it.x+it.w:it.x; }
      else if(dir>0){ it.x=edge+gap; edge=it.x+it.w; } else { it.x=edge-gap-it.w; edge=it.x; } });
    prev=list[list.length-1]; rowOf.push(list); at+=n; });
  const minX=Math.min(...items.map(i=>i.x)); items.forEach(i=>i.x+=P-minX);
  const W=Math.max(...items.map(i=>i.x+i.w))+P;
  const cx=it=>it.x+it.w/2, find=t=>items.find(i=>i.t===t);
  let lines="", alts="", nodes="";
  const arrow=(d,cls="")=>`<path d="${d}" class="uf-ln${cls}" marker-end="url(#ufArr)"/>`;
  const lab=(x,y,t)=>`<text x="${x}" y="${y}" class="uf-yn">${t}</text>`;
  items.forEach((it,i)=>{ const nx=items[i+1]; if(!nx) return;
    if(nx.r!==it.r){ lines+=arrow(`M${cx(it)} ${it.y+H}V${nx.y-3}`); if(it.k==="q") lines+=lab(cx(it)+16,it.y+H+30,"Yes"); return; }
    const a=it.dir>0?it.x+it.w:it.x, z=it.dir>0?nx.x-3:nx.x+nx.w+3; lines+=arrow(`M${a} ${it.y+H/2}H${z}`); if(it.k==="q") lines+=lab((a+z)/2,it.y+H/2-7,"Yes"); });
  const wrap=(t,n)=>{ const out=[]; let l=""; t.split(" ").forEach(w=>{ if((l+" "+w).trim().length>n){ out.push(l.trim()); l=w; } else l+=" "+w; }); if(l.trim()) out.push(l.trim()); return out; };
  items.filter(it=>it.k==="q"&&it.alt).forEach(it=>{
    const aw=tw(it.alt), ax=cx(it)-aw/2, ay=it.y+H+62;
    lines+=arrow(`M${cx(it)} ${it.y+H}V${ay-3}`," uf-no")+`<text x="${cx(it)+8}" y="${it.y+H+34}" class="uf-yn" text-anchor="start">No</text>`;
    alts+=`<g class="uf-alt"><rect x="${ax}" y="${ay}" width="${aw}" height="${H}" rx="8"/><text x="${cx(it)}" y="${ay+H/2+4.5}">${it.alt}</text>${wrap(it.altp,30).map((l,k)=>`<text x="${cx(it)}" y="${ay+H+18+k*15}" class="uf-sub">${l}</text>`).join("")}</g>`;
    const tgt=it.back&&find(it.back.replace(/^(Back to|Then on to) /,""));
    if(tgt){ const ty=tgt.y+H, rt=cx(tgt)>cx(it), sx=rt?ax+aw:ax, sy=ay+H/2, c=cx(tgt), d=rt?-8:8; lines+=arrow(`M${sx} ${sy}H${c+d}Q${c} ${sy} ${c} ${sy-8}V${ty+3}`," uf-back"); }
  });
  items.forEach(it=>{ const t=it.k==="step"?`<tspan class="uf-n">${it.n}</tspan>  ${it.t}`:it.t;
    nodes+=`<g class="uf-${it.k}"><rect x="${it.x}" y="${it.y}" width="${it.w}" height="${H}" rx="${it.k==="end"?H/2:8}"/>${it.k==="q"?`<rect class="uf-dia" x="${it.x+14}" y="${it.y+H/2-4}" width="8" height="8" transform="rotate(45 ${it.x+18} ${it.y+H/2})"/>`:""}<text x="${cx(it)+(it.k==="q"?8:0)}" y="${it.y+H/2+4.5}">${t}</text></g>`; });
  const Hh=Math.max(...items.map(i=>i.y))+H+(items.slice(-6).some(i=>i.k==="q"&&i.alt&&i.r===rows.length-1)?166:P);
  return `<div class="uf-wrap cs-wide"><svg class="uf-svg" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="User flow: ${items.map(i=>esc(i.t)).join(", then ")}"><defs><marker id="ufArr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0.8 7 4 0 7.2" class="uf-ah"/></marker></defs>${lines}${alts}${nodes}</svg></div><div class="fm-uf-notes">${b.notes.map(n=>`<div><b>${n[0]}</b><span>${n[1]}</span></div>`).join("")}</div><p class="pain-key fm-key fm-uf-key"><span><i class="fm-k-step" aria-hidden="true"></i>Screen</span><span><i class="fm-k-q" aria-hidden="true"></i>Decision</span><span><i class="fm-k-alt" aria-hidden="true"></i>Alternate path</span></p>`;
}
function blockBody(b){
  let body="";
  if(b.type==="cards"||b.type==="steps") body=vcards(b.items,b.type==="steps"?3:0);
  if(b.type==="tree") body=`<div class="tree"><span class="root">${b.root}</span><div class="groups">${b.groups.map(g=>`<div class="g"><b>${g[0]}</b>${g[1].map(x=>`<span>${x}</span>`).join("")}</div>`).join("")}</div></div>`;
  if(b.type==="converge") body=`<div class="chipset">${b.from.map(x=>`<span>${x}</span>`).join("")}<span class="to">→</span><span class="one">${b.to}</span></div>`;
  if(b.type==="compare") body=`<div class="compare"><div class="old"><span class="label">Before</span><ul>${b.old.map(x=>`<li>${x}</li>`).join("")}</ul></div><div class="new"><span class="label">After</span><ul>${b.nw.map(x=>`<li>${x}</li>`).join("")}</ul></div></div>`;
  if(b.type==="modes") body=`<div class="modes">${b.items.map((m,i)=>`<div class="mode" style="--tint:${["#ece8f6","#e4ebe0","#f3e9dc","#e3eef2"][i%4]}"><b>${m[0]}</b><p>${m[1]}</p><em>${m[2]}</em></div>`).join("")}</div>`;
  if(b.type==="flow") body=`<div class="compare"><div class="old"><span class="label">Old way</span><span class="q">${b.qOld}</span></div><div class="new"><span class="label">New way</span><span class="q">${b.qNew}</span></div></div><div class="flow">${b.lanes.map(l=>`<div class="lane${l[2]?" hi":""}"><span>${l[0]}</span>${l[1].map(x=>`<span class="st">${x}</span>`).join('<span class="ar">→</span>')}</div>`).join("")}</div>`;
  if(b.type==="persona") body=`<div class="persona"><span class="av">${b.initials}</span><div><b>${b.name}</b><p>${b.text}</p><q>${b.quote}</q></div></div>`;
  if(b.type==="logic") body=`<div class="logic"><span class="node">Visit request</span>${b.levels.map(l=>`<span class="ar">→</span><div class="lv"><span class="label">${l[0]}</span><b>${l[1]}</b><div class="who">${l[2].map(x=>`<span>${x}</span>`).join(`<i>${l[3]}</i>`)}</div></div>`).join("")}<span class="ar">→</span><span class="node ok">Approved</span></div><p class="vt-p">Approvers inside a level work in parallel; levels run one after another.</p>`;
  if(b.type==="options") body=`<div class="options">${b.items.map(o=>`<div class="opt${o[2]?" on":""}">${o[2]?'<span class="pick">★ Chosen</span>':""}<b>${o[0]}</b><p>${o[1]}</p></div>`).join("")}</div>`;
  if(b.type==="insights") body=`<div class="insights">${b.items.map(x=>`<div class="ins"><span>${x[0]}</span><span class="ar">→</span><b>${x[1]}</b></div>`).join("")}</div>`;
  if(b.type==="competitors") body=`<h3 class="comp-h">Competitor snapshot</h3><div class="comp">${b.items.map(c=>`<article class="comp-card"><h3><span aria-hidden="true">${c[0].charAt(0)}</span>${c[0]}</h3><dl>${["Core","Built for","Strength","Weakness"].map((k,i)=>`<div class="${i===3?"weak":i===2?"strong":""}"><dt>${k}</dt><dd>${c[i+1]}</dd></div>`).join("")}</dl></article>`).join("")}</div>${b.note?`<p class="comp-note">${b.note}</p>`:""}${b.pains?`<h3 class="comp-h pain-h">Pain points an interface can answer</h3><div class="pain-wrap"><table class="pain"><thead><tr><th scope="col">Pain point</th>${b.tools.map(t=>`<th scope="col">${t}</th>`).join("")}<th scope="col" class="resp">Design response</th></tr></thead><tbody>${b.pains.map(r=>`<tr><th scope="row">${r[0]}</th>${r[1].map((v,i)=>`<td data-tool="${b.tools[i]}"><i class="dot${v?" on":""}" role="img" aria-label="${v?"Applies":"Doesn't apply"}"></i></td>`).join("")}<td class="resp">${r[2]} <span class="st ${r[3]==="Designed"?"ok":r[3]==="Open"?"open":"part"}">${r[3]}</span></td></tr>`).join("")}</tbody></table></div><p class="pain-key"><span><i class="dot on"></i>The pain point applies to that tool</span><span><i class="dot"></i>Doesn't apply</span></p>`:""}${b.quote?`<blockquote class="comp-quote"><p>“${b.quote}”</p>${b.take?`<span>${b.take}</span>`:""}</blockquote>`:b.take?`<p class="comp-take">${b.take}</p>`:""}`;
  if(b.type==="health") body=`<div class="health">${b.items.map(h=>`<div class="hcard"><span class="st" style="color:${h[1]}"><i style="background:${h[1]}"></i>${h[0]}</span><b>${h[2]}</b><span>${h[3]}</span></div>`).join("")}</div>`;
  /* Phone screens (Nov 2026): mobile screens sit inside a drawn phone frame so nothing is cut at the edges */
  const phone=(src,alt)=>`<figure class="phone"><img src="${src}" alt="${alt||""}" loading="lazy" decoding="async"></figure>`;
  if(b.type==="phone") body=`${b.pts?`<ul class="fm-pts">${b.pts.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}<div class="ph-stage${(b.imgs||[]).length>1?" ph-two ph-n"+b.imgs.length:""}${b.wide?" cs-wide":""}">${(b.imgs||[b.img]).map(x=>phone(x,b.side[1])).join("")}</div>${b.q?`<q class="ph-q">${b.q}</q>`:""}`;
  if(b.type==="rejected") body=`<div class="rj">${b.items.map(x=>`<article class="rj-ex"><span class="rj-n">${x.n}</span><h3>${x.h}</h3><div class="ph-stage rj-stage">${x.imgs.map(m=>`<div class="rj-ph">${phone(m[0],x.h+" · "+m[1])}<span>${m[1]}</span></div>`).join("")}</div><dl class="rj-dl"><div><dt>Concept</dt><dd>${x.concept}</dd></div><div class="weak"><dt>Why it was rejected</dt><dd>${x.why}</dd></div></dl></article>`).join("")}</div>
<div class="comp rj-comp">${b.compare.map(c=>`<article class="comp-card"><h3>${c[0]}</h3><dl><div class="strong"><dt>Strength</dt><dd>${c[1]}</dd></div><div class="weak"><dt>Problem</dt><dd>${c[2]}</dd></div><div><dt>Rejected because</dt><dd>${c[3]}</dd></div></dl></article>`).join("")}</div>
<div class="rj-end"><p class="fx-subp">The Home screen needed to answer one question immediately:</p><q class="ph-q">${b.q}</q><ol class="chain">${b.flow.map(x=>`<li><b>${x}</b></li>`).join('<li class="ar" aria-hidden="true">→</li>')}</ol><p class="fx-subp">${b.end}</p></div>`;
  /* added for the full Top Brass case study (Nov 2026) */
  const tag=t=>{ const k=/^(done|designed)/i.test(t)?"ok":/^(open|out)/i.test(t)?"open":"part"; return `<span class="st ${k}">${t}</span>`; };
  if(b.type==="text") body=`<p class="fx-subp">${b.p}</p>`;
  /* Flightmate research, personas and empathy maps (Nov 2026, her ask): built in the site's own UI instead of Figma frame images */
  const li=a=>`<ul class="fm-li">${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
  if(b.type==="rivals") body=`<div class="comp fm-rivals">${b.items.map(r=>`<article class="comp-card"><span class="fm-tag">${r[0]}</span><h3>${r[1]}</h3><p class="fm-desc">${r[2]}</p><dl><div class="strong"><dt>Strengths</dt><dd>${li(r[3])}</dd></div><div class="weak"><dt>Gaps</dt><dd>${li(r[4])}</dd></div></dl></article>`).join("")}</div>`;
  if(b.type==="matrix"){ const M={y:["Yes","fm-y"],p:["Partly","fm-p"],n:["No","fm-n"],"-":["Not applicable","fm-na"],"?":["Not stated publicly","fm-q"]};
    const cell=(v,col)=>`<td data-tool="${col}"><i class="fm-mk ${M[v][1]}" role="img" aria-label="${M[v][0]}">${v==="-"?"—":v==="?"?"?":""}</i></td>`;
    body=`<div class="pain-wrap fm-matrix"><table class="pain"><thead><tr><th scope="col">Feature</th>${b.cols.map((c,i)=>`<th scope="col"${i===0?' class="fm-us"':""}>${c}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r=>`<tr><th scope="row">${r[0]}</th>${[...r[1]].map((v,i)=>cell(v,b.cols[i])).join("")}</tr>`).join("")}</tbody></table></div><p class="pain-key fm-key">${["y","p","n","-","?"].map(k=>`<span><i class="fm-mk ${M[k][1]}" aria-hidden="true">${k==="-"?"—":k==="?"?"?":""}</i>${M[k][0]}</span>`).join("")}</p>${b.note?`<p class="comp-note">${b.note}</p>`:""}`; }
  if(b.type==="opp") body=`<div class="comp-quote fm-opp"><p>${b.h}</p><span>${b.p}</span><div class="fm-opp-g">${b.items.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div></div>`;
  if(b.type==="uflow") body=ufDiagram(b);
  if(b.type==="comps") body=fmComps(b);
  if(b.type==="trip") body=`<div class="fm-trip"><div class="fm-trip-r"><b>${b.route}</b><span>${b.meta}</span></div><ul>${b.riders.map(r=>`<li><i class="fm-av">${r[0]}</i><span><b>${r[1]}</b>${r[2]}</span></li>`).join("")}</ul></div>`;
  if(b.type==="personas") body=`<div class="fm-ps">${b.items.map(x=>`<article class="fm-pc"><header><i class="fm-av">${x.av}</i><div><h4>${x.name}</h4><span>${x.who}</span></div></header><span class="fm-tag">${x.tag}</span><q>${x.q}</q><dl class="fm-facts">${x.facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join("")}</dl><p class="fm-desc">${x.bio}</p><h5>Goals</h5>${li(x.goals)}<h5>Frustrations</h5>${li(x.frus)}<h5>Needs from Flightmate</h5>${li(x.needs)}<h5>What matters most</h5><dl class="fm-meter">${["Price","Safety","Speed","Comfort"].map((k,i)=>`<div><dt>${k}</dt><dd role="img" aria-label="${x.m[i]} out of 5">${[1,2,3,4,5].map(n=>`<i${n<=x.m[i]?' class="on"':""}></i>`).join("")}</dd></div>`).join("")}</dl></article>`).join("")}</div>`;
  if(b.type==="empathy") body=b.items.map(x=>`<article class="fm-em"><header><i class="fm-av">${x.av}</i><div><h4>${x.name}</h4><span>${x.ctx}</span></div></header><div class="fm-em-g">${[["Says",x.says],["Thinks",x.thinks],["Does",x.does],["Feels",x.feels]].map(q=>`<div><h5>${q[0]}</h5>${li(q[1])}</div>`).join("")}</div><div class="fm-em-pg"><div class="weak"><h5>Pains</h5>${li(x.pains)}</div><div class="strong"><h5>Gains</h5>${li(x.gains)}</div></div></article>`).join("");
  if(b.type==="trade") body=`<p class="comp-take"><b>${b.h||"Trade-off."}</b> ${b.p}</p>`;
  if(b.type==="figures") body=`<div class="vt-stats">${b.items.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>`;
  if(b.type==="img") body=b.items.map(src=>`<figure class="vt-shot${b.wide?" cs-wide":""}">${b.wide?`<a href="${src}" target="_blank" rel="noopener" aria-label="Open full size">`:""}<img src="${src}" alt="${b.alt||""}" loading="lazy">${b.wide?"</a>":""}</figure>`).join("")+(b.cap?`<p class="comp-note">${b.cap}</p>`:"");
  if(b.type==="chain") body=`<ol class="chain">${b.items.map(x=>`<li><b>${x[0]}</b>${x[1]?`<span>${x[1]}</span>`:""}</li>`).join('<li class="ar" aria-hidden="true">→</li>')}</ol>`;
  if(b.type==="tracks") body=`<div class="comp">${b.items.map(t=>`<article class="comp-card"><h3><span aria-hidden="true">${t.name.charAt(0)}</span>${t.name}</h3><p class="trk-q">${t.q}</p><dl>${t.rows.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl></article>`).join("")}</div>`;
  if(b.type==="roles") body=`<div class="comp">${b.items.map(r=>`<article class="comp-card"><h3>${r[0]}</h3><p class="role-d">${r[1]}</p><p class="role-t">${r[2].map(x=>`<span>${x}</span>`).join("")}</p><dl><div><dt>Job to be done</dt><dd>“${r[3]}”</dd></div></dl></article>`).join("")}</div>`;
  if(b.type==="journey") body=`<div class="jny">${b.items.map(st=>`<article class="jny-st"><h4>${st[0]}</h4><dl>${["Doing","Thinking","Pain today","Design response"].map((k,i)=>`<div class="${i===2?"weak":i===3?"strong":""}"><dt>${k}</dt><dd>${st[i+1]}</dd></div>`).join("")}</dl></article>`).join("")}</div>`;
  if(b.type==="scope") body=`<div class="scope">${b.cols.map(c=>`<div class="scope-col"><h4>${c[0]}</h4><ul>${c[1].map(it=>`<li><span>${it[0]}</span>${it[1]?`<em>${it[1]}</em>`:""}</li>`).join("")}</ul></div>`).join("")}</div>`;
  if(b.type==="table") body=`<div class="pain-wrap"><table class="pain ctable"><thead><tr>${b.head.map(h=>`<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map((c,i)=>i===0?`<th scope="row">${c}</th>`:`<td data-col="${b.head[i]}">${Array.isArray(c)?tag(c[0])+" "+c[1]:c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  if(b.type==="tests") body=`<div class="comp">${b.items.map(t=>`<article class="comp-card"><h3>${t[0]} ${t[1]?`<em class="st part">${t[1]}</em>`:""}</h3><p class="role-d">${t[2]}</p><dl>${t[3].map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl></article>`).join("")}</div>`;
  if(b.type==="swatches") body=`<div class="vt-swatches fx-sw">${b.colors.map(x=>`<div class="vt-sw"><i style="background:${x[1]}"></i>${x[0]}<span>${x[1]}</span></div>`).join("")}</div>`;
  if(b.type==="group") body=b.parts.map(pt=>`<div class="fx-part">${pt.sh?`<h3 class="comp-h">${pt.sh}</h3>`:""}${pt.p&&pt.type!=="text"?`<p class="fx-subp">${pt.p}</p>`:""}${blockBody(pt)}</div>`).join("");
  return body;
}
function caseBlock(b,p){ if(!b.side) return ""; return vsec(b.side[0],b.side[1],blockBody(b),b.p||""); }
/* Case study screens (from Devanshi's Figma files) */
const SCREENS={
 "runway": [
  "assets/images/screen-runway-1-crop.jpg",
  "assets/images/screen-runway-2-crop.jpg",
  "assets/images/screen-runway-3-crop.jpg",
  "assets/images/screen-runway-4.jpg"
 ],
 "top-brass": [],
 "user-testing": [],
 "syndicate-research": [],
 "raahi": [],
 "flightmate": [],
 "approval-workflow-builder": [
  "assets/images/screen-approval-workflow-builder-1-crop.jpg",
  "assets/images/screen-approval-workflow-builder-2-crop.jpg",
  "assets/images/screen-approval-workflow-builder-3-crop.jpg",
  "assets/images/screen-approval-workflow-builder-4.jpg",
  "assets/images/screen-approval-workflow-builder-5.jpg"
 ]
};
Object.keys(SCREENS).forEach(k=>{ if(CASES[k]) CASES[k].screens=SCREENS[k]; });
/* Case study story: why = one reason per design decision (same order as decisions.items);
   after = what happened after launch (live projects) or where a concept landed. Facts only, from her case studies and Figma files. */
const STORY={
"jasper-colin":{why:["Two brands for two audiences would drift apart again if each site started from a blank page.","A small in-house team had to ship quickly, so type, colour and components were agreed once and reused everywhere.","AI got drafts on the page fast, but problem framing, states, edge cases and design QA needed a designer's eye.","Both sites are public, so every screen had to hold up live in the browser, not just in Figma."],
 after:{label:"After launch",h:"Two live sites, one visual language.",items:[["Live in public","jaspercolin.com and robinandberry.com are both live."],["Built on one system","Robin &amp; Berry was assembled from the Jasper Colin system instead of being designed from scratch."],["Consistent touchpoints","Both brands now share one visual language across their sites."]]}},
"runway":{why:["There was no clear starting point, so the day opens with daily status before requests and company news.","Request status was invisible. A timeline shows every stage, so nobody has to chase HR for updates.","Payroll, events and newsletters were competing with daily tasks, so they got a home of their own.","People need their balance to decide, so it comes before the leave form, not after it."],
 after:{label:"After launch",h:"Used daily by 500+ employees.",items:[["One workspace","Employees now handle attendance, leave requests and referral tracking in one place."]]}},
"signal-intelligence":{why:["With an overlay, switching between two widgets' details takes six steps; here it takes three. A Keystroke-Level Model estimate puts that at about 5.3s down to 2.65s per switch (an estimate, not a measured result).","Treating Topic and Brand as one study type with options would have mixed exploratory and evaluative analysis in every card.","Boolean syntax is where non-specialists drop off, so nobody has to start with the hardest option.","Tying each answer to a card or a spike makes it checkable, which matters more than making it clever.","No card ever shows a comparison that doesn't make sense for the chosen mode."],
 after:{label:"Where it stands",h:"Designed, not built yet.",items:[["Design stage","Signal Intelligence hasn't been built or tested yet, so there are no results to report."],["What we'd track after launch","Time to the first launched study, spikes explained in-page, time to evidence and weekly dashboard revisits."]]}},
"user-testing":{why:["Nine test types and seven kinds of survey would feel like sixteen tools if each had its own builder.","Words like “card sort” or “SUPR-Q” make people pause. Choosing a method shouldn't need a research glossary.","Setup sprawls across screeners, tests, questions and branching. The sidebar keeps the whole study in order.","A heatmap answers a first-click test; a score answers SUS. One chart for everything would hide the answer."],
 after:{label:"Where it landed",h:"Sixteen methods, one pattern.",items:[["One builder","Every test and survey uses the same structure, so learning one means knowing them all."],["Room to grow","Shared components for tests, questions, charts and modals let new methods slot in."],["Hours of video, summarised","AI pulls pain points, quotes and sentiment moments out of session recordings."]]}},
"syndicate-research":{why:["Listing every approach side by side made the product feel like a catalogue, not a guide.","Teams had to weigh budget and time before committing, and the tradeoffs were hidden.","Returning teams come back to the same trackers and studies. They shouldn't have to hunt for them.","Researchers need to trust the survey they send, so every AI change can be kept, edited or undone."],
 after:{label:"Where it landed",h:"A guided choice, on web and mobile.",items:[["Four clear modes","Tracker, Research, Quick Research and Omnibus each state their purpose, turnaround and output."],["Web and mobile","The same entry points work on a 393px screen."],["A UI kit for both","Refined UX/UI delivered with a UI kit for web and mobile."]]}},
"raahi":{why:["People know the feeling they want, not the place, so the app asks about the trip first.","Hotels, transport and plans one after another cause decision overload. A match score narrows the choice.","Travellers jump between 7+ apps for one trip, and their saved Reels already show what they love.","Itineraries were dry PDFs and too hard to change on the go."],
 after:{label:"What happened next",h:"A four-day concept, end to end.",items:[["Designed in four days","Onboarding, matched destinations, the AI itinerary and live trip mode, as one connected iOS flow."],["A concept","Raahi hasn't launched; it's a design concept."]]}},
"flightmate":{why:["Splitting the fare equally made riders going further pay the same as those dropped first: a 9 km ride cost as much as a 17 km one.","Like airport ride-sharing today, matching only once you're outside means groups form late and nobody knows who they'll get.","Strangers swapping numbers and messages raised safety worries, especially for women travelling alone at night."],
 after:{label:"What's next",h:"Next steps.",items:[["Usability testing","Test the booking flow with five or six passengers arriving at Terminal 3."],["Airport partnership","Dedicated Flightmate pickup zones and signage at T3 arrivals."],["Driver app","A companion app for drivers with the drop order, timer and payouts."]]}},
"approval-workflow-builder":{why:["Separate pages lost people and one long form was hard to scan, so a guided modal won in ideation.","Priya pauses at words like “condition” or “AND/OR”, and she won't ask for help.","Rules are invisible until something breaks, so the path is shown while it's built.","Setup gets interrupted, and closing the builder could lose work."],
 after:{label:"What happened next",h:"Delivered in five days, ready to test.",items:[["Not tested yet","A short test plan is ready; next up are the approver side and templates."],["Next time","I'd talk to users on day one."]]}}
};
Object.keys(STORY).forEach(k=>{ if(CASES[k]) Object.assign(CASES[k],STORY[k]); });
/* Case study page, laid out like the VoiceToNotes case study Devanshi picked as a reference:
   big title, a meta row, the cover, then centred sections (about, challenge, process, research diagrams, decisions).
   Fewer screens: one walkthrough video at most, plus at most 3 screens, each full width between text sections. */
const MAX_SCREENS=3;
function renderCase(slug){
  const c=CASES[slug], p=projBySlug(slug), slugs=Object.keys(CASES), nx=slugs[(slugs.indexOf(slug)+1)%slugs.length], np=projBySlug(nx);
  const shot=(src,alt,isVid,poster)=>`<figure class="vt-shot${isVid?" vid":""}">${isVid?`<video src="${src}" poster="${poster}" controls playsinline preload="none"></video>`:`<img src="${src}" alt="${alt}" loading="lazy">`}</figure>`;
  /* split media blocks into: the walkthrough video, up to 3 featured screens with their text, and text-only highlights */
  let video=null; const feats=[], notes=[];
  c.blocks.filter(b=>b.type==="media").forEach(b=>{
    const vid=b.items.find(s=>/\.mp4/.test(s)), imgs=b.items.filter(s=>!/\.mp4/.test(s));
    if(vid&&!video){ const [src,pst]=vid.split("|"); video={src,poster:pst||src.replace(/\.mp4$/,"-poster.webp"),side:b.side,p:b.p}; return; }
    if(imgs.length&&feats.length<MAX_SCREENS) feats.push({img:imgs[0],side:b.side,p:b.p});
    else if(b.p) notes.push([b.side[1],b.p]);
  });
  const pool=[...c.blocks.filter(b=>b.type==="shot").map(b=>b.img),...(c.screens||[])].filter(s=>s&&!feats.some(f=>f.img===s));
  const extra=pool.slice(0,Math.max(0,MAX_SCREENS-feats.length));
  const between=src=>`<div class="wrap vt-shot-wrap reveal"><div class="fx-grid"><span></span><div class="fx-main">${shot(src,p.name+" screen")}</div></div></div>`;

  /* Story order she asked for (Nov 2026): the problem, my decisions and why, what happened after launch */
  const mine=c.mine?vsec("My role",c.mine.h,vcards(c.mine.items,2)+(c.mine.learned?`<p class="comp-take"><b>What I learned.</b> ${c.mine.learned}</p>`:""),c.mine.p):"";
  const challenge=vsec("The problem",c.problem.h,vcards(c.problem.items,c.problem.items.length===4?2:3),`${c.overview[0]} ${c.overview[1].replace(/<[^>]+>/g,"")}`);
  const research=c.blocks.filter(b=>b.type!=="media"&&b.type!=="shot").map(b=>caseBlock(b,p));
  const walk=video?vsec(video.side[0],video.side[1],shot(video.src,"",true,video.poster),video.p):"";
  const dec=c.decisions.items, why=c.why||[];
  const decisions=vsec("My decisions, and why",c.decisions.h,`<div class="vt-cards vt-decs" style="--cols:${dec.length===4?2:3}">${dec.map((it,i)=>`<div class="vt-card"><h3>${it[0]}</h3><p>${it[1]}</p>${why[i]?`<p class="vt-why"><b>Why</b>${why[i]}</p>`:""}</div>`).join("")}</div>`);
  const featSecs=feats.map(f=>vsec(f.side[0],f.side[1],shot(f.img,p.name+" · "+f.side[1]),f.p));
  const more=notes.length?vsec("Also inside","More of the product.",vcards(notes,notes.length===1?1:notes.length%3===0?3:2)):"";
  const af=c.after;
  const after=af?vsec(af.label,af.h,(c.stats?`<div class="vt-stats">${c.stats.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>`:"")+(af.items.length?`<div class="vt-after">${vcards(af.items,af.items.length===1?1:af.items.length%3===0?3:2)}</div>`:"")):"";
  const learn=c.learnings&&c.learnings.length?vsec("Learnings","What I'd carry forward.",vcards(c.learnings,3)):"";

  /* plain screens (no text of their own) go one after each early text section */
  let out="";
  if(c.blocks.some(b=>b.type==="decisions")){
    /* full case study (Top Brass): every block in the order written, decisions where the marker sits, all images of a media block */
    const media=b=>{ const vid=b.items.find(x=>/\.mp4/.test(x)); if(vid){ const [src,pst]=vid.split("|"); return vsec(b.side[0],b.side[1],shot(src,"",true,pst||src.replace(/\.mp4$/,"-poster.webp")),b.p); }
      return vsec(b.side[0],b.side[1],b.items.map(x=>shot(x,p.name+" · "+b.side[1])).join(""),b.p); };
    out=[mine,challenge,...c.blocks.map(b=>b.type==="decisions"?decisions:b.type==="media"?media(b):b.type==="shot"?between(b.img):caseBlock(b,p)),after,learn].filter(Boolean).join("");
  } else {
  const parts=[mine,challenge,...research,walk,decisions,...featSecs,more,after,learn].filter(Boolean);
  const slotsAt=[0,1,parts.length-2];
  parts.forEach((s,i)=>{ out+=s; slotsAt.forEach((at,k)=>{ if(at===i&&extra[k]) out+=between(extra[k]); }); });
  }

  /* Page frame (Nov 2026, her ask: laid out like rachelchen.tech/projects/figma): a contents list fixed on the left,
     the wide cover first, then the title, a row of details and the intro, then narrow sections, each a thin rule,
     a small grey label and a serif heading. Every labelled section gets an id so the contents list can jump to it. */
  const ids={};
  const body=(out+vsec("In one line","",`<q class="fx-quote">${c.quote}</q>`)).replace(/<section class="fx-row reveal"><div class="wrap"><div class="fx-grid"><span class="fx-label">([^<]+)<\/span>/g,(m,l)=>{
    let id="cs-"+l.toLowerCase().replace(/&amp;/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); while(ids[id]) id+="-x"; ids[id]=l;
    return m.replace('<section class="fx-row reveal"',`<section class="fx-row reveal" id="${id}"`); });
  const toc=[["cs-overview","Overview"],...Object.entries(ids)];
  return `<div class="page vt fx cs2" style="--acc:${p.ac};--tint:${p.bg}">
<nav class="cs-toc" aria-label="On this page">${toc.map(([id,l],i)=>`<button type="button" data-to="${id}"${i===0?' class="on"':""}>${l}</button>`).join("")}</nav>
<section class="fx-top" id="cs-overview"><div class="wrap">
  <figure class="vt-cover fx-cover cs-cover">${slot(p.img,p.name+" cover").replace('loading="lazy"','fetchpriority="high"')}</figure>
  <div class="cs-head">
    <h1 class="fx-title">${p.name}</h1>
    <dl class="fx-meta">${c.meta.map(m=>`<div><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join("")}</dl>
    <p class="fx-intro">${c.intro}</p>
  </div>
</div></section>
${body}
<section class="fx-row reveal cs2-next"><div class="wrap"><div class="fx-grid"><span class="fx-label">Next project</span><div class="wk-grid cs2-nx">${wcard(np)}</div></div></div></section>
</div>`;
}
/* contents list on a case study: jumps to a section (buttons, since the site routes on the #hash), marks the section
   being read, and fades out once the footer comes into view */
function csToc(){
  const nav=document.querySelector(".cs-toc"); if(!nav) return;
  const btns=[...nav.querySelectorAll("button")], secs=btns.map(b=>document.getElementById(b.dataset.to)).filter(Boolean);
  btns.forEach(b=>b.addEventListener("click",()=>{ const t=document.getElementById(b.dataset.to); if(t) window.scrollTo({top:t.getBoundingClientRect().top+scrollY-(b.dataset.to==="cs-overview"?0:96),behavior:reduce?"auto":"smooth"}); }));
  const ft=document.querySelector("footer");
  const tick=()=>{ if(!nav.isConnected){ removeEventListener("scroll",onS); return; }
    let cur=secs[0]; secs.forEach(s=>{ if(s.getBoundingClientRect().top<innerHeight*.35) cur=s; });
    btns.forEach(b=>{ const on=b.dataset.to===cur.id; if(on&&!b.classList.contains("on")&&nav.scrollHeight>nav.clientHeight) nav.scrollTo({top:b.offsetTop-nav.clientHeight/2}); b.classList.toggle("on",on); });
    nav.classList.toggle("off",!!ft&&ft.getBoundingClientRect().top<innerHeight*.9); };
  let q=false; const onS=()=>{ if(q) return; q=true; requestAnimationFrame(()=>{ q=false; tick(); }); };
  addEventListener("scroll",onS,{passive:true}); tick();
}

/* ---------- Top-level pages (Nov 2026): Work (first page), About, Playground, Journal. Reached from the dock. ---------- */
const TOP=["work","about","playground","journal"];
const projMeta=p=>{const c=CASES[slugOf(p.name)]||{}; return [(c.kicker||"").split(" · ")[0],c.year].filter(Boolean).join(" · ");};
/* captions describe the project instead of naming it (no "Jasper Colin", "Runway"...) */
/* Work card banners (Nov 2026 redesign, at her request): a soft tinted field (blue / yellow, checkerboard like the journal tiles)
   with one clean product screen rising from the bottom right; phone projects show their phones centred. No text on the banner. */
/* Work card banners (Nov 2026, from the reference she sent): each project gets one of six quiet styles, so the grid has variety
   without loud colour. grad = soft gradient + name; screen = product screen running off the right and bottom; feat = white card
   with an icon and a big line; mark = wordmark on a dotted texture; rise = phones rising from the bottom on a soft tone; dark = the same on a dark card. */
const CI={
 signal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12a7 7 0 0 1 14 0M8.5 12a3.5 3.5 0 0 1 7 0"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><path d="M12 13.5V20"/></svg>',
 flow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="7" height="5" rx="1.5"/><rect x="14" y="15" width="7" height="5" rx="1.5"/><path d="M6.5 9v3.5a2 2 0 0 0 2 2h9v.5"/><path d="m15.5 12.5 2 2-2 2"/></svg>',
 test:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M8.5 11l1.8 1.8 3.4-3.6"/></svg>'};
const CARD_ART={
 "jasper-colin":{t:"grad",title:"Two brands.<br>One visual language."},
 "runway":{t:"track",title:"Runway",tag:"Leave request",steps:["Submitted","Manager","HR","Approved"]},
 "signal-intelligence":{t:"feat",ic:"signal",title:"Signal<br>intelligence"},
 "user-testing":{t:"mark",ic:"test",title:"User Testing"},
 "syndicate-research":{t:"tiles",title:"What do you need to learn?",items:["Tracker","Research","Quick Research","Omnibus"]},
 "raahi":{t:"ticket",title:"Raahi",from:"Delhi",to:"Mussoorie",meta:["12 – 17 Aug","Friends · 5"],badge:"92% match"},
 "approval-workflow-builder":{t:"feat",ic:"flow",title:"Approvals in<br>five calm steps",tone:"sun"},
 "flightmate":{t:"flight",from:["JFK","New York"],to:["DEL","Delhi · T3"],riders:["RM","MT","AS","VR"],chip:"4 flightmates · 1 cab",line:["Share the ride home","with people from your flight."]}};
/* Flightmate banner, take 3 (Nov 2026, her ask: the site's brand colours, a travel and flight pattern): soft sky and
   sand drifting behind a dashed flight path; the plane flies JFK → DEL, the path fills in yellow behind it, and on
   landing the four flightmates gather into one cab. */
const flightArt=a=>{
  const arc="M48 118 Q150 6 252 118", plane='<path d="M-8 -1.3 2.5 -1.3 7.5 0 2.5 1.3 -8 1.3Z M-1.5 -1.2 -4.5 -8 -1.8 -8 3 -1.2Z M-1.5 1.2 -4.5 8 -1.8 8 3 1.2Z M-8 -1 -9.6 -4 -8.2 -4 -6 -1Z M-8 1 -9.6 4 -8.2 4 -6 1Z"/>';
  const mv=reduce?`transform="translate(150 62)"`:"";
  return `<span class="wc-fl"><span class="wc-fl-bg" aria-hidden="true"><i></i><i></i><i></i></span><svg class="wc-fl-s" viewBox="0 0 300 170" aria-hidden="true">
<path d="${arc}" class="wc-fl-arc"/><path d="${arc}" class="wc-fl-trail" pathLength="1"/>
<circle cx="48" cy="118" r="3.6" class="wc-fl-pt"/><circle cx="252" cy="118" r="3.6" class="wc-fl-pt wc-fl-to"/>
<text x="48" y="138" class="wc-fl-code">${a.from[0]}</text><text x="48" y="150" class="wc-fl-city">${a.from[1]}</text>
<text x="252" y="138" class="wc-fl-code">${a.to[0]}</text><text x="252" y="150" class="wc-fl-city">${a.to[1]}</text>
<g class="wc-fl-plane" ${mv}>${plane}${reduce?"":`<animateMotion dur="6s" repeatCount="indefinite" rotate="auto" keyPoints="0;1;1" keyTimes="0;.62;1" calcMode="spline" keySplines=".45 0 .55 1;0 0 1 1" path="${arc}"/>`}</g>
</svg><span class="wc-fl-mates" aria-hidden="true">${a.riders.map(r=>`<i>${r}</i>`).join("")}<em>${a.chip}</em></span><span class="wc-fl-t"><b>${a.line[0]}</b> ${a.line[1]}</span></span>`;
};
/* Flightmate banner (Nov 2026, her reference: a dark card with glowing voice-style waves over slowly moving colour).
   Three glowing lines whose shape morphs (SVG animate), brighter in the middle and fading at both ends. */
const waveArt=a=>{
  const W=400,H=120,N=56, line=(amp,k,ph)=>{let d=""; for(let i=0;i<=N;i++){const x=i/N, env=Math.exp(-Math.pow((x-.5)/.24,2)), y=H/2+amp*env*Math.sin(k*x*Math.PI*2+ph)*(.6+.4*Math.cos(3*x*Math.PI*2+ph*1.7)); d+=(i?"L":"M")+(x*W).toFixed(1)+" "+y.toFixed(1);} return d;};
  const lines=[[54,2.2,0,"#3FA9F5",4,"6s"],[44,3.1,2,"#1E6FD9",3.4,"8s"],[30,1.6,4,"#7FD1F7",2.4,"10s"]];
  const paths=lines.map(([amp,k,ph,c,w,dur])=>{ const f=[0,1.6,3.1,4.7,0].map(o=>line(amp*(o?(.7+.3*Math.sin(o*1.3)):1),k,ph+o)); return `<path d="${f[0]}" stroke="${c}" stroke-width="${w}">${reduce?"":`<animate attributeName="d" dur="${dur}" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1;.45 0 .55 1" values="${f.join(";")}"/>`}</path>`; }).join("");
  return `<span class="wc-wv"><span class="wc-wv-bg" aria-hidden="true"><i></i><i></i><i></i></span><svg class="wc-wv-s" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wvFade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".18" stop-color="#fff"/><stop offset=".82" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="wvMask"><rect width="${W}" height="${H}" fill="url(#wvFade)"/></mask><filter id="wvGlow" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g fill="none" stroke-linecap="round" mask="url(#wvMask)" filter="url(#wvGlow)">${paths}</g></svg><span class="wc-wv-t"><b>${a.line[0]}</b> <em>${a.line[1]}</em> ${a.line[2]}</span></span>`;
};
const cardArt=a=>a.t==="grad"?`<span class="wc-gt">${a.title}</span>`
  :a.t==="feat"?`<span class="wc-fc wc-ic-${a.ic}"><span class="wc-fi">${CI[a.ic]}</span><span class="wc-ft">${a.title}</span></span>`
  :a.t==="mark"?`<span class="wc-mk"><span class="wc-mi">${CI[a.ic]}</span>${a.title}</span>`
  /* Nov 2026: banners for the projects that used screens, drawn from each product's own idea instead of a screenshot */
  :a.t==="track"?`<span class="wc-tk"><span class="wc-tk-top"><b>${a.title}</b><em>${a.tag}</em></span><span class="wc-tk-line">${a.steps.map((x,i)=>`<span class="wc-tk-st${i<2?" on":""}"><i></i>${x}</span>`).join("")}</span></span>`
  :a.t==="tiles"?`<span class="wc-tl"><span class="wc-tl-q">${a.title}</span><span class="wc-tl-g">${a.items.map((x,i)=>`<span class="wc-tl-i${i===0?" on":""}"><i></i>${x}</span>`).join("")}</span></span>`
  :a.t==="ticket"?`<span class="wc-tt"><span class="wc-tt-a"><span class="wc-tt-k">${a.title}</span><span class="wc-tt-r"><b>${a.from}</b><span class="wc-tt-p" aria-hidden="true"><i></i></span><b>${a.to}</b></span><span class="wc-tt-m">${a.meta.map(x=>`<span>${x}</span>`).join("")}</span></span><span class="wc-tt-b"><em>${a.badge}</em></span></span>`
  :a.t==="flight"?flightArt(a)
  :a.t==="wave"?waveArt(a)
  :a.t==="mates"?`<span class="wc-fm"><span class="wc-fm-top"><b>${a.title}</b><span class="wc-fm-rt">${a.route[0]}<i aria-hidden="true"></i>${a.route[1]}</span></span><span class="wc-fm-list">${a.riders.map(r=>`<span class="wc-fm-r"><i>${r[0]}</i><b>${r[1]}</b><em>${r[2]}</em></span>`).join("")}</span><span class="wc-fm-ft"><span><b>${a.share}</b> your share</span><em>${a.badge}</em></span></span>`
  :a.t==="status"?`<span class="wc-ss">${a.items.map(x=>`<span class="wc-ss-r" style="--c:${x[1]}"><i></i><span><b>${x[2]}</b><em>${x[0]}</em></span></span>`).join("")}</span>`
  :a.ph?`<span class="wc-phs">${a.ph.map(x=>`<span class="phone"><img src="${x}" alt="" loading="lazy" decoding="async"></span>`).join("")}</span>`
  :`<img class="wc-shot" src="${a.img}" alt="" loading="lazy" decoding="async">`;
const wcard=p=>{const d=p.line.replace(/\.$/,""), art=CARD_ART[slugOf(p.name)]; return `<a class="wcard" href="#${slugOf(p.name)}" aria-label="${d}, case study"><div class="wc-art${art?` wc-v wc-${art.t}${art.bg?" wc-bg-"+art.bg:""}${art.tone?" wc-tone-"+art.tone:""}`:""}">${art?cardArt(art):`<img src="${p.card||p.img}" alt="" loading="lazy" decoding="async">`}<span class="wc-hover" aria-hidden="true"><span>View case study <i>→</i></span></span></div><p class="wc-cap"><b>${d}</b><span class="sl">/</span><span>${projMeta(p)}</span></p></a>`;};
/* Journal tiles (Nov 2026 redesign): same feel as the project cards. A quiet tinted banner with a small drawn,
   moving object from the entry's idea, a category tag, and the title + reading time underneath. */
const JART={
 "job-hunt-tracking":`<span class="ja-board">${[["Applied",["UX designer"]],["Interview",["UI designer"]],["Offer",[]]].map(c=>`<span class="ja-col"><em>${c[0]}</em><span class="ja-slot"></span>${c[1].map(x=>`<span class="ja-chip">${x}</span>`).join("")}</span>`).join("")}<span class="ja-chip ja-move">Product designer</span></span>`,
 "blinkit-room":`<span class="ja-cart"><span class="ja-cart-h"><b>Shared cart</b><span class="ja-avs"><i>A</i><i>R</i><i>S</i></span></span><span class="ja-items">${["Milk","Bread","Coffee"].map((x,i)=>`<span class="ja-it" style="--i:${i}"><span>${x}</span><i></i></span>`).join("")}</span><span class="ja-split"><span>Split 3 ways</span><span class="ja-bar"><i></i><i></i><i></i></span></span></span>`,
 "feature-trap":`<span class="ja-tool"><span class="ja-tool-bar"><span class="ja-core">Send</span>${["Filters","AI","Themes","Stickers","Polls","Boost"].map((x,i)=>`<span class="ja-f" style="--i:${i}">${x}</span>`).join("")}</span><span class="ja-tool-n">Features <b>+6</b> · Clarity <b class="ja-down">↓</b></span></span>`,
 "good-vs-addictive-ux":`<span class="ja-scale"><span class="ja-q">Helpful or addictive?</span><span class="ja-track"><span class="ja-knob"></span></span><span class="ja-ends"><span>Helpful</span><span>Addictive</span></span></span>`};
const jtile=p=>`<a class="wcard jtile" href="#${p.slug}" aria-label="${p.t.replace(/"/g,"&quot;")}, journal entry"><div class="wc-art wc-v jt-v" style="--tint:${p.tint}"><span class="jt-tag">${p.cat}</span>${JART[p.slug]||`<span class="ja-fallback">${p.t}</span>`}<span class="wc-hover" aria-hidden="true"><span>Read entry <i>→</i></span></span></div><p class="wc-cap"><b>${p.t}</b><span class="sl">/</span><span>${p.cat.charAt(0)+p.cat.slice(1).toLowerCase()} · ${readTime(p)} min read</span></p></a>`;
const ptop=(h,sub)=>`<section class="wrap pg-top"><h1 class="pg-h">${h}</h1>${sub?`<p class="pg-sub">${sub}</p>`:""}</section>`;
const shead=(h,sub)=>`<div class="s-head"><h2>${h}</h2>${sub?`<p>${sub}</p>`:""}</div>`;
/* About: photos of Devanshi at the end, in small groups with a heading over each group (no numbers) */
const ME_PHOTOS=[
 ["Me",[["portrait.jpg","Portrait of Devanshi"],["hero-selfie.jpg","Devanshi smiling at the camera"],["life-tiny-mirror.jpg","Devanshi in a tiny pocket mirror on her desk"]]],
 ["At work",[["life-coffee-award.jpg","Devanshi holding her award at the Jasper Colin annual event"]]],
 ["In the hills",[["life-cafe-view.jpg","Devanshi at a café looking out over misty hills"],["life-hills.jpg","Devanshi on a brick lookout in the fog"]]],
 ["Nights out",[["life-night-out.jpg","Devanshi smiling on a night out"],["life-laughing.jpg","Devanshi laughing at dinner"],["life-dinner-mirror.jpg","A mirror selfie on a night out"]]]
];
/* Things I like: removed from About for now (Nov 2026); she will add more photos later */
const LIKES=[[IMG_DRAW1,"Painting"],[IMG_DRAW2,"Painting"],[IMG_DRAW3,"Painting"],[IMG_DRAW5,"Painting"]];
/* Playground: 9-piece jigsaws of her drawings and her two quote cards */
const PUZZLES=[
 {id:"d1",img:IMG_DRAW1},{id:"d2",img:IMG_DRAW2},{id:"d3",img:IMG_DRAW3},{id:"d4",img:IMG_DRAW4},
 {id:"d5",img:IMG_DRAW5},{id:"d6",img:IMG_DRAW6},{id:"d7",img:IMG_DRAW7},{id:"d8",img:IMG_DRAW8},
 {id:"q1",q:1,label:"An eye for detail"},{id:"q2",q:2,label:"Make it simple"}
];
/* Notes wall: shared storage is set up once Devanshi picks a service. Until then notes stay on the visitor's device. */
/* Notes wall storage: a Supabase project (table + rules in supabase/notes.sql). Fill in the Project URL and the
   publishable (anon) key from Supabase > Project Settings > API. Both are public by design; the table rules decide what visitors can do.
   Empty = notes stay in the visitor's own browser. */
const NOTES_DB={url:"https://jcgmbgvtuwhaehfrujgr.supabase.co",key:"sb_publishable_9-0B5P8yysPSYFUsZbrjpg_Yqsikf0E"};
const NOTES_API=!!(NOTES_DB.url&&NOTES_DB.key);

const PAGES={
work:()=>`<div class="page">
${`<section class="wrap wk-top">
  <h1 class="wk-h">Devanshi Sharma believes good design should feel effortless.</h1>
  <div class="wk-meta">
    <div><span>Currently</span><p>Designing at Jasper Colin,<br>in Delhi NCR, India</p></div>
    <div><span>Previously</span><p>Two years in primary research, interviewing respondents<br>and turning their answers into insights.</p></div>
  </div>
</section>`}
<section class="wrap"><div class="wk-grid">${PROJECTS.map(wcard).join("")}</div></section>
</div>`,

journal:()=>`<div class="page">
${ptop("Journal",`${POSTS.length} entries, written over coffee.`)}
<section class="wrap"><div class="wk-grid">${POSTS.map(jtile).join("")}</div></section>
</div>`,

about:()=>`<div class="page">
<section class="wrap pg-top ab-top">
  <h1 class="pg-h">I start with people, <span class="grey">then design products that are useful, calm and easy to love.</span></h1>
  <div class="wk-meta ab-bio"><div>
    <p>I'm a product designer with a researcher's lens, most interested in tools that help people make clearer decisions.</p>
    <p>I started out in user research, running interviews, writing surveys and digging through data, before moving into design. These days I take products from rough UX flows to final UI, and I still begin every project by finding out what's actually getting in people's way. I especially enjoy untangling messy information architecture and building systems that stay consistent as they grow.</p>
    <p>Outside of designing, I draw, travel, hike, and hunt for yummy food.</p>
    <p>I'm on the lookout for full-time roles. Reach out if you wanna be friends or colleagues!</p>
  </div></div>
</section>

<section class="wrap ab-sec" id="sec-skills">
  ${shead("Skills &amp; tools","Filter by area to see where each skill fits.")}
  <div class="sk-filters" role="group" aria-label="Filter skills">${[["all","All"],...Object.entries(SKILL_AREAS)].map(([k,v],i)=>`<button type="button" class="sk-f" data-f="${k}" aria-pressed="${i===0}">${v}</button>`).join("")}</div>
  <ul class="sk-list">${SKILLS.map(([n,a])=>`<li class="sk" data-a="${a}">${n}</li>`).join("")}</ul>
</section>

<section class="wrap ab-sec" id="sec-talks">
  ${shead("Workshops &amp; speaking","Sharing what I know. Learning even more.")}
  <div class="tk2-list">${TALKS.map(talk).join("")}</div>
</section>

<section class="wrap ab-sec">
  ${shead("Recommendations","Kind words from people I've worked with.")}
  <div class="tst-row" id="tRow">${TESTIMONIALS.map(tcard).join("")}</div>
</section>

<section class="wrap ab-sec ab-photos">
  <div class="ph-grid">${ME_PHOTOS.map(([h,ps])=>ps.map((p,i)=>`<figure class="ph"><span class="ph-h"${i?' aria-hidden="true"':""}>${i?"&nbsp;":h}</span><img src="assets/images/${p[0]}" alt="${p[1]}" loading="lazy" decoding="async"></figure>`).join("")).join("")}</div>
</section>
</div>`,

playground:()=>`<div class="page">
${ptop("Playground","Three small things to play with while you're here.")}
<section class="wrap pg-wrap">
  <div class="seg" role="tablist" aria-label="Playground">
    <button type="button" role="tab" id="tab-puzzle" aria-controls="pg-puzzle" aria-selected="true">Jigsaw puzzles</button>
    <button type="button" role="tab" id="tab-pong" aria-controls="pg-pong" aria-selected="false">Pong</button>
    <button type="button" role="tab" id="tab-notes" aria-controls="pg-notes" aria-selected="false">Notes wall</button>
  </div>
  <div class="pg-pane" id="pg-puzzle" role="tabpanel" aria-labelledby="tab-puzzle">
    <p class="pg-lead">Pick one of my drawings or quote cards, then drag the 9 pieces into place.</p>
    <div class="jz-pick" role="group" aria-label="Choose a puzzle">${PUZZLES.map((p,i)=>`<button type="button" class="jz-th${p.q?" q q"+p.q:""}" data-i="${i}" aria-pressed="${i===0}" aria-label="${p.q?p.label:"Painting "+p.id.slice(1)}">${p.img?`<img src="${p.img}" alt="" loading="lazy">`:`<span>${p.q===1?"detail.":"simple."}</span>`}</button>`).join("")}</div>
    <div class="jz-bar"><span class="jz-stat" id="jzStat" aria-live="polite">0 of 9 placed</span><button type="button" class="jz-btn" id="jzShuffle">Shuffle again</button></div>
    <div class="jz-area" id="jzArea"></div>
  </div>
  <div class="pg-pane" id="pg-pong" role="tabpanel" aria-labelledby="tab-pong" hidden>
    <p class="pg-lead">Move your mouse or finger (or press ↑ ↓) to move your paddle. First to 5 wins.</p>
    <div class="pg-bar"><span class="sr" id="pgScore" aria-live="polite">You 0 · 0 Computer</span><button type="button" class="jz-btn ghost" id="pgRestart">Restart</button></div>
    <div class="pg-stage"><canvas id="pgCanvas" aria-label="Pong game. You are the left paddle; the computer is the right paddle." role="img"></canvas></div>
  </div>
  <div class="pg-pane" id="pg-notes" role="tabpanel" aria-labelledby="tab-notes" hidden>
    <p class="pg-lead">Leave a thought, a quote or just a hello. No sign-in, just a note.</p>
    <div class="nt-grid" id="ntGrid">
      <div class="nt nt-new" id="ntNew">
        <button type="button" class="nt-open" id="ntOpen"><span aria-hidden="true">+</span> New note</button>
        <form class="nt-form" id="ntForm" hidden>
          <label class="sr" for="ntText">Your note</label>
          <textarea id="ntText" maxlength="240" rows="3" placeholder="Write a thought or a quote…" required></textarea>
          <label class="sr" for="ntName">Your name</label>
          <input id="ntName" maxlength="40" placeholder="Name (optional)">
          <div class="nt-row"><span class="nt-left" id="ntLeft">240</span><button type="button" class="jz-btn ghost" id="ntCancel">Cancel</button><button type="submit" class="jz-btn">Post</button></div>
        </form>
      </div>
    </div>
    <p class="nt-local" id="ntMsg">${NOTES_API?"Thank you for your kind words!":"Notes are kept on this device for now."}</p>
  </div>
</section>
</div>`
};

/* ---------- Playground: tabs ---------- */
function playground(){
  const tabs=[...document.querySelectorAll(".seg [role=tab]")]; if(!tabs.length) return;
  const show=id=>{tabs.forEach(t=>{const on=t.id==="tab-"+id; t.setAttribute("aria-selected",on); document.getElementById(t.getAttribute("aria-controls")).hidden=!on;}); if(id==="puzzle") jigsaw.fit(); if(id==="pong") pong.show(); else pong.hide();};
  tabs.forEach(t=>t.addEventListener("click",()=>show(t.id.slice(4))));
  jigsaw.init(); notesWall(); pong.init();
}

/* ---------- Pong (Nov 2026, her ask): a small game of Pong in the site's look. The paper is the court, a hairline
   dashed net, navy paddles and the site cursor's blue square as the ball. You're the left paddle (mouse, finger
   or the arrow keys); the computer plays the right one. First to 5 wins. Plays only while its tab is open. ---------- */
const pong=(()=>{
  const W=800,H=500,PW=10,PH=88,PX=28,B=14,WIN=5;
  let cv,ctx,ro,raf=0,last=0,visible=false,state="ready",wait=0,keys={up:false,down:false};
  let you,cpu,ball,score;
  const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const reset=()=>{ you={y:H/2-PH/2,ty:H/2-PH/2}; cpu={y:H/2-PH/2}; score=[0,0]; serve(Math.random()<.5?1:-1); state="ready"; label(); };
  const serve=dir=>{ const a=(Math.random()*.6-.3); ball={x:W/2-B/2,y:H/2-B/2,vx:dir*340*Math.cos(a),vy:340*Math.sin(a)}; };
  const label=()=>{ const el=document.getElementById("pgScore"); if(el) el.textContent=`You ${score[0]} · ${score[1]} Computer`; };
  const size=()=>{ if(!cv) return; const r=cv.getBoundingClientRect(); if(!r.width) return; const d=Math.min(2,devicePixelRatio||1);
    cv.width=Math.round(r.width*d); cv.height=Math.round(r.width*H/W*d); ctx.setTransform(cv.width/W,0,0,cv.height/H,0,0); draw(); };
  const toY=e=>{ const r=cv.getBoundingClientRect(); return (e.clientY-r.top)/r.height*H; };
  const start=()=>{ if(state==="ready"||state==="over"){ if(state==="over") reset(); state="play"; last=0; loop(); } };
  const step=dt=>{
    /* your paddle: follows the pointer, or the arrow keys */
    if(keys.up) you.ty-=520*dt; if(keys.down) you.ty+=520*dt;
    you.ty=Math.max(0,Math.min(H-PH,you.ty)); you.y+=(you.ty-you.y)*Math.min(1,dt*18);
    /* computer: chases the ball when it's coming, drifts home when it isn't, and isn't perfect */
    const aim=ball.vx>0?ball.y+B/2-PH/2+Math.sin(ball.x/90)*18:H/2-PH/2, sp=(ball.vx>0?300:160)*dt;
    cpu.y+=Math.max(-sp,Math.min(sp,aim-cpu.y)); cpu.y=Math.max(0,Math.min(H-PH,cpu.y));
    if(state!=="play"){ if(state==="point"&&(wait-=dt)<=0) state="play"; return; }
    ball.x+=ball.vx*dt; ball.y+=ball.vy*dt;
    if(ball.y<0){ ball.y=0; ball.vy=Math.abs(ball.vy); } if(ball.y>H-B){ ball.y=H-B; ball.vy=-Math.abs(ball.vy); }
    const hit=(p,px,dir)=>{ if(ball.y+B<p.y||ball.y>p.y+PH) return false;
      const off=((ball.y+B/2)-(p.y+PH/2))/(PH/2), sp2=Math.min(820,Math.hypot(ball.vx,ball.vy)*1.06), a=off*.9;
      ball.vx=dir*sp2*Math.cos(a); ball.vy=sp2*Math.sin(a); ball.x=px; return true; };
    if(ball.vx<0&&ball.x<=PX+PW&&ball.x+B>=PX) hit(you,PX+PW,1);
    if(ball.vx>0&&ball.x+B>=W-PX-PW&&ball.x<=W-PX) hit(cpu,W-PX-PW-B,-1);
    if(ball.x+B<0||ball.x>W){ const youScored=ball.x>W; score[youScored?0:1]++; label();
      if(score[0]>=WIN||score[1]>=WIN){ state="over"; } else { serve(youScored?-1:1); state="point"; wait=.7; } }
  };
  const draw=()=>{ if(!ctx) return;
    const paper=css("--paper")||"#fff", ink=css("--ink")||"#1D2752", line=css("--line")||"#E3DACB", faint=css("--faint")||"#9A9DAE", blue="#0B5470";
    const dark=document.documentElement.getAttribute("data-theme")==="dark";
    ctx.fillStyle=paper; ctx.fillRect(0,0,W,H);
    ctx.fillStyle=line; for(let y=10;y<H;y+=22) ctx.fillRect(W/2-.75,y,1.5,11);
    ctx.fillStyle=faint; ctx.font=`400 64px ${css("--f-display")||"Georgia,serif"}`; ctx.textAlign="center"; ctx.textBaseline="top";
    ctx.fillText(score[0],W/2-70,34); ctx.fillText(score[1],W/2+70,34);
    ctx.fillStyle=ink; ctx.fillRect(PX,you.y,PW,PH); ctx.fillRect(W-PX-PW,cpu.y,PW,PH);
    if(state==="play"||state==="point"){ ctx.fillStyle=dark?"#7CC3E0":blue; ctx.fillRect(ball.x,ball.y,B,B); }
    if(state==="ready"||state==="over"){
      ctx.fillStyle=ink; ctx.font=`400 ${cv.clientWidth<520?44:30}px ${css("--f-display")||"Georgia,serif"}`; ctx.textBaseline="middle";
      ctx.fillText(state==="over"?(score[0]>score[1]?"You win!":"The computer wins."):"Ready?",W/2,H/2-18);
      ctx.fillStyle=faint; ctx.font=`400 ${cv.clientWidth<520?28:16}px ${css("--f-sans")||"sans-serif"}`;
      ctx.fillText(state==="over"?"Click or tap to play again":"Click or tap to start",W/2,H/2+22); } };
  const loop=t=>{ cancelAnimationFrame(raf); if(!cv||!cv.isConnected||!visible||document.hidden){ raf=0; return; }
    const now=t||performance.now(), dt=last?Math.min(.033,(now-last)/1000):0; last=now;
    step(dt); draw(); raf=requestAnimationFrame(loop); };
  const onKey=(e,on)=>{ if(!visible||!cv||!cv.isConnected) return;
    /* the arrow keys only steer while a game is going or the court has focus, so they still scroll the page otherwise */
    if(on&&!(state==="play"||state==="point"||document.activeElement===cv)) return;
    const k=e.key; if(k==="ArrowUp"||k==="w"||k==="W"){ keys.up=on; e.preventDefault(); } else if(k==="ArrowDown"||k==="s"||k==="S"){ keys.down=on; e.preventDefault(); }
    else if(on&&(k===" "||k==="Enter")&&document.activeElement===cv){ e.preventDefault(); start(); }
    if(on&&(keys.up||keys.down)) start(); };
  addEventListener("keydown",e=>onKey(e,true)); addEventListener("keyup",e=>onKey(e,false));
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden&&visible){ last=0; loop(); } });
  return {
    init(){ cv=document.getElementById("pgCanvas"); visible=false; cancelAnimationFrame(raf); raf=0; if(!cv) return; ctx=cv.getContext("2d"); reset(); cv.tabIndex=0;
      cv.addEventListener("pointermove",e=>{ you.ty=toY(e)-PH/2; });
      cv.addEventListener("pointerdown",e=>{ you.ty=toY(e)-PH/2; start(); });
      document.getElementById("pgRestart").addEventListener("click",()=>{ reset(); draw(); cv.focus({preventScroll:true}); });
      if(ro) ro.disconnect(); if(window.ResizeObserver){ ro=new ResizeObserver(size); ro.observe(cv); } },
    show(){ visible=true; size(); last=0; loop(); },
    hide(){ visible=false; keys={up:false,down:false}; if(state==="play"||state==="point"){ /* pause where it is */ } }
  };
})();

/* ---------- Jigsaw: 3x3 pieces with real tabs, drawn on canvas; drag them onto the board, they snap when close ---------- */
const jigsaw=(()=>{
  let area,src=null,cur=0,pieces=[],placed=0,moves=0,lastW=0,B=0,P=0,M=0,top=10,ox=0,oy=0,t0=0;
  const N=3;
  const quoteCanvas=q=>{
    const s=720,c=document.createElement("canvas"); c.width=c.height=s; const x=c.getContext("2d");
    const q1=q===1;
    x.fillStyle=q1?"#F8EDD3":"#0B5470"; x.fillRect(0,0,s,s);
    const lines=q1?[["an eye for","a"],["detail.","b"],["a mind for","a"],["people.","b"]]:[["make it","a"],["simple.","b"],["make it","a"],["kind.","b"]];
    let y=q1?170:175;
    x.textAlign=q1?"left":"center";
    for(const [t,k] of lines){
      if(k==="a"){x.font="italic 400 48px \"Libre Baskerville\", Georgia, serif"; x.fillStyle=q1?"#1D2752":"#F8EDD3"; x.fillText(t,q1?80:s/2,y); y+=118;}
      else{x.font="700 92px \"Libre Baskerville\", Georgia, serif"; x.fillStyle=q1?(t==="people."?"#0B5470":"#1D2752"):"#FAF6EE"; x.fillText(t,q1?72:s/2,y-6); y+=96;}
    }
    return c;
  };
  const load=i=>new Promise(res=>{
    const p=PUZZLES[i];
    if(p.q){ const go=()=>res(quoteCanvas(p.q)); (document.fonts&&document.fonts.load)?Promise.all([document.fonts.load("700 92px \"Libre Baskerville\""),document.fonts.load("italic 400 48px \"Libre Baskerville\"")]).then(go,go):go(); return; }
    const im=new Image(); im.onload=()=>res(im); im.onerror=()=>res(null); im.src=p.img;
  });
  /* one edge, drawn from (x0,y0) along unit u for length P; s=+1 bump out, -1 bump in, 0 flat */
  const edge=(ctx,x0,y0,ux,uy,s)=>{
    const nx=uy,ny=-ux, pt=(t,h)=>[x0+ux*t*P+nx*h*P*s,y0+uy*t*P+ny*h*P*s];
    if(!s){ctx.lineTo(x0+ux*P,y0+uy*P);return;}
    const L=(t,h)=>ctx.lineTo(...pt(t,h)), C=(a,b,c)=>ctx.bezierCurveTo(...pt(...a),...pt(...b),...pt(...c));
    L(.37,0); C([.41,0],[.42,.04],[.40,.09]); C([.37,.16],[.35,.26],[.50,.26]); C([.65,.26],[.63,.16],[.60,.09]); C([.58,.04],[.59,0],[.63,0]); L(1,0);
  };
  const outline=(ctx,e)=>{ctx.beginPath(); ctx.moveTo(M,M);
    edge(ctx,M,M,1,0,e.t); edge(ctx,M+P,M,0,1,e.r); edge(ctx,M+P,M+P,-1,0,e.b); edge(ctx,M,M+P,0,-1,e.l); ctx.closePath();};
  const stat=()=>{const el=document.getElementById("jzStat"); if(!el) return;
    if(placed===N*N){const s=Math.round((performance.now()-t0)/1000); el.textContent=`Solved in ${Math.floor(s/60)}:${String(s%60).padStart(2,"0")} · ${moves} moves`; area.classList.add("done");}
    else{el.textContent=`${placed} of 9 placed`; area.classList.remove("done");}};
  function build(){
    if(!area||!src) return;
    area.innerHTML=""; pieces=[]; placed=0; moves=0; t0=performance.now(); area.classList.remove("done");
    const W=area.clientWidth; lastW=W;
    const side=W>=760;
    B=Math.floor(Math.min(side?W*.5:W*.78,460)); P=B/N; M=Math.ceil(P*.3);
    const trayH=side?B:Math.ceil(P*2.9);
    area.style.height=(side?B+2*M:B+2*M+trayH+12)+"px";
    ox=side?M:Math.round((W-B)/2); oy=M;
    /* the board: faint image so people can see what they're building */
    const board=document.createElement("div"); board.className="jz-board"; board.style.cssText=`left:${ox}px;top:${oy}px;width:${B}px;height:${B}px`;
    const ghost=document.createElement("canvas"); const dpr=Math.min(2,devicePixelRatio||1); ghost.width=ghost.height=Math.round(B*dpr); board.appendChild(ghost);
    const g=ghost.getContext("2d"); const sw=src.width||src.naturalWidth, sh=src.height||src.naturalHeight, sq=Math.min(sw,sh);
    g.drawImage(src,(sw-sq)/2,(sh-sq)/2,sq,sq,0,0,ghost.width,ghost.height);
    area.appendChild(board);
    const done=document.createElement("p"); done.className="jz-done"; done.innerHTML=`Solved! <button type="button" class="jz-btn" id="jzNext">Try another</button>`; area.appendChild(done);
    done.querySelector("#jzNext").addEventListener("click",()=>pick((cur+1)%PUZZLES.length));
    const H=[...Array(N-1)].map(()=>[...Array(N)].map(()=>Math.random()<.5?1:-1));
    const V=[...Array(N)].map(()=>[...Array(N-1)].map(()=>Math.random()<.5?1:-1));
    const cs=Math.ceil(P+2*M);
    for(let r=0;r<N;r++) for(let c=0;c<N;c++){
      const e={t:r?-H[r-1][c]:0,b:r<N-1?H[r][c]:0,l:c?-V[r][c-1]:0,r:c<N-1?V[r][c]:0};
      const cv=document.createElement("canvas"); cv.width=cv.height=Math.round(cs*dpr); cv.className="jz-pc";
      cv.style.width=cv.style.height=cs+"px";
      const x=cv.getContext("2d"); x.scale(dpr,dpr); outline(x,e); x.save(); x.clip();
      x.drawImage(src,(sw-sq)/2,(sh-sq)/2,sq,sq,M-c*P,M-r*P,B,B); x.restore();
      outline(x,e); x.lineWidth=1.2; x.strokeStyle="rgba(29,39,82,.35)"; x.stroke();
      const home={x:ox+c*P-M,y:oy+r*P-M};
      let px,py;
      if(side){px=ox+B+M+20+Math.random()*Math.max(10,W-(ox+B+M+20)-cs); py=Math.random()*(B+2*M-cs);}
      else{px=Math.random()*Math.max(4,W-cs); py=oy+B+M+12+Math.random()*Math.max(4,trayH-cs+M);}
      const pc={el:cv,home,x:px,y:py,ok:false,ctx:x,dpr};
      cv.style.transform=`translate(${px}px,${py}px)`; cv.style.zIndex=++top;
      area.appendChild(cv); pieces.push(pc); drag(pc);
    }
    stat();
  }
  const hit=(pc,cx,cy)=>{const r=pc.el.getBoundingClientRect(); const x=Math.floor((cx-r.left)*pc.dpr), y=Math.floor((cy-r.top)*pc.dpr);
    try{return pc.ctx.getImageData(x,y,1,1).data[3]>10}catch(e){return true}};
  function drag(pc){
    let on=false,sx=0,sy=0;
    pc.el.addEventListener("pointerdown",e=>{
      if(pc.ok) return;
      if(!hit(pc,e.clientX,e.clientY)){ /* clicked the empty corner around a tab: hand it to the piece underneath */
        const under=pieces.filter(q=>q!==pc&&!q.ok&&q.el.style.zIndex<pc.el.style.zIndex).sort((a,b)=>b.el.style.zIndex-a.el.style.zIndex).find(q=>{const r=q.el.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&hit(q,e.clientX,e.clientY)});
        if(under){under.el.dispatchEvent(new PointerEvent("pointerdown",e));} return; }
      e.preventDefault(); on=true; sx=e.clientX-pc.x; sy=e.clientY-pc.y; try{pc.el.setPointerCapture(e.pointerId)}catch(_){} pc.el.style.zIndex=++top; pc.el.classList.add("lift");
    });
    pc.el.addEventListener("pointermove",e=>{ if(!on) return; const W=area.clientWidth, Hh=area.clientHeight, cs=pc.el.offsetWidth;
      pc.x=Math.min(W-cs*.4,Math.max(-cs*.6,e.clientX-sx)); pc.y=Math.min(Hh-cs*.4,Math.max(-cs*.6,e.clientY-sy));
      pc.el.style.transform=`translate(${pc.x}px,${pc.y}px)`; });
    const end=()=>{ if(!on) return; on=false; pc.el.classList.remove("lift"); moves++;
      if(Math.hypot(pc.x-pc.home.x,pc.y-pc.home.y)<P*.2){ pc.x=pc.home.x; pc.y=pc.home.y; pc.ok=true; placed++;
        pc.el.style.transform=`translate(${pc.x}px,${pc.y}px)`; pc.el.style.zIndex=1; pc.el.classList.add("ok"); }
      stat(); };
    pc.el.addEventListener("pointerup",end); pc.el.addEventListener("pointercancel",end);
  }
  async function pick(i){
    cur=i; document.querySelectorAll(".jz-th").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.i===i));
    src=await load(i); build();
  }
  return {
    init(){ area=document.getElementById("jzArea"); if(!area) return; src=null;
      document.querySelectorAll(".jz-th").forEach(b=>b.addEventListener("click",()=>pick(+b.dataset.i)));
      document.getElementById("jzShuffle").addEventListener("click",build);
      pick(0); },
    fit(){ if(area&&area.isConnected&&area.clientWidth&&area.clientWidth!==lastW) build(); }
  };
})();
addEventListener("resize",()=>{clearTimeout(jigsaw._t); jigsaw._t=setTimeout(()=>jigsaw.fit(),200);});

/* ---------- Notes wall ---------- */
function notesWall(){
  const grid=document.getElementById("ntGrid"); if(!grid) return;
  const KEY="dv-notes", form=document.getElementById("ntForm"), open=document.getElementById("ntOpen"), txt=document.getElementById("ntText"), nm=document.getElementById("ntName"), left=document.getElementById("ntLeft");
  const fmt=d=>new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric"}).format(new Date(d));
  const card=n=>{const a=document.createElement("article"); a.className="nt";
    const q=document.createElement("p"); q.className="nt-q"; q.textContent=n.text;
    const f=document.createElement("p"); f.className="nt-by"; const b=document.createElement("span"); b.textContent=n.name||"anonymous"; f.append(b); if(n.pending){ const d=document.createElement("span"); d.textContent="Waiting for approval"; f.append(d); } /* no dates on notes (her ask, Nov 2026) */
    if(n.pending) a.classList.add("nt-pend");
    a.append(q,f); return a;};
  const readLocal=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return []}};
  const writeLocal=l=>{try{localStorage.setItem(KEY,JSON.stringify(l.slice(0,200)))}catch(e){}};
  const PKEY="dv-notes-pending", msg=document.getElementById("ntMsg");
  const hdr={apikey:NOTES_DB.key,Authorization:"Bearer "+NOTES_DB.key};
  const readPend=()=>{try{return JSON.parse(localStorage.getItem(PKEY)||"[]")}catch(e){return []}};
  const writePend=l=>{try{localStorage.setItem(PKEY,JSON.stringify(l.slice(0,20)))}catch(e){}};
  /* shared notes: approved ones from Supabase, plus this visitor's own notes still waiting for approval */
  const fetchAll=()=>{ if(!NOTES_API) return Promise.resolve(readLocal());
    return fetch(NOTES_DB.url.replace(/\/$/,"")+"/rest/v1/notes?select=text,name,created_at&order=created_at.desc&limit=300",{headers:hdr})
      .then(r=>r.ok?r.json():[]).catch(()=>[]).then(rows=>{
        const live=rows.map(r=>({text:r.text,name:r.name,at:r.created_at}));
        const seen=new Set(live.map(n=>n.text+"|"+(n.name||"")));
        /* a waiting note shows only on the sender's own device until Devanshi approves or rejects it (her ask, Nov 2026).
           Each note carries a private token; note_status (supabase/notes-cleanup.sql) says which of this device's
           notes still exist. One that's gone was rejected, so it's dropped here too. If that check isn't set up or
           fails, notes are kept for up to 30 days as before. Old notes without a token are dropped after 24 hours. */
        const day=Date.now()-864e5, month=Date.now()-30*864e5;
        const mine=readPend().filter(n=>!seen.has(n.text+"|"+(n.name||""))&&new Date(n.at)>month&&(n.token||new Date(n.at)>day));
        const toks=mine.map(n=>n.token).filter(Boolean);
        const check=toks.length?fetch(NOTES_DB.url.replace(/\/$/,"")+"/rest/v1/rpc/note_status",{method:"POST",headers:{...hdr,"Content-Type":"application/json"},body:JSON.stringify({tokens:toks})})
          .then(r=>r.ok?r.json():null).catch(()=>null):Promise.resolve([]);
        return check.then(st=>{ const alive=st?new Set(st.filter(x=>!x.approved).map(x=>x.token)):null;
          const pend=mine.filter(n=>!n.token||!alive||alive.has(n.token)); writePend(pend);
          return [...live,...pend.map(n=>({...n,pending:true}))]; }); }); };
  const save=n=>{ if(!NOTES_API){ writeLocal([n,...readLocal()]); return Promise.resolve(true); }
    const today=readPend().filter(x=>Date.now()-new Date(x.at)<864e5).length;
    if(today>=3) return Promise.resolve("limit");
    /* send a private token with the note so this device can later tell if it was rejected; if the database
       doesn't have the token column yet, send the note without it */
    const tok=(crypto.randomUUID?crypto.randomUUID():null), url=NOTES_DB.url.replace(/\/$/,"")+"/rest/v1/notes";
    const post=body=>fetch(url,{method:"POST",headers:{...hdr,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(body)});
    return post(tok?{text:n.text,name:n.name||null,token:tok}:{text:n.text,name:n.name||null})
      .then(r=>r.ok||!tok?r:post({text:n.text,name:n.name||null}).then(r2=>(r2.ok&&(n._plain=true),r2)))
      .then(r=>{ if(!r.ok) return false; const keep={text:n.text,name:n.name,at:n.at}; if(tok&&!n._plain) keep.token=tok; writePend([keep,...readPend()]); return true; }).catch(()=>false); };
  /* Masonry (Nov 2026, her ask): slimmer cards in 4 columns (3, 2, 1 on smaller screens), filled left to right.
     "New note" is a short bar at the top of the first column, so opening it only pushes that column down. */
  const newBox=document.getElementById("ntNew"); let cards=[], colK=0;
  const colsN=()=>{ const w=grid.clientWidth||innerWidth; return w>=980?4:w>=700?3:w>=440?2:1; };
  const layout=force=>{ const k=colsN(); if(!force&&k===colK) return; colK=k; grid.style.setProperty("--k",k);
    const cols=[...Array(k)].map(()=>{ const d=document.createElement("div"); d.className="nt-col"; return d; });
    [newBox,...cards,pin].forEach((c,i)=>cols[i%k].appendChild(c)); grid.replaceChildren(...cols); };
  /* her own note (Nov 2026, her ask): always the last note on the wall; written here, not in the database */
  const pin=card({text:"hey there! feel free to leave a note :)",name:"Devanshi"}); pin.classList.add("nt-pin");
  const render=l=>{ cards=l.sort((a,b)=>new Date(b.at)-new Date(a.at)).map(card);
    layout(true); };
  /* re-flow when the wall's width changes, including when the Notes tab is first opened */
  if(window.ResizeObserver) new ResizeObserver(()=>{ if(grid.clientWidth) layout(); }).observe(grid);
  else addEventListener("resize",()=>layout());
  layout(true);
  fetchAll().then(render);
  /* smooth open and close (her ask): the box eases between the short bar and the form's height, and the new
     contents fade in after it starts moving */
  const quiet=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toggle=on=>{ if(form.hidden===!on) return; const h0=newBox.offsetHeight;
    form.hidden=!on; open.hidden=on; newBox.classList.toggle("is-open",on); const h1=newBox.offsetHeight;
    if(!quiet&&newBox.animate){ newBox.getAnimations().forEach(a=>a.cancel());
      newBox.animate([{height:h0+"px"},{height:h1+"px"}],{duration:420,easing:"cubic-bezier(.22,.8,.24,1)"});
      (on?form:open).animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:320,delay:110,easing:"ease-out",fill:"backwards"}); }
    if(on) txt.focus({preventScroll:true}); };
  open.addEventListener("click",()=>toggle(true));
  document.getElementById("ntCancel").addEventListener("click",()=>{form.reset(); left.textContent="240"; toggle(false);});
  txt.addEventListener("input",()=>left.textContent=240-txt.value.length);
  form.addEventListener("submit",e=>{e.preventDefault(); const text=txt.value.trim(); if(!text) return;
    const n={text,name:nm.value.trim().slice(0,40),at:new Date().toISOString()};
    save(n).then(ok=>{ if(msg) msg.textContent=ok===true?(NOTES_API?"Thank you! Your note will appear for everyone once Devanshi approves it.":"Saved on this device."):ok==="limit"?"That's a lot of notes for one day. Try again tomorrow.":"Couldn't send your note. Please try again.";
      fetchAll().then(render); }); form.reset(); left.textContent="240"; toggle(false);});
}

/* ---------- Dock: macOS-style magnification on hover; active page gets a dot ---------- */
/* Light / dark theme switch in the top bar (saved per visitor; first visit follows the device setting) */
function themeToggle(){
  const b=document.getElementById("themeBtn"); if(!b||b.dataset.on) return; b.dataset.on="1";
  const meta=document.querySelector('meta[name="theme-color"]');
  const set=t=>{document.documentElement.setAttribute("data-theme",t); try{localStorage.setItem("dv-theme",t)}catch(e){}
    b.setAttribute("aria-label",t==="dark"?"Switch to light theme":"Switch to dark theme"); if(meta) meta.content=t==="dark"?"#121417":"#FBFBF9";};
  set(document.documentElement.getAttribute("data-theme")==="dark"?"dark":"light");
  b.addEventListener("click",()=>set(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark"));
}
/* Sliding nav highlight (Nov 2026, her ask): one pill moves from the old tab to the new one instead of jumping */
function navInd(){
  const ul=document.querySelector(".dock.pill ul"); if(!ul) return;
  let ind=ul.querySelector(".pl-ind");
  if(!ind){ ind=document.createElement("li"); ind.className="pl-ind"; ind.setAttribute("aria-hidden","true"); ul.prepend(ind); ul.parentElement.classList.add("has-ind"); }
  const a=ul.querySelector(".pl.active");
  if(!a||!a.offsetWidth){ ind.style.opacity="0"; return; }
  const first=!ind.dataset.ready;
  if(first) ind.style.transition="none";
  ind.style.width=a.offsetWidth+"px"; ind.style.transform=`translateX(${a.parentElement.offsetLeft+a.offsetLeft}px)`; ind.style.opacity="1";
  if(first){ ind.offsetWidth; ind.style.transition=""; ind.dataset.ready="1"; }
}
addEventListener("resize",()=>navInd());
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>navInd());
function dock(){ themeToggle(); return; /* pill nav has no magnification */
  const d=document.querySelector(".dock"); if(!d||reduce||!matchMedia("(hover:hover)").matches) return;
  const items=[...d.querySelectorAll(".dk")];
  d.addEventListener("mousemove",e=>{ for(const it of items){ const r=it.getBoundingClientRect(); const dist=Math.abs(e.clientX-(r.left+r.width/2));
    it.style.setProperty("--s",(1+.42*Math.max(0,1-dist/120)).toFixed(3)); } });
  d.addEventListener("mouseleave",()=>items.forEach(it=>it.style.setProperty("--s",1)));
}


function renderPost(slug){
  const p=POSTMAP[slug], i=POSTS.indexOf(p), nx=POSTS[(i+1)%POSTS.length];
  const blk=b=>b[0]==="h"?`<h2>${b[1]}</h2>`:b[0]==="q"?`<blockquote>${b[1]}</blockquote>`:b[0]==="lead"?`<p class="lead">${b[1]}</p>`:b[0]==="ul"?`<ul>${b[1].map(x=>`<li>${x}</li>`).join("")}</ul>`:`<p>${b[1]}</p>`;
  /* Same layout as the case study pages (Nov 2026, her ask; like rachelchen.tech/projects/figma): contents list on the
     left, the entry's drawn banner as a wide cover, then title, details and intro, then each part in the narrow column
     (thin rule, serif heading, grey text), and the next entry as the same journal card as on the Journal page. */
  const rows=[]; let cur={h:"",b:[]};
  p.body.forEach(b=>{ if(b[0]==="h"){ if(cur.h||cur.b.length) rows.push(cur); cur={h:b[1],b:[]}; } else cur.b.push(b); });
  rows.push(cur);
  const meta=[["Type",p.cat.charAt(0)+p.cat.slice(1).toLowerCase()],["Reading time",readTime(p)+" min"],["Written by","Devanshi Sharma"],["Written","Over coffee"]];
  const plain=t=>String(t).replace(/<[^>]*>/g,"");
  const secs=rows.map((r,k)=>({id:"cs-p"+k,label:r.h?plain(r.h):"Intro",r}));
  const toc=[["cs-overview","Overview"],...secs.map(x=>[x.id,x.label])];
  return `<div class="page vt fx cs2 jp">
<nav class="cs-toc" aria-label="On this page">${toc.map(([id,l],k)=>`<button type="button" data-to="${id}"${k===0?' class="on"':""}>${l}</button>`).join("")}</nav>
<section class="fx-top" id="cs-overview"><div class="wrap">
  <figure class="cs-cover cs2-pfig"><div class="wk-grid cs2-pc"><div class="wc-art wc-v jt-v" style="--tint:${p.tint}"><span class="jt-tag">${p.cat}</span>${JART[p.slug]||`<span class="ja-fallback">${p.t}</span>`}</div></div></figure>
  <div class="cs-head">
    <h1 class="fx-title">${p.t}</h1>
    <dl class="fx-meta">${meta.map(m=>`<div><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join("")}</dl>
    <p class="fx-intro">${p.d}</p>
  </div>
</div></section>
${secs.map(({id,r},k)=>`<section class="fx-row reveal" id="${id}"><div class="wrap"><div class="fx-grid">${k===0&&!r.h?`<span class="fx-label">Intro</span>`:""}<div class="fx-main">${r.h?`<h2 class="fx-h">${r.h}</h2>`:""}<div class="jp-text">${r.b.map(blk).join("")}</div></div></div></div></section>`).join("")}
<section class="fx-row reveal cs2-next"><div class="wrap"><div class="fx-grid"><span class="fx-label">Next entry</span><div class="wk-grid cs2-nx">${jtile(nx)}</div></div></div></section>
</div>`;
}
const app=document.getElementById("app");
let shown="";
function route(){
  let h=(location.hash||"#work").slice(1)||"work";
  if(h==="veritas-research"){ h="syndicate-research"; history.replaceState(null,"","#"+h); }
  if(h==="navstar"){ h="raahi"; history.replaceState(null,"","#"+h); }
  if(h==="top-brass"){ h="signal-intelligence"; history.replaceState(null,"","#"+h); }
  if(h==="home") h="work";
  let view=TOP.includes(h)?h:"work";
  if(CASES[h]) view="case:"+h; else if(POSTMAP[h]) view="post:"+h;
  const tab=view.startsWith("case")?"work":view.startsWith("post")?"journal":view;
  document.querySelectorAll(".dock a[data-r]").forEach(a=>{const on=a.dataset.r===tab; a.classList.toggle("active",on); if(on) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");}); requestAnimationFrame(()=>navInd());
  if(view!==shown){
    app.innerHTML=view.startsWith("case:")?renderCase(h):view.startsWith("post:")?renderPost(h):PAGES[view]();
    shown=view; window.scrollTo({top:0,behavior:"instant"}); wire(); crumb(view,h); csToc(); document.documentElement.classList.toggle("on-case",view.startsWith("case:")||view.startsWith("post:"));
  }
  if(h==="contact") setTimeout(()=>document.getElementById("sec-contact").scrollIntoView({behavior:"smooth"}),30);
}
addEventListener("hashchange",route);
/* top bar, left side: her name on the main pages; on a detail page a breadcrumb "← Work / <title>" (Nov 2026, at her request) */
function crumb(view,h){
  const el=document.getElementById("tbLeft"); if(!el) return;
  const esc=t=>String(t).replace(/<[^>]*>/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;");
  if(view.startsWith("case:")||view.startsWith("post:")){
    const isCase=view.startsWith("case:"), back=isCase?["#work","Work"]:["#journal","Journal"], title=isCase?projBySlug(h).name:POSTMAP[h].t;
    el.innerHTML=`<nav class="tb-crumb" aria-label="Breadcrumb"><a href="${back[0]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>${back[1]}</a><span class="tb-sl" aria-hidden="true">/</span><span class="tb-here" aria-current="page">${esc(title)}</span></nav>`;
  } else el.innerHTML=`<a class="tb-name" href="#work">Devanshi Sharma</a>`;
}

/* safety net for big jumps (nav links, scrollbar drags): anything on screen or already passed shows up */
let revTick=false;
addEventListener("scroll",()=>{if(revTick) return; revTick=true; requestAnimationFrame(()=>{revTick=false;
  document.querySelectorAll(".reveal.pre").forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*.94){el.classList.remove("pre");if(io) io.unobserve(el)}})})},{passive:true});

const REVEAL=["#app .wk-grid>*","#app .s-head","#app .likes>*","#app .ph","#app .sec-head","#app .stickies>.sticky","#app .wboard","#app .collage>.pcard","#app .grid4>*","#app .cs-hero>*","#app .cs-cover",".ft .postcard",".ft .ft-word",
  /* Nov 2026 pages: more things rise in as you scroll */
  "#app .wk-meta>div","#app .sk-filters","#app .sk-list","#app .tst-row","#app .ph-grid>*","#app .ph-h","#app .seg","#app .pg-lead","#app .jz-pick","#app .nt-row","#app .nt-grid>*","#app .fx-cover",".ft .fd-brand",".ft .fd-cols>*",".ft .ft-base"].join(",");
let io,raf1=0,raf2=0,raf3=0,raf5=0;const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function wire(){
  if(io) io.disconnect();
  document.querySelectorAll(".reveal.pre").forEach(el=>el.classList.remove("pre"));
  if("IntersectionObserver" in window && !reduce){
    io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove("pre");io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px"});
    /* everything below the fold rises into place as it scrolls in; siblings follow one after another */
    document.querySelectorAll(REVEAL).forEach(el=>el.classList.add("reveal"));
    document.querySelectorAll("#app .reveal, .ft .reveal").forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){
      const sib=[...el.parentNode.children].filter(c=>c.classList.contains("reveal")).indexOf(el);
      el.classList.add("pre");el.style.transitionDelay=Math.min(sib,5)*90+"ms";io.observe(el)}});
  }
  cancelAnimationFrame(raf1); cancelAnimationFrame(raf2); cancelAnimationFrame(raf3);
  parallax(); meChar(); wallDrag(); skillFilter(); fitMega(); coverParallax(); playground();
  /* Recommendations: slow continuous auto-scroll (pauses on hover, focus or touch; arrows still step) */
  const tRow=document.getElementById("tRow"); cancelAnimationFrame(raf5);
  if(tRow){
    const n=tRow.children.length; tRow.insertAdjacentHTML("beforeend",tRow.innerHTML);
    [...tRow.children].slice(n).forEach(c=>{c.setAttribute("aria-hidden","true");c.classList.remove("reveal","pre");});
    const step=()=>tRow.querySelector(".tcard").getBoundingClientRect().width+18, half=()=>tRow.scrollWidth/2;
    let paused=false, hold=0, pos=0;
    const nudge=d=>{ if(d<0&&tRow.scrollLeft<step()) tRow.scrollLeft+=half(); hold=performance.now()+1600; tRow.scrollBy({left:d*step(),behavior:"smooth"}); };
    tRow.addEventListener("mouseenter",()=>paused=true); tRow.addEventListener("mouseleave",()=>paused=false);
    tRow.addEventListener("focusin",()=>paused=true); tRow.addEventListener("focusout",()=>paused=false);
    tRow.addEventListener("touchstart",()=>hold=performance.now()+3000,{passive:true});
    tRow.addEventListener("wheel",()=>hold=performance.now()+1600,{passive:true});
    const tick=()=>{ if(!tRow.isConnected) return;
      if(paused||performance.now()<hold||reduce){ pos=tRow.scrollLeft; }
      else { pos+=0.35; if(pos>=half()) pos-=half(); tRow.scrollLeft=pos; }
      raf5=requestAnimationFrame(tick); };
    raf5=requestAnimationFrame(tick);
  }
  const ex=document.getElementById("explore");ex.classList.remove("on");
  document.querySelectorAll(".pcard").forEach(c=>{
    c.addEventListener("mouseenter",()=>ex.classList.add("on"));
    c.addEventListener("mouseleave",()=>ex.classList.remove("on"));
    c.addEventListener("mousemove",e=>{ex.style.left=e.clientX+"px";ex.style.top=e.clientY+"px"});
  });
  document.querySelectorAll("#app [data-copy]").forEach(b=>b.addEventListener("click",()=>copyText(b.dataset.copy,b)));
  const f=document.getElementById("reqForm");
  if(f) f.addEventListener("submit",e=>{
    e.preventDefault();
    const d=new FormData(f),err=document.getElementById("formErr");
    const name=(d.get("name")||"").trim(),em=(d.get("email")||"").trim();
    if(!name||!/^\S+@\S+\.\S+$/.test(em)){err.textContent=!name?"Add your name so I know who to reply to.":"Add an email address like name@company.com.";err.hidden=false;(!name?f.elements.name:f.elements.email).focus();return}
    const msg=`Hi Devanshi,\n\nName: ${name}\nEmail: ${em}\nNeeds: ${d.getAll("type").join(", ")||"Not specified"}\n\n${(d.get("msg")||"").trim()||"(No details yet)"}`;
    const box=document.getElementById("formBox");
    box.innerHTML=`<div class="done"><span class="label" style="color:var(--sage)">Almost there</span><h3 style="font-size:1.6rem;line-height:1.15;letter-spacing:-.03em"></h3><p class="muted">Copy it and send it to <span class="sel">${EMAIL}</span>.</p><pre id="reqText"></pre><div class="row"><button class="btn dark" id="copyReq">Copy request</button><button class="btn" id="again">Start over</button></div></div>`;
    box.querySelector("h3").textContent=`Thanks, ${name.split(" ")[0]}! Your request is ready.`;
    document.getElementById("reqText").textContent=msg;
    document.getElementById("copyReq").addEventListener("click",ev=>copyText(msg,ev.currentTarget));
    document.getElementById("again").addEventListener("click",route);
  });
}

/* hero cartoon: four poses. Shy by default, "ta-da" over links and buttons, and she leans toward the cursor.
   A photo (flash, shutter, print, next pose) is only taken when the photo is clicked. */
let raf6=0, meAbort=null;
function meChar(){
  if(meAbort) meAbort.abort(); cancelAnimationFrame(raf6);
  const me=document.querySelector(".hx-photo .me"); if(!me) return;
  meAbort=new AbortController(); const sig={signal:meAbort.signal};
  let tx=0,ty=0,cx=0,cy=0,mouse=false,idle=0,bored=0,flashT=0,cycle=0,over=false,inPhoto=false,snapped=false,ac=null;
  const apply=()=>{me.style.setProperty("--cx",cx.toFixed(3)); me.style.setProperty("--cy",cy.toFixed(3))};
  const set=(p,quiet)=>{ if(me.dataset.p===p) return; me.dataset.p=p; me.classList.toggle("posing",p==="peace");
    if(!quiet){ me.classList.remove("flash"); clearTimeout(flashT) }
    if(p==="peace"&&!reduce&&!quiet) flashT=setTimeout(()=>{void me.offsetWidth; me.classList.add("flash")},420) };
  const visible=()=>{const r=me.getBoundingClientRect(); return r.bottom>0&&r.top<innerHeight};
  addEventListener("pointermove",e=>{
    if(e.pointerType!=="mouse") return;
    const r=me.getBoundingClientRect(), mx=r.left+r.width/2, my=r.top+r.height*.3;
    tx=Math.max(-1,Math.min(1,(e.clientX-mx)/(innerWidth*.45))); ty=Math.max(-1,Math.min(1,(e.clientY-my)/(innerHeight*.5)));
    mouse=true; clearTimeout(idle); clearTimeout(bored);
    const t=e.target.closest?e.target:null; over=!!(t&&t.closest("a,button,.btn,[role=button]"));
    const wasIn=inPhoto; inPhoto=!!(t&&t.closest(".hx-photo .me")); if(wasIn&&!inPhoto) snapped=false;
    if(!inPhoto) set(over?"tada":"shy");
    if(reduce){cx=tx;cy=ty;apply()}
  },sig);
  document.addEventListener("mouseleave",()=>{clearTimeout(idle);clearTimeout(bored); mouse=false; over=false; set("shy")},sig);
  /* click (or right-click) the photo: snap a picture. Flash + shutter, a little print pops out, then she changes pose */
  const shutter=()=>{ try{ const A=window.AudioContext||window.webkitAudioContext; if(!A) return; ac=ac||new A(); if(ac.state==="suspended") ac.resume();
      [0,.07].forEach((at,i)=>{ const n=Math.floor(ac.sampleRate*.05), b=ac.createBuffer(1,n,ac.sampleRate), d=b.getChannelData(0);
        for(let j=0;j<n;j++) d[j]=(Math.random()*2-1)*Math.pow(1-j/n,4);
        const src=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(); src.buffer=b; f.type="highpass"; f.frequency.value=i?900:1800; g.gain.value=i?.12:.2;
        src.connect(f).connect(g).connect(ac.destination); src.start(ac.currentTime+at) }) }catch(_){} };
  const CAPS=["cheese!","cute!","so me","one more!","♡","candid!","the pose"]; let shot=0;
  /* each print lands on the next free corner of the photo card and stays. When all four corners are full
     (or after a while), they slide behind the card into the envelope and the note says so. */
  const CORNERS=[[0,0,-10],[1,0,9],[1,1,-7],[0,1,8]], slots=[null,null,null,null]; let tuckT=0, sayT=0, tucking=false;
  meAbort.signal.addEventListener("abort",()=>{clearTimeout(tuckT);clearTimeout(sayT)});
  const say=(html,back)=>{ const nb=me.closest(".hx-art")?.querySelector(".hx-snap b"); if(!nb) return; clearTimeout(sayT); nb.innerHTML=html;
    if(!reduce) nb.animate([{scale:.85},{scale:1.08},{scale:1}],{duration:420,easing:"cubic-bezier(.3,1.6,.5,1)"});
    if(back) sayT=setTimeout(()=>{nb.innerHTML="click a picture <br>of me!"},back) };
  const tuck=()=>{ const art=me.closest(".hx-art"), env=art&&art.querySelector(".hx-env"), els=slots.filter(Boolean); if(!env||!els.length) return;
    tucking=true; const ex=env.offsetLeft+env.offsetWidth/2, ey=env.offsetTop+env.offsetHeight*.32, D=reduce?300:820, G=140;
    els.forEach((el,k)=>{ el.style.zIndex="0"; const x=parseFloat(el.style.left), y=parseFloat(el.style.top), r=el.dataset.r;
      el.animate([{opacity:1,transform:`translate(-50%,-50%) rotate(${r}deg)`},
        {opacity:1,offset:.7,transform:`translate(calc(-50% + ${(ex-x).toFixed(0)}px),calc(-50% + ${(ey-y-22).toFixed(0)}px)) scale(.55) rotate(-11deg)`},
        {opacity:0,transform:`translate(calc(-50% + ${(ex-x).toFixed(0)}px),calc(-50% + ${(ey-y+6).toFixed(0)}px)) scale(.4) rotate(-11deg)`}],
        {duration:D,delay:k*G,easing:"cubic-bezier(.5,0,.3,1)",fill:"forwards"}).finished.then(()=>el.remove(),()=>el.remove()) });
    /* once the last photo is in, the flap closes, the envelope gives a little bounce and the note speaks;
       a few seconds later the flap opens again for the next round */
    tuckT=setTimeout(()=>{ slots.fill(null); env.classList.add("shut");
      tuckT=setTimeout(()=>{
        if(!reduce) env.animate([{scale:1},{scale:1.1},{scale:.97},{scale:1}],{duration:460,easing:"ease-out"});
        say("such cute <br>photos! &hearts;",3800);
        tuckT=setTimeout(()=>{ env.classList.remove("shut"); tucking=false },4200) },reduce?0:560) },(els.length-1)*G+D) };
  const print=p=>{ const art=me.closest(".hx-art"), ph=me.closest(".hx-photo"); if(!art||!ph||tucking) return;
    const i=slots.indexOf(null); if(i<0) return;
    const el=document.createElement("div"); el.className="me-print"; el.setAttribute("aria-hidden","true");
    el.innerHTML=`<div class="pi"><img src="assets/images/me/me-${p}.webp" alt=""></div><span>${CAPS[shot%CAPS.length]}</span>`;
    const W=ph.offsetWidth, H=ph.offsetHeight, inset=Math.min(26,W*.08), [cxn,cyn,r]=CORNERS[i];
    const x=ph.offsetLeft+(cxn?W-inset:inset), y=ph.offsetTop+(cyn?H-inset:inset), sx=ph.offsetLeft+W/2-x, sy=ph.offsetTop+H*.45-y;
    el.style.left=x.toFixed(0)+"px"; el.style.top=y.toFixed(0)+"px"; el.dataset.r=r; art.appendChild(el);
    el.animate([{opacity:0,transform:`translate(calc(-50% + ${sx.toFixed(0)}px),calc(-50% + ${sy.toFixed(0)}px)) scale(.35) rotate(0deg)`},
      {opacity:1,offset:.55,transform:`translate(-50%,-50%) scale(1.07) rotate(${r}deg)`},
      {opacity:1,transform:`translate(-50%,-50%) scale(1) rotate(${r}deg)`}],{duration:reduce?1:720,easing:"cubic-bezier(.3,1.2,.5,1)",fill:"forwards"});
    slots[i]=el; shot++;
    clearTimeout(tuckT); tuckT=setTimeout(tuck,slots.every(Boolean)?1800:9000) };
  const NEXT={shy:"peace",peace:"tada",tada:"think",think:"peace"};
  const snap=e=>{ e.preventDefault(); clearTimeout(idle); clearTimeout(bored); snapped=true;
    if(!tucking){ const left=slots.filter(x=>!x).length-1; say(left===3?"so cute! <br>one more?":left>0?`${left} more! <br>&hearts;`:"all four! <br>&hearts;") }
    const cur=me.dataset.p; me.classList.remove("flash"); void me.offsetWidth; me.classList.add("flash"); shutter(); print(cur);
    clearTimeout(flashT); setTimeout(()=>{ set(NEXT[cur]||"peace",true) },160);
    if(!inPhoto) idle=setTimeout(()=>{snapped=false; set("shy")},2600) };
  me.addEventListener("click",snap,sig); me.addEventListener("contextmenu",snap,sig);
  /* no mouse (phones): every few seconds she changes pose on her own */
  if(!matchMedia("(hover:hover)").matches&&!reduce){ const seq=["shy","think","shy","tada","shy","peace"]; let k=0;
    cycle=setInterval(()=>{ if(!document.body.contains(me)){clearInterval(cycle);return} if(visible()) set(seq[k=(k+1)%seq.length],true) },3200);
    meAbort.signal.addEventListener("abort",()=>clearInterval(cycle)); }
  apply(); if(reduce) return;
  const tick=t=>{
    if(!mouse){tx=Math.sin(t/1900)*.35; ty=Math.cos(t/2300)*.15}
    cx+=(tx-cx)*.08; cy+=(ty-cy)*.08; apply();
    raf6=requestAnimationFrame(tick)};
  raf6=requestAnimationFrame(tick);
}
/* hero: layers drift toward the cursor at different depths; idle sway otherwise */
function parallax(){
  const card=document.getElementById("heroCard"); if(!card||reduce) return;
  const layers=[...card.querySelectorAll("[data-depth]")].map(el=>({el,d:+el.dataset.depth,tilt:el.hasAttribute("data-tilt")}));
  let tx=0,ty=0,cx=0,cy=0,active=false;
  card.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const r=card.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;active=true});
  card.addEventListener("pointerleave",()=>{active=false});
  const tick=t=>{
    if(!active){tx=Math.sin(t/1700)*.35;ty=Math.cos(t/2100)*.3}
    cx+=(tx-cx)*.07; cy+=(ty-cy)*.07;
    for(const l of layers){l.el.style.transform=`translate3d(${(cx*l.d*20).toFixed(2)}px,${(cy*l.d*14).toFixed(2)}px,0)`+(l.tilt?` rotateY(${(cx*12).toFixed(2)}deg) rotateX(${(-cy*9).toFixed(2)}deg)`:"")}
    raf1=requestAnimationFrame(tick)};
  raf1=requestAnimationFrame(tick);
}
function fitMega(){
  const m=document.getElementById("mega"),inner=document.getElementById("megaIn"); if(!m||!inner) return;
  if(innerWidth<=900){m.style.fontSize="";return}
  m.style.fontSize="100px"; const w=inner.getBoundingClientRect().width||1;
  m.style.fontSize=Math.min(170,Math.floor(100*m.clientWidth/w*.99))+"px";
}
/* sketchbook wall: pick anything up and move it around the grid.
   Mouse and pen drag straight away; on touch, press and hold first so the page still scrolls. */
/* Skills and tools: an area button outlines its skills and fades the rest (all stay visible) */
function skillFilter(){
  const bs=[...document.querySelectorAll(".sk-f")]; if(!bs.length) return;
  bs.forEach(b=>b.addEventListener("click",()=>{ const f=b.dataset.f;
    bs.forEach(x=>x.setAttribute("aria-pressed",x===b));
    document.querySelectorAll(".sk").forEach(li=>{ li.classList.toggle("on",f!=="all"&&li.dataset.a===f); li.classList.toggle("off",f!=="all"&&li.dataset.a!==f); }); }));
}
function wallDrag(){ dragWithin(document.querySelector(".gw"),".gw-it"); }
function dragWithin(wall,sel){
  if(!wall) return;
  let top=20;
  wall.querySelectorAll(sel).forEach(el=>{
    let dx=0,dy=0,sx=0,sy=0,tx=0,ty=0,box=null,on=false,timer=0;
    const start=(x,y)=>{
      const w=wall.getBoundingClientRect(), r=el.getBoundingClientRect();
      box={l:w.left-r.left+dx-20,r:w.right-r.right+dx+20,t:Math.min(0,w.top-r.top)+dy-20,b:w.bottom-r.bottom+dy+20};
      sx=x-dx; sy=y-dy; on=true; el.style.zIndex=++top; el.classList.add("lift");
    };
    const move=(x,y)=>{dx=Math.min(box.r,Math.max(box.l,x-sx)); dy=Math.min(box.b,Math.max(box.t,y-sy)); el.style.translate=`${dx}px ${dy}px`};
    const end=()=>{clearTimeout(timer); on=false; el.classList.remove("lift")};
    el.addEventListener("pointerdown",e=>{if(e.pointerType==="touch") return; e.preventDefault(); el.setPointerCapture(e.pointerId); start(e.clientX,e.clientY)});
    el.addEventListener("pointermove",e=>{if(on&&e.pointerType!=="touch") move(e.clientX,e.clientY)});
    el.addEventListener("pointerup",e=>{if(e.pointerType!=="touch") end()});
    el.addEventListener("pointercancel",e=>{if(e.pointerType!=="touch") end()});
    el.addEventListener("touchstart",e=>{const t=e.touches[0]; tx=t.clientX; ty=t.clientY; el.style.zIndex=++top; clearTimeout(timer); timer=setTimeout(()=>{start(tx,ty); if(navigator.vibrate) navigator.vibrate(8)},260)},{passive:true});
    el.addEventListener("touchmove",e=>{const t=e.touches[0]; if(on){e.preventDefault(); move(t.clientX,t.clientY)} else if(Math.hypot(t.clientX-tx,t.clientY-ty)>8) clearTimeout(timer)},{passive:false});
    el.addEventListener("touchend",end); el.addEventListener("touchcancel",end);
    el.addEventListener("contextmenu",e=>e.preventDefault());
  });
}

/* case study: cover layers drift with the cursor */
let raf4=0;
function coverParallax(){
  cancelAnimationFrame(raf4); const card=document.getElementById("cover"); if(!card||reduce) return;
  const layers=[...card.querySelectorAll("[data-depth]")].map(el=>({el,d:+el.dataset.depth}));
  let tx=0,ty=0,cx=0,cy=0,active=false;
  card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;active=true});
  card.addEventListener("pointerleave",()=>active=false);
  const tick=t=>{if(!active){tx=Math.sin(t/1900)*.3;ty=Math.cos(t/2300)*.25} cx+=(tx-cx)*.07; cy+=(ty-cy)*.07;
    for(const l of layers) l.el.style.transform=`translate3d(${(cx*l.d*12).toFixed(1)}px,${(cy*l.d*9).toFixed(1)}px,0)`;
    raf4=requestAnimationFrame(tick)};
  raf4=requestAnimationFrame(tick);
}
const prog=document.getElementById("progress");
addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight; prog.style.transform=`scaleX(${h>0&&CASES[(location.hash||"").slice(1)]?Math.min(1,scrollY/h):0})`},{passive:true});
function copyText(t,btn){
  const ok=()=>{ if(btn.classList.contains("copied")) return; btn.classList.add("copied"); btn.setAttribute("aria-label","Copied");
    btn.innerHTML='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    setTimeout(()=>{btn.classList.remove("copied");btn.removeAttribute("aria-label");btn.textContent="Copy";},1600); };
  const sel=()=>{const el=btn.previousElementSibling||document.getElementById("reqText");if(!el)return;const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r)};
  const fallback=()=>{sel(); try{document.execCommand("copy")}catch(e){} ok();};
  try{navigator.clipboard.writeText(t).then(ok).catch(fallback)}catch(e){fallback()}
}
/* footer: wordmark letters + live Noida time */
/* handwritten wordmark, same as the nav logo: sparkle + letters that hop on hover */
if(document.querySelector(".ft-word")) document.querySelector(".ft-word").innerHTML=CUTE_STAR("ft-star cute-star")+"Devanshi".split("").map((c,i)=>`<span style="--r:${[-3,2,-2,3,-1,2,-3,1][i]}deg">${c}</span>`).join("")+`<svg class="ft-squig" viewBox="0 0 300 24" preserveAspectRatio="none"><path d="M4 16 C40 4 70 22 110 12 S180 4 220 14 S280 20 296 8"/></svg>`;
document.querySelectorAll(".ft [data-copy]").forEach(b=>b.addEventListener("click",()=>copyText(b.dataset.copy,b)));
const clock=()=>{try{document.getElementById("clock").textContent=new Intl.DateTimeFormat("en-IN",{hour:"numeric",minute:"2-digit",hour12:true,timeZone:"Asia/Kolkata"}).format(new Date())}catch(e){}};
clock(); setInterval(clock,15000);
dock();
addEventListener("resize",fitMega);
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fitMega);
route();

/* Card cursor (Nov 2026, her reference): over a project card the pointer becomes a small blue square with a small "View project" label beside it
   (journal tiles say "Read entry"). Mouse and trackpad only; touch screens keep the normal tap. */
(function(){
  if(!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  const c=document.createElement("div"); c.className="vp-cursor"; c.setAttribute("aria-hidden","true");
  c.innerHTML='<i></i><b><span>View project</span></b>'; document.body.appendChild(c);
  /* Smooth hand-off (her ask, Nov 2026): the square sits exactly on the pointer (no lag), so it lines up with the
     site cursor's own square and the swap can't be seen. Entering a card, "View project" slides out from behind it;
     leaving, the label slides back behind the square first, and only then does the square hand back to the site cursor. */
  /* while our square is showing, the site's own cursor is hidden everywhere (html.vp-hold), so there are never two squares */
  const label=c.querySelector("span"), root=document.documentElement; let on=false, t=0;
  const off=()=>{ c.classList.remove("on","show"); root.classList.remove("vp-hold"); };
  const show=()=>{ clearTimeout(t); c.classList.add("show"); root.classList.add("vp-hold"); requestAnimationFrame(()=>c.classList.add("on")); };
  const hide=()=>{ c.classList.remove("on"); clearTimeout(t); t=setTimeout(()=>{ if(!on) off(); },460); };
  addEventListener("pointermove",e=>{ c.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;
    const card=e.target.closest&&e.target.closest(".wcard");
    if(card&&!on){ label.textContent=card.classList.contains("jtile")?"Read entry":"View project"; c.classList.toggle("on-dark",!!card.querySelector(".wc-status")); }
    if(!!card!==on){ on=!!card; on?show():hide(); } },{passive:true});
  document.addEventListener("pointerleave",()=>{ on=false; clearTimeout(t); off(); });
  addEventListener("hashchange",()=>{ on=false; clearTimeout(t); off(); });
})();


/* Opening splash (Nov 2026, her ask): on the site's paper, "{ Welcome to my little corner of the creative universe. }" types out in the middle
   with a blinking cursor and soft keyboard clicks (made with Web Audio, no file). Browsers block sound until the visitor clicks or presses a key,
   so the clicks start the moment they do. Sound is always on, no buttons (her ask). Once per visit, Esc skips, off for reduced motion. */
(function(){
  const root=document.documentElement;
  if(!root.classList.contains("intro")) return;
  const MSG="Welcome to my little corner of the creative universe.";
  const el=document.createElement("div");
  el.className="intro-splash"; el.setAttribute("role","dialog"); el.setAttribute("aria-label",MSG);
  el.innerHTML=`<p class="sp-line" aria-hidden="true"><span class="sp-ghost">{ ${MSG} }</span><span class="sp-typed">{ <span class="sp-t"></span><i class="sp-caret"></i> }</span></p>`;
  document.body.appendChild(el);
  const out=el.querySelector(".sp-t");
  let done=false, ac=null, soundOn=false;
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  /* a soft mechanical key: a short filtered noise "tick" plus a low "thock"; space is deeper */
  const click=ch=>{ if(!soundOn||!ac||ac.state!=="running") return;
    const t=ac.currentTime, len=.05, buf=ac.createBuffer(1,Math.floor(ac.sampleRate*len),ac.sampleRate), d=buf.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,5);
    const n=ac.createBufferSource(); n.buffer=buf;
    const bp=ac.createBiquadFilter(); bp.type="bandpass"; bp.frequency.value=(ch===" "?1500:2600)+Math.random()*900; bp.Q.value=1.1;
    const g=ac.createGain(); g.gain.value=ch===" "?.22:.16+Math.random()*.06;
    n.connect(bp).connect(g).connect(ac.destination); n.start(t);
    const o=ac.createOscillator(), og=ac.createGain(); o.type="triangle"; o.frequency.setValueAtTime(ch===" "?120:170+Math.random()*40,t); o.frequency.exponentialRampToValueAtTime(60,t+.06);
    og.gain.setValueAtTime(ch===" "?.16:.09,t); og.gain.exponentialRampToValueAtTime(.0001,t+.07);
    o.connect(og).connect(ac.destination); o.start(t); o.stop(t+.08); };
  const enable=()=>{ if(soundOn) return; try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); ac.resume(); }catch(e){ return; }
    soundOn=true; };
  /* try straight away (works where the browser already allows sound), otherwise wait for the first click or key */
  try{ ac=new (window.AudioContext||window.webkitAudioContext)(); if(ac.state==="running") soundOn=true; }catch(e){}
  const remember=()=>{ try{sessionStorage.setItem("dv-intro","1")}catch(e){} };
  const cleanup=()=>{ removeEventListener("keydown",onKey); removeEventListener("pointerdown",onFirst,true); setTimeout(()=>{ try{ac&&ac.close()}catch(e){} },400); };
  const finish=()=>{ if(done) return; done=true; remember(); root.classList.remove("intro"); el.classList.add("sp-out"); setTimeout(()=>el.remove(),700); cleanup(); };
  const onKey=e=>{ if(e.key==="Escape") return finish(); enable(); };
  const onFirst=()=>enable();
  addEventListener("keydown",onKey); addEventListener("pointerdown",onFirst,true);
  (async()=>{
    await wait(650); if(done) return;
    el.classList.add("typing");
    for(let i=0;i<MSG.length;i++){ if(done) return;
      const ch=MSG[i]; out.textContent=MSG.slice(0,i+1); click(ch);
      await wait(ch===" "?95+Math.random()*60 : ch==="."?160 : 48+Math.random()*58);
    }
    el.classList.remove("typing"); await wait(1300); if(done) return;
    finish();
  })();
})();
