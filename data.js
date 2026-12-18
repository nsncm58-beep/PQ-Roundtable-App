/* Pit & Quarry Roundtable & Conference 2026: event content.
   Everything the app shows lives in this file. Source: 2026 Roundtable Program guide. */

const EVENT = {
  name: "Pit & Quarry Roundtable & Conference",
  year: 2026,
  dates: "March 31-April 1, 2026",
  venue: "LaPlaya Beach & Golf Resort",
  city: "Naples, Fla.",
  address: "9891 Gulf Shore Drive, Naples, FL 34108",
  mapsUrl: "https://maps.apple.com/?q=LaPlaya+Beach+%26+Golf+Resort+Naples+FL",
  days: [
    { key: "tue", date: "2026-03-31", short: "Tuesday", label: "Tuesday, March 31" },
    { key: "wed", date: "2026-04-01", short: "Wednesday", label: "Wednesday, April 1" }
  ]
};

/* ------------------------------------------------------------------
   APP SPONSOR (shown to attendees as "App made possible by")
   One sponsor, shown in every placement switched on below.
   - Set enabled:false to hide every slot.
   - Use partnerId to point at a company in PARTNERS (logo, name and
     profile link come from there), OR fill name/logo/url for a sponsor
     that is not in the partner list.
   - VDG is a stand-in for the proof of concept. Swap it when sold.
   ------------------------------------------------------------------ */
const APP_SPONSOR = {
  enabled: true,
  partnerId: "vdg",
  name: "",          // used only when partnerId is empty
  logo: "",          // e.g. "assets/logos/sponsor.png"
  url: "",
  tagline: "Reliable. Efficient. Maintenance-free.",
  placements: {
    splash: true,    // launch screen, about 1.5 seconds
    signin: true,    // bottom of the sign-in screen
    home: true,      // banner card near the top of Home
    agenda: true,    // strip above the agenda
    topics: true,    // strip above the roundtable topics
    people: true,    // strip above attendees and partners
    map: true,       // strip under the resort map
    notes: true      // strip on My notes
  }
};

/* ---------------------------- Partners ---------------------------- */
const PARTNERS = [
  { id: "vdg", tier: "platinum", name: "VDG (Van der Graaf)", url: "https://vandergraaf.com/pq", ads: ["vdg-1", "vdg-2"],
    desc: [
      "VDG is the leader in the design and manufacturing of high-quality, premium-efficiency conveyor belt drives for all types of belt conveyor applications. Manufacturing in-house in USA and Canada for 40 years, using cutting-edge production technology and automation, and with continuous improvements through R&D, VDG ensures product quality, fast delivery, and after-sales service.",
      "The VDG Drum Motor is a one-component conveyor drive that has all drive components, including the new premium-efficiency electric motor, gear reducer, and bearings, enclosed within the drive drum, designed for 80,000 hours of continuous operation before maintenance, reducing maintenance and operational costs.",
      "For mining and aggregate belt conveyors, the GrizzlyDrive® Series Drum Motor is specifically designed to operate in extreme and abrasive environments where performance, reliability, and durability matter most. It features a heavy-duty electric motor, heavy-duty spherical roller bearings, reinforced shafts, robust mechanical seals that inhibit abrasive dust and water penetration, and gear reducer to absorb heavy shock loads and high vibration. GrizzlyDrive® Series Drum Motors are available up to 500HP, with a wide range of diameters, belt speeds, lagging, and options to suit various belt conveyor applications."
    ] },

  { id: "asgco", tier: "gold", name: "ASGCO", ads: ["asgco"],
    desc: ["ASGCO “Complete Conveyor Solutions”, headquartered in Nazareth, PA is a family owned, privately held company that manufactures a wide array of conveyor components including; conveyor belt cleaners, tracking idlers, impact beds and conveyor guarding, all specifically designed for optimum conveyor performance. Since 1971, we have used engineered products and services to provide our customers with the best solutions to their conveyor material handling applications by eliminating carry-back, material spillage and dust in the transfer points and insuring proper conveyor belt tracking throughout the conveyor system."] },
  { id: "astec", tier: "gold", name: "Astec", url: "https://astecindustries.com", ads: ["astec"],
    desc: ["Astec Industries, founded in 1972 and headquartered in Chattanooga, Tennessee, is a leading manufacturer of specialized equipment for the aggregate, asphalt and concrete sectors. The company designs, builds and supports a variety of products including crushing, screening, washing, material handling, ports and terminals and mobile equipment, as well as fully customized systems. Astec’s mission is to create state-of-the-art equipment that allows customers to achieve life-changing results. With a commitment to innovation and customer service, Astec has become a global leader from Rock to Road."] },
  { id: "austin-powder", tier: "gold", name: "Austin Powder", url: "https://austinpowder.com", ads: ["austin-powder"],
    desc: ["Austin Powder is a global explosives and blasting solutions company with nearly two centuries of experience serving the mining, quarrying, construction, and seismic industries. Founded in the United States, the company is known for its strong safety culture, technical expertise, and customer-focused approach. Austin Powder designs, manufactures, and delivers high-quality explosives, detonators, electronic blasting systems, and blast optimization services. With operations on multiple continents, it combines local expertise with global standards, emphasizing innovation, reliability, and sustainability while partnering closely with customers to improve productivity, safety, and environmental performance. Its people-driven culture prioritizes safety, integrity, continuous improvement, and long-term relationships worldwide."] },
  { id: "dyno-nobel", tier: "gold", name: "Dyno Nobel", url: "https://dynonobel.com", ads: ["dyno-nobel"],
    desc: ["Dyno Nobel provides world-class customer solutions through their people, products, and services. They are a global leader in the commercial explosives industry with customers around the world, including Europe, the Middle East, Africa, North and South America, and Asia Pacific. They offer a full range of cutting-edge explosives products from manufacturing plants worldwide and blasting services from a distribution network unmatched in the industry. Renowned for their excellent safety performance and innovative explosive products and services, Dyno Nobel continuously delivers trusted technology, unmatched expertise, and explosive results."] },
  { id: "freightcar-america", tier: "gold", name: "FreightCar America", url: "https://freightcaramerica.com", ads: ["freightcar-america"],
    desc: ["FreightCar America is a forward-thinking railcar manufacturer that redefines freight transportation through advanced engineering and innovation. FreightCar America designs and builds high-performance, purpose-built railcars using data-driven design, modern manufacturing technologies, and a relentless focus on safety and durability. Serving railroads, leasing companies, and industrial shippers across North America, FreightCar America delivers solutions that maximize efficiency, reliability, and lifecycle value. Powered by a highly skilled workforce and a culture of continuous improvement, FreightCar America is shaping the future of rail with smarter, stronger, and more sustainable freight solutions."] },
  { id: "geologic", tier: "gold", name: "GeoLogic", url: "https://www.geologicllc.net", ads: ["geologic"],
    desc: ["GeoLogic is an experienced full-service geological engineering firm, providing innovative solutions to the most challenging mining, construction, and site development issues. We appreciate and take pride in the trust our clients place in us, as we meet their needs for surface mine planning and permitting, resource and reserve evaluations, mining and quarrying services, AASHTO-accredited geotechnical and construction materials testing, public hearing testimony, drone services, and more! From simple small-scale projects to the detailed assessment and design of large-scale projects, GeoLogic is the difference maker. We welcome the opportunity to serve you, and look forward to discussing your project needs."] },
  { id: "kleemann", tier: "gold", name: "Wirtgen America (Kleemann)", url: "https://www.wirtgen-group.com", ads: ["kleemann"],
    desc: ["Wirtgen Group is the world’s leader in Road and Mineral Technologies. Our brands, WIRTGEN, VÖGELE, HAMM, and KLEEMANN, continue to establish a new level of leadership by working closely with our customers to develop the equipment and innovations needed to support road construction and repair, mining, and minerals processing, as well as recycling of construction materials. With 250+ servicing locations across North America, our dealer network remains close to our customers with parts, service, and technical expertise."] },
  { id: "lh-industrial", tier: "gold", name: "L&H Industrial", url: "https://www.lnh.net/industries/aggregate", ads: ["lh-industrial"],
    desc: ["L&H Industrial, founded in 1964 and headquartered in Gillette, Wyoming, is a globally trusted partner in mineral processing solutions. We work alongside operators to improve reliability, reduce downtime, and solve complex performance challenges across processing equipment. We offer comprehensive lifecycle support, from engineering and design, manufacturing and repair, monitoring and controls, and field services, delivering integrated solutions that strengthen critical assets and optimize plant performance. From concept to execution, L&H combines deep technical expertise with hands-on experience to keep operations running at their best. Built on more than 60 years of ingenuity, L&H is committed to advancing mineral processing through precision, innovation, and a relentless focus on results."] },
  { id: "lj-inc", tier: "gold", name: "LJ Inc.", ads: ["lj-inc"],
    desc: ["LJ Inc. is a family owned and operated turn-key plant solutions provider. Based in Swartz Creek, MI, LJ offers every service needed under one roof to design, build, and service any aggregate plant. With multiple fabrication and service facilities, LJ is your one stop shop for any and all plant needs. LJ also owns Supreme Manufacturing, LLC., the industry leader in the designing, manufacturing, and assembling of floating clamshell dredges. Supreme is also a full service provider of any and all needs customers may have in servicing and maintaining aging clamshell dredges. With several new state-of-the-art models launching this year, look to us to help you retrieve material at any depth!"] },
  { id: "philippi-hagenbuch", tier: "gold", name: "Philippi-Hagenbuch", url: "https://philsystems.com", ads: ["philippi-hagenbuch"],
    desc: [
      "PHIL helps aggregates quarries haul, while being their best; get the most out of their off-highway haul trucks and to maximize the material hauled, as safely and efficiently as possible, optimizing quarry operations for maximum revenue.",
      "We can help you haul 10%+ additional material with the same number of trucks and labor, annually with an ROI of less than three months. Highly innovative, we have been building tailgates, sideboards, water tanks, ejector bodies, end-dump bodies, trailers and additional equipment since 1969. Family owned and operated by the Hagenbuch family and built in Peoria, IL USA since our founding, in 1969."
    ] },
  { id: "ppi", tier: "gold", name: "PPI", url: "https://www.ppi-global.com", ads: ["ppi"],
    desc: ["From copper to packages, from grain to gold, PPI components are the trusted choice to keep conveyors, and entire industries, moving. Whether it's aggregates for construction or parcels headed to your doorstep, our products work behind the scenes to make it happen. With over 45 years of experience, PPI is a proven industry leader in conveyor components. Our extensive network of facilities across North and South America ensures the inventory and capacity needed to support both distributors and end users. When a conveyor goes down, productivity stops. That’s why customers count on PPI to get them back up and running, fast. Our mission is to be the leading global provider of conveying solutions through focused industry expertise, high-performance products, and unparalleled customer service. We do this through our values of Integrity, Respect, Ownership, Courage, Transparency, Resilience and Commitment."] },
  { id: "schurco-slurry", tier: "gold", name: "Schurco Slurry", ads: ["schurco-slurry"],
    desc: [
      "With 50 years of experience officially behind us, Schurco Slurry is focused on one thing: the next 50. Since 1975, we have expanded our footprint both globally and domestically, with headquarters in Jacksonville, Florida, and offices in Mexico, Chile, Canada, and South Africa. Our 2024 warehouse expansion added 10,000 sq. ft. of inventory space, bringing our total to over 150,000 sq. ft. dedicated to stocking critical spare parts and supporting industry-leading delivery times. In 2025, we expanded our office space to support a growing team, each role centered on our customers.",
      "Schurco Slurry offers a wide range of horizontal and vertical slurry pumps manufactured in HI-Chrome and various elastomers, including natural rubber and neoprene. Through private family ownership, we effectively manage costs and foster strong customer partnerships. Our focus on quality, efficiency, and competitively priced equipment delivers the lowest life-cycle cost, helping customers stay safe, productive, and SCHUR."
    ] },
  { id: "superior", tier: "gold", name: "Superior Industries", ads: ["superior"],
    desc: ["Superior Industries helps aggregate producers reach production targets with a complete portfolio of processing solutions, including turnkey construction management, pre-engineered modular systems, wheeled portable plants, all powered by its own crushing, screening, washing, and conveying systems. With vertically integrated manufacturing and a deep parts portfolio of OEM components, conveyor idlers, pulleys, and accessories, Superior keeps quality consistent, shortens lead times, and supports equipment longer in the field. Privately owned and built from a rural Minnesota welding shop, Superior has grown into a global manufacturer known for practical innovation, responsive support, and an obsession with customer success."] },
  { id: "syntron", tier: "gold", name: "Syntron Material Handling", url: "https://syntronmh.com", ads: ["syntron"],
    desc: ["Syntron Material Handling (SMH) provides solutions for conveying, feeding, screening, elevating, vibratory flow aids, and feeder controls in industries such as aggregates, mining, food, and packaging. SMH offers Syntron® and Link-Belt® products across the globe. These brands have been setting the industry standard for more than 125 years by providing Idlers, Bucket Elevators, Screw Conveyors, Vibratory Feeders, and Bin Vibrators, which are well-known and integral to some of the world’s largest conveyor and feeding systems. SMH is committed to understanding end-user needs and creating solutions that improve performance and drive cost savings. The company has over 300 associates dedicated to serving their global customers with innovative engineering solutions and high-performance equipment. All SMH products meet or exceed regulatory standards such as OSHA, MSHA, CSA, UL, and others. Both manufacturing facilities are certified to ISO Standard 9001:2015. SMH is a charter member of CEMA and an active member of NSSGA, NMA, SME, and PMMI."] },
  { id: "tci", tier: "gold", name: "TCI Manufacturing", url: "https://www.tcimfg.com", ads: ["tci"],
    desc: ["TCI Manufacturing is a U.S.-based leader in custom-engineered aggregate processing equipment, serving customers throughout the United States. With over 25 years of experience, TCI designs and manufactures high-performance solutions including conveyors, crushing and screening structures, feed systems, and complete plant layouts. Strongly customer focused, TCI partners closely with producers to understand their operations and solve real-world material handling challenges. From initial concept and engineering to fabrication, installation support, and aftermarket service, TCI Manufacturing delivers reliable, purpose-built equipment designed to perform in the most demanding aggregate, mining, and industrial applications while maintaining a commitment to safety, service, quality, and customer relationships."] },
  { id: "volvo", tier: "gold", name: "Volvo Construction Equipment", url: "https://www.volvoce.com/united-states", ads: ["volvo"],
    desc: ["Volvo Construction Equipment (Volvo CE) is a leading global manufacturer of premium equipment for quarry, mining and construction operations. Our full range of wheel loaders, articulated dump trucks, rigid haulers, excavators and compactors, plus a growing lineup of electric machines, is complemented by high-tech services such as site solutions and advanced telematics. Together with our dealer network, we deliver the specialized expertise, productivity and uptime quarry and aggregate customers need to meet their volume commitments and increase profitability. Volvo equipment is proudly produced in Shippensburg, PA."] },

  { id: "amcast", tier: "silver", name: "Amcast" },
  { id: "applied", tier: "silver", name: "Applied Industrial Technologies" },
  { id: "buffalo", tier: "silver", name: "Buffalo" },
  { id: "bulksource", tier: "silver", name: "BulkSource" },
  { id: "crush-mode", tier: "silver", name: "Crush Mode" },
  { id: "dodge", tier: "silver", name: "Dodge Industrial" },
  { id: "fmi", tier: "silver", name: "FMI Capital Advisors" },
  { id: "geobrugg", tier: "silver", name: "Geobrugg" },
  { id: "haladjian", tier: "silver", name: "Haladjian Mineral Solutions" },
  { id: "hardrok", tier: "silver", name: "HardRok Equipment" },
  { id: "hazemag", tier: "silver", name: "Hazemag" },
  { id: "kane-selection", tier: "silver", name: "Kane Selection" },
  { id: "kemper", tier: "silver", name: "Kemper" },
  { id: "loadrite", tier: "silver", name: "Loadrite" },
  { id: "master-pt", tier: "silver", name: "Master Power Transmission" },
  { id: "mclanahan", tier: "silver", name: "McLanahan" },
  { id: "polydeck", tier: "silver", name: "Polydeck" },
  { id: "quick-supply", tier: "silver", name: "Quick Supply Co." },
  { id: "rulmeca", tier: "silver", name: "Rulmeca" },
  { id: "scheerer", tier: "silver", name: "Scheerer Bearing Corp." },
  { id: "smiley-monroe", tier: "silver", name: "Smiley Monroe" },
  { id: "tecweigh", tier: "silver", name: "Tecweigh" },
  { id: "two-eight", tier: "silver", name: "Two Eight" },
  { id: "xylem", tier: "silver", name: "Xylem" }
];

/* ---------------------------- Attendees ---------------------------
   [name, company, type, partnerId]  type: partner | producer | speaker | observer */
const ATTENDEES = [
  ["Jason Alexander", "Wirtgen America", "partner", "kleemann"],
  ["Elliot Archibald", "LJ Inc.", "partner", "lj-inc"],
  ["Bill Beasley", "Xylem Water Solutions", "partner", "xylem"],
  ["Benjamin Black", "GeoLogic LLC", "partner", "geologic"],
  ["Marc Camp", "Dodge Industrial", "partner", "dodge"],
  ["Dave Ciszczon", "Polydeck", "partner", "polydeck"],
  ["Leigh Cole", "Syntron Material Handling", "partner", "syntron"],
  ["Chip Davis", "Austin Powder Company", "partner", "austin-powder"],
  ["Padraic Dillon", "BulkSource", "partner", "bulksource"],
  ["Brian Fox", "Applied Industrial Technologies", "partner", "applied"],
  ["Daniel Geil", "Scheerer Bearing Corp.", "partner", "scheerer"],
  ["Aaron Gibbs", "ASGCO", "partner", "asgco"],
  ["Chris Gifford", "Two Eight", "partner", "two-eight"],
  ["Jeffrey Gray", "Superior", "partner", "superior"],
  ["Kevin Hambrice", "Astec", "partner", "astec"],
  ["Geoff Hawker", "Hazemag USA", "partner", "hazemag"],
  ["Jason Henshaw", "Xylem Water Solutions", "partner", "xylem"],
  ["Craig Holman", "BulkSource", "partner", "bulksource"],
  ["Alex Kanaris", "Van der Graaf", "partner", "vdg"],
  ["Michael Kelly", "Master Power Transmission", "partner", "master-pt"],
  ["Kelsey Kuhar", "Philippi-Hagenbuch", "partner", "philippi-hagenbuch"],
  ["Mike Larkin", "Dyno Nobel", "partner", "dyno-nobel"],
  ["Matt Lepp", "Van der Graaf", "partner", "vdg"],
  ["Rick Madara", "McLanahan", "partner", "mclanahan"],
  ["Jeremy Mantz", "Loadrite", "partner", "loadrite"],
  ["Harold Maurer", "Haladjian Mineral Solutions", "partner", "haladjian"],
  ["Ace McCarthy", "Two Eight", "partner", "two-eight"],
  ["Dave McCracken", "Astec", "partner", "astec"],
  ["Kelan Moylan", "TCI Manufacturing", "partner", "tci"],
  ["Dominic Nasso", "Buffalo", "partner", "buffalo"],
  ["Bob Neville", "Master Power Transmission", "partner", "master-pt"],
  ["Vincent Rocco", "AMCAST", "partner", "amcast"],
  ["Ken Rohr", "Precision Pulley & Idler", "partner", "ppi"],
  ["Eric Rosenow", "Dyno Nobel", "partner", "dyno-nobel"],
  ["Sheldon Shepherd", "Tecweigh", "partner", "tecweigh"],
  ["Tracy Slieff", "LJ Inc.", "partner", "lj-inc"],
  ["Tony Spake", "Volvo Construction Equipment", "partner", "volvo"],
  ["Michael Speech", "Kemper Group", "partner", "kemper"],
  ["Brad Splitt", "Austin Powder Company", "partner", "austin-powder"],
  ["Matthew Tonn", "FreightCar America", "partner", "freightcar-america"],
  ["Micah Tysver", "Crush Mode", "partner", "crush-mode"],
  ["Tomaso Veneroso", "AMCAST", "partner", "amcast"],
  ["Brian Vrablic", "Rulmeca", "partner", "rulmeca"],
  ["Dane Wagner", "Geobrugg", "partner", "geobrugg"],
  ["Morgan Walker", "Smiley Monroe", "partner", "smiley-monroe"],
  ["Patrick Weaver", "L&H Industrial", "partner", "lh-industrial"],
  ["Randy Webb", "Syntron Material Handling", "partner", "syntron"],
  ["George Wilcox", "Superior", "partner", "superior"],
  ["Adam Wint", "Quick Supply Co.", "partner", "quick-supply"],
  ["Theodore Zebroski", "HardRok Equipment", "partner", "hardrok"],

  ["Scott Alexander", "Quikrete", "producer"],
  ["Clyde Beckett", "Big Cypress Rock Mine, Seminole Tribe of Florida", "producer"],
  ["Jeremy Bell", "Dirt Rocks", "producer"],
  ["Ronaldo Dos Santos", "Anderson Columbia Co.", "producer"],
  ["Ross Duff", "Duff Quarry", "producer"],
  ["Aaron Garrett", "North American Mining", "producer"],
  ["Jonathan Hart", "Washington Rock Quarries", "producer"],
  ["Thomas Haun", "Turner Staffing Group", "producer"],
  ["Darian Houssain", "Pro Lawn", "producer"],
  ["David Jones", "McDonald Group", "producer"],
  ["Cody Ladd", "Kraemer Materials", "producer"],
  ["Chase LaPlace", "The Southern Stone Company", "producer"],
  ["Jennifer McClain", "Pro Lawn", "producer"],
  ["Ryan Morales", "Gulf Coast Sand", "producer"],
  ["Nick Pearman", "Rogers Group", "producer"],
  ["Stewart Petrovits", "Route 82 Sand & Gravel", "producer"],
  ["Mike Saban", "Vulcan Materials Co.", "producer"],
  ["John Scepaniak", "WD Scepaniak", "producer"],
  ["Bryan Scepaniak", "WD Scepaniak", "producer"],
  ["Hugh Stevens", "Luck Stone Group", "producer"],
  ["Frank Suarez", "Vulcan Materials Co.", "producer"],
  ["Mickey Suire", "The Southern Stone Company", "producer"],
  ["Tim Theobald", "Kraemer Materials", "producer"],
  ["Keaton Turner", "Turner Mining Group", "producer"],
  ["Jason Waddell", "Volunteer Materials", "producer"],
  ["Jonathan Wells", "Westmoreland Mining", "producer"],
  ["Darrell White", "Westmoreland Mining", "producer"],

  ["Evan Bender", "National Stone, Sand & Gravel Association", "speaker"],
  ["Bill Doran", "Ogletree Deakins", "speaker"],
  ["George Reddin", "FMI Capital Advisors", "speaker", "fmi"],

  ["Dave Thewlis", "Applied Industrial Technologies", "observer", "applied"],
  ["Donald Ruppert", "Astec", "observer", "astec"],
  ["Håkan Holmgren", "CheckProof", "observer"],
  ["Paul Snoddy", "FreightCar America", "observer", "freightcar-america"],
  ["Thomas Schwallie", "Loadrite", "observer", "loadrite"]
];

/* ----------------------------- Agenda -----------------------------
   start/end are minutes after midnight, Eastern time. "time" is the label shown.
   end marked est:true is an assumed end used only for the Now/Next card. */
const AGENDA = {
  tue: [
    { id: "tue-video-am", start: 540, end: 660, time: "9-11 a.m.", title: "P&Q podcast and video interviews", loc: "Bayview C", optional: true, link: "video" },
    { id: "tue-lunch", start: 660, end: 720, time: "11 a.m.-noon", title: "Networking lunch for golfers and non-golfers", loc: "Vanderbilt Terrace", optional: true },
    { id: "tue-shuttle", start: 720, end: 780, est: true, time: "Noon", title: "Shuttle to golf begins", note: "10-minute drive" },
    { id: "tue-golf", start: 780, end: 1080, est: true, time: "1 p.m.", title: "Shotgun golf outing", loc: "LaPlaya Golf Club", sponsor: "geologic", dress: "Polo or golf shirt with Bermuda shorts or slacks" },
    { id: "tue-video-pm", start: 780, end: 1020, time: "1-5 p.m.", title: "P&Q podcast and video interviews", loc: "Bayview C", optional: true, link: "video" },
    { id: "tue-reception", start: 1140, end: 1260, time: "7-9 p.m.", title: "Welcome reception", loc: "Gulf Lawn", sponsor: "amcast", dress: "Business casual" }
  ],
  wed: [
    { id: "wed-headshots", start: 375, end: 465, time: "6:15-7:45 a.m.", title: "Headshot photos" },
    { id: "wed-video", start: 375, end: 465, time: "6:15-7:45 a.m.", title: "P&Q podcast and video interviews", loc: "Bayview C", optional: true, link: "video" },
    { id: "wed-breakfast", start: 375, end: 465, time: "6:15-7:45 a.m.", title: "Networking breakfast", loc: "Vanderbilt Terrace", sponsor: "vdg" },
    { id: "wed-welcome", start: 465, end: 470, time: "7:45-7:50 a.m.", title: "Welcome and introduction", loc: "Vanderbilt C/D" },
    { id: "wed-legislative", start: 470, end: 495, time: "7:50-8:15 a.m.", title: "Legislative and government affairs outlook", with: "Evan Bender, NSSGA", speaker: "evan-bender", loc: "Vanderbilt C/D" },
    { id: "wed-msha", start: 495, end: 520, time: "8:15-8:40 a.m.", title: "Mine Safety & Health Administration outlook", with: "Bill Doran, Ogletree Deakins", speaker: "bill-doran", loc: "Vanderbilt C/D" },
    { id: "wed-market", start: 520, end: 570, time: "8:40-9:30 a.m.", title: "Construction materials market outlook", with: "George Reddin, FMI", speaker: "george-reddin", loc: "Vanderbilt C/D" },
    { id: "wed-break1", start: 570, end: 585, time: "9:30-9:45 a.m.", title: "Break to roundtables", minor: true },
    { id: "wed-rt1", start: 585, end: 645, time: "9:45-10:45 a.m.", title: "Roundtable discussions", loc: "Vanderbilt A/B", link: "topics" },
    { id: "wed-break2", start: 645, end: 660, time: "10:45-11 a.m.", title: "Break", minor: true },
    { id: "wed-rt2", start: 660, end: 720, time: "11 a.m.-noon", title: "Roundtable discussions continue", loc: "Vanderbilt A/B", link: "topics" },
    { id: "wed-lunch", start: 720, end: 765, time: "Noon-12:45 p.m.", title: "Networking lunch", loc: "Vanderbilt Terrace", sponsor: "xylem" },
    { id: "wed-panel", start: 765, end: 795, time: "12:45-1:15 p.m.", title: "Panel discussion", with: "Beyond the machine: AI, autonomy and the future of operations", loc: "Vanderbilt C/D", link: "panel" },
    { id: "wed-closing", start: 795, end: 810, est: true, time: "1:15 p.m.", title: "Closing remarks", loc: "Vanderbilt C/D" }
  ]
};
const WED_DRESS = "Business casual or business formal, as photos will be published in the magazine";

const DRESS = [
  ["Golf", "Polo or golf shirt with Bermuda shorts or slacks"],
  ["Welcome reception", "Business casual"],
  ["Roundtable", WED_DRESS]
];

/* Map hot spots: x/y are percentages of the map image. */
const MAP_SPOTS = {
  "Gulf Lawn": { x: 21, y: 21, what: "Welcome reception" },
  "Bayview C": { x: 56.3, y: 81, what: "P&Q podcast and video interviews" },
  "Vanderbilt A/B": { x: 75.5, y: 80.5, what: "Roundtable discussions" },
  "Vanderbilt C/D": { x: 70, y: 80.5, what: "Speakers and panel discussion" },
  "Vanderbilt Terrace": { x: 73, y: 86.5, what: "Meals" }
};

/* ---------------------------- Speakers ---------------------------- */
const SPEAKERS = [
  { id: "evan-bender", name: "Evan Bender", title: "Director of government affairs, NSSGA", session: "wed-legislative", photo: "assets/people/evan-bender.jpg",
    bio: "Evan is director of government affairs at the National Stone, Sand & Gravel Association (NSSGA), responsible for handling transportation and infrastructure, appropriations and labor issues. Prior to joining NSSGA, he worked on Capitol Hill for seven years as legislative director for congressman Troy Nehls (TX-22) and legislative assistant to congressman John Carter (TX-31). A native of Austin, Texas, Evan has a bachelor’s degree in political science from the University of Oklahoma." },
  { id: "bill-doran", name: "Bill Doran", title: "Shareholder, Ogletree Deakins", session: "wed-msha", photo: "assets/people/bill-doran.jpg",
    bio: "Bill’s practice is concentrated in safety and health law and litigation. He represents and advises companies on issues arising under federal and state safety and health statutes. He represents companies in accident investigations, special investigations, audits and discrimination investigations conducted by MSHA, OSHA and state agencies. Bill also represents companies in litigation before the Federal Mine Safety & Health Review Commission, the Occupational Safety & Health Review Commission and the federal courts. Additionally, he is a regular contributor to Pit & Quarry with his MSHA & The Law column." },
  { id: "george-reddin", name: "George Reddin", title: "Managing director, FMI Capital Advisors", session: "wed-market", photo: "assets/people/george-reddin.jpg",
    bio: "George advises construction materials producers and roadbuilding contractors on mergers and acquisitions and financial advisory services. He helps owners plan exit and continuity strategies, including management succession and ownership transfer, often through internal transactions with family members or key employees. George also supports buyers through the full deal process, from setting acquisition criteria and evaluating targets to negotiating purchases. He co-authors the Market Insights column in Pit & Quarry with FMI’s Rob Mineo and Evan Coughlin." }
];

const PANEL = {
  session: "wed-panel",
  title: "Beyond the machine: AI, autonomy and the future of operations",
  desc: "As AI and autonomous technologies move from pilot projects to real-world deployment, aggregate producers are rethinking how their operations run, and who makes the decisions. This panel brings together leading producers to discuss how AI and autonomy are reshaping day-to-day operations, workforce roles and long-term strategy. Panelists will share what’s working today, what’s not and the operational changes required to scale these tools safely and profitably.",
  panelists: [
    { name: "Thomas Haun", title: "President, Turner Staffing Group" },
    { name: "Hugh Stevens", title: "General manager, Luck Stone" },
    { name: "Tim Theobald", title: "Vice president and general manager, Kraemer Mining & Materials" }
  ]
};

/* ------------------------ Roundtable topics ----------------------- */
const TOPICS_INTRO = "Please note that no transcripts will be sent out for review before publishing. If you would like to say something off the record, please indicate as such before making your comment. Also, please be sure to state your full name before speaking so we can accurately attribute your comments.";

const TOPICS = [
  { id: "reflection", title: "2025 reflection", groups: [
    { aud: "producers", label: "For producers", qs: [
      "How were your company’s aggregate sales in 2025 compared with 2024? What drove production volume trends, and what role did weather, labor availability and project timing play in overall performance?",
      "What segments of construction were most supportive of demand in 2025 (i.e., infrastructure/nonbuilding, nonresidential, residential)? Were there any notable slowdowns or surprises that are still carrying into 2026?",
      "How would you characterize pricing momentum in 2025? Did margins hold amid continued cost pressures?",
      "Did your company introduce or pursue any new products, services or market strategies in 2025? If so, what and why, and are those initiatives continuing into 2026?"
    ] },
    { aud: "suppliers", label: "For equipment suppliers and others", qs: [
      "How would you describe demand for aggregate-related equipment, parts and services in 2025? Did sales meet the expectations you had heading into 2025, and how did that set up your position entering 2026?",
      "What feedback did you hear most often from producers in 2025 regarding purchasing decisions, lead times and capital constraints, and has that changed in Q1 2026?",
      "Did supply chain conditions materially improve over the past year, or do bottlenecks remain entering 2026?"
    ] },
    { aud: "everyone", label: "For everyone", qs: [
      "What were the biggest operational or strategic challenges your business faced in 2025 that are still relevant today?",
      "What lessons from the past year have you carried forward into 2026?"
    ] }
  ] },
  { id: "q1", title: "2026: Q1 performance and reality check", groups: [
    { aud: "producers", label: "For producers", qs: [
      "How did winter weather and early-season project starts affect volumes?",
      "Are projects moving forward on schedule, or are delays still a factor?"
    ] },
    { aud: "suppliers", label: "For suppliers", qs: [
      "Have order patterns in Q1 matched expectations, or shifted?",
      "Are customers acting with urgency or caution right now?"
    ] },
    { aud: "everyone", label: "For everyone", qs: [
      "How did Q1 perform relative to your expectations coming into the year?",
      "Where did you see the biggest deviations: demand, pricing, costs or project timing?",
      "Has backlog strengthened, weakened or stayed flat since Jan. 1?",
      "What’s giving you more confidence right now? What’s giving you less?"
    ] }
  ] },
  { id: "outlook", title: "2026: Full-year outlook", groups: [
    { aud: "producers", label: "For producers", qs: [
      "What are you seeing so far in terms of sales trends for aggregates in 2026? What regional or state-level dynamics are influencing demand right now?",
      "How do you expect public infrastructure spending to perform in 2026 based on what you’re seeing so far as IIJA enters its final year?",
      "Residential has been uneven. What are you seeing right now, and what would need to happen for a meaningful rebound?",
      "Do you expect pricing momentum to continue in 2026, or are customers pushing back more aggressively in Q1? Where are you seeing the most resistance?",
      "Are you seeing more resistance to price increases in Q1 compared to 2025? If so, how are you responding to resistance?"
    ] },
    { aud: "suppliers", label: "For equipment suppliers", qs: [
      "What are you seeing so far in demand trends for the aggregate industry in 2026?",
      "How are you planning production, inventory and staffing levels given what you’ve seen in Q1 and ongoing uncertainty around rates?",
      "How much are financing conditions influencing your customers’ purchasing timelines right now?",
      "Are customers prioritizing replacement, expansion or technology-driven upgrades? What’s driving decision-making right now?"
    ] },
    { aud: "everyone", label: "For everyone", qs: [
      "How has your outlook changed coming out of Q1 for the aggregate industry in 2026: cautious, optimistic or somewhere in between?",
      "What macro factors are most influencing your outlook right now (i.e., interest rates, federal policy, labor, energy costs)?",
      "How are interest rates and lending conditions affecting your capital spending decisions right now? Are you delaying, resizing or staging projects as a result?",
      "Are you carrying backlog into 2026? If so, what does that backlog look like today, and how confident are you in its conversion to revenue?",
      "What are your top business priorities for 2026 as we sit here today?"
    ] }
  ] },
  { id: "big", title: "The big picture", groups: [
    { aud: "everyone", label: "For everyone", sub: "Global risk and cost volatility", qs: [
      "Oil prices have moved higher amid Middle East tensions. How are fuel and energy cost expectations influencing your planning right now?",
      "Are you adjusting pricing, surcharges or contracts in response to energy volatility?",
      "With tariff uncertainty and recent policy/legal developments, how are you planning for equipment and parts sourcing and costs?",
      "Are geopolitical risks influencing the timing of capital spending decisions? Are they accelerating, delaying or staging investments?"
    ] },
    { aud: "everyone", label: "For everyone", sub: "Federal funding and policy outlook", qs: [
      "IIJA’s highway program authorization runs through Sept. 30, 2026. What are you watching most closely right now on that front, and what would you like to see in the next surface transportation reauthorization?",
      "How would you characterize the pace and reliability of letting and project delivery so far in 2026?",
      "Are you seeing funding consistently translate into work on the ground, or are delays in letting and execution still a challenge?",
      "Tariffs remain a major policy lever. How are tariffs and trade policy affecting your costs today, and how are you managing that risk?",
      "Looking ahead, what’s the biggest unknown that could reshape the industry over the next 12 to 24 months?"
    ] },
    { aud: "everyone", label: "For everyone", sub: "Logistics and material movement", qs: [
      "What are the biggest bottlenecks in getting material to jobsites right now?",
      "How are fuel costs and driver availability affecting hauling economics today?",
      "Are hauling costs becoming a bigger constraint on margins or competitiveness in your markets right now?",
      "Are you reevaluating how you think about distribution in 2026? If so, what’s driving those shifts?"
    ] },
    { aud: "everyone", label: "For everyone", sub: "Associations", qs: [
      "NSSGA named Michele Stanley as president and CEO in late 2025. What do you want to see NSSGA prioritize in 2026 as the industry heads toward surface transportation reauthorization and other policy decisions?",
      "What role do your state aggregate associations play for your business today, and where are they making the biggest differences?"
    ] }
  ] },
  { id: "tech", title: "Equipment and technology", groups: [
    { aud: "everyone", label: "For everyone", qs: [
      "Today’s producers are pursuing what we’ll call “aggressive efficiencies” to achieve gains in uptime, throughput, labor, energy use, safety and elsewhere. What’s driving this push, and where is technology delivering the most measurable gains right now?",
      "When evaluating new technology, what’s ultimately driving decisions forward? Is it the payback period, safety impact, labor savings, reliability, data integration and cybersecurity concerns, or something else?"
    ] },
    { aud: "producers", label: "For producers", qs: [
      "How are you using AI today in your operations or business, if at all, and where does it show the most promise? Where has it delivered measurable value so far? Can you share examples in production optimization, plant controls, dispatch, quality control, maintenance or safety?",
      "Predictive maintenance is getting a lot of attention. How close are you to truly predictive maintenance today? What data are you relying on, and what’s still lacking?",
      "Have you evaluated autonomous or semi-autonomous equipment yet? What have you learned so far?"
    ] },
    { aud: "suppliers", label: "For suppliers", qs: [
      "Are you actively incorporating AI, automation or predictive tools into your offerings today, and where are customers seeing the most value in real applications?",
      "What are the biggest barriers to technology adoption you’re hearing right now, and how are you addressing them?",
      "How do you differentiate today in a market where core equipment is often viewed as more comparable than ever?"
    ] }
  ] },
  { id: "conexpo", title: "ConExpo-Con/Agg 2026", groups: [
    { aud: "everyone", label: "For everyone", qs: [
      "Coming out of ConExpo-Con/Agg, what stood out most to you from the show floor and conversations?",
      "What themes dominated the show (i.e., efficiency, automation, electrification), and which felt most actionable versus overhyped?",
      "Did the show reflect a market that’s confident, cautious or mixed? Why?",
      "How did financing conditions and interest rates influence buying behavior at the show?",
      "What generated real buying intent at the show versus general interest or curiosity, and did any of that convert into actual orders or commitments?"
    ] },
    { aud: "producers", label: "For producers", qs: [
      "Did you attend ConExpo-Con/Agg? What were your primary takeaways?",
      "What moved you from browsing to seriously evaluating or pursuing a purchase?",
      "Did anything change your capital spending plans coming out of the show?"
    ] },
    { aud: "suppliers", label: "For equipment suppliers", qs: [
      "How did ConExpo-Con/Agg perform relative to your expectations?",
      "Did you see more urgency or hesitation in purchasing decisions compared to past shows?",
      "Do you expect the show to translate into equipment sales this year? Why or why not?"
    ] }
  ] },
  { id: "safety", title: "Safety and health", groups: [
    { aud: "everyone", label: "For everyone", qs: [
      "Mining fatalities were up 27% in 2025, with the Mine Safety & Health Administration (MSHA) reporting 33 fatalities versus 26 in 2024. How would you characterize the industry’s safety performance today, and what changes would make the biggest real-world difference at operations?",
      "Powered haulage remains the leading cause of fatal accidents, with 13 last year. Why is this category still so difficult to solve? Where do you see the biggest powered haulage gaps, and what behaviors, conditions or processes most need to change to prevent fatalities?",
      "We’ve been hearing more about training lately from both producers and suppliers. Where are you most looking for additional training right now (i.e., safety fundamentals, powered haulage, silica and dust control, equipment operation and maintenance, leadership)? What training formats or sources are proving to be most valuable?",
      "Where are the biggest training gaps today in aggregates, and who in the industry needs training the most (i.e., new hires, contractors, supervisors, experienced operators)? What would make training more effective in 2026?",
      "With MSHA’s silica rule under appeal, how are you approaching compliance planning in 2026? Are you moving forward now, or waiting for more clarity?"
    ] },
    { aud: "producers", label: "For producers", qs: [
      "Over the past year, what has your MSHA experience been like, from inspectors to district offices and other personnel, in terms of communication, inspection regularity and consistency? How much have MSHA’s staffing challenges affected what you’re seeing on the ground?"
    ] }
  ] }
];

/* ------------------------ Video interviews ------------------------ */
const VIDEO = {
  intro: "Attendees have the opportunity Tuesday, March 31, and Wednesday, April 1, to visit on camera with a Pit & Quarry editor. We will be asking interested attendees the questions listed below. Roundtable attendees can answer questions of their choosing.",
  where: "Bayview C",
  slots: [["Tuesday, March 31", "9-11 a.m. and 1-5 p.m."], ["Wednesday, April 1", "6:15-7:45 a.m."]],
  sections: [
    { title: "State of the industry", qs: [
      ["For everyone", "How would you characterize the aggregate industry’s performance in 2025? What stood out, the good and the bad?"],
      ["For everyone", "Coming out of Q1 2026, what’s surprised you most about how the year has started?"],
      ["For everyone", "How has your outlook for 2026 changed coming out of the first quarter, and what’s driving that shift?"]
    ] },
    { title: "Federal funding and policy outlook", qs: [
      ["For everyone", "IIJA’s highway authorization runs through Sept. 30, 2026. What are you watching most closely right now in Washington, and what needs to happen next?"]
    ] },
    { title: "Logistics and material movement", qs: [
      ["For everyone", "What are the biggest bottlenecks in getting material to jobsites right now?"]
    ] },
    { title: "Equipment and technology", qs: [
      ["For producers", "Where is technology delivering the most measurable gains right now in uptime, throughput, labor, energy use or safety, and what’s driving the push for “aggressive efficiencies”?"],
      ["For suppliers", "What are producers still hesitant about when it comes to new technology, and how are you addressing that?"]
    ] },
    { title: "ConExpo-Con/Agg 2026", qs: [
      ["For everyone", "Coming out of ConExpo-Con/Agg, what stood out most to you from the show floor and conversations?"]
    ] },
    { title: "Roundtable experience", qs: [
      ["For those videoed before the Roundtable", "If you’ve attended the Pit & Quarry Roundtable before, what keeps you coming back, and what value does the event provide?"]
    ] }
  ]
};

/* ----------------------------- Welcome ---------------------------- */
const WELCOME = {
  title: "Welcome to the 2026 Pit & Quarry Roundtable & Conference",
  paras: [
    "Thank you for joining us at LaPlaya Beach & Golf Resort for our annual event.",
    "We’d like to give a special thank you to our sponsors, whose support allows us to continue this exchange of information and knowledge and share it with the aggregate industry.",
    "Over the course of our event, you will hear from leaders who have a wealth of experience and expertise from a variety of markets throughout the U.S. and Canada. These leaders include aggregate producers, equipment manufacturers and dealers, service providers and association representatives.",
    "We hope you find this year’s Pit & Quarry Roundtable & Conference to be thought-provoking, enlightening and engaging while providing you with networking opportunities that offer value now and into the future. Thank you again for attending."
  ],
  by: "Rob Fulop",
  byTitle: "Publisher, Pit & Quarry"
};

/* ------------------------------ Staff ----------------------------- */
const STAFF = [
  { group: "Business", people: [
    ["Kevin Stoltman", "President and CEO", "216-706-3740", "kstoltman@northcoastmedia.net"],
    ["Rob Fulop", "Group publisher", "216-706-3741", "rfulop@northcoastmedia.net"],
    ["Dino Vitanza", "Associate publisher", "216-706-3744", "dvitanza@northcoastmedia.net"],
    ["Rachel Rosen", "Event manager", "216-363-7936", "rrosen@northcoastmedia.net"]
  ] },
  { group: "Content", people: [
    ["Kevin Yanik", "Editorial director", "216-706-3724", "kyanik@northcoastmedia.net"],
    ["Jack Kopanski", "Managing editor", "216-706-3756", "jkopanski@northcoastmedia.net"],
    ["Mason Kopy", "Digital media specialist", "216-363-7925", "mkopy@northcoastmedia.net"]
  ] }
];

/* ------------------------------------------------------------------
   TERMS AND CONDITIONS (adapted from the NCM Summit apps' terms; approved
   by Nate on Dec. 15, 2026). Set TERMS_DRAFT to true to show a
   "draft for review" notice while new wording is being checked.
   ------------------------------------------------------------------ */
const TERMS_DRAFT = false;
const TERMS = [
  [
    "Acceptance of terms",
    "By accessing, installing or otherwise using the Pit & Quarry Roundtable & Conference app (the \"App\"), you acknowledge that you have read, understood and agree to be bound by these Terms of Use and by the data and privacy practices described here. These Terms are an agreement between you (the \"attendee\" or \"user\") and North Coast Media LLC, publisher of Pit & Quarry magazine and organizer of the Pit & Quarry Roundtable & Conference (collectively, the \"Organizer,\" \"we,\" \"us\" or \"our\"). If you do not agree with any part of these Terms, you should stop using the App. Your continued use of the App is your ongoing acceptance of these Terms as they may be amended from time to time."
  ],
  [
    "Description of the service",
    "The App is a complimentary event companion provided solely for the convenience of registered attendees of the Pit & Quarry Roundtable & Conference. It is intended to help you navigate the event by providing the agenda, roundtable discussion topics, venue details, partner recognition, attendee and partner listings, announcements from event staff, a shared photo gallery and a personal note-taking feature. The App is provided only in connection with this event and is not intended for any other purpose."
  ],
  [
    "Information we collect",
    "To provide its features, the App makes available and processes the following categories of information: (a) your name, company affiliation and role, as provided during event registration; (b) any notes you choose to record using the note-taking feature, which are stored only on your own device and are not transmitted to or retained by our systems; (c) any photographs you choose to upload to the shared photo gallery, together with your name and the time of the upload; (d) if you choose to turn on push notifications, a unique device messaging token that allows us to deliver announcements to your device; (e) anonymous counts of how often partner pages are viewed and the \"App made possible by\" logo is tapped, recorded against a random number for your device and not against your name; and (f) limited technical information, such as whether the App is running as an installed home-screen application. The App does not request or require access to your contacts, location or other device data. It reads only the photographs you select when you add them to the gallery."
  ],
  [
    "How your information is used and shared",
    "Information processed by the App is used to operate the event experience and deliver announcements. Your name, company and role may be displayed to other attendees in the App's People section, consistent with the networking purpose of the event. Photographs you upload to the gallery are displayed, with your name, to everyone who uses the App. Event staff can download photographs from the gallery, and North Coast Media may use them as described in the Photo gallery section of these Terms. Business contact details for Pit & Quarry staff are displayed so attendees can reach the event team. Notes you record in the App are private: they are stored only on your own device, are not synchronized to the event's systems and cannot be accessed or viewed by event organizers or staff. Event staff can see which attendees have turned on push notifications. Anonymous usage counts may be shared with event partners and sponsors as totals only. We do not sell your information to third parties."
  ],
  [
    "Notes",
    "The note-taking feature is provided for your convenience in capturing thoughts during the event. Notes are stored only on your own device. Because notes exist only on your device, they may be lost if you clear your browser data, remove the App or change devices. You can copy your notes or download them as a text file or a CSV file at any time from the My notes page. We make no guarantee regarding the permanence, availability or recoverability of any note, and you are responsible for keeping a copy of any information you consider important."
  ],
  [
    "Photo gallery",
    "The App includes a shared photo gallery. Any photograph you upload is visible, together with your name, to everyone who uses the App, and is stored on the event's cloud servers. Upload only images that are appropriate for a professional audience and that you have the right to share. Do not upload photographs that contain confidential information or that show people who have not agreed to be photographed or to have their image shared. You can delete a photograph you uploaded at any time from the gallery. Pit & Quarry staff can download photographs from the gallery. By uploading a photograph, you give North Coast Media permission to download it and to use it, without payment, in Pit & Quarry's print and digital publications, websites, social media and event promotion. The Organizer may remove any photograph at its sole discretion and without notice. Deleting a photograph removes it from the gallery but does not recall copies that event staff have already downloaded."
  ],
  [
    "On-the-record discussions",
    "As noted in the App's Topics section, comments made during the roundtable discussions may be published by Pit & Quarry unless you indicate beforehand that a comment is off the record. That is a feature of the event, not of the App. The App does not record audio or video, and it does not capture or transmit anything said during the event."
  ],
  [
    "Push notifications",
    "If you turn on push notifications, the App registers a unique messaging token for your device with our notification service. This token is used solely to deliver event-related announcements from event staff to your device, including when the App is closed or in the background. You may turn off push notifications at any time in the App or through your device's system settings. Notification delivery depends on third-party services and network conditions and cannot be guaranteed."
  ],
  [
    "Data storage and security",
    "Announcements, push notification tokens and gallery photographs are stored using Google Firebase services, with data maintained on servers located in the United States. We employ reasonable administrative and technical measures intended to protect the information handled by the App. However, no method of electronic transmission or storage is completely secure, and we cannot and do not guarantee the absolute security of any information. You use the App at your own risk."
  ],
  [
    "Data retention",
    "Announcements, push notification tokens and gallery photographs may be retained for the duration of the event and may be deleted or otherwise made inaccessible after the event ends, at the Organizer's discretion and without prior notice. Photographs that event staff have downloaded may be kept after the event. You should not rely on the App as a long-term storage system for any information."
  ],
  [
    "Third-party services",
    "The App relies on third-party platforms, including Google Firebase and Firebase Cloud Messaging for announcement storage and notification delivery, and a static web-hosting provider for distribution. Your use of features that depend on these services may also be subject to those providers' terms and privacy policies. We are not responsible for the practices, availability or content of any third-party service. Partner and sponsor names, logos, descriptions and advertisements shown in the App are provided by those companies, and links to their websites lead to sites we do not control."
  ],
  [
    "No payment or sensitive personal data",
    "The App does not collect, request or process payment card information, bank account details, government-issued identification numbers, health information or other categories of sensitive personal data. You should never enter such information into any field of the App."
  ],
  [
    "Acceptable use",
    "You agree to use the App only for lawful purposes and only in connection with the Pit & Quarry Roundtable & Conference. You agree not to interfere with or disrupt the App or its underlying services; to attempt to gain unauthorized access to any system or data; to upload any photograph that is unlawful, offensive or not yours to share; or to impersonate any person or entity. The Organizer may suspend or revoke access to the App at any time for any reason, including violation of these Terms."
  ],
  [
    "Access",
    "Access to the App is provided by selecting your name from the attendee list. No password is required. You agree to select only your own name. The App is an event convenience tool, not a secured system of record."
  ],
  [
    "Disclaimers",
    "The App and all information provided through it are made available on an \"as is\" and \"as available\" basis, without warranties of any kind, whether express or implied. Agenda, venue and other event information is subject to change and may contain inaccuracies or omissions. We do not warrant that the App will be uninterrupted, timely, secure or error-free, or that any information provided through it is accurate, complete or current. You should confirm important event details directly with event staff."
  ],
  [
    "Limitation of liability",
    "To the fullest extent permitted by applicable law, in no event shall the Organizer, its affiliates or its respective officers, employees, agents or partners be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of data, content, profits or goodwill, arising out of or relating to your use of, or inability to use, the App, even if advised of the possibility of such damages. This includes, without limitation, any loss of notes."
  ],
  [
    "Changes to these terms",
    "We may update or modify these Terms at any time, including to reflect changes to the App's features or applicable law. Any updated Terms will be made available within the App. Your continued use of the App after revised Terms are posted is your acceptance of those revised Terms."
  ],
  [
    "Governing law and severability",
    "These Terms are governed by the laws of the State of Ohio, without regard to its conflict of law principles. If any provision of these Terms is held to be invalid or unenforceable, that provision shall be enforced to the maximum extent permissible and the remaining provisions shall remain in full force and effect."
  ],
  [
    "Contact",
    "If you have any questions about these Terms or about the data practices described here, please contact the Pit & Quarry event team. Staff contact details are in the Event info section of the App."
  ]
];
