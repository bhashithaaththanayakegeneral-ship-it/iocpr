/* IOCPR projects — the single source for the Projects page, the Home page
   preview, the News page fallback and Gallery filter names.
   - altKey : the WordPress Alt Text that links photos to this project
   - label  : the short project name on the Gallery filter buttons
   - coverId: preferred first photo (WordPress media ID). If that photo is
              removed, the first matching photo is used instead.
   - photoTitle: optional. Also links photos that have no project in their Alt
              Text but are titled with this word, e.g. "research (4)" or "india"
   - story  : optional full write-up (en / si), opened from the project card.
              A list inside the body is [[name, role], ...] */
window.IOCPR_PROJECTS = [
  {
    name: "International Conference on Youth Crime Prevention and Rehabilitation",
    altKey: "NavaDisha",
    label: "NavaDisha Conference, Bengaluru",
    photoTitle: "india",
    tag: "International conference",
    blurb:
      "NavaDisha – Global Dialogue on Justice & Reintegration, convened by IOCPR with the Commonwealth Youth Council (CYC) and EIMR Business School, brought together judicial authorities, senior law enforcement officials, academics and youth representatives.",
    meta: "23–26 October 2026 · Bengaluru, Karnataka, India",
    story: {
      en: {
        title: "NavaDisha - Global Dialogue on Justice & Reintegration",
        body: [
          "The International Organization for Crime Prevention and Rehabilitation (IOCPR), in collaboration with the Commonwealth Youth Council (CYC) and EIMR Business School, Bengaluru, successfully convened the International Conference on Youth Crime Prevention and Rehabilitation, under the theme “NavaDisha - Global Dialogue on Justice & Reintegration,” from 23-26 October 2026 in Bengaluru, Karnataka, India.",
          "Bringing together distinguished international dignitaries, judicial authorities, senior law enforcement officials, policymakers, legal professionals, academics, development practitioners and youth representatives, the conference provided an important platform for meaningful dialogue, knowledge exchange and international cooperation on contemporary challenges in youth crime prevention and rehabilitation.",
          "The conference featured distinguished keynote addresses and special sessions by an eminent panel of speakers, including:",
          [
            ["Hon’ble Justice Dixit Krishna Shripad", "Former Judge of the High Courts of Karnataka and Orissa."],
            ["Shri Bhaskar Rao, IPS (Retd.)", "Former Commissioner of Police, Bengaluru City, and Vice President of the Indian Red Cross Society, Karnataka Branch."],
            ["Shri Alok Kumar, IPS", "Director General of Police, Prisons & Correctional Services."],
            ["Adv. Madhukar Deshpande", "Prominent Civil and Consumer Litigator and Legal Educator."],
            ["Dr. Nakshatra R. Gola", "Founder, Nammane Summane Welfare Trust."],
          ],
          "The programme also provided a platform to recognise the contributions and participation of official delegates representing different countries and institutions, strengthening the spirit of international solidarity and shared responsibility.",
          "Through discussions on restorative justice, rehabilitation, social reintegration, institutional collaboration and youth empowerment, NavaDisha 2026 reaffirmed the importance of moving beyond punitive approaches towards more inclusive, preventive and rehabilitative justice systems.",
          "The conference marked another meaningful step towards strengthening international partnerships and advancing a collective vision in which young people are empowered not only to avoid pathways to crime but also to access opportunities for rehabilitation, dignity and meaningful reintegration into society.",
          "Together, let us shape a new direction for justice, rehabilitation and a safer, more inclusive future for young people.",
        ],
      },
      si: {
        title: "NavaDisha - යුක්තිය සහ සමාජගත කිරීම පිළිබඳ ව වූ ගෝලීය සංවාදය",
        body: [
          "අපරාධ නිවාරණ සහ පුනරුත්ථාපන ජාත්‍යන්තර සංවිධානය (IOCPR), පොදුරාජ්‍ය මණ්ඩලීය තරුණ කවුන්සිලය (CYC) සහ ඉන්දියාවේ බැංගලෝර්හි EIMR Business School සමඟ එක්ව සංවිධානය කළ “NavaDisha - යුක්තිය සහ සමාජගත කිරීම පිළිබඳ ව වූ ගෝලීය සංවාදය” යන තේමාව යටතේ පැවැත්වූ තරුණ අපරාධ වැළැක්වීම සහ පුනරුත්ථාපනය පිළිබඳ ජාත්‍යන්තර සමුළුව 2026 ඔක්තෝබර් මස 23 සිට 26 දක්වා ඉන්දියාවේ කර්ණාටක ප්‍රාන්තයේ බැංගලෝර් නගරයේදී ඉතාමත් සාර්ථකව පැවැත්විණි.",
          "ජාත්‍යන්තරව කීර්තියට පත් සම්භාවනීය ආරාධිතයන්, අධිකරණ ක්ෂේත්‍රයේ ප්‍රමුඛයන්, නීතිය ක්‍රියාත්මක කිරීම පිළිබඳ ජ්‍යෙෂ්ඨ නිලධාරීන්, ප්‍රතිපත්ති සම්පාදකයන්, නීතිවේදීන්, විද්වතුන්, තරුණ සංවර්ධන ක්ෂේත්‍රයේ ප්‍රවීණයන් සහ තරුණ නියෝජිතයන් රැසකගේ සහභාගීත්වයෙන් පැවැති මෙම සමුළුව, තරුණ අපරාධ වැළැක්වීම සහ පුනරුත්ථාපනය සම්බන්ධයෙන් වර්තමානයේ පවතින අභියෝග පිළිබඳ ඵලදායී සංවාදයක නිරත වීමටත්, දැනුම හා අත්දැකීම් හුවමාරු කර ගැනීමටත්, ජාත්‍යන්තර සහයෝගීතාව ශක්තිමත් කිරීමටත් වැදගත් වේදිකාවක් බවට පත්විය.",
          "සමුළුවේ ප්‍රධාන දේශන සහ විශේෂ සැසි සඳහා පහත සඳහන් විද්වතුන් සහ ප්‍රවීණයන් ඇතුළු සම්භාවනීය පිරිසක් එක්වූහ.",
          [
            ["ගරු විනිසුරු දික්සිත් ක්‍රිෂ්ණා ශ්‍රීපාද් මහතා", "කර්ණාටක සහ ඔරිස්සා මහාධිකරණවල හිටපු විනිසුරු"],
            ["ශ්‍රී භාස්කර් රාඕ මහතා, IPS (විශ්‍රාමික)", "බැංගලෝර් නගරයේ හිටපු පොලිස් කොමසාරිස්වරයා සහ ඉන්දීය රතු කුරුස සංගමයේ කර්ණාටක ශාඛාවේ උප සභාපතිවරයා"],
            ["ශ්‍රී ආලෝක් කුමාර් මහතා, IPS", "පොලිස් සහ බන්ධනාගාර සේවා පිළිබඳ අධ්‍යක්ෂ ජනරාල්වරයා"],
            ["නීතිඥ මධුකර් දේශ්පාණ්ඩේ මහතා", "සිවිල් සහ පාරිභෝගික නඩු කටයුතු පිළිබඳ ප්‍රවීණ නීතිඥ"],
            ["ආචාර්ය නක්ෂත්‍රා ආර්. ගෝලා මහත්මිය", "Nammane Summane Welfare Trust හි නිර්මාතෘවරිය."],
          ],
          "තවද, විවිධ රටවල් සහ ආයතන නියෝජනය කරමින් සහභාගී වූ නිල නියෝජිතයන්ගේ දායකත්වය සහ සහභාගීත්වය ඇගයීමට ද මෙම වැඩසටහන අවස්ථාවක් සලසා දුන් අතර, එමඟින් ජාත්‍යන්තර සහයෝගීතාව, සහෝදරත්වය සහ සාමූහික වගකීම පිළිබඳ හැඟීම තවදුරටත් ශක්තිමත් විය.",
          "ප්‍රතිස්ථාපන යුක්තිය, පුනරුත්ථාපනය, සමාජය තුළ යළි ඒකාබද්ධ කිරීම, ආයතනික සහයෝගීතාව සහ තරුණ සවිබල ගැන්වීම වැනි වැදගත් ක්ෂේත්‍ර ඔස්සේ පැවැති සංවාද මඟින්, දඬුවම් මූලික කරගත් ප්‍රවේශයන්ගෙන් ඔබ්බට ගොස්, අපරාධ වැළැක්වීම සහ පුනරුත්ථාපනය කේන්ද්‍ර කරගත් ක්‍රමවේදයක් වෙත යොමුවීමේ වැදගත්කම මෙම සමුළුව තුළින් අවධාරණය කරන ලදී.",
          "ජාත්‍යන්තර සහයෝගීතාව තවදුරටත් ශක්තිමත් කිරීම තුළින් අපරාධ කෙරෙහි යොමුවීමෙන් තරුණ පරපුර වළක්වා ගැනීම පමණක් නොව, ඔවුන් පුනරුත්ථාපනය සඳහා යොමුකිරීම, ඔවුන්ට ගෞරවාන්විත ජීවිතයක් ලබාදෙමින් සමාජය තුළ අර්ථවත් ලෙස යළි ඒකාබද්ධ වීම සඳහා අවස්ථා උදාකර දෙන සාමූහික ප්‍රයත්නයක තවත් එක් වැදගත් පියවරක් මෙම සමුළුව තුළින් සනිටුහන් කළේය.",
          "තරුණ පරපුර වෙනුවෙන් වඩාත් සුරක්ෂිත වූ අනාගතයක් උදෙසා, අපරාධ වැළැක්වීම, පුනරුත්ථාපනය, යුක්තිය හා සාධාරණත්වය කේන්ද්‍ර කරගත් අනාගතයක් ගොඩනැගීමට කලාපීය සහයෝගීතාවක් ගොඩනැගීම මෙම ජාත්‍යන්තර සමුළුවේ ප්‍රධානතම අරමුණක් විය.",
        ],
      },
    },
  },
  {
    name: "Youth Educational and Awareness Programme",
    altKey: "Maris Stella",
    label: "Maris Stella Youth Programme",
    photoTitle: "Schoolevent",
    coverId: 219,
    tag: "Youth & education",
    blurb:
      "An educational and awareness programme for students on crime prevention, social responsibility and personal safety, with Senior Professor Anusha Edirisinghe of the University of Kelaniya as keynote speaker.",
    meta: "5 October 2026 · Maris Stella College, Negombo",
    story: {
      en: {
        title: "Empower Today, Protect Tomorrow: Youth Educational & Awareness Initiative",
        body: [
          "The International Organization for Crime Prevention and Rehabilitation (IOCPR) successfully hosted an impactful Educational and Awareness Program at Maris Stella College, Negombo on October 05, 2026.",
          "Organized under the visionary leadership and guidance of our Honorable President, this session featured Senior Professor Anusha Edirisinghe from the University of Kelaniya as the keynote speaker.",
          "The program focused on educating students about crime prevention, social responsibility, personal safety, and fostering positive values to build a safer society for the future.",
          "We extend our sincere gratitude to the Principal, teaching staff, and students of Maris Stella College, Negombo, for their warm hospitality and enthusiastic participation in making this event a grand success!",
        ],
      },
      si: {
        title: "අපරාධ නිවාරණය හා පුනරුත්ථාපනය උදෙසා තරුණ පරපුර සවි බලගැන්වීම!",
        body: [
          "අපරාධ නිවාරණය හා පුනරුත්ථාපන ජාත්‍යන්තර සංවිධානය (IOCPR) මගින් සංවිධානය කරන ලද සුවිශේෂී අධ්‍යාපනික හා දැනුවත් කිරීමේ වැඩසටහන 2026 ඔක්තෝබර් 05 වන දින මීගමුව මාරිස්ටෙලා විද්‍යාලයේදී ඉතා සාර්ථක ලෙස පවත්වන ලදී.",
          "අප සංවිධානයේ ගරු සභාපතිතුමාගේ උපදෙස් හා පූර්ණ මූලිකත්වය මත සංවිධානය වූ මෙම පූර්ණ අධ්‍යාපනික වැඩසටහනේ ප්‍රධාන දේශනය, කැළණිය විශ්වවිද්‍යාලයේ අපරාධ විද්‍යා අධ්‍යයන අංශයේ මහාචාර්ය අනූෂා එදිරිසිංහ මහත්මිය විසින් මෙහෙයවන ලදී.",
          "පාසල් දරුවන්ගේ අනාගතය සුරක්ෂිත කිරීම, සමාජීය වගකීම් සහ අපරාධවලින් තොර යහපත් සමාජයක් ගොඩනැගීම පිළිබඳව සිසුන් දැනුවත් කිරීමටත්, ඔවුන්ගේ ආකල්පමය වර්ධනයටත් මෙමගින් විශාල පිටුවහලක් ලැබුණි.",
          "මෙම සත්කාරය සාර්ථක කර ගැනීමට සහය දැක්වූ මීගමුව මාරිස්ටෙලා විද්‍යාලයේ විදුහල්පතිතුමා, ආචාර්ය මණ්ඩලය ඇතුළු සියලුම දෙනාටත්, උද්‍යෝගයෙන් සහභාගී වූ සිසු දරුවන්ටත් අපගේ ගෞරවනීය ස්තූතිය හිමිවේ!",
        ],
      },
    },
  },
  {
    name: "Domestic Violence Among Urban Slum Dwellers and Its Contributing Factors",
    altKey: "Wanatha Research",
    label: "Domestic Violence Research, Wanatha",
    photoTitle: "research",
    coverId: 241,
    tag: "Research",
    blurb:
      "A joint study by the University of the Visual and Performing Arts and the University of Sri Jayewardenepura, supported by IOCPR, on how social, cultural and drug-related issues drive family violence.",
    meta: "Wanatha Grama Niladhari Division · Sri Lanka",
    story: {
      en: {
        title: "Successful Research Initiative – A Joint Effort by Two Universities",
        body: [
          "The research titled \"Domestic Violence Among Urban Slum Dwellers and Its Contributing Factors\" was successfully concluded. This initiative was jointly conducted by the Department of History and Theory of Dance and Drama at the University of the Visual and Performing Arts and the Department of Criminology and Criminal Justice at the University of Sri Jayewardenepura, with support from the International Organization for Crime Prevention and Rehabilitation (IOCPR).",
          "Through this study, researchers identified key insights into how social, cultural, and drug-related issues drive family violence in the Wanatha Grama Niladhari Division—a highly urbanized area in Sri Lanka with a high rate of reported crime.",
          "The findings underscored an urgent need to identify emerging crime trends and introduce scientific, practical solutions for crime prevention and control.",
          "We extend our sincere gratitude to the Officers-in-Charge (OIC) of the Sahaspura Police Station and its Crime Division, as well as other Sri Lanka Police officers, for their support in making this study a success.",
          "We also deeply appreciate the contributions of the Lions Club, the Directors of the IOCPR, the Heads of Department of both universities, and especially Professor Neranji Wijewardena for her invaluable guidance and mentorship.",
          "This study reaffirms that collaborative efforts between universities, the police, professional organizations, and the community build far more effective strategies for crime prevention and social rehabilitation.",
          "Solutions for society through research – Crime prevention through knowledge.",
        ],
      },
      si: {
        title: "සාර්ථක පර්යේෂණ මෙහෙයුමක් – විශ්වවිද්‍යාල දෙකක ඒකාබද්ධ ප්‍රයත්නයක්",
        body: [
          "අපරාධ නිවාරණ හා පුනරුත්ථාපන ජාත්‍යන්තර සංවිධානයේ (IOCPR) දායකත්වයෙන්, සෞන්දර්ය කලා විශ්වවිද්‍යාලයේ නර්තන, රංගකලා ඉතිහාසය හා සිද්ධාන්ත අධ්‍යනාංශය සහ ශ්‍රී ජයවර්ධනපුර විශ්වවිද්‍යාලයේ අපරාධ විද්‍යාව හා අපරාධ යුක්ති අධ්‍යනාංශය ඒකාබද්ධව සිදු කළ “නාගරික පැල්පත් නිවාස ජනතාවගේ පවුල් ආශ්‍රිත ප්‍රචණ්ඩත්වය හා ඒ සඳහා බලපාන සාධක” පිළිබඳ පර්යේෂණය අතිසාර්ථකව නිම කරන ලදී.",
          "මෙම පර්යේෂණය තුළින් ශ්‍රී ලංකාවේ අධිනාගරික පරිසරයක, අපරාධ පුවත් බහුලව වාර්තා වන ප්‍රදේශයක් ලෙස සැලකෙන වනාත ග්‍රාම නිලධාරී වසම ආශ්‍රිතව පවතින සමාජීය, සංස්කෘතික හා මත්ද්‍රව්‍ය ආශ්‍රිත ගැටලු පවුල් ප්‍රචණ්ඩත්වය කෙරෙහි බලපාන ආකාරය පිළිබඳ වැදගත් කරුණු රැසක් හඳුනාගැනීමට හැකි විය.",
          "පර්යේෂණාත්මක සොයාගැනීම් තුළින් නව අපරාධ ප්‍රවණතා හඳුනාගැනීමත්, ඒවා වැළැක්වීම හා පාලනය සඳහා විද්‍යාත්මක හා ප්‍රායෝගික විසඳුම් හඳුන්වාදීමත් කාලීන අවශ්‍යතාවක් බව තවදුරටත් පැහැදිලි විය.",
          "මෙම පර්යේෂණය සාර්ථක කර ගැනීම සඳහා සහයෝගය ලබාදුන් සහස්පුර පොලිස් ස්ථානයේ ස්ථානාධිපතිතුමා, අපරාධ අංශයේ ස්ථානාධිපතිතුමා ඇතුළු ශ්‍රී ලංකා පොලිසියේ නිලධාරීන්ට අපගේ ගෞරවනීය ස්තුතිය පුද කරමු.",
          "එමෙන්ම, සම්පත් දායකත්වය ලබාදුන් Lions Club, අපරාධ නිවාරණ හා පුනරුත්ථාපන ජාත්‍යන්තර සංවිධානයේ අධ්‍යක්ෂවරුන්, විශ්වවිද්‍යාල දෙකෙහි අංශාධිපතිවරුන් සහ විශේෂයෙන්ම මහාචාර්ය නේරංජි විජේවර්ධන මහත්මිය ලබාදුන් වටිනා උපදේශකත්වය හා මඟපෙන්වීම ගෞරවයෙන් අගය කරමු.",
          "විශ්වවිද්‍යාල – පොලිසිය – ප්‍රජාව – වෘත්තීය සංවිධාන එක්ව ක්‍රියා කිරීම තුළින් අපරාධ වැළැක්වීම හා සමාජ පුනරුත්ථාපනය සඳහා වඩාත් ඵලදායී මැදිහත්වීම් ගොඩනැගිය හැකි බව මෙම පර්යේෂණය මඟින් යළිත් තහවුරු විය.",
          "පර්යේෂණයෙන් සමාජයට විසඳුම් – දැනුමෙන් අපරාධ නිවාරණයට.",
        ],
      },
    },
  },
  {
    name: "Special Membership Development Workshop",
    altKey: "BMICH 27 July",
    label: "Membership Development Workshop",
    coverId: 84,
    tag: "Membership",
    blurb:
      "A special membership development workshop at the Bandaranaike Memorial International Conference Hall (BMICH), Colombo — strengthening IOCPR’s shared mission of crime prevention and rehabilitation.",
    meta: "27 July 2026 · BMICH, Colombo, Sri Lanka",
  },
  {
    name: "Community Policing Workshop",
    altKey: "Kolonna",
    label: "Community Policing Workshop",
    coverId: 154,
    tag: "Prevention",
    blurb:
      "Workshop conducted with a focus on community policing in the Kolonna Police Division, Ratnapura District.",
    meta: "Kolonna Police Division · Ratnapura District",
  },
  {
    name: "Crime Prevention Awareness Workshop",
    altKey: "Negombo",
    label: "Crime Prevention Awareness Workshop",
    coverId: 24,
    tag: "Prevention",
    blurb:
      "Crime prevention awareness workshop conducted in the Negombo Police Division, Sri Lanka.",
    meta: "Negombo Police Division · Sri Lanka",
  },
  {
    name: "Crime Prevention and Rehabilitation Training Workshop",
    altKey: "Sambuddha Jayanthi",
    label: "Crime Prevention and Rehabilitation Training",
    coverId: 48,
    tag: "Training",
    blurb:
      "Crime prevention and rehabilitation training workshop held at the Sambuddha Jayanthi Mandiraya, Colombo, Sri Lanka.",
    meta: "Sambuddha Jayanthi Mandiraya · Colombo, Sri Lanka",
  },
  {
    name: "Grand Recognition Ceremony",
    altKey: "BMICH Recognition",
    label: "Grand Recognition Ceremony",
    coverId: 58,
    tag: "Recognition",
    blurb:
      "Grand Recognition Ceremony honouring distinguished professionals in the fields of criminology and law, held at the Bandaranaike Memorial International Conference Hall (BMICH), Colombo, Sri Lanka.",
    meta: "BMICH · Colombo, Sri Lanka",
  },
  {
    name: "Domestic Violence Prevention Awareness Workshop",
    altKey: "Dehiovita",
    label: "Domestic Violence Prevention Workshop",
    coverId: 9,
    tag: "Prevention",
    blurb:
      "Domestic violence prevention awareness workshop conducted to raise awareness among the plantation community in Dehiovita, Kegalle District, Sri Lanka.",
    meta: "Dehiovita · Kegalle District, Sri Lanka",
  },
  {
    name: "Crime Prevention Training Workshop",
    altKey: "Lakma Medura",
    label: "Crime Prevention Training Workshop",
    coverId: 50,
    tag: "Training",
    blurb:
      "Crime prevention training workshop held at the Mihiaka Medura Hall, Bandaranaike Memorial International Conference Hall (BMICH), Colombo, Sri Lanka.",
    meta: "Mihiaka Medura Hall, BMICH · Colombo, Sri Lanka",
  },
].map((p) => ({ ...p, slug: p.altKey.toLowerCase().replace(/[^a-z0-9]+/g, "-") }));

(function () {
  const key = (s) => String(s || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, " ").trim();

  /* Find a project from a photo's Alt Text name (short key or full title). */
  window.IOCPR_PROJECTS.match = (name) => {
    const k = key(name);
    return k ? window.IOCPR_PROJECTS.find((p) => key(p.altKey) === k || key(p.name) === k) || window.IOCPR_PROJECTS.matchTitle(name) : null;
  };

  /* Find a project from a photo's WordPress title, e.g. "Schoolevent (12)". */
  window.IOCPR_PROJECTS.matchTitle = (title) => {
    const word = (/^([a-z]+)[\s_(-]*\d*[\s)]*$/i.exec(String(title || "").trim()) || [])[1]?.toLowerCase();
    return word ? window.IOCPR_PROJECTS.find((p) => p.photoTitle?.toLowerCase() === word) || null : null;
  };
  const photoNumber = (m) => Number((/(\d+)\D*$/.exec(m.title) || [])[1]) || Infinity;

  /* Photos for one project, cover first. */
  window.IOCPR_PROJECTS.photos = (project, media) => {
    const imgs = media.filter((m) => !m.reserved && window.IOCPR_PROJECTS.match(m.project) === project);
    if (project.photoTitle) imgs.sort((a, b) => (photoNumber(a) < photoNumber(b) ? -1 : photoNumber(a) > photoNumber(b) ? 1 : 0));
    const cover = imgs.findIndex((m) => m.id === project.coverId);
    if (cover > 0) imgs.unshift(...imgs.splice(cover, 1));
    return imgs;
  };
})();
