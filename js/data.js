/* ===== project data =====
   PRJ: the project list (title, the role + tools line, filter tags, year, thumbnails).
   SIMPLE: single-artwork pages.  CASES: full case studies.
   titles and labels stay lowercase on purpose; body copy is sentence case. */
const FIG='https://www.figma.com/proto/PjV1Tqq1hJR2DkVhlaWYMx/Calendar-Extension?node-id=0-1&t=XAJme3poAckp9mju-1';
const CANVA='https://www.canva.com/design/DAG6ZGtErcM/IeQ09rGKnMs5zTeicujiTA/edit?utm_content=DAG6ZGtErcM&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton';

const PRJ=[
 {
  id:'klutch',
  t:'klutch.',
  c:'ux + ui design · figma',
  g:'ux brand school',
  y:'2025',
  th:['klutch_screens','klutch_logo'],
  kind:'case',
  home:1
 },
 {
  id:'clay-date',
  t:'the clay date',
  c:'web + brand design · figma, photoshop',
  g:'ux web brand',
  y:'2026',
  th:['clay_mock','clay_poster'],
  kind:'case',
  home:1
 },
 {
  id:'tiramisu',
  t:'tiramisu',
  c:'design + front-end · figma, html/css',
  g:'ux web',
  y:'2026',
  th:['tira_v2','tira_v1'],
  kind:'case',
  home:1
 },
 {
  id:'colombia',
  t:'discover colombia',
  c:'design + front-end · figma, html/css (in progress)',
  g:'web school',
  y:'2026',
  th:['col_a','col_b'],
  kind:'case'
 },
 {
  id:'bingo',
  t:'bingo!',
  c:'brand + logo design · illustrator',
  g:'brand school',
  y:'2026',
  th:['bingo_a','bingo_b'],
  kind:'case',
  home:1
 },
 {id:'birthday-card',t:'birthday card',c:'card design · print',g:'poster',y:'2026',th:['bd1'],kind:'simple'},
 {
  id:'vaccines',
  t:'a guide to vaccines',
  c:'social media design · photoshop',
  g:'social school',
  y:'2025',
  th:['vax1'],
  kind:'simple'
 },
 {
  id:'cranes',
  t:'cranes for kids',
  c:'promo design · canva',
  g:'social poster',
  y:'2026',
  th:['cranes'],
  kind:'simple',
  poster:1
 },
 {
  id:'drumbeats',
  t:'drumbeats',
  c:'assistant visual director · illustrator, photoshop',
  g:'brand',
  y:'2024',
  th:['drum_head','drum_eagle'],
  kind:'simple'
 },
 {
  id:'social-justice',
  t:'design for social justice',
  c:'poster design · photoshop',
  g:'poster school',
  y:'2025',
  th:['dsj'],
  kind:'simple',
  poster:1
 },
 {
  id:'modelun',
  t:'model un promo poster',
  c:'poster design · photoshop',
  g:'poster',
  y:'2024',
  th:['modelun'],
  kind:'simple',
  poster:1
 },
 {
  id:'move-on',
  t:'we have to move on — inhaler',
  c:'personal poster · photoshop',
  g:'poster personal',
  y:'2026',
  th:['moveon'],
  kind:'simple',
  poster:1
 },
 {
  id:'blossoms',
  t:'meet me in love — blossoms',
  c:'personal poster · photoshop',
  g:'poster personal',
  y:'2026',
  th:['blossoms'],
  kind:'simple',
  poster:1
 },
 {
  id:'hole',
  t:'hole in the ground — inhaler',
  c:'personal poster · photoshop',
  g:'poster personal',
  y:'2025',
  th:['hole'],
  kind:'simple',
  poster:1
 },
 {
  id:'open-wide',
  t:'open wide — inhaler',
  c:'personal poster · photoshop',
  g:'poster personal',
  y:'2025',
  th:['openwide'],
  kind:'simple',
  poster:1
 },
 {
  id:'powerup',
  t:'powerup',
  c:'packaging mockup · photoshop',
  g:'brand school',
  y:'2022',
  th:['powerup'],
  kind:'simple'
 }
];

const SIMPLE={
 'move-on':{
  img:[
   [
    'moveon',
    'We have to move on poster: four black and white band portraits in film frames with the song lyrics'
   ]
  ],
  medium:'Adobe Photoshop',
  type:'Personal project, not commissioned',
  p:[
   'A poster inspired by Inhaler’s single, “we have to move on.” This is personal fan artwork, not work done for the band.'
  ]
 },
 hole:{
  img:[
   ['hole','Hole in the ground poster with a shattered-glass effect and hand-cut letters']
  ],
  medium:'Adobe Photoshop',
  type:'Personal project, not commissioned',
  p:[
   'A poster inspired by Inhaler’s single, “hole in the ground.” This is personal fan artwork, not work done for the band.'
  ]
 },
 'open-wide':{
  img:[
   ['openwide','Open wide poster with red and blue flowers']
  ],
  medium:'Adobe Photoshop',
  type:'Personal project, not commissioned',
  p:[
   'A poster inspired by Inhaler’s third album, open wide, with a floral element taken from the cover. This is personal fan artwork, not work done for the band.'
  ]
 },
 'social-justice':{
  img:[
   ['dsj','Design for social justice poster with a silhouette on a staircase and a malala yousafzai quote']
  ],
  medium:'Adobe Photoshop',
  type:'Coursework, Design Lab',
  p:[
   'A poster made for my Design Lab class at UConn, built around a quote from malala yousafzai: “we cannot succeed if half of us are held back.”'
  ]
 },
 drumbeats:{
  img:[
   ['drum_head','New Drumbeats newspaper header'],
   ['drum_eagle','Drumbeats eagle logo']
  ],
  medium:'Adobe Illustrator, Adobe Photoshop',
  type:'School newspaper, Indian Hills',
  p:[
   'A redesigned header for the Indian Hills school newspaper, Drumbeats. I made the eagle logo on my own in Illustrator and arranged the text layout in Photoshop. Other members of the newspaper club suggested what the logo should be and which fonts to consider.',
   'This work is part of my role as assistant visual director at Drumbeats (september 2024 to june 2025), where I led the redesign of the logo and branding system.'
  ]
 },
 vaccines:{
  img:[
   ['vax1','A guide to vaccines cover slide with illustrated people showing their vaccinated arms'],
   ['vax2','What is a vaccine? Slide with a syringe and vial'],
   ['vax3','Common misconceptions slide written as a text-message conversation'],
   [
    'vax4',
    'Benefits of being vaccinated slide with four icons: strengthens immune system, prevents spread, saves you money, overall health'
   ],
   ['vax5','What type of vaccines should I get? Slide listing covid-19, tdap, and flu vaccines for adults']
  ],
  medium:'Adobe Photoshop',
  type:'Coursework, Design Lab',
  p:[
   'A five-slide social media series that explains vaccines in plain language: what a vaccine is, common misconceptions, the benefits, and which routine vaccines adults should get. It was made for my Design Lab class.',
   'I wrote the misconceptions slide as a text-message thread so it reads like a conversation, and kept one idea per slide so each is easy to scan on a phone.'
  ]
 },
 cranes:{
  img:[
   ['cranes','Cranes for Kids promotional flyer: meetings on mondays, what we do, and a qr code to join']
  ],
  medium:'Canva',
  type:'Promotional flyer',
  p:[
   'A promotional flyer for Cranes for Kids, a club that folds origami for a cause. It covers when and where it meets, what the club does, that no origami experience is needed, and a qr code to join.'
  ]
 },
 modelun:{
  img:[
   [
    'modelun',
    'Model UN promotional poster with a globe and the text: interested in winning awards, making friends, working with others? Come to our interest meeting'
   ]
  ],
  medium:'Adobe Photoshop',
  type:'Club promotion, high school',
  p:['A flyer made to encourage new students to join the Model UN club and attend the interest meeting.']
 },
 blossoms:{
  img:[
   ['blossoms','Meet me in love poster with a repeating red title and a red band silhouette on blue']
  ],
  medium:'Adobe Photoshop',
  type:'Personal project, not commissioned',
  p:[
   'A poster inspired by blossoms’ single, “meet me in love.” This is personal fan artwork, not work done for the band.'
  ]
 },
 'birthday-card':{
  img:[
   [
    'bd1',
    'Birthday card spread: a UConn oak leaf logo on the left, and on the right a husky in a party hat on a confetti pattern with a dark border'
   ],
   ['bd2','Inside of the birthday card with the message from your UConn family and a paw print']
  ],
  medium:'Print design',
  type:'Greeting card, 2026',
  p:[
   'A folded birthday card. The cover pairs a husky in a party hat with a playful confetti pattern in UConn’s navy, gray, and blue, and the inside carries a short message from “your UConn family” with a paw print.'
  ]
 },
 powerup:{
  img:[
   ['powerup','PowerUP energy drink cans on white plinths']
  ],
  medium:'Adobe Photoshop',
  type:'Class project, 2022',
  p:[
   '“PowerUP: energy of the future” is a mockup of an energy drink made for biology class. I designed the can artwork and logo; the can mockup template was found premade online.'
  ]
 }
};

const CASES={
 klutch:{
  title:'klutch.',
  sub:'the productivity app',
  cat:'product design / ui & ux',
  year:'fall 2025',
  hero:{
   set:['k_cal','k_dash','k_set'],
   a:'klutch. app screens: calendar view, dashboard with upcoming assignments, and settings'
  },
  intro:'A research project for my DMD 1001 class that started with one question: why is it so hard to see what is due in HuskyCT? Our group answered it with two ideas, a standard course template for professors and a calendar app for students.',
  facts:[
   [
    'my role',
    'Branding (solo); user research, ideation, and feature definition; wireframes and Figma screens with the team'
   ],
   ['team','Group 5: isabella adragna, matthew wigforss, rana dest, troy keddy'],
   ['timeline','Fall 2025'],
   ['tools','Figma, Adobe Photoshop']
  ],
  links:[
   ['view the team presentation',CANVA],
   ['open the figma prototype',FIG]
  ],
  sec:[
   {
    t:'introduction',
    tags:[
     ['research'],
     ['proposal'],
     ['concept']
    ],
    p:[
     '<strong>The project.</strong> Our class assignment was to research a real problem at UConn and propose a solution. We focused on HuskyCT, UConn’s blackboard-based learning management system, and how students keep track of their assignments in it.',
     '<strong>What came out of it.</strong> Two connected solutions: a default classroom template that makes courses easier to navigate, and klutch., an app concept that pulls due dates into a calendar. The template is finished and ready to distribute. The app is a Figma prototype that was never built or user-tested.'
    ]
   },
   {
    t:'the problem',
    p:[
     'Students told us they had no easy, accessible place to see which assignments they should be working on. UConn students mix up deadlines, and some forget schoolwork altogether when other classes pile on.',
     'Our problem statement: <strong>how might we use digital media and technological tools to create an easier and more productive experience managing assignments for undergraduates and professors at UConn?</strong>',
     'The wording evolved: the research update asked how we might use “various forms of digital media and technological marketing techniques,” while the final presentation uses “digital media and technological tools.”'
    ]
   },
   {
    t:'research & insights',
    p:[
     'We used surveys, interviews, desk research, social media outreach, and observation. The research turned up issues we hadn’t considered.'
    ],
    stat:['2.74 / 5','average student rating of huskyct'],
    ulh:'The major findings',
    ul:[
     'Students struggled to access alternatives and had little desire to use any',
     'The interface was unintuitive',
     'Pages were inconsistently organized: some professors had tidy pages, some didn’t',
     'The calendar worked poorly',
     'Students struggled to find their grades',
     'There was a disconnect between Blackboard/it and the people using it',
     'Financial and tech barriers made a platform switch impractical'
    ],
    p2:[
     'An interview with UConn’s center for excellence in teaching and learning (cetl) added context. Blackboard has been UConn’s lms since the 90s, and the cost of switching (money, time, and labor) is a major reason it stays. Instructors aren’t required to use cetl resources, though those who do tend to have better pages. Complaints reach cetl and its, but students and faculty are largely left to deal with problems with no change.',
     '<strong>What we had to unlearn.</strong> We wanted to make an app almost immediately, focused on Blackboard itself rather than the bigger issue of organization, and mostly on students rather than professors. The research pushed us to ask whether problems came from the software, the professors, or students’ own skills.'
    ]
   },
   {
    t:'from ideas to solutions',
    p:[
     'We each brainstormed on a shared board, then grouped overlapping ideas together. Those groups became a few large ideas, and we narrowed those to three finalists: a <strong>HuskyCT hub</strong> Run by students (the coalition idea), a <strong>classroom template</strong>, and a <strong>Blackboard extension</strong> That connects to Google calendar.',
     'We moved forward with the last two because together they cover both sides of the problem. The template fixes the inconsistency at the source, so every course looks and works the same way. The app handles what the template can’t: pulling due dates out of courses and into the calendar students already use.'
    ],
    img:[
     [
      'bw_comb',
      'Combined ideas: overlapping ideas grouped together on the board',
      '1. Combining overlapping ideas'
     ],
     [
      'bw_final',
      'Large ideas narrowed to three final ideas: a HuskyCT hub, a class template, and a Blackboard extension that connects to Google calendar',
      '2. Large ideas to final ideas'
     ]
    ]
   },
   {
    t:'the class template',
    tags:[
     ['completed','done']
    ],
    p:[
     'A default HuskyCT classroom template with clear modules for course information, materials, assignments, in-class activities, quizzes, extra credit, midterm, final, and general resources. Professors get a familiar structure and students know where to look in every class.',
     'The template also includes an optional module at the top of the page that shows students how to put assignment dates on Google calendar. It’s easy to do, but our research showed almost no one knows about it.',
     'It’s ready for use: distribute the .scorm file to professors with upload instructions (a very simple process). We don’t have data on adoption.'
    ],
    img:[
     ['tpl1','Mock classroom template with collapsible modules','The mock classroom'],
     [
      'tplmod',
      'Optional module explaining how to transfer due dates to Google calendar',
      'The optional Google calendar module'
     ]
    ]
   },
   {
    t:'the klutch. app',
    tags:[
     ['figma prototype'],
     ['not developed or tested']
    ],
    p:[
     'klutch. is an app or extension that connects to Blackboard and your calendar. Assignments can be imported manually or directly from Blackboard, canvas, or Google classroom, and the calendar syncs with Google or apple calendar.'
    ],
    ulh:'The screens we designed',
    ul:[
     '<strong>Calendar view</strong> With the day’s schedule and reminders, plus an “add class” flow for dates, times, and categories',
     '<strong>Dashboard</strong> Grouping work by due today, tomorrow, this week, and overdue, alongside a to-do list. We explored two layouts so users could pick the one that suits them',
     '<strong>Dedicated calendar</strong> With the to-do list underneath',
     '<strong>Settings</strong> For dark mode, reminders for overdue work and class times, announcements, time zone, and a custom theme',
     '<strong>Profile</strong> With classes, and a proposed social feature to connect with students in your major or classes'
    ],
    p2:[
     '<strong>What’s proposed vs. Built.</strong> The screens and prototype are finished design work. Features like importing from Blackboard, canvas, or Google classroom, and syncing calendars, are proposals that were never developed or tested. The same goes for the social feature.'
    ],
    img:[
     ['k_cal','Calendar view and add class screens','Calendar view and adding classes'],
     ['k_dash','Dashboard and to-do list screens in two layouts','Dashboard layouts'],
     ['k_set','Dedicated calendar and settings screens','Calendar and settings'],
     ['k_prof','Profile screen','Profile']
    ]
   },
   {
    t:'visual identity',
    p:[
     'I designed the branding on my own: a lowercase “klutch.” wordmark in deep navy with a gold period, the tagline “the productivity app,” and a gold accent that carries into the interface. The messaging speaks directly to the problem: “keep losing track of assignments? Feeling unorganized and stressed? klutch. is the app for you!”'
    ],
    img:[
     ['klutch_logo','klutch. logo lockup with tagline','The klutch. identity']
    ]
   },
   {
    t:'reflection',
    p:[
     'Our conclusion in the final presentation: students’ biggest struggles were finding assignments and grades and working with the calendar, so we built a template to fix inconsistent course organization and an app to fix assignment management.',
     'The project showed me the value of researching a problem before choosing a product. We began wanting to build an app, and the research showed that part of the problem was organization, which a template can solve more directly. The app, if developed, would improve the experience of using Blackboard without the cost of switching systems.',
     '<strong>Limits.</strong> The research focused mostly on students, and we have no usability testing or adoption data for either solution.',
     '<strong>What I’d do differently.</strong> The klutch. app stopped at a prototype, so no student has tested it yet. Next I’d run quick usability tests on the calendar and dashboard screens and feed what we learn back into the design.'
    ]
   }
  ],
  glance:[
   ['problem','Students had no easy place to see what is due in HuskyCT (they rated it 2.74 / 5).'],
   [
    'what i did',
    'Helped research the problem, defined features, designed the klutch. branding and prototype screens.'
   ],
   ['outcome','A class template proposal (completed) and a calendar app prototype (not developed or tested).']
  ]
 },
 'clay-date':{
  title:'the clay date',
  sub:'rebrand',
  cat:'web design / branding',
  year:'2026',
  hero:{k:'clay_mock',a:'The Clay Date redesigned website home page header shown in a browser window'},
  intro:'A collaborative rebrand and website redesign for a pottery painting studio in New Haven, made with my teammate Lindsey Machnicz.',
  facts:[
   ['my role','Website interface and promotional poster (independent); logo (with Lindsey)'],
   ['team','Lindsey Machnicz and me'],
   ['timeline','2026'],
   ['tools','Figma, Adobe Photoshop']
  ],
  sec:[
   {
    t:'introduction',
    p:[
     'The Clay Date is a small business in New Haven where people paint their own pottery and make mosaic art and candles. It welcomes walk-in crafters and hosts birthday parties. It was established in 2011 and moved from Woodbridge to New Haven in 2016.',
     'The audience is general crafters and kids at birthday parties. The goal is to facilitate art, foster community, and help people create positive memories, with the brand value of being good to each other and to the community.'
    ]
   },
   {
    t:'who did what',
    p:[
     'This was a shared rebrand. I designed the website interface and the promotional poster on my own, and Lindsey and I co-designed the logo. Lindsey independently designed the icons, the presentation, and the merchandise mockups.'
    ]
   },
   {
    t:'design goals',
    p:[
     'The original logo was detailed and used a lot of color. We wanted to simplify it, reduce the detail, slightly tweak the colors, and make the brand more consistent, especially in color.'
    ],
    ul:['Simplify','Less detail','Slightly tweak colors','More consistency across the brand']
   },
   {
    t:'visual identity',
    p:[
     'The final logo is a simple stacked-bowls icon with a wordmark in sage green, with guidelines for spacing and proportions (for example, the text can’t be shorter or taller than the icon). The palette is warm neutrals, clay, and sage, with Gelica Medium and Brandon Grotesque as typefaces.'
    ],
    img:[
     ['clay_logo','The Clay Date final logo','Final logo'],
     ['clay_palette','Color palette and typefaces','Palette and type']
    ]
   },
   {
    t:'website',
    p:[
     'The old site was a dense, purple page of text. The redesign uses the new brand and a lighter layout throughout. It has four pages: a home page with walk-in activities, reservations, and upcoming events; pottery painting with pricing, the process, FAQs, and paint at home; parties with booking and room packages; and events and workshops.'
    ],
    cmp:[
     ['clay_old','The old clay date website','Before'],
     ['clay_new','The redesigned website pages','After']
    ]
   },
   {
    t:'the pages',
    p:[
     'All four pages share one header, a sage banner, and rounded photos, so the site feels consistent from the home page to the subpages. Select a preview to enlarge it.'
    ],
    cmp:[
     [
      'cm_home',
      'The Clay Date home page: walk-in activities and reservations',
      'Home: walk-in activities and reservations'
     ],
     ['cm_pot','The Clay Date pottery painting page: banner and pricing','Pottery painting'],
     ['cm_par','The Clay Date parties page','Parties'],
     ['cm_ev','The Clay Date events and workshops page with four event cards','Events and workshops']
    ]
   },
   {
    t:'promotional poster',
    p:[
     '“make masterpieces and memories!” Is a poster in the new palette, with the stacked bowls as its centerpiece.'
    ],
    img:[
     ['clay_poster','The Clay Date promotional poster','The poster']
    ]
   },
   {
    t:'reflection',
    p:[
     '<strong>What I learned.</strong> A rebrand is often about restraint: removing detail made the brand easier to keep consistent across the site and poster.',
     '<strong>What I’d do differently.</strong> I’d check text contrast on the sage and neutral palette and test the website with real customers before calling it finished.'
    ]
   }
  ],
  glance:[
   ['problem','The studio’s logo was detailed and busy, and its website was a dense page of purple text.'],
   [
    'what i did',
    'Co-designed a simpler logo, then designed the new website interface and the promotional poster.'
   ],
   ['outcome','A simplified brand, a four-page website design, and a poster.']
  ]
 },
 tiramisu:{
  title:'tiramisu',
  sub:'recipe website',
  cat:'web design / development',
  year:'2026',
  hero:{k:'tira_v2',a:'Tiramisu style tile, version 2'},
  intro:'A recipe website I designed in Figma and coded by hand in native HTML and CSS. The style tiles below are the preliminary design assets that set the visual direction.',
  facts:[
   ['my role','Design and front-end development'],
   ['timeline','2026'],
   ['tools','Figma, HTML, CSS']
  ],
  sec:[
   {
    t:'two directions',
    p:[
     'I explored two visual directions before choosing one. <strong>v.1 is playful:</strong> Warm caramel browns, a chunky display face with Fredoka for text, rounded buttons, a baking timer, and star and teddy-bear icons. <strong>v.2 is more refined:</strong> Olive and gold, dm serif display with dm sans, squared buttons, and a cleaner icon set.'
    ],
    cmp:[
     ['tira_v1','Style tile v.1, whimsy','V.1, whimsy'],
     ['tira_v2','Style tile v.2, upscale','V.2, upscale']
    ]
   },
   {
    t:'designed and coded',
    p:[
     'I built the site myself in native HTML and CSS instead of handing off a design, so the decisions in the style tiles, like color, type, and buttons, carry directly into the code.'
    ]
   },
   {
    t:'reflection',
    p:[
     '<strong>What I learned.</strong> Building the site myself kept the design and the code connected: the colors, type, and buttons in the style tiles went directly into the CSS.',
     '<strong>What I’d do differently.</strong> I’d test the recipe pages for accessibility (contrast and keyboard use) and watch a few home cooks use them.'
    ]
   }
  ],
  glance:[
   ['problem','A recipe site needed a clear visual direction before any code was written.'],
   ['what i did','Explored two style tiles in Figma, then built the site by hand in HTML and CSS.'],
   ['outcome','Style tiles plus a hand-coded site that carries the design decisions straight into code.']
  ]
 },
 colombia:{
  title:'discover colombia',
  sub:'30 day travel guide website',
  cat:'web design / development · in progress',
  year:'2026',
  hero:{
   k:'col_a',
   a:'Discover Colombia style tile, direction 1: bright folk colors, flower patterns, and pill buttons'
  },
  intro:'A 30 day travel guide website for Colombia. These two style tiles set the visual direction, and they are the base for my final project: building the website by hand.',
  glance:[
   ['project','A day-by-day travel guide for a 30 day trip through Colombia.'],
   ['what i did','Explored two visual directions as style tiles: colors, type, photography, and UI elements.'],
   ['status','In progress. I’m developing the site by hand for my final project.']
  ],
  facts:[
   ['my role','Design and front-end development'],
   ['timeline','2026, in progress'],
   ['tools','Figma, HTML, CSS']
  ],
  sec:[
   {
    t:'the project',
    p:[
     'Discover Colombia is a 30 day travel guide, organized by day ranges and destinations. Each destination gets a card with its days, its name, and a short description, for example days 5–9 in Medellín and days 15–19 in Cocora.',
     'My final project is developing this website by hand, so the style tiles below are the design base. They define the colors, type, photography, buttons, and patterns before any code is written.'
    ]
   },
   {
    t:'style tile 1: bright and festive',
    p:[
     'The first direction is warm and colorful: a cream background with deep green, red, brown, yellow, and blue taken from Colombia’s flag and its painted streets. Headlines are set in Bricolage Grotesque with Figtree for text, buttons are rounded pills, and a small repeating flower pattern runs across the header and cards.'
    ],
    p2:['The full tile is shown at the top of this page.']
   },
   {
    t:'style tile 2: earthy and calm',
    p:[
     'The second direction is darker and more grounded, built on charcoal, sage, and gold with navy and red as accents. Headlines are tall and condensed in Antonio with Manrope for text, buttons are squared, and coffee-bean and monstera-leaf patterns replace the flowers. Its destination card shows days 15–19 in Cocora, Colombia’s coffee region.'
    ],
    img:[
     [
      'col_b',
      'Discover Colombia style tile 2: colors, typography, landscape photography, a Cocora destination card, coffee bean and leaf patterns, and squared buttons',
      'Style tile 2'
     ]
    ]
   },
   {
    t:'next: building it by hand',
    p:[
     'The next step is turning one of these directions into a working site, written by hand in HTML and CSS. As with the Tiramisu site, the decisions in the style tile, like color, type, buttons, and patterns, carry directly into the code.',
     'I’ll update this page with the finished site.'
    ]
   }
  ]
 },
 bingo:{
  title:'bingo!',
  sub:'app identity',
  cat:'app identity / visual design',
  year:'2026',
  hero:{k:'bingo_a',a:'bingo! logo and logo variations'},
  intro:'A logo and brand identity for a concept app, made for my DMD 1102 class. Branding and logo design were done entirely by me.',
  facts:[
   ['my role','Branding and logo design (solo)'],
   ['timeline','2026, DMD 1102'],
   ['tools','Adobe Illustrator']
  ],
  sec:[
   {
    t:'the concept',
    p:[
     'bingo! is a concept for an app I would possibly make. The logo has a small robot-like icon, so I imagined either a matchmaking app for friends or something with a companion.',
     'I wanted the logo to feel fun, vibrant, and welcoming, and made it simple and scalable instead of intricate, with a cute, simple avatar.'
    ]
   },
   {
    t:'logo and variations',
    p:[
     'The main mark is a doodle and retro-style wordmark with the robot icon. Variations in purple, blue, orange, black, and gray cover the full wordmark, the robot icon, the “b,” and “go!,” along with app icon options.'
    ],
    p2:['The full sheet above shows the primary wordmark, every color variation, and the nine app icon options.']
   },
   {
    t:'color and type',
    p:[
     'The colors are dark but vibrant, so they stand out and feel playful and welcoming. Black, gray, and white keep the brand versatile across products. The typefaces are Urbana, Neue Haas Grotesk, and Tw Cen MT: decorative ones for recognition and simple ones for readability on different screen sizes.'
    ],
    img:[
     [
      'bingo_b',
      'bingo! typefaces, color palette, and mockups on a business card, smartwatch, and tote bag',
      'Typefaces, palette, and mockups'
     ]
    ]
   },
   {
    t:'reflection',
    p:[
     '<strong>What I learned.</strong> Dark but vibrant colors, paired with black, gray, and white, keep a playful brand flexible.',
     '<strong>What I’d do differently.</strong> Bingo! is a logo-only concept so far. Next I’d define what the app actually does and design a few screens to show the identity in use.'
    ]
   }
  ],
  glance:[
   ['problem','A concept app needed an identity that feels fun and welcoming.'],
   ['what i did','Designed the logo, its variations, the color palette, and the type system on my own.'],
   ['outcome','A flexible logo system with app icon options.']
  ]
 }
};
