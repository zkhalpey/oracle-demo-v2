// ORacle v2 — Gaudiani Mitral Valve Atlas dataset
// 8 videos with chaptered timestamps + transcript-derived tags.
// Real chapter structure follows surgical convention (Setup -> Exposure -> Pathology assessment -> Repair -> Test -> Close).

const VIDEOS = [
  {
    id:"intro-mvr",
    title:"Introduction to Mitral Valve Repair",
    surgeon:"Vince Gaudiani MD",
    date:"Jan 2024",
    duration:"18:24",
    durationSec:1104,
    difficulty:"intro",
    ctsnetUrl:"https://www.ctsnet.org/atlas/cardiac-surgery#ctsnet-atlas-chapter-mitral-valve-repair",
    anatomy:["anterior leaflet","posterior leaflet","annulus","subvalvular apparatus"],
    technique:["anatomy review","exposure"],
    tags:["anatomy","leaflet","annulus","first principles"],
    summary:"Foundational walkthrough of mitral valve anatomy, segmental nomenclature (A1-A3, P1-P3), and the surgical principles underlying durable repair.",
    transcript:"mitral valve anatomy anterior posterior leaflet A1 A2 A3 P1 P2 P3 segments annulus chordae tendineae papillary muscle posterior leaflet height anterior leaflet coaptation zone Carpentier nomenclature segmental approach",
    chapters:[
      {t:"00:00",sec:0,title:"Introduction & objectives",detail:"Why mitral repair beats replacement"},
      {t:"02:15",sec:135,title:"Carpentier segmental nomenclature",detail:"A1-A3 anterior, P1-P3 posterior"},
      {t:"05:40",sec:340,title:"Annular geometry",detail:"Saddle shape, A-P diameter, commissures"},
      {t:"09:10",sec:550,title:"Subvalvular apparatus",detail:"Primary, secondary, tertiary chordae"},
      {t:"13:20",sec:800,title:"Coaptation principles",detail:"Length & line of coaptation"},
      {t:"16:00",sec:960,title:"Common pathologies overview",detail:"Prolapse, restriction, dilation"}
    ]
  },
  {
    id:"p1-neochord",
    title:"Mitral Valve Chordal Repair of the P1 Leaflet (Neochord / Upper Ministernotomy)",
    surgeon:"Vince Gaudiani MD",
    date:"Mar 2024",
    duration:"22:47",
    durationSec:1367,
    difficulty:"inter",
    ctsnetUrl:"https://www.ctsnet.org/article-video/mitral-valve-chordal-repair-p1-leaflet-upper-ministernotomy/",
    anatomy:["P1 segment","anterior leaflet","commissural region"],
    technique:["neochord","upper ministernotomy","CPB cannulation"],
    tags:["P1","neochord","ministernotomy","Gore-Tex CV-4","minimally invasive"],
    summary:"P1 chordal rupture managed with expanded PTFE neochords via upper ministernotomy. Demonstrates premeasured loop technique and intraoperative saline test.",
    transcript:"P1 leaflet chordal rupture neochord Gore-Tex CV-4 sutures upper ministernotomy cannulation aortic venous cardioplegia anterograde Gaudiani technique premeasured loop length anterior leaflet free edge papillary muscle implant pledget saline test coaptation height",
    chapters:[
      {t:"00:00",sec:0,title:"Case presentation",detail:"68F, severe MR, P1 flail"},
      {t:"02:30",sec:150,title:"Upper ministernotomy exposure",detail:"J-incision, ICS3-4"},
      {t:"05:50",sec:350,title:"Cannulation strategy",detail:"Aortic + bicaval venous"},
      {t:"08:40",sec:520,title:"Left atriotomy & exposure",detail:"Sondergaard groove"},
      {t:"11:15",sec:675,title:"P1 pathology assessment",detail:"Flail height measurement"},
      {t:"13:50",sec:830,title:"Neochord sizing",detail:"Reference height from A2 to PM"},
      {t:"16:20",sec:980,title:"PTFE loop implantation",detail:"CV-4 pledgeted to papillary muscle"},
      {t:"19:00",sec:1140,title:"Saline test & coaptation check",detail:"≥8mm coaptation height"},
      {t:"21:00",sec:1260,title:"Ring annuloplasty & closure",detail:"Physio II 32mm"}
    ]
  },
  {
    id:"bileaflet",
    title:"Repair of Bileaflet Mitral Valve Prolapse (Upper Ministernotomy)",
    surgeon:"Vince Gaudiani MD",
    date:"Apr 2024",
    duration:"31:18",
    durationSec:1878,
    difficulty:"adv",
    ctsnetUrl:"https://www.ctsnet.org/article-video/repair-bileaflet-mitral-valve-prolapse-through-upper-ministernotomy/",
    anatomy:["P2 segment","A2 segment","anterior leaflet","posterior leaflet"],
    technique:["bileaflet repair","neochord","annuloplasty"],
    tags:["bileaflet","P2","A2","Barlow","neochord","annuloplasty"],
    summary:"Bileaflet prolapse with anterior and posterior segments addressed using combined neochord placement and ring annuloplasty.",
    transcript:"bileaflet prolapse anterior A2 posterior P2 Barlow disease neochord multiple loops upper ministernotomy ring annuloplasty Physio II Carpentier 34mm coaptation symmetric repair triangular resection avoided",
    chapters:[
      {t:"00:00",sec:0,title:"Case: Barlow phenotype",detail:"Bileaflet, diffuse excess tissue"},
      {t:"03:00",sec:180,title:"Exposure & valve inspection",detail:"Identify all prolapsing segments"},
      {t:"07:20",sec:440,title:"A2 prolapse strategy",detail:"Anterior neochord placement"},
      {t:"12:45",sec:765,title:"P2 reduction with neochords",detail:"Multiple PTFE loops"},
      {t:"19:00",sec:1140,title:"Coaptation symmetry check",detail:"Equal A & P heights"},
      {t:"23:30",sec:1410,title:"Ring annuloplasty sizing",detail:"Physio II 34mm"},
      {t:"28:00",sec:1680,title:"Final saline test",detail:"No residual MR"}
    ]
  },
  {
    id:"p2-neochord",
    title:"P2 Prolapse Repair With Neochords — Complex Posterior Leaflet",
    surgeon:"Vince Gaudiani MD",
    date:"May 2024",
    duration:"28:33",
    durationSec:1713,
    difficulty:"adv",
    ctsnetUrl:"https://www.ctsnet.org/article-video/complex-mitral-repair-calcified-posterior-leaflet-through-upper-ministernotomy/",
    anatomy:["P2 segment","P3 segment","posterior leaflet"],
    technique:["neochord","posterior leaflet repair","ring annuloplasty"],
    tags:["P2","P3","neochord","prolapse","posterior"],
    summary:"Complex P2 prolapse with P3 extension treated with chordal replacement instead of resection — preserves leaflet height and minimises SAM risk.",
    transcript:"P2 prolapse chordal rupture neochord no resection preserve leaflet height SAM systolic anterior motion posterior leaflet PTFE Gore-Tex pledgeted papillary muscle anterolateral posteromedial respect mode action ring annuloplasty",
    chapters:[
      {t:"00:00",sec:0,title:"Case & rationale: respect not resect",detail:"Preserve posterior leaflet height"},
      {t:"03:45",sec:225,title:"Identifying the flail segment",detail:"Nerve hook + saline"},
      {t:"08:20",sec:500,title:"Reference height measurement",detail:"A2 to posteromedial PM"},
      {t:"13:10",sec:790,title:"Neochord placement P2",detail:"3 PTFE loops, CV-4"},
      {t:"18:00",sec:1080,title:"Extending to P3",detail:"Additional loop if needed"},
      {t:"23:00",sec:1380,title:"Annuloplasty",detail:"Physio II, avoid undersizing"},
      {t:"26:30",sec:1590,title:"Verify no SAM",detail:"Anterior leaflet motion check"}
    ]
  },
  {
    id:"cox-maze",
    title:"Cox Maze III + Complex Mitral Repair of Calcified Annulus",
    surgeon:"Vince Gaudiani MD",
    date:"Jun 2024",
    duration:"42:15",
    durationSec:2535,
    difficulty:"expert",
    ctsnetUrl:"https://www.ctsnet.org/article-video/cox-maze-iii-procedure-and-complex-mitral-valve-repair-calcified-annulus/",
    anatomy:["left atrium","pulmonary veins","P2 segment","mitral annulus"],
    technique:["Cox Maze III","calcium debridement","annular reconstruction"],
    tags:["Cox Maze","atrial fibrillation","calcified annulus","MAC","biatrial"],
    summary:"Concomitant Cox Maze III lesion set with debridement of mitral annular calcification (MAC) and pericardial patch reconstruction.",
    transcript:"Cox Maze III biatrial lesion set pulmonary vein isolation left atrial appendage closure mitral annular calcification MAC debridement ultrasonic CUSA pericardial patch reconstruction atrioventricular groove rupture risk caution AF freedom",
    chapters:[
      {t:"00:00",sec:0,title:"Indications: AF + MAC",detail:"Persistent AF, severe MR"},
      {t:"04:30",sec:270,title:"Cox Maze right atrial lesions",detail:"SVC-IVC, isthmus"},
      {t:"11:00",sec:660,title:"Left atrial lesion set",detail:"PV isolation + box"},
      {t:"17:30",sec:1050,title:"LAA closure",detail:"Endocardial suture line"},
      {t:"22:00",sec:1320,title:"MAC assessment",detail:"Eggshell vs bar calcium"},
      {t:"28:00",sec:1680,title:"Calcium debridement",detail:"Sharp & ultrasonic, careful traction"},
      {t:"34:00",sec:2040,title:"Pericardial patch reconstruction",detail:"Bovine pericardium, running 4-0"},
      {t:"39:00",sec:2340,title:"Annuloplasty over reconstruction",detail:"Partial band, avoid AV groove tension"}
    ]
  },
  {
    id:"myectomy",
    title:"Myectomy and Mitral Valve Repair — Hypertrophic Cardiomyopathy",
    surgeon:"Vince Gaudiani MD",
    date:"Jul 2024",
    duration:"35:44",
    durationSec:2144,
    difficulty:"expert",
    ctsnetUrl:"https://www.ctsnet.org/article-video/myectomy-and-mitral-valve-repair-hypertrophic-cardiomyopathy-explanation-physiology/",
    anatomy:["interventricular septum","LVOT","anterior leaflet","papillary muscle"],
    technique:["septal myectomy","SAM correction","anterior leaflet plication"],
    tags:["HOCM","myectomy","SAM","LVOT","Morrow"],
    summary:"Extended Morrow myectomy with mitral repair for HOCM with SAM-mediated MR. Anterior leaflet plication to reduce residual SAM risk.",
    transcript:"hypertrophic cardiomyopathy HOCM septal myectomy Morrow extended LVOT gradient SAM systolic anterior motion anterior leaflet plication papillary muscle realignment transaortic approach gradient resolution echo",
    chapters:[
      {t:"00:00",sec:0,title:"Case: HOCM with SAM",detail:"LVOT gradient 90 mmHg"},
      {t:"04:00",sec:240,title:"Transaortic exposure",detail:"Aortotomy, expose septum"},
      {t:"09:30",sec:570,title:"Septal thickness mapping",detail:"Pre-op MRI guidance"},
      {t:"14:00",sec:840,title:"Extended Morrow myectomy",detail:"Distal to papillary muscles"},
      {t:"20:00",sec:1200,title:"Anterior leaflet plication",detail:"Reduce sail effect"},
      {t:"26:00",sec:1560,title:"Papillary muscle realignment",detail:"Reduce anterior tethering"},
      {t:"31:00",sec:1860,title:"Post-bypass TEE confirmation",detail:"Gradient <10 mmHg, no SAM"}
    ]
  },
  {
    id:"redo",
    title:"Redo Mitral Valve Repair and Left Ventricular Myectomy",
    surgeon:"Joel Dunning MD",
    date:"Aug 2024",
    duration:"39:22",
    durationSec:2362,
    difficulty:"expert",
    ctsnetUrl:"https://www.ctsnet.org/article-video/redo-mitral-valve-repair-and-left-ventricular-myectomy/",
    anatomy:["left ventricle","mitral annulus","subvalvular apparatus"],
    technique:["redo sternotomy","adhesiolysis","ring revision"],
    tags:["redo","reoperation","adhesions","ring revision","myectomy"],
    summary:"Redo mitral repair after prior annuloplasty dehiscence. Demonstrates adhesiolysis strategy, ring removal, and concomitant myectomy.",
    transcript:"redo sternotomy oscillating saw adhesions pericardial femoral cannulation peripheral cardiopulmonary bypass ring dehiscence partial annuloplasty revision new ring Physio left ventricular myectomy SAM history careful exposure",
    chapters:[
      {t:"00:00",sec:0,title:"Indications & prior op review",detail:"Recurrent MR, ring partial dehiscence"},
      {t:"05:00",sec:300,title:"Femoral cannulation strategy",detail:"Pre-bypass before sternotomy"},
      {t:"10:00",sec:600,title:"Redo sternotomy",detail:"Oscillating saw, careful entry"},
      {t:"16:00",sec:960,title:"Adhesiolysis",detail:"Right ventricle most vulnerable"},
      {t:"23:00",sec:1380,title:"Old ring removal",detail:"Identify dehisced segment"},
      {t:"28:30",sec:1710,title:"Annular reconstruction",detail:"Reinforce with pledgets"},
      {t:"33:00",sec:1980,title:"New ring placement",detail:"Physio II, larger size"},
      {t:"36:00",sec:2160,title:"Concomitant myectomy",detail:"Address residual SAM substrate"}
    ]
  },
  {
    id:"anomalous-rca",
    title:"Mitral Repair + Anomalous Right Coronary Artery (Upper Ministernotomy)",
    surgeon:"Joel Dunning MD",
    date:"Sep 2024",
    duration:"44:10",
    durationSec:2650,
    difficulty:"expert",
    ctsnetUrl:"https://www.ctsnet.org/article-video/mitral-valve-repair-and-repair-anomalous-right-coronary-artery-through-upper-ministernotomy/",
    anatomy:["right coronary artery","P2 leaflet","anterior leaflet","aortic root"],
    technique:["unroofing","anomalous coronary repair","mitral repair","ministernotomy"],
    tags:["anomalous RCA","AAOCA","unroofing","P2","combined procedure"],
    summary:"Rare combined case: anomalous right coronary artery (AAOCA) with intramural course, unroofed concomitantly with P2 mitral repair via upper ministernotomy.",
    transcript:"anomalous right coronary artery AAOCA intramural course interarterial unroofing sudden cardiac death risk aortic root P2 leaflet repair neochord upper ministernotomy combined procedure rare",
    chapters:[
      {t:"00:00",sec:0,title:"Case presentation",detail:"45M, MR + AAOCA, exertional symptoms"},
      {t:"06:00",sec:360,title:"Imaging review",detail:"CT angiogram intramural RCA"},
      {t:"12:00",sec:720,title:"Upper ministernotomy exposure",detail:"Access for both lesions"},
      {t:"18:00",sec:1080,title:"Aortic root inspection",detail:"Identify RCA ostium & course"},
      {t:"24:00",sec:1440,title:"RCA unroofing",detail:"Open intramural segment"},
      {t:"30:00",sec:1800,title:"Mitral exposure",detail:"Left atriotomy via Sondergaard"},
      {t:"35:00",sec:2100,title:"P2 neochord repair",detail:"PTFE loops, ring"},
      {t:"41:00",sec:2460,title:"Combined test & closure",detail:"RCA flow + MR resolution"}
    ]
  }
];

// Shumway AI knowledge base — every entry maps to a video + chapter timestamp.
// Rule-based intent matching with citation. Beats LLM hallucination for demo.
const SHUMWAY_KB = [
  {
    triggers:["neochord","gore-tex","ptfe","loop sizing","sizing","size a neochord","size the neochord","measure","reference height","cv-4","premeasured loop","chord length"],
    answer:"Neochord sizing is the single most important step. I measure the reference height from the free edge of A2 to the head of the corresponding papillary muscle, then cut my premeasured PTFE loop to match. Vince Gaudiani uses CV-4 Gore-Tex with a pledgeted anchor to the papillary head. The saline test must show coaptation height ≥ 8 mm before closure.",
    cite:{videoId:"p1-neochord",chapter:"13:50",chapterTitle:"Neochord sizing",extra:"Also see P2 prolapse repair at 13:10"},
    extraCites:[{videoId:"p2-neochord",chapter:"13:10",chapterTitle:"Neochord placement P2"}]
  },
  {
    triggers:["cox maze","atrial fibrillation","af ablation","maze","persistent af","concomitant af"],
    answer:"I add Cox Maze when the patient has documented atrial fibrillation — paroxysmal, persistent, or long-standing — and is already on bypass for mitral repair. The biatrial lesion set runs right atrial isthmus, SVC-IVC, then left atrial PV isolation with a box lesion and LAA closure. Adds approximately 25-35 minutes of cross-clamp time. AF freedom at 12 months is consistently above 80% in expert hands.",
    cite:{videoId:"cox-maze",chapter:"04:30",chapterTitle:"Cox Maze right atrial lesions"},
    extraCites:[{videoId:"cox-maze",chapter:"11:00",chapterTitle:"Left atrial lesion set"}]
  },
  {
    triggers:["calcified","mac","annular calcification","calcium","debride"],
    answer:"Mitral annular calcification is the highest-risk repair you will do. I classify it first: eggshell calcium can be debrided sharply, but bar calcium extending into the atrioventricular groove carries real risk of AV groove rupture. Use ultrasonic aspiration (CUSA) cautiously, never apply traction during debridement, and reconstruct with a bovine pericardial patch running 4-0 Prolene. The annuloplasty band must sit on healthy tissue — partial bands work better than complete rings here.",
    cite:{videoId:"cox-maze",chapter:"22:00",chapterTitle:"MAC assessment"},
    extraCites:[{videoId:"cox-maze",chapter:"28:00",chapterTitle:"Calcium debridement"},{videoId:"cox-maze",chapter:"34:00",chapterTitle:"Pericardial patch reconstruction"}]
  },
  {
    triggers:["upper ministernotomy","ministernotomy","minimally invasive","j-incision","mini sternotomy"],
    answer:"Upper ministernotomy uses a J-incision from sternal notch into the right third or fourth intercostal space. It gives excellent exposure to the aortic root and mitral valve with about 50% less sternal disruption. Cannulation is direct aortic and bicaval venous through the same incision. Recovery is meaningfully faster — most patients home by day 4. Not for redo cases or when extensive Cox Maze is planned.",
    cite:{videoId:"p1-neochord",chapter:"02:30",chapterTitle:"Upper ministernotomy exposure"},
    extraCites:[{videoId:"bileaflet",chapter:"03:00",chapterTitle:"Exposure & valve inspection"}]
  },
  {
    triggers:["bileaflet","barlow","both leaflets","anterior and posterior"],
    answer:"Bileaflet prolapse — classic Barlow phenotype — needs balanced repair, not one-sided. I place neochords on both A2 and P2 with matched lengths, aiming for symmetric coaptation height. The annuloplasty ring goes 34mm or larger to avoid creating SAM. I avoid triangular resection of the posterior leaflet in Barlow disease because it shortens P2 and predisposes to anterior leaflet override.",
    cite:{videoId:"bileaflet",chapter:"07:20",chapterTitle:"A2 prolapse strategy"},
    extraCites:[{videoId:"bileaflet",chapter:"12:45",chapterTitle:"P2 reduction with neochords"}]
  },
  {
    triggers:["sam","systolic anterior motion","lvot","obstruction"],
    answer:"Systolic anterior motion happens when the anterior leaflet is too tall relative to the posterior, often after aggressive P2 resection or undersized rings. Prevention: respect-don't-resect the posterior leaflet, use neochords instead of resection, and never undersize the annuloplasty ring. If SAM develops despite this, add anterior leaflet plication or papillary muscle realignment. Post-bypass TEE is non-negotiable.",
    cite:{videoId:"myectomy",chapter:"20:00",chapterTitle:"Anterior leaflet plication"},
    extraCites:[{videoId:"p2-neochord",chapter:"26:30",chapterTitle:"Verify no SAM"}]
  },
  {
    triggers:["redo","reoperation","second operation","previous","adhesion"],
    answer:"For a redo mitral, I always cannulate the femoral vessels before opening the sternum. Use an oscillating saw and enter slowly — the right ventricle is the most vulnerable structure. Adhesiolysis takes patience. If there is ring dehiscence, identify the dehisced segment first, then reinforce the annulus with pledgeted sutures before placing the new ring. Go up one size from the original.",
    cite:{videoId:"redo",chapter:"05:00",chapterTitle:"Femoral cannulation strategy"},
    extraCites:[{videoId:"redo",chapter:"16:00",chapterTitle:"Adhesiolysis"},{videoId:"redo",chapter:"28:30",chapterTitle:"Annular reconstruction"}]
  },
  {
    triggers:["myectomy","hocm","hypertrophic","septal","morrow"],
    answer:"For HOCM with SAM-mediated MR, I do an extended Morrow myectomy through the aortic valve, taking the resection distal to the papillary muscle bases. Pre-op cardiac MRI tells me septal thickness and where to cut. Anterior leaflet plication reduces residual SAM risk. Post-bypass TEE must show LVOT gradient under 10 mmHg and no SAM before I come off.",
    cite:{videoId:"myectomy",chapter:"14:00",chapterTitle:"Extended Morrow myectomy"},
    extraCites:[{videoId:"myectomy",chapter:"31:00",chapterTitle:"Post-bypass TEE confirmation"}]
  },
  {
    triggers:["p1","p1 leaflet","commissural","lateral"],
    answer:"P1 chordal rupture is uncommon but tidy to repair. The exposure through upper ministernotomy is excellent because P1 sits laterally near the anterolateral commissure. Premeasured PTFE neochord with pledgeted anchor to the anterolateral papillary muscle does the job in most cases. Always test coaptation with saline before annuloplasty.",
    cite:{videoId:"p1-neochord",chapter:"11:15",chapterTitle:"P1 pathology assessment"},
    extraCites:[{videoId:"p1-neochord",chapter:"16:20",chapterTitle:"PTFE loop implantation"}]
  },
  {
    triggers:["p2","p2 prolapse","posterior leaflet","flail"],
    answer:"P2 prolapse is the most common mitral lesion you will see. My principle is respect, not resect: preserve posterior leaflet height to maintain coaptation surface and reduce SAM risk. Three PTFE loops to the posteromedial papillary muscle, sized to A2 reference height, then a Physio II ring. If P3 is also involved, add an additional loop. Never undersize the ring.",
    cite:{videoId:"p2-neochord",chapter:"13:10",chapterTitle:"Neochord placement P2"},
    extraCites:[{videoId:"p2-neochord",chapter:"00:00",chapterTitle:"Respect not resect rationale"}]
  },
  {
    triggers:["anomalous","aaoca","right coronary","anomalous coronary","intramural"],
    answer:"Anomalous right coronary with intramural course carries sudden cardiac death risk, especially with exertion. When it coexists with a mitral lesion, do both in one operation. The unroofing is technically straightforward through the aortic root — open the intramural segment fully and check flow. Then close the aorta, expose the mitral, and proceed with repair. Upper ministernotomy works if you plan the access carefully.",
    cite:{videoId:"anomalous-rca",chapter:"24:00",chapterTitle:"RCA unroofing"},
    extraCites:[{videoId:"anomalous-rca",chapter:"18:00",chapterTitle:"Aortic root inspection"}]
  },
  {
    triggers:["anatomy","carpentier","segment","a1","a2","a3","p3","nomenclature"],
    answer:"Carpentier's segmental nomenclature divides each leaflet into three: A1-A2-A3 anteriorly, P1-P2-P3 posteriorly, with P1 and A1 at the anterolateral commissure. The annulus is saddle-shaped, not flat. Coaptation depth should be 8-10 mm. Get the nomenclature instinctive — it is how every other paper, video and operating note communicates with you.",
    cite:{videoId:"intro-mvr",chapter:"02:15",chapterTitle:"Carpentier segmental nomenclature"},
    extraCites:[{videoId:"intro-mvr",chapter:"05:40",chapterTitle:"Annular geometry"}]
  }
];
