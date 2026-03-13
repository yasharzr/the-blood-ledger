// THE BLOOD LEDGER — Atrocities of the Islamic Republic of Iran (1979–2026)
// Events organized by month-day key (e.g., "1-8" = January 8)
// Each entry: { year, title, desc, src, url?, deaths? }

const EVENTS_DATA = {

    // ===================== JANUARY =====================

    "1-1": [
        { year: 2018, title: "Nationwide Protests Erupt Across 80+ Cities", desc: "Anti-regime protests that began December 28 spread to over 80 cities. Citizens chanted 'Death to the Dictator' and demanded regime change. Security forces deployed en masse.", src: "Amnesty International, 'Iran: Dozens killed by security forces during protests', Jan 2018", url: "https://www.amnesty.org/en/latest/news/2018/01/iran-protests/" },
        { year: 1981, title: "Mojahedin Supporters Executed at Evin", desc: "Young supporters of the People's Mojahedin Organization executed in groups at Evin Prison after show trials lasting minutes. Some victims were teenagers.", src: "Abdorrahman Boroumand Foundation, Omid Memorial Database" },
        { year: 1994, title: "Bishop Haik Hovsepian Mehr Campaigns for Pastor Dibaj", desc: "Bishop Haik Hovsepian Mehr intensified his international campaign for the release of Pastor Mehdi Dibaj, sentenced to death for apostasy. Dibaj was released Jan 16 but Haik would be murdered days later.", src: "Article 18, '30 Years Since Murders of Iranian Pastors', 2024" },
        { year: 2010, title: "Green Movement Crackdown Continues", desc: "Regime continued mass arrests and prosecution of Green Movement supporters six months after the disputed June 2009 election. Hundreds remained imprisoned.", src: "Human Rights Watch, World Report 2010" }
    ],
    "1-2": [
        { year: 2018, title: "At Least 10 Protesters Shot Dead", desc: "Security forces killed at least 10 people with live ammunition during the Dey protests. Victims included bystanders and young people in multiple cities.", src: "Iran Human Rights, Annual Report 2018", url: "https://iranhr.net/en/" },
        { year: 1980, title: "Kurdish Villages Bombarded by Air Force", desc: "Regime military forces used fighter jets and artillery to bomb Kurdish villages in western Iran, killing civilians and destroying homes.", src: "IHRDC, 'Condemned by Law', 2008" },
        { year: 1990, title: "46 Drug Offenders Executed in Single Day", desc: "Regime executed 46 people in a single day under the 1989 anti-narcotics law. Amnesty documented that between March and October 1990, 71 of 113 acknowledged executions were drug-related.", src: "Amnesty International, 'Iran: Violations of Human Rights 1987-1990', MDE 13/021/1990" },
        { year: 2015, title: "Execution Surge Under Rouhani", desc: "Despite promises of moderation, Iran's execution rate surged under President Rouhani, with at least 977 people executed in 2015 alone — more than three per day.", src: "Amnesty International, 'Iran's Staggering Execution Spree', July 2015" }
    ],
    "1-3": [
        { year: 2018, title: "IRGC Announces 'Decisive Action' Against Protesters", desc: "The Revolutionary Guard publicly threatened protesters with violent suppression. Mass arrests began across Iran with detainees taken to unknown facilities.", src: "Human Rights Watch, 'Iran: Stop Using Excessive Force Against Protesters', Jan 2018" },
        { year: 1980, title: "Ethnic Arab Activists Arrested in Khuzestan", desc: "Dozens of ethnic Arab activists arrested in Khuzestan province, accused of separatism. Many tortured and executed without trial by revolutionary courts.", src: "Amnesty International, MDE 13/001/1992" },
        { year: 1996, title: "Regime Continues Assassination Campaign in Europe", desc: "Throughout the mid-1990s, Iranian intelligence agents assassinated at least 162 dissidents abroad. Since 1979, the US State Department documented as many as 360 targeted killings.", src: "US State Department, 'Iran's Assassinations and Terrorist Activity Abroad', 2019" },
        { year: 2014, title: "Hadi Rashedi and Hashem Sha'bani Executed in Secret", desc: "Ahwazi Arab activists Hadi Rashedi and Hashem Sha'bani Nejad were secretly executed in January 2014 after an unfair trial. Authorities refused to return their bodies.", src: "Amnesty International, 'Iran: Secret Execution of Two Ahwazi Arab Men', Jan 2014" }
    ],
    "1-4": [
        { year: 2018, title: "Over 3,700 Arrested in Dey Protests", desc: "Mass arrests during Dey protest crackdown. Detainees subjected to torture and coerced confessions. Sina Ghanbari and Vahid Heydari died in custody under suspicious circumstances.", src: "Amnesty International, 'Iran: Thousands Arrested in Crackdown', Jan 2018" },
        { year: 1999, title: "Intelligence Ministry Admits to 'Rogue Agents' in Chain Murders", desc: "After pressure from President Khatami, the Intelligence Ministry issued statement admitting 'rogue agents' killed dissident writers — a cover-up of systematic state assassination.", src: "PBS Frontline/Tehran Bureau, 'The Chain Murders', 2011", url: "https://www.pbs.org/wgbh/pages/frontline/tehranbureau/2011/01/the-chain-murders-killing-dissidents-and-intellectuals-1988-1998.html" },
        { year: 1982, title: "Mojahedin Sympathizers Executed En Masse", desc: "Revolutionary courts continued processing and executing supporters of opposition groups daily. Evin Prison was executing dozens per week.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2007, title: "300 Women Arrested for 'Improper Dress'", desc: "Regime launched massive crackdown on women violating dress codes. 300 women arrested in Tehran alone in early 2007 for 'un-Islamic' appearance.", src: "Human Rights Watch, World Report 2008" }
    ],
    "1-5": [
        { year: 1980, title: "Baha'i Leaders Arrested Nationwide", desc: "Members of the Baha'i National Spiritual Assembly arrested in coordinated raids. Since 1979, over 200 Baha'is would be executed solely for their religious beliefs.", src: "Baha'i International Community, 'The Baha'i Question', 2016" },
        { year: 2018, title: "Protester Sina Ghanbari Dies in Evin Prison", desc: "Sina Ghanbari, arrested during Dey protests, died under suspicious circumstances in Evin. Authorities claimed suicide; witnesses reported torture marks on his body.", src: "HRANA, January 2018" },
        { year: 1991, title: "884 Executions Reported in 1991 Alone", desc: "Iranian state media reported 884 executions in 1991, though the true figure was far higher as many in Kurdistan and Baluchestan went unreported.", src: "Amnesty International, MDE 13/001/1992" },
        { year: 2006, title: "Bus Drivers' Union Leaders Re-Arrested", desc: "Mansour Osanloo and leaders of the Tehran Bus Drivers' Syndicate arrested after attempting to organize independent labor unions, which the regime forbids.", src: "Amnesty International, MDE 13/007/2006" }
    ],
    "1-6": [
        { year: 1982, title: "Teenagers Executed for Distributing Leaflets", desc: "Revolutionary courts executed teenagers arrested for distributing opposition pamphlets. Amnesty documented executions of minors as young as 13.", src: "Amnesty International, Annual Report 1982" },
        { year: 2018, title: "Protester Vahid Heydari Dies in Arak Prison", desc: "26-year-old Vahid Heydari died in custody in Arak. Authorities claimed suicide; his family reported signs of severe torture on his body.", src: "Iran Human Rights, January 2018" },
        { year: 1995, title: "IRGC Conference Plans Terror Operations Abroad", desc: "The Revolutionary Guard held a conference in Beirut with Hezbollah, Hamas, and other groups to coordinate terrorist operations and destabilization of Gulf states.", src: "US State Department, Patterns of Global Terrorism 1995" }
    ],
    "1-7": [
        { year: 2023, title: "Execution of Alireza Akbari", desc: "Former deputy defense minister and British-Iranian dual national Alireza Akbari executed on espionage charges. His confession was obtained through prolonged torture and solitary confinement.", src: "BBC News, 14 January 2023", url: "https://www.bbc.com/news/world-middle-east-64247498" },
        { year: 1983, title: "Baha'i Community Members Executed", desc: "Baha'i leaders executed solely for their faith. The regime's systematic campaign had already killed over 200 Baha'is by the mid-1980s.", src: "Baha'i International Community, 'The Baha'i Question'" },
        { year: 2006, title: "Journalist Akbar Ganji Wins Human Rights Award", desc: "Investigative journalist Akbar Ganji, who spent 6 years in Evin Prison for exposing the Chain Murders, received the Martin Ennals Award for Human Rights Defenders.", src: "Martin Ennals Foundation, October 2006" }
    ],
    "1-8": [
        { year: 2020, title: "IRGC Shoots Down Flight PS752", desc: "The Revolutionary Guard shot down Ukraine International Airlines Flight 752 with two surface-to-air missiles, killing all 176 passengers — including 57 Canadians and 82 Iranians. The regime lied about it for three days.", src: "CBC News, January 8, 2020", url: "https://www.cbc.ca/news/politics/iran-plane-crash-trudeau-1.5420238", deaths: 176 },
        { year: 1985, title: "Kurdish Political Prisoners Executed", desc: "Kurdish political prisoners executed in Sanandaj and Mahabad prisons after sham revolutionary court proceedings with no legal defense.", src: "Amnesty International, Annual Report 1985" },
        { year: 1998, title: "Chain Murders Investigations Stymied", desc: "As the Chain Murders investigation progressed, key suspect Saeed Emami 'committed suicide' in prison — widely believed to have been killed to prevent him revealing who ordered the assassinations.", src: "IHRDC, 'No One is Safe', 2009" }
    ],
    "1-9": [
        { year: 1980, title: "Military Assault on Turkmen Communities", desc: "Regime forces attacked Turkmen settlements in Gonbad-e Kavus, killing civilians and assassinating Turkmen political leaders who demanded cultural autonomy.", src: "IHRDC, 'Crimes Against the Turkmen', 2014" },
        { year: 2020, title: "Regime Denies Downing Civilian Plane", desc: "Despite radar and physical evidence, regime officials categorically denied responsibility for PS752, calling evidence of a missile strike 'psychological warfare.'", src: "Reuters, January 9, 2020" },
        { year: 2012, title: "Nuclear Scientist Mostafa Ahmadi Roshan Killed", desc: "Nuclear scientist killed by car bomb in Tehran. The regime blamed foreign intelligence while using the incident to crack down further on domestic dissent.", src: "Reuters, January 2012" }
    ],
    "1-10": [
        { year: 2020, title: "Vigil for PS752 Victims Attacked by Security Forces", desc: "Security forces fired tear gas at mourners at Amirkabir University holding a candlelight vigil for the 176 victims of Flight PS752. Students who organized vigils were later arrested.", src: "BBC News, January 2020" },
        { year: 1981, title: "Student Activists Arrested Across Tehran", desc: "Security forces raided university dormitories and arrested student activists affiliated with leftist organizations during the Cultural Revolution crackdowns.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2005, title: "Ahmadinejad Inaugurated — Executions Surge", desc: "President Ahmadinejad took office pledging to restore 'public order.' Executions rose dramatically, especially targeting ethnic minorities in Khuzestan and Sistan-Baluchestan.", src: "Human Rights Watch, World Report 2006" }
    ],
    "1-11": [
        { year: 2020, title: "Regime Admits Shooting Down PS752", desc: "After three days of lies to victims' families and the world, Iran finally admitted the IRGC shot down the Ukrainian passenger plane. Massive protests erupted nationwide.", src: "Al Jazeera, January 11, 2020", url: "https://www.aljazeera.com/news/2020/1/11/iran-admits-shooting-down-ukrainian-plane" },
        { year: 1982, title: "Leftist Activists Executed at Evin", desc: "Members of Fadaiyan and other leftist organizations executed. Families only notified after executions and denied proper burial rights.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 1997, title: "Mykonos Trial Verdict Implicates Highest Officials", desc: "Berlin court ruled the 1992 Mykonos assassinations were ordered by a 'Committee for Special Operations' in Tehran including Supreme Leader Khamenei and President Rafsanjani.", src: "IHRDC, 'Murder at Mykonos', 2007", url: "https://iranhrdc.org/murder-at-mykonos-anatomy-of-a-political-assassination/" }
    ],
    "1-12": [
        { year: 1982, title: "Bodies of Executed Prisoners Denied to Families", desc: "Regime refused to return bodies of executed political prisoners. Families who inquired were threatened and told mourning was forbidden.", src: "Amnesty International, Annual Report 1982" },
        { year: 2020, title: "Students Arrested for PS752 Vigils", desc: "Security forces arrested dozens of students who organized vigils for PS752 victims, charging them with acting against national security.", src: "HRANA, January 2020" },
        { year: 2016, title: "Execution of Shahram Amiri", desc: "Nuclear scientist Shahram Amiri executed after returning to Iran from the US. Regime accused him of spying despite his voluntary return.", src: "BBC News, August 2016" }
    ],
    "1-13": [
        { year: 1990, title: "Secret Political Executions Continue", desc: "Regime continued executing political prisoners in secret, burying them in unmarked graves at Khavaran cemetery. Families discovered the mass grave site.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 2010, title: "Crackdown on Green Movement Student Groups", desc: "Student organizations dissolved and their leaders arrested, expelled, and imprisoned for participation in the 2009 Green Movement demonstrations.", src: "Human Rights Watch, 'Iran: Free Imprisoned Students', 2010" },
        { year: 2004, title: "Journalists Imprisoned En Masse", desc: "Iran imprisoned more journalists than almost any other country. Reporters Without Borders called Iran 'the Middle East's biggest prison for journalists.'", src: "RSF, Annual Report 2004" }
    ],
    "1-14": [
        { year: 2020, title: "UK Ambassador Arrested at Tehran Vigil", desc: "British Ambassador Rob Macaire arrested and detained at a PS752 candlelight vigil, violating the Vienna Convention on diplomatic immunity.", src: "BBC News, January 2020" },
        { year: 1981, title: "Last Independent Newspapers Shut Down", desc: "The regime closed remaining independent newspapers, arresting editors who refused to submit to censorship. Total media control established.", src: "CPJ, 'Attacks on the Press' 1981" },
        { year: 2014, title: "853 Executions in One Year Under Rouhani", desc: "At least 853 people executed between July 2013 and June 2014, an alarming increase even by Iran's already horrific standards.", src: "Amnesty International, 'Death Sentences and Executions 2014'" }
    ],
    "1-15": [
        { year: 1985, title: "Baha'i Executions Continue", desc: "More Baha'i community members executed for their religious beliefs. Over 200 Baha'is killed by the regime since 1979 solely for practicing their faith.", src: "Baha'i International Community, 'The Baha'i Question', 2016" },
        { year: 2023, title: "Mohammad Ghobadlou Executed Despite Mental Disability", desc: "23-year-old Mohammad Ghobadlou, who had a documented bipolar disorder, executed for charges related to the Woman Life Freedom protests.", src: "Iran Human Rights, January 2023", url: "https://iranhr.net/en/articles/6110/" },
        { year: 2004, title: "Mass Disqualification of Reformist Candidates", desc: "Guardian Council disqualified over 2,000 reformist candidates from parliamentary elections, ensuring hardliner control and eliminating democratic participation.", src: "Human Rights Watch, World Report 2005" }
    ],
    "1-16": [
        { year: 1979, title: "Shah Flees Iran", desc: "Mohammad Reza Shah departed Iran. The power vacuum would be filled by Khomeini's theocratic regime, beginning 47 years of execution, torture, and repression.", src: "Reuters, January 16, 1979" },
        { year: 2010, title: "Kurdish Activists Executed Despite Tortured Confessions", desc: "Kurdish activists Fasih Yasamani and Ali Heydarian executed. Amnesty documented that their confessions were extracted through severe torture.", src: "Amnesty International, March 2010" },
        { year: 1994, title: "Pastor Mehdi Dibaj Released After 10 Years", desc: "Christian convert Pastor Mehdi Dibaj released from prison after a decade of confinement for apostasy, thanks to Bishop Haik's international campaign. Both would be murdered within months.", src: "Article 18, '30 Years Since Murders of Iranian Pastors', 2024" }
    ],
    "1-17": [
        { year: 1982, title: "Former Military Officers Executed", desc: "Former officers of the pre-revolution military executed after being held for years without trial. Revolutionary courts offered no meaningful defense.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2023, title: "Regime Attacks Mourning Families", desc: "Security forces attacked families of killed Woman Life Freedom protesters who gathered to mourn at gravesites, arresting and beating dozens.", src: "HRANA, January 2023" },
        { year: 2011, title: "Nasrin Sotoudeh's Sentence Upheld", desc: "Appeals court upheld the prison sentence of human rights lawyer Nasrin Sotoudeh, who was arrested in 2010 for defending political prisoners.", src: "Amnesty International, 'Iran: Prominent Lawyer's Sentence Upheld', 2011" }
    ],
    "1-18": [
        { year: 1984, title: "Baha'i Leaders Imprisoned in Coordinated Raids", desc: "Baha'i leaders arrested in coordinated nationwide raids and sentenced to decades for organizing religious gatherings and community education.", src: "Amnesty International, Annual Report 1984" },
        { year: 2023, title: "Journalist Niloufar Hamedi Still Detained", desc: "Journalist Niloufar Hamedi, who broke the story of Mahsa Amini's death, remained imprisoned on propaganda charges. She had been in solitary confinement for months.", src: "CPJ, 'Iran Journalist Niloufar Hamedi', 2023" },
        { year: 2005, title: "Akbar Ganji Begins Hunger Strike in Evin", desc: "Dissident journalist Akbar Ganji, imprisoned since 2000 for exposing the Chain Murders, began a hunger strike that lasted over two months.", src: "Boroumand Foundation, 'Akbar Ganji'" }
    ],
    "1-19": [
        { year: 1981, title: "American Hostages Released After 444 Days", desc: "52 American embassy staff released after 444 days of captivity — the longest hostage crisis in modern history. An act of state-sponsored terrorism.", src: "AP, January 20, 1981" },
        { year: 2023, title: "Execution Rate Surges After Protests", desc: "Iran executed at least 40 people in January 2023, using the death penalty to terrorize society in the wake of the Woman Life Freedom uprising.", src: "Iran Human Rights, Monthly Execution Report, Jan 2023" },
        { year: 1994, title: "Bishop Haik Hovsepian Mehr Murdered", desc: "Three days after Pastor Dibaj's release, Bishop Haik Hovsepian Mehr disappeared. His body was found January 30 — murdered by regime agents for advocating for Christian rights.", src: "Article 18, '30 Years Since Murders of Iranian Pastors', 2024" }
    ],
    "1-20": [
        { year: 1985, title: "Kurdish Villages Destroyed by Military", desc: "Regime launched military operations destroying Kurdish villages, displacing thousands of families in the campaign against Kurdish self-determination.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2022, title: "Student Activists Sentenced to Death", desc: "Student activists arrested during protests sentenced to death by revolutionary courts in proceedings lacking any semblance of due process.", src: "Amnesty International, 'Iran: Quash Death Sentences', 2022" },
        { year: 2006, title: "Atefeh Rajabi's Posthumous Pardon", desc: "Following worldwide outrage over the 2004 hanging of 16-year-old Atefeh Rajabi Sahaaleh for being a rape victim, the Supreme Court issued a posthumous pardon — too late for a murdered child.", src: "Amnesty International, 'Iran: The Last Executioner of Children', 2007" }
    ],
    "1-21": [
        { year: 1988, title: "Khavaran Mass Graves", desc: "Families of executed prisoners discovered unmarked mass graves at Khavaran cemetery where thousands of 1988 massacre victims were secretly buried.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 1980, title: "Turkmen Leaders Assassinated", desc: "Leaders of the Turkmen political movement assassinated by regime agents in Gonbad-e Kavus as part of crackdown on ethnic minorities.", src: "IHRDC, 'Crimes Against the Turkmen', 2014" },
        { year: 2013, title: "Rouhani Presidency — Executions Continue", desc: "Despite hopes for reform, the Rouhani government oversaw an unprecedented surge in executions, with hundreds killed annually throughout his tenure.", src: "Iran Human Rights, Annual Report 2013" }
    ],
    "1-22": [
        { year: 2010, title: "Professor Assassinated by Bomb in Tehran", desc: "Physics professor Massoud Ali-Mohammadi killed by a remote-controlled bomb outside his home. Many suspected regime involvement due to his Green Movement support.", src: "Reuters, January 12, 2010" },
        { year: 1982, title: "Mass Executions in Shiraz Prison", desc: "Political prisoners executed en masse in Shiraz's Adel Abad prison. Families prevented from receiving bodies or holding services.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2016, title: "Mass Execution of Sunni Prisoners", desc: "Over 20 Sunni Kurdish prisoners executed in a single week on terrorism charges after severely unfair trials. Amnesty condemned the executions.", src: "Amnesty International, 'Iran: Mass Execution of Sunni Men', Aug 2016" }
    ],
    "1-23": [
        { year: 1981, title: "Independent Workers' Organizations Banned", desc: "Regime dissolved all independent labor unions and workers' councils. Organizers arrested and replaced with regime-controlled Islamic councils.", src: "Human Rights Watch, World Report 1982" },
        { year: 2023, title: "School Poisoning Attacks Begin in Qom", desc: "First reports of deliberate chemical attacks targeting girls' schools in Qom, hospitalizing dozens of students with noxious gas exposure.", src: "BBC News, February 2023" },
        { year: 2000, title: "Reformist Press Shut Down", desc: "Regime shut down over 100 reformist publications in spring 2000, imprisoning editors and journalists who pushed boundaries during the reform era.", src: "CPJ, 'Attacks on the Press 2000'" }
    ],
    "1-24": [
        { year: 1981, title: "Independent Media Destroyed", desc: "Remaining independent newspapers and outlets shut down. Editors arrested who refused regime censorship. Total information control established.", src: "CPJ, 'Attacks on the Press' 1981" },
        { year: 2013, title: "Blogger Sattar Beheshti's Killers Walk Free", desc: "Despite confirmation that blogger Sattar Beheshti was tortured to death in Evin Prison in November 2012, Iranian coroner's office closed the case with no convictions.", src: "European Parliament Resolution, November 22, 2012" },
        { year: 2008, title: "Student Activist Ahmad Batebi Re-Arrested", desc: "Student activist Ahmad Batebi, whose iconic photo from 1999 student protests showed him holding a bloodied shirt, re-arrested and tortured again.", src: "Human Rights Watch, 'Iran: Free Student Activist', 2008" }
    ],
    "1-25": [
        { year: 1981, title: "Mass Arrests of Leftist Students", desc: "Sweeping arrests of leftist students across universities. Many would be executed in the 1981 purges and the 1988 prison massacre.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2010, title: "Kahrizak Detention Center Doctor Found Dead", desc: "Dr. Ramin Pourandarjani, who treated tortured detainees at Kahrizak, died under highly suspicious circumstances. Authorities claimed cardiac arrest; his family suspected murder.", src: "BBC News, November 2009" },
        { year: 2006, title: "Bus Drivers' Strike Violently Crushed", desc: "Authorities arrested 500+ Tehran bus workers on Jan 27-28, using batons, tear gas, and gunfire. Workers' families including children beaten and detained at Evin.", src: "Amnesty International, MDE 13/007/2006" }
    ],
    "1-26": [
        { year: 2022, title: "Protesters Sentenced to Death", desc: "Revolutionary courts began issuing death sentences for Woman Life Freedom protesters in proceedings lasting minutes, with forced confessions obtained through torture.", src: "Amnesty International, 'Iran: Quash Death Sentences of Protesters', 2022" },
        { year: 1981, title: "Mass Execution of Mojahedin Members", desc: "Dozens of People's Mojahedin members executed in a single day at Evin Prison. Bodies buried without family notification.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2007, title: "Academic Freedom Destroyed", desc: "Regime forced early retirement of professors deemed insufficiently loyal. Universities purged of independent thinkers across all disciplines.", src: "Human Rights Watch, World Report 2008" }
    ],
    "1-27": [
        { year: 2010, title: "Green Movement Detainees Executed", desc: "Mohammad Reza Ali-Zamani and Arash Rahmanipour hanged in Tehran — despite having been arrested months before the 2009 protests. Executed to intimidate protesters.", src: "Amnesty International, 'Iran Executions Send Chilling Message', Jan 2010" },
        { year: 1982, title: "Forced Confessions Broadcast on State TV", desc: "Tortured political prisoners paraded on state television making scripted 'confessions' — a practice of psychological terrorism continuing to this day.", src: "Human Rights Watch, 'Like the Dead in Their Coffins', 2004" },
        { year: 2006, title: "Bus Union Leader Mansour Osanloo Arrested", desc: "Leader of Tehran Bus Drivers' Syndicate arrested and imprisoned for attempting to organize independent labor unions. Sentenced to 5 years.", src: "Amnesty International, MDE 13/007/2006" }
    ],
    "1-28": [
        { year: 2018, title: "Vida Movahed — Girl of Enghelab Street", desc: "Vida Movahed, who silently protested mandatory hijab by removing her headscarf on Enghelab Avenue and waving it on a stick, arrested. Her image became an icon of resistance.", src: "BBC News, February 2018" },
        { year: 1984, title: "Ethnic Baluch Prisoners Executed", desc: "Baluch political prisoners executed in Zahedan for demanding basic ethnic and cultural rights in Sistan-Baluchestan province.", src: "Amnesty International, Annual Report 1984" },
        { year: 2003, title: "Regime Blocks Reformist Legislation", desc: "Guardian Council vetoed reformist legislation, blocking any meaningful democratic reform. Khatami's reform agenda was dead.", src: "Human Rights Watch, World Report 2004" }
    ],
    "1-29": [
        { year: 1985, title: "Baha'i Home Raids Across Iran", desc: "Security forces raided Baha'i homes nationwide, confiscating religious materials, arresting community members, and vandalizing property.", src: "Baha'i International Community, 'The Baha'i Question', 2016" },
        { year: 2023, title: "Political Prisoner Dies of Medical Neglect", desc: "Political prisoners continued to die from deliberate denial of medical treatment — a systematic policy of slow-motion execution.", src: "HRANA, January 2023" },
        { year: 1993, title: "Dissident Assassinated in Rome", desc: "Regime agents assassinated Iranian dissident Mohammad Hossein Naghdi in Rome, Italy — part of the ongoing campaign of extraterritorial killings.", src: "IHRDC, 'Condemned by Law', 2008" }
    ],
    "1-30": [
        { year: 1981, title: "Mass Arrests Overwhelm Prisons", desc: "Sweeping arrests filled prisons beyond capacity. Detainees held in overcrowded cells, subjected to systematic torture, denied legal representation.", src: "Amnesty International, Annual Report 1982" },
        { year: 2023, title: "Detained Protester Reports Sexual Assault", desc: "Amnesty documented systematic sexual violence against detained Woman Life Freedom protesters, especially women, during interrogation.", src: "Amnesty International, 'Iran: Sexual Violence Against Detained Protesters', 2023" },
        { year: 1994, title: "Bishop Haik's Body Found", desc: "Body of Bishop Haik Hovsepian Mehr, murdered 11 days earlier by regime agents, was found. He was the second of four evangelical pastors murdered in 1994-1996.", src: "Article 18, '30 Years Since Murders of Iranian Pastors', 2024" }
    ],
    "1-31": [
        { year: 2010, title: "Human Rights Lawyers Arrested", desc: "Lawyers who defended political prisoners were themselves arrested and imprisoned, criminalizing the very act of providing legal defense.", src: "Human Rights Watch, 'Iran: Free Lawyers', 2010" },
        { year: 1983, title: "Tudeh Party Members Executed", desc: "Members of the Tudeh (Communist) Party executed after forced confessions, despite initially supporting the 1979 revolution.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2012, title: "Abdolfattah Soltani Sentenced to 18 Years", desc: "Human rights lawyer and co-founder of the Defenders of Human Rights Center sentenced to 18 years for 'talking to press about his clients.'", src: "Amnesty International, 'Iran: Lawyer Sentenced', 2012" }
    ],

    // ===================== FEBRUARY =====================

    "2-1": [
        { year: 1979, title: "Khomeini Returns to Iran", desc: "Ayatollah Khomeini returned from 15 years of exile in France, greeted by millions. Within weeks, his followers would establish a theocratic dictatorship that continues to this day.", src: "BBC News, February 1, 1979", url: "https://www.bbc.com/news/world-middle-east-47090120" },
        { year: 2023, title: "Execution Surge Continues Post-Uprising", desc: "Iran executed at least 50 people in January 2023. Regime used the death penalty as a weapon of terror following the Woman Life Freedom uprising.", src: "Iran Human Rights, Monthly Execution Report, Feb 2023" },
        { year: 1984, title: "Baha'i National Assembly Members Arrested", desc: "Members of the dissolved Baha'i National Spiritual Assembly continued to be arrested, interrogated, and sentenced to long prison terms solely for practicing their faith.", src: "Baha'i International Community, 'The Baha'i Question', 2016" }
    ],
    "2-2": [
        { year: 1979, title: "Khomeini Appoints Parallel Government", desc: "Khomeini appointed Mehdi Bazargan as prime minister of a parallel provisional government, beginning the systematic dismantling of secular institutions.", src: "Reuters, February 1979" },
        { year: 2010, title: "Green Movement Anniversary Crackdown", desc: "Security forces deployed massively across Tehran to prevent any gatherings marking the anniversary of the revolution. Dozens of activists arrested preemptively.", src: "Human Rights Watch, 'Iran: Free All Political Prisoners', 2010" },
        { year: 1993, title: "Dissident Writer Mohammad Mokhtari Receives Threats", desc: "Writer and translator Mohammad Mokhtari, who had publicly criticized censorship, began receiving death threats from intelligence operatives. He would be murdered in the 1998 Chain Murders.", src: "PEN International, 'Writers in Prison' Report 1998" }
    ],
    "2-3": [
        { year: 1979, title: "Revolutionary Komitehs Seize Control", desc: "Armed revolutionary committees took over police stations, military bases, and government buildings across Iran, executing perceived loyalists without trial.", src: "IHRDC, 'A Faith Denied', 2006" },
        { year: 2014, title: "Acid Attacks on Women in Isfahan", desc: "Series of acid attacks on women in Isfahan for alleged 'improper hijab.' At least 8 women attacked, many permanently disfigured. Regime failed to prosecute attackers.", src: "Amnesty International, 'Iran: Authorities Must Act', Oct 2014" },
        { year: 1986, title: "Child Soldiers Sent to Front Lines", desc: "Regime continued recruiting boys as young as 12 for the Iran-Iraq war, sending them through minefields with plastic 'keys to paradise' around their necks.", src: "IHRDC, 'Basij and Child Soldiers', 2014" }
    ],
    "2-4": [
        { year: 1979, title: "Yasser Arafat Visits Tehran", desc: "PLO leader Yasser Arafat visited Tehran and the former Israeli embassy was handed to the PLO — beginning Iran's decades-long support for terrorism across the Middle East.", src: "Reuters, February 1979" },
        { year: 2009, title: "Roxana Saberi Detained in Evin Prison", desc: "Iranian-American journalist Roxana Saberi arrested and charged with espionage. Held in solitary confinement for months in Evin Prison before international pressure secured release.", src: "CPJ, 'Iran Detains Journalist Roxana Saberi', 2009" },
        { year: 2023, title: "School Gas Poisonings Spread to Multiple Provinces", desc: "Deliberate chemical attacks on girls' schools spread beyond Qom to multiple provinces. Over 900 schoolgirls hospitalized. Regime downplayed attacks and suppressed investigations.", src: "BBC News, March 2023", url: "https://www.bbc.com/news/world-middle-east-64813498" }
    ],
    "2-5": [
        { year: 1979, title: "Revolutionary Courts Established", desc: "Khomeini established revolutionary courts under Sadegh Khalkhali, known as the 'Hanging Judge.' Courts operated without defense lawyers, issuing death sentences in minutes.", src: "Amnesty International, 'Iran: Human Rights Violations', 1980" },
        { year: 2011, title: "Nasrin Sotoudeh Sentenced to 11 Years", desc: "Prominent human rights lawyer Nasrin Sotoudeh sentenced to 11 years in prison for defending political prisoners. Also banned from practicing law for 20 years.", src: "Amnesty International, 'Iran: Nasrin Sotoudeh Sentenced', 2011" },
        { year: 1996, title: "Regime Targets Evangelical Christians", desc: "Following the 1994 murders of Bishop Haik and Pastor Dibaj, regime intelligence continued surveillance and harassment of evangelical Christian communities nationwide.", src: "Article 18, 'Persecution of Christians in Iran', 2024" }
    ],
    "2-6": [
        { year: 1979, title: "Mass Desertions from Imperial Army", desc: "Soldiers deserted en masse as the revolution gained momentum. Armed civilians and revolutionary guards seized military arsenals.", src: "Reuters, February 1979" },
        { year: 2018, title: "Detained Dey Protesters Tortured", desc: "Reports emerged of systematic torture of detained protesters from the December-January Dey protests, including beatings, stress positions, and mock executions.", src: "Amnesty International, 'Iran: Detained Protesters Subjected to Torture', 2018" },
        { year: 2001, title: "Student Activist Ahmad Batebi Tortured in Prison", desc: "Student activist Ahmad Batebi, imprisoned since the 1999 protests, subjected to severe torture including simulated drowning and suspension from ceiling.", src: "Abdorrahman Boroumand Foundation, 'Ahmad Batebi'" }
    ],
    "2-7": [
        { year: 1979, title: "Pro-Khomeini Forces Storm Military Bases", desc: "Armed revolutionaries overwhelmed remaining loyal military units in Tehran, capturing weapons and ammunition that would be turned against the Iranian people.", src: "IHRDC, 'Witness Statement Archive', 2009" },
        { year: 2016, title: "Mass Execution of Drug Offenders", desc: "Multiple prisoners executed for drug offenses, many from impoverished ethnic minority communities. Iran's drug laws mandated death for possession of small amounts.", src: "Iran Human Rights, Annual Report 2016" },
        { year: 1992, title: "Kurdish Opposition Leader Assassinated in Germany", desc: "Iranian intelligence agents assassinated Kurdish Democratic Party leaders at the Mykonos restaurant in Berlin on September 17, 1992. The plot was traced to the highest levels of Tehran.", src: "IHRDC, 'Murder at Mykonos', 2007" }
    ],
    "2-8": [
        { year: 1979, title: "Air Force Technicians Revolt", desc: "Homafaran (Air Force technicians) joined the revolution, providing crucial military expertise. Many would later be executed by the very regime they helped install.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2006, title: "Bus Drivers' Union Members Still Detained", desc: "Over a dozen leaders of the Tehran Bus Drivers' Syndicate remained in prison weeks after the January crackdown. International labor organizations condemned the arrests.", src: "International Transport Workers' Federation, February 2006" },
        { year: 2022, title: "Teachers' Union Leaders Arrested", desc: "Regime arrested leaders of the Iranian Teachers' Trade Association for organizing nationwide protests demanding better pay and release of imprisoned colleagues.", src: "Education International, 'Iran: Free Imprisoned Teachers', 2022" }
    ],
    "2-9": [
        { year: 1979, title: "Battle at Doshan Tappeh Air Base", desc: "Pro-Khomeini forces and Marxist guerrillas attacked the Doshan Tappeh air base. The two-day battle resulted in dozens killed and the collapse of military resistance.", src: "Reuters, February 1979" },
        { year: 2015, title: "Journalist Jason Rezaian Held in Evin", desc: "Washington Post journalist Jason Rezaian, arrested in July 2014, continued to be held in Evin Prison on espionage charges. His trial was a closed-door sham.", src: "Washington Post, 'Free Jason Rezaian', 2015" },
        { year: 1998, title: "Intelligence Ministry Murders Continue", desc: "The Chain Murders were underway — rogue agents within the Intelligence Ministry systematically assassinating dissident writers and intellectuals.", src: "IHRDC, 'No One is Safe', 2009" }
    ],
    "2-10": [
        { year: 1979, title: "Revolution Triumphs — Regime Falls", desc: "The last government of the monarchy collapsed. Armed groups took control of streets. Summary executions of military officers and SAVAK agents began immediately.", src: "BBC News, 'Iran's Islamic Revolution', 2019" },
        { year: 2011, title: "Protests Inspired by Arab Spring", desc: "Thousands marched in Tehran inspired by the Arab Spring revolutions. Security forces responded with tear gas, batons, and mass arrests.", src: "Human Rights Watch, 'Iran: Free All Detained Protesters', Feb 2011" },
        { year: 1987, title: "Prisoners Pressured to Recant Beliefs", desc: "Political prisoners subjected to forced ideological sessions. Those refusing to denounce their beliefs faced extended sentences, solitary confinement, or execution.", src: "Amnesty International, 'Iran: Violations of Human Rights', 1987" }
    ],
    "2-11": [
        { year: 1979, title: "Islamic Revolution Day", desc: "The Islamic Revolution officially triumphed. Within months, Khomeini would consolidate totalitarian power, establishing the velayat-e faqih system that has terrorized Iran for 47 years.", src: "Reuters, February 11, 1979" },
        { year: 2011, title: "Security Forces Attack Green Movement Marchers", desc: "On the revolution anniversary, security forces violently attacked protesters who tried to revive the Green Movement, arresting hundreds.", src: "Amnesty International, 'Iran: Hundreds Arrested', Feb 2011" },
        { year: 2003, title: "Reformist Candidates Barred from Elections", desc: "Guardian Council disqualified thousands of reformist candidates from municipal elections, continuing the systematic elimination of any democratic voice.", src: "Human Rights Watch, World Report 2004" }
    ],
    "2-12": [
        { year: 1979, title: "Summary Executions Begin", desc: "Within hours of seizing power, revolutionaries began executing former officials on the roof of Khomeini's headquarters. Khalkhali's 'trials' lasted minutes.", src: "Amnesty International, Annual Report 1980" },
        { year: 2012, title: "Pastor Youcef Nadarkhani Faces Execution", desc: "Christian pastor Youcef Nadarkhani remained on death row for apostasy after converting from Islam. International pressure eventually led to his release.", src: "Amnesty International, 'Iran: Pastor Nadarkhani', 2012" },
        { year: 1999, title: "Dissident Journalist Imprisoned", desc: "Independent journalists arrested for reporting on the Chain Murders investigation. Regime sought to suppress all coverage of state-sponsored assassinations.", src: "CPJ, 'Attacks on the Press', 1999" }
    ],
    "2-13": [
        { year: 1979, title: "Khalkhali Issues First Death Sentences", desc: "Sadegh Khalkhali, appointed head of the revolutionary tribunal, began issuing death sentences en masse. No appeals, no defense attorneys, no due process.", src: "Amnesty International, 'Iran: Human Rights Violations', 1980" },
        { year: 2019, title: "IRGC Bus Bombing Kills 27 Guards", desc: "Suicide bombing killed 27 IRGC members in Sistan-Baluchestan. Regime used the attack to intensify crackdowns on Baluch communities, executing dozens.", src: "Reuters, February 2019" },
        { year: 2008, title: "Women's Rights Activists Arrested", desc: "Members of the One Million Signatures campaign for women's equality arrested at a Tehran gathering. Campaign criminalized as acting against national security.", src: "Human Rights Watch, 'Iran: Stop Persecuting Women's Rights Activists', 2008" }
    ],
    "2-14": [
        { year: 1989, title: "Khomeini Issues Fatwa Against Salman Rushdie", desc: "Khomeini issued a fatwa calling for the assassination of author Salman Rushdie for writing The Satanic Verses, offering a multi-million dollar bounty. The fatwa remains in effect.", src: "BBC News, 'Salman Rushdie Fatwa', 2019", url: "https://www.bbc.com/news/entertainment-arts-15882528" },
        { year: 2023, title: "Four Protest-Related Executions Announced", desc: "Regime announced execution of more individuals connected to Woman Life Freedom protests, using the death penalty as collective punishment.", src: "Iran Human Rights, February 2023" },
        { year: 2007, title: "Academics Forced into Early Retirement", desc: "Dozens of university professors forced into retirement for expressing reformist views or insufficient loyalty to the regime's ideology.", src: "Human Rights Watch, World Report 2008" }
    ],
    "2-15": [
        { year: 1979, title: "Generals Executed on Rooftop", desc: "Four of the Shah's top generals executed by firing squad on the roof of the school serving as Khomeini's headquarters. No legal proceedings.", src: "Amnesty International, Annual Report 1980" },
        { year: 2011, title: "Two Protesters Killed by Security Forces", desc: "Security forces killed at least two people during anti-government protests. Sane Jaleh and Mohammad Mokhtari shot dead during demonstrations in Tehran.", src: "Amnesty International, 'Iran: Two Killed in Protests', Feb 2011" },
        { year: 1994, title: "AMIA Investigation Reveals Iran Links", desc: "Argentine investigation into the 1994 AMIA bombing that killed 85 people gathered evidence implicating senior Iranian officials and Hezbollah operatives.", src: "AMIA Special Prosecutor Report, Argentina" }
    ],
    "2-16": [
        { year: 1979, title: "Revolutionary Committees Take Over Prisons", desc: "Revolutionary komitehs seized control of prisons, releasing some prisoners while beginning to fill cells with a new wave of political detainees.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2018, title: "Environmental Activists Arrested", desc: "Persian Wildlife Heritage Foundation members arrested by IRGC intelligence and accused of espionage. Kavous Seyed-Emami died in custody under suspicious circumstances.", src: "Human Rights Watch, 'Iran: Environmentalists Detained', 2018" },
        { year: 2005, title: "Zahra Kazemi Murder Case Dismissed", desc: "Iranian-Canadian photojournalist Zahra Kazemi was beaten to death in Evin Prison in 2003. The sole defendant was acquitted, and the case effectively closed.", src: "Reporters Without Borders, July 2003", url: "https://rsf.org/en/news/zahra-kazemi" }
    ],
    "2-17": [
        { year: 1979, title: "Kurdish Autonomy Demands Rejected", desc: "Khomeini rejected Kurdish demands for autonomy and cultural rights, setting the stage for a military campaign against Kurdish regions that would kill thousands.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2021, title: "Wrestler Navid Afkari's Brothers Still Imprisoned", desc: "Months after the regime executed wrestler Navid Afkari, his brothers Vahid and Habib remained imprisoned, subjected to torture and denied proper legal representation.", src: "Amnesty International, 'Iran: Navid Afkari's Brothers', 2021" },
        { year: 1988, title: "War Prisoners Used as Human Shields", desc: "During the final months of the Iran-Iraq war, regime forces used political prisoners and POWs in dangerous military operations as expendable forces.", src: "IHRDC, 'Deadly Fatwa', 2009" }
    ],
    "2-18": [
        { year: 1982, title: "Mojahedin Women Executed at Evin", desc: "Female members and supporters of the People's Mojahedin Organization executed at Evin Prison. Many were teenagers arrested for distributing leaflets.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2018, title: "Environmentalist Kavous Seyed-Emami Dies in Custody", desc: "Renowned environmental scientist Kavous Seyed-Emami died in Evin Prison. Authorities claimed suicide but denied an independent autopsy. His family reported torture marks.", src: "Human Rights Watch, 'Iran: Suspicious Death of Detained Environmentalist', 2018" },
        { year: 2013, title: "Internet Censorship Intensifies", desc: "Regime blocked millions of websites including all major social media platforms. Iran maintained one of the most restrictive internet censorship regimes in the world.", src: "Freedom House, 'Freedom on the Net', 2013" }
    ],
    "2-19": [
        { year: 1979, title: "Marxist Fadaiyan Guerrillas Emerge", desc: "Fadaiyan guerrillas who fought alongside the revolution began organizing openly, only to be crushed by Khomeini's forces within two years.", src: "IHRDC, 'Witness Statement Archive'" },
        { year: 2016, title: "Shahrokh Zamani Dies in Prison", desc: "Labor activist Shahrokh Zamani found dead in his cell in Rajai Shahr Prison. Arrested in 2011 for trade union activities, authorities claimed he had a stroke.", src: "International Trade Union Confederation, 'Iran: Death of Trade Unionist', 2015" },
        { year: 2024, title: "Toomaj Salehi Sentenced to Death", desc: "Rapper Toomaj Salehi sentenced to death for his songs supporting the Woman Life Freedom protests. The sentence was later reduced on appeal following international outcry.", src: "Amnesty International, 'Iran: Quash Toomaj Salehi Death Sentence', 2024" }
    ],
    "2-20": [
        { year: 1980, title: "Azerbaijan Protests Suppressed", desc: "Protests by ethnic Azerbaijanis demanding cultural and linguistic rights were violently suppressed by revolutionary guards in Tabriz and other cities.", src: "IHRDC, 'Witness Statement Archive'" },
        { year: 2013, title: "Blogger Sattar Beheshti Case Closed Without Justice", desc: "Despite international outrage over blogger Sattar Beheshti's death under torture in Evin Prison in November 2012, no officials faced meaningful punishment.", src: "European Parliament Resolution on Iran, 2012" },
        { year: 1998, title: "Writers Dariush and Parvaneh Foruhar Murdered", desc: "Dissident couple Dariush and Parvaneh Foruhar stabbed to death in their home by Intelligence Ministry agents — the most prominent victims of the Chain Murders.", src: "IHRDC, 'No One is Safe', 2009", url: "https://iranhrdc.org/no-one-is-safe-the-abuse-of-civilians-in-armed-conflict-by-all-sides/", deaths: 2 }
    ],
    "2-21": [
        { year: 1979, title: "Mass Purges of Government Officials", desc: "Thousands of government officials, judges, and civil servants purged from their positions and replaced with regime loyalists. Many arrested and executed.", src: "Amnesty International, Annual Report 1980" },
        { year: 2018, title: "Female Protesters Without Hijab Arrested", desc: "Women who publicly removed their headscarves in solidarity with Vida Movahed's 'Girl of Enghelab Street' protest were arrested and charged with 'encouraging corruption.'", src: "Human Rights Watch, 'Iran: Women Activists Arrested', 2018" },
        { year: 2000, title: "Reformist Press Crackdown", desc: "Judiciary shut down 16 reformist newspapers in a single week in April 2000, part of a systematic campaign to silence any independent media.", src: "CPJ, 'Attacks on the Press 2000'" }
    ],
    "2-22": [
        { year: 1982, title: "Revolutionary Guards Raid Kurdish Villages", desc: "IRGC forces raided Kurdish villages suspected of sheltering opposition fighters, killing civilians, burning homes, and forcing mass displacement.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2010, title: "Two Political Prisoners Executed to Intimidate", desc: "Political prisoners Mohammad Reza Ali-Zamani and Arash Rahmanipour executed despite being arrested before the 2009 protests, to send a message to the Green Movement.", src: "Amnesty International, 'Iran: Chilling Message', Jan 2010" },
        { year: 2023, title: "Three Protesters Executed in Isfahan", desc: "Three young men executed for participation in November 2022 protests in Isfahan. Their forced confessions were broadcast on state television.", src: "Iran Human Rights, 'Isfahan Executions', 2023" }
    ],
    "2-23": [
        { year: 1981, title: "Bani-Sadr's Powers Stripped", desc: "Clerical faction began stripping President Bani-Sadr of his powers, demonstrating that any political figure who challenged Khomeini's absolute authority would be crushed.", src: "Reuters, 1981" },
        { year: 2015, title: "Saman Naseem Tortured on Death Row", desc: "Kurdish juvenile offender Saman Naseem, arrested at age 17, reported severe torture and a forced televised confession while on death row.", src: "Amnesty International, 'Iran: Halt Execution of Saman Naseem', 2015" },
        { year: 2003, title: "Student Protesters Given Long Sentences", desc: "Students arrested during the July 1999 dormitory raids continued to receive harsh sentences years later. Some spent over a decade in prison.", src: "Human Rights Watch, 'Iran: Free Student Protesters', 2003" }
    ],
    "2-24": [
        { year: 1980, title: "Kurdistan Declared Under Military Siege", desc: "Regime declared martial law across Kurdistan province, beginning a military campaign that killed thousands and displaced tens of thousands of Kurdish civilians.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2018, title: "Gonabadi Dervishes Violently Cracked Down", desc: "Security forces attacked a Gonabadi Sufi dervish community in Tehran, killing several members and arresting hundreds. Dervishes charged with national security crimes.", src: "Human Rights Watch, 'Iran: Quash Convictions of Sufi Dervishes', 2018" },
        { year: 2014, title: "Ghoncheh Ghavami Imprisoned for Watching Volleyball", desc: "British-Iranian woman Ghoncheh Ghavami sentenced to one year in prison for attempting to attend a men's volleyball match — banned for women under regime rules.", src: "Amnesty International, 'Iran: Woman Jailed for Watching Volleyball', 2014" }
    ],
    "2-25": [
        { year: 1979, title: "Former SAVAK Agents Executed Without Trial", desc: "Dozens of former intelligence officers executed after revolutionary tribunal proceedings lasting minutes. No legal defense permitted.", src: "Amnesty International, 'Iran: Human Rights Violations', 1980" },
        { year: 2021, title: "Political Prisoners Denied COVID Treatment", desc: "Regime deliberately denied medical treatment including COVID-19 care to political prisoners, using medical neglect as a form of punishment.", src: "Amnesty International, 'Iran: Political Prisoners Denied COVID Care', 2021" },
        { year: 2009, title: "Election Campaign Restrictions Tightened", desc: "Ahead of the disputed June 2009 election, regime imposed severe restrictions on reformist campaign activities, signaling the coming fraud.", src: "Human Rights Watch, World Report 2010" }
    ],
    "2-26": [
        { year: 1980, title: "Turkmen Community Leaders Assassinated", desc: "Regime agents assassinated leaders of the Turkmen community who had organized councils demanding cultural autonomy and land rights.", src: "IHRDC, 'Crimes Against the Turkmen', 2014" },
        { year: 2018, title: "Bus Overturns Carrying Detained Dervishes", desc: "A bus carrying detained Gonabadi dervishes overturned under suspicious circumstances. Several detainees injured. Sufi community accused regime of deliberate act.", src: "Iran Human Rights, February 2018" },
        { year: 2012, title: "Filmmaker Jafar Panahi Under House Arrest", desc: "Award-winning filmmaker Jafar Panahi remained under a 20-year filmmaking ban and six-year prison sentence for 'propaganda against the state.'", src: "PEN International, 'Iran: Jafar Panahi', 2012" }
    ],
    "2-27": [
        { year: 1979, title: "Workers' Councils Formed Then Crushed", desc: "Workers across Iran formed independent councils (shuras) after the revolution. The regime systematically dismantled them, replacing them with Islamic labor councils.", src: "Human Rights Watch, 'Workers' Rights in Iran', 2008" },
        { year: 2023, title: "Kurdish Political Prisoner Executed", desc: "Mohammad Ghobadlou and Mojahed Kourkouri executed despite international calls for clemency. Ghobadlou had a documented mental health condition.", src: "Iran Human Rights, January 2023" },
        { year: 1997, title: "Berlin Mykonos Verdict Shakes Regime", desc: "Following the German court's verdict implicating Iran's leaders in the Mykonos assassinations, EU countries temporarily withdrew ambassadors from Tehran.", src: "Reuters, April 1997" }
    ],
    "2-28": [
        { year: 1981, title: "Regime Seizes Opposition Newspapers", desc: "Security forces raided and shut down offices of opposition newspapers. Editors and journalists arrested, equipment confiscated, and printing presses destroyed.", src: "CPJ, 'Attacks on the Press', 1981" },
        { year: 2019, title: "Flooding Exposes Regime Corruption", desc: "Devastating floods killed dozens across Iran. Regime's failure to provide aid exposed corruption and mismanagement, as IRGC-controlled funds went to militias abroad.", src: "Human Rights Watch, 'Iran: Floods Highlight Government Failures', 2019" },
        { year: 2004, title: "Seventh Majlis Elections Rigged", desc: "Guardian Council barred over 2,500 reformist candidates from the 2004 parliamentary elections, ensuring hardliner domination and eliminating any semblance of democracy.", src: "Human Rights Watch, 'Iran: Election Process Fundamentally Flawed', 2004" }
    ],
    "2-29": [
        { year: 1980, title: "Hostage Crisis Continues", desc: "The American embassy hostage crisis continued into its fourth month. 52 diplomats remained captive as the regime used them as bargaining chips and propaganda tools.", src: "AP, 'Iran Hostage Crisis Timeline', 1981" },
        { year: 2016, title: "Poet and Filmmaker Arrested", desc: "Artists and filmmakers arrested for works deemed critical of the regime. Cultural expression remained criminalized throughout the Islamic Republic's existence.", src: "PEN International, Annual Report 2016" },
        { year: 2008, title: "Women's Day Protesters Beaten", desc: "Women gathering to mark International Women's Day in Tehran parks were beaten and arrested by plainclothes agents. Regime banned any public women's rights gatherings.", src: "Human Rights Watch, 'Iran: End Attacks on Women's Rights Activists', 2008" }
    ],

    // ===================== MARCH =====================

    "3-1": [
        { year: 1979, title: "Khomeini Declares Islamic Republic", desc: "National referendum held on replacing the monarchy with an Islamic Republic. With opposition suppressed and no real alternative offered, 98% voted yes.", src: "BBC News, 'Iran's Islamic Revolution', 2019" },
        { year: 2023, title: "Schoolgirl Poisoning Attacks Escalate", desc: "Systematic chemical attacks on girls' schools spread to over 25 provinces. Thousands of students hospitalized. Regime failed to arrest any perpetrators.", src: "Amnesty International, 'Iran: Investigate School Poisonings', Mar 2023" },
        { year: 1990, title: "Mass Drug Executions Continue", desc: "Regime continued executing dozens weekly under draconian drug laws. Most executed were from impoverished Baluch and Afghan communities with no access to legal counsel.", src: "Amnesty International, MDE 13/021/1990" }
    ],
    "3-2": [
        { year: 1980, title: "Cultural Revolution Launched", desc: "Khomeini launched the Cultural Revolution, closing all universities for three years to purge secular faculty, ban liberal arts, and Islamize all education.", src: "Human Rights Watch, 'Guardians of Thought', 1993" },
        { year: 2015, title: "Journalist Saba Azarpeik Arrested", desc: "Investigative journalist Saba Azarpeik arrested for covering workers' rights issues. Charged with propaganda against the state.", src: "CPJ, 'Iran Imprisons Record Number of Journalists', 2015" },
        { year: 2004, title: "Blogger Sina Motallebi Forced to Flee", desc: "One of Iran's first prominent bloggers, Sina Motallebi, forced to flee Iran after arrest and interrogation for his online writing.", src: "RSF, 'Iran: Cyber-Dissidents' Report', 2004" }
    ],
    "3-3": [
        { year: 1979, title: "Women Protest Against Mandatory Hijab", desc: "Thousands of women marched in Tehran against Khomeini's decree making hijab mandatory. The protest was attacked by Hezbollah thugs and the decree stood.", src: "IHRDC, 'Gender Repression in Iran', 2013" },
        { year: 2020, title: "COVID-19 Cover-Up in Iranian Prisons", desc: "Regime covered up COVID-19 outbreaks in overcrowded prisons, refusing to release political prisoners despite catastrophic infection rates.", src: "Amnesty International, 'Iran: Prisoners at Risk of COVID-19', 2020" },
        { year: 1992, title: "Ethnic Baluch Villagers Massacred", desc: "Security forces attacked Baluch villages in Sistan-Baluchestan, killing civilians and destroying homes in reprisal for alleged smuggling activities.", src: "Amnesty International, MDE 13/001/1992" }
    ],
    "3-4": [
        { year: 1980, title: "Leftist Organizations Targeted", desc: "Regime began systematic campaign against leftist organizations including Fadaiyan, Peykar, and Tudeh Party, arresting thousands of members and supporters.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2024, title: "Record Execution Rate in 2024", desc: "Iran on pace for record executions in 2024, with over 100 people executed in the first quarter alone, disproportionately targeting ethnic minorities.", src: "Iran Human Rights, Quarterly Execution Report, 2024" },
        { year: 1998, title: "Writer Mohammad Mokhtari Murdered", desc: "Poet and writer Mohammad Mokhtari disappeared and was found murdered — strangled by Intelligence Ministry agents as part of the Chain Murders.", src: "PEN International, 'Writers in Prison', 1999" }
    ],
    "3-5": [
        { year: 1979, title: "Revolutionary Guards Corps Formed", desc: "The Islamic Revolutionary Guard Corps (IRGC) officially established — becoming the regime's primary instrument of internal repression and external terrorism.", src: "IHRDC, 'History of the IRGC', 2008" },
        { year: 2019, title: "Nasrin Sotoudeh Sentenced to 38 Years", desc: "Human rights lawyer Nasrin Sotoudeh sentenced to 38 years in prison and 148 lashes for defending women who removed their headscarves.", src: "Amnesty International, 'Iran: Sentence Against Nasrin Sotoudeh', 2019", url: "https://www.amnesty.org/en/latest/news/2019/03/iran-shocking-sentence-of-38-years-and-148-lashes-for-womens-rights-defender-nasrin-sotoudeh/" },
        { year: 2001, title: "Student Activists Face Long Sentences", desc: "Student activists from the 1999 protests continued to receive lengthy prison sentences, with some held for years without charge or trial.", src: "Human Rights Watch, 'Iran: Student Activists Imprisoned', 2001" }
    ],
    "3-6": [
        { year: 1981, title: "Regime Bans National Front", desc: "The National Front, a secular democratic organization, banned and its leaders arrested. Regime eliminated all political alternatives to theocratic rule.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2015, title: "Three Sunni Prisoners Executed in Secret", desc: "Three Sunni Kurdish prisoners secretly executed in Rajai Shahr prison without their families being notified. Convicted in sham trials based on forced confessions.", src: "Kurdistan Human Rights Network, March 2015" },
        { year: 2009, title: "Human Rights Lawyer Mohammad Seifzadeh Sentenced", desc: "Human rights lawyer Mohammad Seifzadeh sentenced to 9 years in prison and barred from practicing law for refusing to stop defending political prisoners.", src: "Amnesty International, 'Iran: Lawyer Sentenced', 2009" }
    ],
    "3-7": [
        { year: 1979, title: "Ethnic Arabs Protest in Khuzestan", desc: "Ethnic Arab communities in Khuzestan demanded cultural rights and an end to discrimination. Regime responded with military force, killing dozens.", src: "Amnesty International, MDE 13/001/1992" },
        { year: 2020, title: "Prisoners Left to Die of COVID-19", desc: "Multiple political prisoners contracted COVID-19 in overcrowded prisons. Regime refused to grant medical furlough despite life-threatening conditions.", src: "Human Rights Watch, 'Iran: Protect Prisoners from COVID-19', 2020" },
        { year: 2014, title: "Film Director Mohammad Rasoulof Sentenced", desc: "Film director Mohammad Rasoulof sentenced to prison for 'propaganda against the state.' His films documented life under repression in Iran.", src: "PEN International, 'Iran: Film Director Sentenced', 2014" }
    ],
    "3-8": [
        { year: 1979, title: "International Women's Day — Hijab Protest", desc: "On International Women's Day, tens of thousands of Iranian women marched against mandatory hijab. Thugs attacked the marchers. The regime imposed compulsory veiling.", src: "IHRDC, 'Gender Repression in Iran', 2013" },
        { year: 2023, title: "Women Arrested for Defying Hijab Laws", desc: "Months after the Woman Life Freedom uprising, regime continued arresting women who appeared in public without mandatory hijab, imposing fines and prison terms.", src: "Amnesty International, 'Iran: Crackdown on Women', 2023" },
        { year: 2007, title: "Women's Day Gathering Attacked by Police", desc: "Police attacked a peaceful Women's Day gathering in Tehran, beating and arresting over 30 women's rights activists including Shadi Sadr and Mahboubeh Abbasgholizadeh.", src: "Human Rights Watch, 'Iran: Release Women's Rights Activists', 2007" }
    ],
    "3-9": [
        { year: 1982, title: "Baha'is Expelled from All Universities", desc: "All Baha'i students expelled from Iranian universities under regime order. Baha'is permanently banned from higher education, forcing creation of underground university (BIHE).", src: "Baha'i International Community, 'Closed Doors', 2005" },
        { year: 2016, title: "Execution of Juvenile Offender Hassan Afshar", desc: "Hassan Afshar executed for a crime allegedly committed when he was 17. Iran remained the world's top executioner of juvenile offenders.", src: "Iran Human Rights, March 2016" },
        { year: 1999, title: "Investigative Journalist Akbar Ganji Arrested", desc: "Investigative journalist Akbar Ganji arrested for reporting that linked senior regime officials to the Chain Murders of dissident writers.", src: "Boroumand Foundation, 'Akbar Ganji'" }
    ],
    "3-10": [
        { year: 1981, title: "Ethnic Arab Uprising in Khuzestan Crushed", desc: "Regime crushed Arab protests in Khuzestan with overwhelming military force, killing hundreds and arresting thousands. Villages razed to the ground.", src: "IHRDC, 'Crimes Against the Ahwazi Arabs', 2014" },
        { year: 2020, title: "Bloody November Detainees Remain Imprisoned", desc: "Hundreds arrested during the November 2019 protests remained in prison months later, many subjected to torture and facing charges carrying the death penalty.", src: "Amnesty International, 'Iran: Details of Bloody Crackdown', 2020" },
        { year: 2004, title: "Journalist Dariush Sajjadi Imprisoned", desc: "Journalist Dariush Sajjadi sentenced to prison for reporting that challenged the regime's narrative. Iran ranked among the top jailers of journalists worldwide.", src: "CPJ, 'Attacks on the Press 2004'" }
    ],
    "3-11": [
        { year: 1980, title: "Nowruz Celebrations Restricted", desc: "Regime attempted to suppress Nowruz (Persian New Year) celebrations as 'un-Islamic,' banning traditional festivities and Chaharshanbe Suri fire festival.", src: "Human Rights Watch, World Report 1981" },
        { year: 2019, title: "Flash Floods Kill Dozens, Regime Fails", desc: "Flash floods devastated Shiraz, killing at least 21 people. Regime's failure to maintain infrastructure and provide disaster relief exposed systemic corruption.", src: "Reuters, March 2019" },
        { year: 1998, title: "Writer Mohammad Jafar Pouyandeh Murdered", desc: "Translator and writer Mohammad Jafar Pouyandeh found murdered — strangled by Intelligence Ministry agents days after Mohammad Mokhtari's killing.", src: "PEN International, 'Iran: Chain Murders', 1999" }
    ],
    "3-12": [
        { year: 1982, title: "Mass Executions at Evin Continue", desc: "Revolutionary courts continued processing and executing political prisoners at Evin at a pace of dozens per week. Bodies buried in Khavaran cemetery.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2023, title: "Political Prisoners Denied Medical Treatment", desc: "Regime systematically denied medical care to political prisoners as a form of punishment, leading to deteriorating health and preventable deaths.", src: "Amnesty International, 'Iran: Denial of Medical Care', 2023" },
        { year: 2009, title: "Labor Activist Mansour Osanloo Re-Arrested", desc: "Bus workers' union leader Mansour Osanloo arrested again and returned to prison, continuing the regime's war against independent labor organizations.", src: "Amnesty International, MDE 13/063/2009" }
    ],
    "3-13": [
        { year: 1979, title: "Ethnic Turkmen Demand Cultural Rights", desc: "Turkmen communities in Gorgan and Gonbad-e Kavus organized councils demanding cultural and linguistic rights. Regime responded with military force.", src: "IHRDC, 'Crimes Against the Turkmen', 2014" },
        { year: 2024, title: "Executions Surge Under Raisi Government", desc: "The Raisi government oversaw a massive surge in executions, with Iran executing more people per capita than any other country.", src: "Iran Human Rights, Annual Report 2024" },
        { year: 2012, title: "Internet Shutdowns During Elections", desc: "Regime throttled and shut down internet access ahead of parliamentary elections, preventing citizens from communicating and organizing.", src: "Freedom House, 'Freedom on the Net', 2012" }
    ],
    "3-14": [
        { year: 1980, title: "Chaharshanbeh Suri Banned", desc: "Regime banned the ancient Zoroastrian fire festival of Chaharshanbe Suri, declaring it un-Islamic. Celebrations continued underground at risk of arrest.", src: "Human Rights Watch, World Report 1981" },
        { year: 2016, title: "Guardian Council Blocks Reformists Again", desc: "Guardian Council disqualified the vast majority of reformist candidates from Assembly of Experts and parliamentary elections, maintaining hardliner control.", src: "Human Rights Watch, 'Iran: Elections Without Real Choice', 2016" },
        { year: 2007, title: "Haleh Esfandiari Imprisoned at Evin", desc: "Iranian-American scholar Haleh Esfandiari detained in Evin Prison for four months on espionage charges. Part of a campaign targeting dual nationals.", src: "Human Rights Watch, 'Iran: Free Haleh Esfandiari', 2007" }
    ],
    "3-15": [
        { year: 1979, title: "Kurdish Civilians Killed in Sanandaj", desc: "Regime forces opened fire on Kurdish protesters in Sanandaj, killing and wounding dozens. The beginning of a decades-long military campaign against Kurds.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2020, title: "PS752 Families Threatened into Silence", desc: "Families of Flight PS752 victims reported threats and intimidation from regime intelligence agents pressuring them to stop demanding accountability.", src: "Association of Families of PS752 Victims, 2020" },
        { year: 2005, title: "Ethnic Arab Protests in Ahvaz Massacred", desc: "Security forces massacred protesters in Ahvaz who rallied against a leaked government plan to relocate Arabs from Khuzestan. Dozens killed, hundreds arrested.", src: "Human Rights Watch, 'Iran: Security Forces Kill Protesters', Apr 2005" }
    ],
    "3-16": [
        { year: 1988, title: "Chemical Attack on Halabja by Saddam — Regime Exploits It", desc: "While Saddam Hussein's forces chemically attacked Halabja killing 5,000 Kurds, Iran exploited the tragedy for propaganda while simultaneously persecuting its own Kurdish population.", src: "Human Rights Watch, 'Genocide in Iraq', 1993" },
        { year: 2022, title: "Execution of Political Prisoners Accelerates", desc: "Multiple political prisoners executed in a single week, with regime courts processing death sentences at an accelerating rate.", src: "Iran Human Rights, March 2022" },
        { year: 2002, title: "Hashem Aghajari Sentenced to Death", desc: "University professor Hashem Aghajari sentenced to death for a speech questioning clerical authority. Student protests forced a retrial.", src: "Human Rights Watch, 'Iran: Death Sentence for Dissident', 2002" }
    ],
    "3-17": [
        { year: 1979, title: "Regime Seizes Private Property", desc: "Revolutionary foundations (bonyads) seized billions in private property, businesses, and estates. The stolen wealth funded regime institutions and IRGC enterprises.", src: "IHRDC, 'Witness Statement Archive'" },
        { year: 2023, title: "Imprisoned Activists Report Sexual Assault", desc: "Multiple detained Woman Life Freedom activists reported sexual assault and rape during interrogation. Regime used sexual violence as a systematic tool of repression.", src: "Amnesty International, 'Iran: Sexual Violence Against Detained Protesters', 2023" },
        { year: 1995, title: "Pastor Tatevos Mikaelian Assassinated", desc: "Armenian Christian pastor Tatevos Mikaelian, head of the Council of Protestant Ministers, assassinated by regime agents — the third evangelical pastor killed since 1994.", src: "Article 18, 'Persecution of Christians in Iran', 2024" }
    ],
    "3-18": [
        { year: 1980, title: "Universities Attacked by Hezbollah Thugs", desc: "Organized gangs of Hezbollah (regime loyalists) attacked university campuses, beating students and faculty. The attacks preceded the Cultural Revolution closures.", src: "Human Rights Watch, 'Guardians of Thought', 1993" },
        { year: 2019, title: "Flood Victims Denied Aid", desc: "Regime diverted flood relief funds and blocked international aid from reaching affected areas. IRGC-controlled companies profited from reconstruction contracts.", src: "Human Rights Watch, 'Iran: Floods Expose Government Failures', 2019" },
        { year: 2010, title: "Kurdish Activist Farzad Kamangar Executed", desc: "Kurdish teacher and activist Farzad Kamangar executed along with four other political prisoners, despite international protests and evidence of torture-induced confessions.", src: "Amnesty International, 'Iran: Execution of Five Political Prisoners', May 2010" }
    ],
    "3-19": [
        { year: 1982, title: "Political Prisoners Forced into Solitary", desc: "Hundreds of political prisoners held in prolonged solitary confinement as punishment for refusing to appear on state television to make false confessions.", src: "Amnesty International, Annual Report 1982" },
        { year: 2018, title: "Sufi Dervish Community Targeted", desc: "Regime crackdown on Gonabadi Sufi dervishes intensified, with over 300 arrested, several killed, and their prayer houses demolished.", src: "Human Rights Watch, 'Iran: Crackdown on Dervishes', 2018" },
        { year: 2014, title: "Two Juvenile Offenders Executed", desc: "Iran executed two individuals for crimes committed as minors, violating international law. Iran remained the world's top executioner of juvenile offenders.", src: "Amnesty International, 'Iran: Juvenile Executions', 2014" }
    ],
    "3-20": [
        { year: 1979, title: "Nowruz Under the New Regime", desc: "The first Nowruz under Khomeini's rule. The regime attempted to replace Persian cultural traditions with Islamic observances, suppressing centuries-old customs.", src: "Human Rights Watch, World Report 1980" },
        { year: 2020, title: "Nowruz Prisoners Denied Family Visits", desc: "Political prisoners denied family visits during Nowruz holidays, a deliberate cruelty compounding their isolation and punishing their families.", src: "HRANA, March 2020" },
        { year: 1997, title: "Dissident's Home Raided", desc: "Homes of prominent dissidents raided by intelligence agents searching for evidence of contact with foreign media or human rights organizations.", src: "Amnesty International, Annual Report 1997" }
    ],
    "3-21": [
        { year: 1980, title: "Nowruz Celebrations Attacked", desc: "Revolutionary guards attacked Nowruz celebrations in multiple cities, declaring the Persian New Year celebrations a pagan ritual incompatible with Islam.", src: "IHRDC, 'Witness Statement Archive'" },
        { year: 2022, title: "Food Price Protests Met with Force", desc: "Citizens protesting skyrocketing food prices due to regime corruption and mismanagement were met with tear gas, rubber bullets, and mass arrests.", src: "Amnesty International, 'Iran: End Crackdown on Protesters', 2022" },
        { year: 2011, title: "Detained Filmmaker Jafar Panahi Wins Award", desc: "While under house arrest and banned from filmmaking, Jafar Panahi's secretly made film won awards at international festivals, highlighting Iran's cultural repression.", src: "BBC News, 'Iran Director Panahi Wins Prize', 2011" }
    ],
    "3-22": [
        { year: 1982, title: "Operation Beit ol-Moqaddas Begins", desc: "Regime launched a major military offensive, using human wave attacks including teenage basij volunteers as mine-clearers. Thousands of children killed.", src: "IHRDC, 'Basij and Child Soldiers', 2014" },
        { year: 2016, title: "Journalist Issa Saharkhiz Re-Imprisoned", desc: "Veteran journalist Issa Saharkhiz, briefly freed in 2015, re-arrested and returned to prison for continuing to speak out against censorship.", src: "CPJ, 'Iran Journalist Issa Saharkhiz', 2016" },
        { year: 2009, title: "Pre-Election Crackdown on Activists", desc: "In the months before the disputed June 2009 election, regime arrested dozens of reform activists, journalists, and student leaders to prevent organized opposition.", src: "Human Rights Watch, World Report 2010" }
    ],
    "3-23": [
        { year: 1980, title: "All Opposition Parties Banned", desc: "Regime systematically banned all political parties, labor unions, and civil society organizations that did not pledge absolute loyalty to the Supreme Leader.", src: "Amnesty International, Annual Report 1981" },
        { year: 2023, title: "Death Row Political Prisoners Denied Lawyers", desc: "Political prisoners facing execution were denied access to lawyers of their choosing, forced to accept regime-appointed attorneys who offered no real defense.", src: "Iran Human Rights, March 2023" },
        { year: 2006, title: "Academic Ramin Jahanbegloo Arrested", desc: "Prominent philosopher and academic Ramin Jahanbegloo arrested at Tehran airport on spurious espionage charges. Held in solitary confinement for four months.", src: "PEN International, 'Iran: Free Ramin Jahanbegloo', 2006" }
    ],
    "3-24": [
        { year: 1979, title: "Referendum on Islamic Republic", desc: "National referendum with only 'yes' or 'no' choice on Islamic Republic. No other options offered, opposition voices silenced, and dissent already criminalized.", src: "Reuters, April 1979" },
        { year: 2015, title: "Atena Daemi Sentenced for Human Rights Work", desc: "Human rights activist Atena Daemi sentenced to 14 years in prison for distributing anti-death penalty leaflets and protesting executions.", src: "Amnesty International, 'Iran: Free Atena Daemi', 2015" },
        { year: 1993, title: "UN Special Rapporteur Reports Systematic Torture", desc: "UN Special Rapporteur documented systematic torture in Iranian prisons including flogging, suspension, electric shocks, and mock executions.", src: "UN Commission on Human Rights, Report on Iran, 1993" }
    ],
    "3-25": [
        { year: 1981, title: "Revolutionary Courts Expand Death Sentences", desc: "Revolutionary courts expanded the scope of offenses carrying the death penalty to include 'corruption on earth' and 'enmity against God' — vague charges applied to any dissent.", src: "Amnesty International, Annual Report 1982" },
        { year: 2019, title: "Flood Devastation Reveals Infrastructure Neglect", desc: "Major floods across 25 provinces killed dozens and displaced hundreds of thousands. Decades of IRGC corruption left vital infrastructure in ruin.", src: "Human Rights Watch, 'Iran: Floods Expose Government Failures', 2019" },
        { year: 2012, title: "Imprisoned Lawyer Nasrin Sotoudeh Wins Major Prize", desc: "While imprisoned in Evin, Nasrin Sotoudeh awarded the European Parliament's Sakharov Prize for her defense of political prisoners and women's rights.", src: "European Parliament, October 2012" }
    ],
    "3-26": [
        { year: 1982, title: "Kurdish Peshmerga Villages Destroyed", desc: "Regime military destroyed over a dozen Kurdish villages suspected of harboring peshmerga fighters. Civilian population displaced at gunpoint.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2020, title: "Political Prisoner Behnam Mahjoubi Dies", desc: "Gonabadi dervish Behnam Mahjoubi died in state custody after being denied medical treatment for epilepsy. He had been imprisoned since 2018.", src: "Iran Human Rights, 'Behnam Mahjoubi', 2021" },
        { year: 2005, title: "Student Activist Ahmad Batebi Re-Imprisoned", desc: "Iconic student protester Ahmad Batebi returned to prison after temporary medical leave, despite evidence of severe torture-related injuries.", src: "Human Rights Watch, 'Iran: Free Ahmad Batebi', 2005" }
    ],
    "3-27": [
        { year: 1980, title: "Baha'i Cemeteries Desecrated", desc: "Regime-organized mobs desecrated Baha'i cemeteries across Iran, destroying graves and tombstones. The most sacred Baha'i site, the House of the Bab in Shiraz, was demolished.", src: "Baha'i International Community, 'The Baha'i Question', 2016" },
        { year: 2023, title: "Iranian-Swedish National Habib Chaab Executed", desc: "Habib Chaab, a Swedish national lured to Turkey and kidnapped to Iran, was executed on terrorism charges after a grossly unfair trial.", src: "Amnesty International, 'Iran: Execution of Habib Chaab', 2023" },
        { year: 2008, title: "Esha Momeni Arrested for Documentary", desc: "Student filmmaker Esha Momeni arrested for making a documentary about the women's rights movement. Charged with propaganda against the state.", src: "CPJ, 'Iran: Student Filmmaker Detained', 2008" }
    ],
    "3-28": [
        { year: 1981, title: "Regime Consolidates Media Control", desc: "State broadcasting monopoly IRIB established total control over radio and television. All independent broadcasting criminalized.", src: "RSF, 'Enemies of the Internet', 2012" },
        { year: 2018, title: "Environmentalists Charged with Espionage", desc: "Eight Persian Wildlife Heritage Foundation members charged with espionage for conducting conservation research. Maximum penalty: death.", src: "Human Rights Watch, 'Iran: Environmentalists Face Sham Trial', 2018" },
        { year: 2013, title: "Film Director Mohammad Rasoulof Banned", desc: "Acclaimed film director Mohammad Rasoulof banned from making films and sentenced to prison for depicting Iranian society truthfully.", src: "PEN International, 'Iran: Mohammad Rasoulof', 2013" }
    ],
    "3-29": [
        { year: 1982, title: "Forced Prison 'Confessions' Broadcast", desc: "State television broadcast forced confessions by political prisoners under severe duress, a practice of psychological warfare against the population.", src: "Human Rights Watch, 'Like the Dead in Their Coffins', 2004" },
        { year: 2020, title: "Navid Afkari Arrested", desc: "Champion wrestler Navid Afkari arrested for participating in 2018 protests in Shiraz. Tortured into a forced confession. He would be executed in September.", src: "Amnesty International, 'Iran: Halt Execution of Navid Afkari', 2020" },
        { year: 2000, title: "Reformist Publisher Saeed Hajjarian Shot", desc: "Reformist strategist and publisher Saeed Hajjarian shot in an assassination attempt outside Tehran city hall. Left permanently disabled. Assailants linked to intelligence services.", src: "Reuters, March 2000" }
    ],
    "3-30": [
        { year: 1979, title: "Former Prime Minister Hoveyda Executed", desc: "Former Prime Minister Amir-Abbas Hoveyda executed after a show trial by Khalkhali's revolutionary court. The proceedings lasted hours with a predetermined verdict.", src: "Amnesty International, Annual Report 1980" },
        { year: 2015, title: "Political Prisoner Goes on Hunger Strike", desc: "Multiple political prisoners launched hunger strikes to protest inhumane conditions, medical neglect, and lack of due process in Iran's prisons.", src: "HRANA, March 2015" },
        { year: 1994, title: "Pastor Mehdi Dibaj Assassinated", desc: "Christian convert and pastor Mehdi Dibaj, released from death row just months earlier, found murdered. The second pastor killed by regime agents within months.", src: "Article 18, '30 Years Since Murders of Iranian Pastors', 2024" }
    ],
    "3-31": [
        { year: 1981, title: "Universities Remain Closed", desc: "Iranian universities remained closed under the Cultural Revolution. Thousands of students, faculty, and staff purged for political or religious beliefs.", src: "Human Rights Watch, 'Guardians of Thought', 1993" },
        { year: 2022, title: "Kurdish Political Prisoner Executed", desc: "Kurdish political prisoner executed after years on death row. His conviction was based entirely on a confession extracted through severe torture.", src: "Kurdistan Human Rights Network, 2022" },
        { year: 2001, title: "Investigative Journalists Arrested", desc: "Multiple journalists arrested for investigating corruption by IRGC-linked foundations and companies. Charged with espionage and acting against national security.", src: "CPJ, 'Attacks on the Press 2001'" }
    ],

    // ===================== APRIL =====================

    "4-1": [
        { year: 1979, title: "Islamic Republic Declared", desc: "Following a sham referendum, Khomeini declared the establishment of the Islamic Republic of Iran — a theocratic dictatorship masquerading as a republic.", src: "BBC News, 'Iran's Islamic Revolution', 2019" },
        { year: 2023, title: "Executions Accelerate Under New Judiciary Chief", desc: "New judiciary chief Gholamhossein Mohseni-Ejei oversaw an acceleration of executions, with over 200 people executed in the first quarter of 2023.", src: "Iran Human Rights, Quarterly Report, 2023" },
        { year: 1998, title: "Dissident Pirouz Davani Murdered", desc: "Another dissident intellectual found dead under suspicious circumstances during the Chain Murders campaign. Intelligence Ministry agents systematically eliminated critics.", src: "IHRDC, 'No One is Safe', 2009" }
    ],
    "4-2": [
        { year: 1982, title: "Mass Arrests in Kurdistan", desc: "Thousands arrested in Kurdish regions in coordinated military and intelligence operations targeting anyone suspected of sympathizing with Kurdish parties.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2018, title: "Dervish Women Sentenced to Long Terms", desc: "Female Gonabadi Sufi dervishes sentenced to years in prison for participating in protests against the destruction of their prayer houses.", src: "Human Rights Watch, 'Iran: Dervish Women Sentenced', 2018" },
        { year: 2005, title: "Ahwazi Arabs Protest Ethnic Cleansing Plan", desc: "Ethnic Arab communities in Khuzestan protested leaked government plans for demographic engineering. Security forces responded with lethal force, killing dozens.", src: "Human Rights Watch, 'Iran: Security Forces Kill Arab Protesters', 2005" }
    ],
    "4-3": [
        { year: 1979, title: "Khomeini Orders Crackdown on Dissent", desc: "Khomeini declared that opposition to the Islamic Republic was opposition to God, providing religious justification for executing anyone who disagreed.", src: "Amnesty International, Annual Report 1980" },
        { year: 2015, title: "Political Prisoners on Hunger Strike at Evin", desc: "Several political prisoners in Ward 350 of Evin Prison launched hunger strikes to protest inhumane conditions and denial of medical care.", src: "HRANA, April 2015" },
        { year: 1993, title: "Dissident Assassinated in Pakistan", desc: "Regime agents assassinated Iranian dissidents abroad, extending their campaign of terror beyond Europe to Pakistan, Turkey, and Iraq.", src: "IHRDC, 'Condemned by Law', 2008" }
    ],
    "4-4": [
        { year: 1980, title: "Universities Attacked During Cultural Revolution", desc: "Islamic militants stormed Tehran University and other campuses, beating students and professors. The Cultural Revolution would close all universities for three years.", src: "Human Rights Watch, 'Guardians of Thought', 1993" },
        { year: 2022, title: "Teachers Arrested for Protesting", desc: "Dozens of teachers arrested across Iran for participating in nationwide protests demanding higher wages and the release of imprisoned union leaders.", src: "Education International, 'Iran: Free Imprisoned Teachers', 2022" },
        { year: 2010, title: "Kurdish Prisoners Executed After Sham Trials", desc: "Five Kurdish political prisoners executed despite international outcry. All had been convicted based on forced confessions obtained through torture.", src: "Amnesty International, 'Iran: Five Political Prisoners Executed', 2010" }
    ],
    "4-5": [
        { year: 1980, title: "Failed US Hostage Rescue — Regime Emboldened", desc: "The failed US hostage rescue operation (Operation Eagle Claw) emboldened the regime, which paraded wreckage and dead American soldiers on state television.", src: "Reuters, April 1980" },
        { year: 2019, title: "Ismail Bakhshi Tortured for Labor Activism", desc: "Sugar cane worker and labor activist Ismail Bakhshi publicly described severe torture he endured in detention, including beatings and sexual abuse.", src: "Amnesty International, 'Iran: Worker Activist Tortured', 2019" },
        { year: 2000, title: "Saeed Emami 'Suicide' in Prison", desc: "Chain Murders suspect Saeed Emami allegedly committed suicide in prison by drinking hair remover — widely believed to have been murdered to protect senior officials.", src: "PBS Frontline/Tehran Bureau, 2011" }
    ],
    "4-6": [
        { year: 1981, title: "Student Union Leaders Imprisoned", desc: "Leaders of independent student unions arrested across universities. Many would be executed during the 1981 crackdowns or the 1988 prison massacre.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2020, title: "Political Prisoner Contracts COVID-19 in Evin", desc: "Multiple political prisoners contracted COVID-19 due to overcrowded conditions. Regime refused requests for temporary release despite medical emergencies.", src: "Amnesty International, 'Iran: Prisoners at Risk', 2020" },
        { year: 2014, title: "Juvenile Offender Executed Despite Appeals", desc: "Iran executed another juvenile offender despite ratifying the Convention on the Rights of the Child. Iran remained the world's leading executioner of minors.", src: "Amnesty International, 'Iran: Halt Juvenile Executions', 2014" }
    ],
    "4-7": [
        { year: 1980, title: "Diplomatic Relations with US Severed", desc: "The regime severed diplomatic relations with the United States while continuing to hold 52 American hostages — an act of state terrorism.", src: "Reuters, April 1980" },
        { year: 2016, title: "Labor Day Gathering Preemptively Banned", desc: "Regime preemptively arrested labor activists ahead of May Day to prevent any organized gatherings or demonstrations.", src: "Human Rights Watch, World Report 2017" },
        { year: 2003, title: "Canadian-Iranian Zahra Kazemi Arrested", desc: "Photojournalist Zahra Kazemi arrested while photographing families of prisoners outside Evin. She would be beaten to death in custody within weeks.", src: "RSF, 'Zahra Kazemi', 2003" }
    ],
    "4-8": [
        { year: 1982, title: "Prisoners Denied Family Visits", desc: "Political prisoners denied all family visits as collective punishment. Families who inquired about detained relatives were themselves threatened.", src: "Amnesty International, Annual Report 1982" },
        { year: 2023, title: "Baluch Protesters Executed", desc: "Multiple Baluch men executed in connection with the September 2022 protests in Zahedan, where security forces had massacred worshippers at a mosque.", src: "Iran Human Rights, April 2023" },
        { year: 2009, title: "Journalist Maryam Malek Arrested", desc: "Female journalist Maryam Malek arrested for reporting on women's rights issues. Charged with acting against national security.", src: "CPJ, 'Attacks on the Press 2009'" }
    ],
    "4-9": [
        { year: 1980, title: "Baha'i Properties Confiscated", desc: "Regime confiscated all Baha'i community properties including schools, clinics, and religious centers. Baha'is dismissed from government employment.", src: "Baha'i International Community, 'The Baha'i Question', 2016" },
        { year: 2021, title: "Protester Shot Dead at Water Protest", desc: "Security forces shot and killed a protester during water shortage demonstrations in Khuzestan province. Climate neglect combined with regime corruption devastated the region.", src: "Amnesty International, 'Iran: Stop Killings of Protesters', Jul 2021" },
        { year: 2013, title: "Ethnic Ahwazi Arabs Executed", desc: "Five Ahwazi Arab men executed on vague national security charges after trials that relied entirely on confessions extracted through torture.", src: "Amnesty International, 'Iran: Execution of Ahwazi Arabs', 2013" }
    ],
    "4-10": [
        { year: 1979, title: "Revolutionary Courts Expand Executions", desc: "Revolutionary courts expanded operations beyond Tehran, establishing tribunals in provincial capitals that executed dozens weekly.", src: "Amnesty International, Annual Report 1980" },
        { year: 2017, title: "Political Prisoner Arash Sadeghi on Hunger Strike", desc: "Political prisoner Arash Sadeghi, whose wife Golrokh Iraee was also imprisoned, conducted a 71-day hunger strike protesting their unjust imprisonment.", src: "Amnesty International, 'Iran: Political Prisoner's Health Deteriorating', 2017" },
        { year: 2006, title: "Student Newspaper Editors Arrested", desc: "Editors of university student newspapers arrested for publishing articles critical of government policies. Student press completely suppressed.", src: "CPJ, 'Attacks on the Press 2006'" }
    ],
    "4-11": [
        { year: 1980, title: "Failed Hostage Rescue at Desert One", desc: "The aborted US military rescue of the embassy hostages ended in disaster at Desert One. Iran paraded dead American soldiers — an act of barbarism.", src: "Reuters, April 25, 1980" },
        { year: 2022, title: "Filmmaker Mohammad Rasoulof Sentenced Again", desc: "Award-winning filmmaker Mohammad Rasoulof sentenced to additional prison time for his latest film. He would eventually flee Iran in 2024.", src: "PEN International, 'Iran: Filmmaker Sentenced', 2022" },
        { year: 1996, title: "Pastor Mohammad Bagher Yusefi Murdered", desc: "Converted Christian pastor Mohammad Bagher Yusefi found hanged in a forest near his home — the fourth evangelical pastor murdered by regime agents since 1994.", src: "Article 18, '30 Years Since Murders of Iranian Pastors', 2024" }
    ],
    "4-12": [
        { year: 1982, title: "Show Trials of Political Prisoners", desc: "Revolutionary courts held show trials of opposition figures, broadcasting forced confessions. Defendants had no access to lawyers and verdicts were predetermined.", src: "Amnesty International, Annual Report 1983" },
        { year: 2018, title: "Workers' Protest at Haft Tappeh Sugar Mill", desc: "Workers at Haft Tappeh sugar cane mill began strikes protesting months of unpaid wages. Leaders were arrested and tortured.", src: "Amnesty International, 'Iran: Release Haft Tappeh Workers', 2018" },
        { year: 2008, title: "Blogger Omidreza Mirsayafi Dies in Evin", desc: "Blogger Omidreza Mirsayafi died in Evin Prison under suspicious circumstances. Authorities claimed suicide; evidence pointed to medical neglect.", src: "RSF, 'Iran: Blogger Dies in Evin Prison', 2009" }
    ],
    "4-13": [
        { year: 1981, title: "Regime Purges Civil Service", desc: "Thousands of government employees dismissed for political or religious beliefs. Baha'is, leftists, and liberals expelled from all public positions.", src: "Amnesty International, Annual Report 1982" },
        { year: 2020, title: "Prisoner of Conscience Nahid Taghavi Held", desc: "German-Iranian Nahid Taghavi arrested during a visit to Iran and imprisoned for supporting women's rights. Held for years despite international protests.", src: "Amnesty International, 'Iran: Release Nahid Taghavi', 2020" },
        { year: 1991, title: "Kurdish Refugees Forcibly Returned", desc: "Kurdish refugees who had fled to Iraq during the anfal campaign were forcibly returned to Iran, where many faced arrest, torture, and execution.", src: "IHRDC, 'Crimes Against the Kurds', 2011" }
    ],
    "4-14": [
        { year: 1980, title: "Ethnic Minorities Targeted Systematically", desc: "Regime launched coordinated campaigns against Kurds, Baluch, Arabs, and Turkmen minorities, criminalizing demands for cultural and linguistic rights.", src: "IHRDC, 'Witness Statement Archive'" },
        { year: 2015, title: "Over 700 Executed in One Year", desc: "Iran executed over 700 people in the first half of 2015 alone under Rouhani's presidency — belying his image as a moderate.", src: "Amnesty International, 'Iran's Staggering Execution Spree', 2015" },
        { year: 2003, title: "Student Protests Commemorate 1999 Uprising", desc: "Students attempted to commemorate the July 1999 dormitory raids. Security forces preemptively arrested organizers and sealed university campuses.", src: "Human Rights Watch, 'Iran: Student Protests', 2003" }
    ],
    "4-15": [
        { year: 1982, title: "Kurdish Political Prisoners Tortured", desc: "Kurdish political prisoners subjected to systematic torture at intelligence facilities. Methods included suspension, electric shocks, and mock executions.", src: "Amnesty International, Annual Report 1983" },
        { year: 2023, title: "Mass Arrests of Women Without Hijab", desc: "Regime intensified enforcement of mandatory hijab laws using surveillance cameras and facial recognition to identify and arrest women.", src: "Amnesty International, 'Iran: Crackdown on Women', 2023" },
        { year: 2011, title: "Arab Spring Protests Crushed in Iran", desc: "Any attempt to organize protests inspired by the Arab Spring was met with massive security deployments, preemptive arrests, and violence.", src: "Human Rights Watch, 'Iran: Free Detained Protesters', 2011" }
    ],
    "4-16": [
        { year: 1979, title: "Revolutionary Tribunals Spread Nationwide", desc: "Revolutionary courts established in every major city, processing and executing political prisoners at industrial scale. No appeals, no defense, no mercy.", src: "Amnesty International, 'Iran: Human Rights Violations', 1980" },
        { year: 2018, title: "Environmental Scientist's Death Covered Up", desc: "Investigation into the death of Kavous Seyed-Emami was blocked by authorities. His widow Maryam Mombeini was banned from leaving the country.", src: "Human Rights Watch, 'Iran: Cover-Up of Scientist's Death', 2018" },
        { year: 1999, title: "Dissident Writer Majid Sharif Found Dead", desc: "Writer Majid Sharif found dead — another victim of the Chain Murders, the regime's campaign of assassinating intellectuals and dissidents.", src: "IHRDC, 'No One is Safe', 2009" }
    ],
    "4-17": [
        { year: 1980, title: "Baha'i Schools and Businesses Seized", desc: "Regime seized all Baha'i-owned schools and businesses. Baha'i children forced into Islamic schools; Baha'i business owners left destitute.", src: "Baha'i International Community, 'The Baha'i Question', 2016" },
        { year: 2019, title: "Flood Victims Protest Regime Neglect", desc: "Flood-affected communities protested regime's failure to provide relief. IRGC spent billions funding foreign militias while Iranians suffered.", src: "Reuters, April 2019" },
        { year: 2013, title: "Election Candidates Mass-Disqualified", desc: "Guardian Council disqualified over 600 presidential candidates, including all women and reformists. Only pre-approved loyalists permitted to run.", src: "Human Rights Watch, 'Iran: Flawed Presidential Election', 2013" }
    ],
    "4-18": [
        { year: 1983, title: "US Embassy Bombing in Beirut", desc: "A truck bomb destroyed the US Embassy in Beirut, killing 63 people. The attack was carried out by Hezbollah with Iranian intelligence support and funding.", src: "FBI, 'Terror in Beirut: The 1983 US Embassy Bombing'", deaths: 63 },
        { year: 2022, title: "Bread Price Protests Erupt", desc: "Protests erupted across multiple provinces over a sudden tripling of bread prices. Security forces responded with tear gas and live ammunition.", src: "Amnesty International, 'Iran: End Violence Against Protesters', 2022" },
        { year: 1997, title: "Mykonos Verdict Leads to Diplomatic Crisis", desc: "Berlin court's ruling that senior Iranian leaders ordered the Mykonos restaurant assassinations caused EU countries to recall ambassadors from Tehran.", src: "Reuters, April 1997" }
    ],
    "4-19": [
        { year: 1982, title: "Fadaiyan Members Executed", desc: "Members of the Organization of Iranian People's Fadaiyan executed in Evin and Gohardasht prisons. Many had been held without trial for over a year.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2020, title: "Internet Throttled Nationwide", desc: "Regime maintained internet throttling and VPN blocks to prevent citizens from accessing independent news and organizing protests.", src: "Freedom House, 'Freedom on the Net', 2020" },
        { year: 2014, title: "Kurdish Journalist Sentenced to Death", desc: "Kurdish journalist sentenced to death on national security charges. His reporting on abuses in Kurdish regions was deemed espionage.", src: "RSF, 'Iran: Kurdish Journalist on Death Row', 2014" }
    ],
    "4-20": [
        { year: 1980, title: "Turkmen Autonomy Crushed", desc: "Regime military forces completed the destruction of Turkmen autonomous councils, arresting and executing community leaders who demanded cultural rights.", src: "IHRDC, 'Crimes Against the Turkmen', 2014" },
        { year: 2023, title: "Schoolgirl Poisoning Victims Denied Justice", desc: "Despite thousands of schoolgirls poisoned in chemical attacks, regime refused to conduct meaningful investigations or hold anyone accountable.", src: "Amnesty International, 'Iran: Investigate Poisonings', 2023" },
        { year: 2007, title: "Women's Rights Campaigners Imprisoned", desc: "Members of the One Million Signatures Campaign for gender equality sentenced to prison for 'acting against national security.'", src: "Human Rights Watch, 'Iran: Free Women Activists', 2007" }
    ],
    "4-21": [
        { year: 1981, title: "Mojahedin-Regime Tensions Escalate", desc: "Tensions between the Mojahedin-e Khalq and Khomeini's regime escalated as the regime targeted all opposition forces for elimination.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2016, title: "Poet and Writer Hila Sedighi Sentenced", desc: "Poet Hila Sedighi sentenced to prison for her writings deemed insulting to the regime. She was forced to flee Iran.", src: "PEN International, 'Iran: Poet Sentenced', 2016" },
        { year: 2009, title: "Workers' Day Activists Preemptively Arrested", desc: "Labor activists arrested weeks before May Day to prevent organized demonstrations for workers' rights.", src: "Amnesty International, MDE 13/041/2009" }
    ],
    "4-22": [
        { year: 1979, title: "Revolutionary Guard Establishes Intelligence Unit", desc: "IRGC established its intelligence division, which would become one of the most feared apparatus of state repression, responsible for torture, assassinations, and surveillance.", src: "IHRDC, 'History of the IRGC', 2008" },
        { year: 2019, title: "Flash Floods Kill More Civilians", desc: "Another wave of flash floods killed additional civilians across Iran. Decades of environmental destruction by regime-linked industries contributed to the disasters.", src: "Reuters, April 2019" },
        { year: 2012, title: "Human Rights Lawyer Mohammad Ali Dadkhah Sentenced", desc: "Prominent human rights lawyer sentenced to 9 years in prison and banned from practicing law for defending political prisoners and religious minorities.", src: "Amnesty International, 'Iran: Lawyer Sentenced', 2012" }
    ],
    "4-23": [
        { year: 1980, title: "Independent Trade Unions Destroyed", desc: "All remaining independent trade unions dissolved and replaced with regime-controlled Islamic labor councils that served the state, not workers.", src: "Human Rights Watch, 'Workers' Rights in Iran', 2008" },
        { year: 2023, title: "Regime Deploys AI Surveillance for Hijab", desc: "Regime deployed artificial intelligence and facial recognition cameras in public spaces to identify and punish women not wearing mandatory hijab.", src: "Amnesty International, 'Iran: AI Surveillance of Women', 2023" },
        { year: 2005, title: "Ethnic Arab Protesters Killed in Ahvaz", desc: "Security forces killed multiple protesters in Ahvaz during continued demonstrations against discrimination and forced displacement of Arab communities.", src: "Human Rights Watch, 'Iran: End Repression of Ahwazi Arabs', 2005" }
    ],
    "4-24": [
        { year: 1982, title: "Thousands Detained in Overcrowded Prisons", desc: "Iran's prisons held tens of thousands of political prisoners in conditions designed to break their spirit. Overcrowding, disease, and brutality were routine.", src: "Amnesty International, Annual Report 1983" },
        { year: 2018, title: "Workers at National Steel Group Strike", desc: "Steelworkers in Ahvaz launched strikes and protests over months of unpaid wages. Regime responded with arrests and threats.", src: "Amnesty International, 'Iran: Release Detained Steel Workers', 2018" },
        { year: 2010, title: "Kurdish Activist Shirin Alam-Houli Executed", desc: "Kurdish activist Shirin Alam-Houli executed despite serious concerns about torture and an unfair trial. Amnesty called it a mockery of justice.", src: "Amnesty International, 'Iran: Execution of Kurdish Woman', 2010" }
    ],
    "4-25": [
        { year: 1981, title: "New Islamic Penal Code Enacted", desc: "Islamic Penal Code enacted, codifying stoning, amputation, flogging, and execution for offenses including adultery, homosexuality, and apostasy.", src: "Amnesty International, 'Iran: Violations of Human Rights', 1987" },
        { year: 2020, title: "Imprisoned Activist Sepideh Gholian Tortured", desc: "Labor activist Sepideh Gholian reported severe torture and sexual abuse in prison for supporting striking Haft Tappeh workers.", src: "Amnesty International, 'Iran: Imprisoned Activist Tortured', 2020" },
        { year: 2004, title: "Atefeh Rajabi Convicted — A Child Victim", desc: "16-year-old Atefeh Rajabi Sahaaleh convicted by Judge Haji Rezaee in a proceeding lasting minutes. She would be publicly hanged in August for being a victim of sexual abuse.", src: "Amnesty International, 'Iran: The Last Executioner of Children', 2007" }
    ],
    "4-26": [
        { year: 1980, title: "Khuzestan Arabs Massacred", desc: "Regime forces opened fire on Arab protesters in Mohammareh (Khorramshahr), killing dozens. The massacre was part of the systematic repression of ethnic minorities.", src: "IHRDC, 'Crimes Against the Ahwazi Arabs', 2014" },
        { year: 2015, title: "Afghan Refugees Abused and Deported", desc: "Afghan refugees in Iran subjected to systematic abuse, forced labor, and mass deportations. Regime used Afghan youth as cannon fodder in Syria.", src: "Human Rights Watch, 'Iran: Afghan Refugees and Migrants Face Abuse', 2013" },
        { year: 2011, title: "Mourning Ceremonies for Killed Protesters Attacked", desc: "Security forces attacked mourning ceremonies held by families of those killed during post-election protests, arresting mourners.", src: "Amnesty International, 'Iran: Mourning Families Attacked', 2011" }
    ],
    "4-27": [
        { year: 1979, title: "First Political Execution Under New Regime", desc: "The pace of executions by revolutionary tribunals accelerated, with dozens executed daily across the country on charges ranging from 'corruption' to 'war against God.'", src: "Amnesty International, Annual Report 1980" },
        { year: 2022, title: "Teacher Protests Continue Despite Arrests", desc: "Iranian teachers continued nationwide protests despite mass arrests, demanding release of imprisoned colleagues and adequate funding for education.", src: "Education International, 'Iran: Teachers Under Attack', 2022" },
        { year: 2002, title: "Death Penalty for Drug Offenses Expanded", desc: "Regime expanded mandatory death sentences for drug offenses, disproportionately targeting impoverished Baluch and Afghan communities.", src: "Iran Human Rights, 'Drug Executions in Iran', 2015" }
    ],
    "4-28": [
        { year: 1981, title: "Peykar Organization Members Executed", desc: "Members of the Peykar Organization (Marxist-Islamic group) arrested and executed. The regime eliminated all political opposition regardless of ideology.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2018, title: "Dozens of Telegram Channels Blocked", desc: "Regime permanently blocked Telegram, Iran's most popular messaging app used by 40 million Iranians, cutting a vital communication lifeline.", src: "Freedom House, 'Freedom on the Net', 2018" },
        { year: 2013, title: "Ahwazi Arab Activist Executed", desc: "Hashem Sha'bani, an Ahwazi Arab cultural activist and poet, executed after being forced to confess on state television. He had been severely tortured.", src: "Amnesty International, 'Iran: Ahwazi Arab Activist Executed', 2014" }
    ],
    "4-29": [
        { year: 1982, title: "Regime Demolishes Kurdish Villages", desc: "Military operations destroyed Kurdish villages along the Iraq border, displacing entire communities and creating a depopulated buffer zone.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2020, title: "Workers Protest Amid COVID Lockdown", desc: "Workers protested unsafe conditions and lack of protective equipment during COVID-19, as regime prioritized its military and militia spending over public health.", src: "Human Rights Watch, 'Iran: Workers' Rights During COVID', 2020" },
        { year: 2008, title: "Evin Prisoner Zahra Bahrami Arrested", desc: "Dutch-Iranian Zahra Bahrami arrested during Ashura protests. She would be executed in 2011 despite international appeals — a dual national killed by the regime.", src: "Amnesty International, 'Iran: Halt Execution of Zahra Bahrami', 2011" }
    ],
    "4-30": [
        { year: 1980, title: "Iranian Embassy Siege in London", desc: "Six armed men seized the Iranian embassy in London, demanding autonomy for Khuzestan Arabs. The regime used the crisis to further repress Arab communities.", src: "BBC News, 'Iranian Embassy Siege', 2020" },
        { year: 2019, title: "May Day Gathering Banned", desc: "Regime banned all May Day gatherings, preemptively arresting labor leaders. Any independent celebration of workers' rights remained criminalized.", src: "Amnesty International, MDE 13/026/2019" },
        { year: 2015, title: "Six Sunni Prisoners Executed in Single Day", desc: "Six Sunni prisoners executed in a single day, all convicted on national security charges in trials that lasted minutes and relied on coerced confessions.", src: "Iran Human Rights, April 2015" }
    ],

    // ===================== MAY =====================

    "5-1": [
        { year: 2004, title: "May Day Workers Beaten and Arrested", desc: "Workers attempting to gather for May Day demonstrations beaten and arrested across Tehran and other cities. Independent labor organizing remained a criminal offense.", src: "Human Rights Watch, 'Iran: End Persecution of Workers', 2004" },
        { year: 1981, title: "Regime Arrests Union Organizers", desc: "All remaining independent labor organizers arrested. Some were later executed during the mass purges of 1981-1983.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2019, title: "Labor Leaders Arrested Before May Day", desc: "Dozens of labor activists arrested preemptively before International Workers' Day to prevent any independent demonstrations or gatherings.", src: "Amnesty International, MDE 13/026/2019" }
    ],
    "5-2": [
        { year: 1980, title: "Iranian Embassy Siege Ends in London", desc: "SAS stormed the Iranian embassy in London. The regime exploited the crisis to crack down further on Khuzestan's Arab population.", src: "BBC News, 'Iranian Embassy Siege', 2020" },
        { year: 2016, title: "Labor Activist Jafar Azimzadeh on Hunger Strike", desc: "Imprisoned labor leader Jafar Azimzadeh began a hunger strike demanding release of jailed workers and the right to organize independent unions.", src: "Amnesty International, 'Iran: Release Labor Activists', 2016" },
        { year: 2010, title: "Five Political Prisoners Hanged", desc: "Five Kurdish political prisoners executed at Evin Prison dawn, including teacher Farzad Kamangar. Their families were not notified beforehand.", src: "Amnesty International, 'Iran: Five Political Prisoners Executed', May 2010" }
    ],
    "5-3": [
        { year: 1979, title: "Press Freedom Destroyed", desc: "On World Press Freedom Day, the regime had already shut down dozens of independent publications. Iran would become one of the world's worst jailers of journalists.", src: "CPJ, 'Attacks on the Press', 1980" },
        { year: 2023, title: "Iran Executes Amid Global Condemnation", desc: "Despite widespread international condemnation, Iran continued executing protest-related prisoners, using the death penalty as a weapon of mass intimidation.", src: "Iran Human Rights, May 2023" },
        { year: 1997, title: "Intelligence Ministry Surveillance Intensifies", desc: "MOIS expanded surveillance of dissidents, writers, and activists. Agents tracked movements and communications of those who would become Chain Murder victims.", src: "IHRDC, 'No One is Safe', 2009" }
    ],
    "5-4": [
        { year: 1982, title: "Mojahedin Networks Dismantled", desc: "IRGC intelligence systematically dismantled opposition networks through torture-extracted information, leading to cascading arrests and executions.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2018, title: "Student Activist Leila Hosseinzadeh Imprisoned", desc: "Student activist Leila Hosseinzadeh sentenced to prison for student union activities. Universities remained under total regime surveillance.", src: "HRANA, May 2018" },
        { year: 2009, title: "Pre-Election Dissidents Targeted", desc: "Weeks before the disputed June 2009 election, intelligence agencies ramped up surveillance and arrests of reform-minded activists and journalists.", src: "Human Rights Watch, World Report 2010" }
    ],
    "5-5": [
        { year: 1980, title: "Kurdish Villages Bombed by Air Force", desc: "Iranian Air Force bombed Kurdish villages near Mahabad, killing civilians including women and children. Part of the regime's total war on Kurdish population.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2022, title: "Protests Over Building Collapse in Abadan", desc: "Metropol building collapse in Abadan killed at least 43 people due to regime corruption. Protests erupted, met with tear gas and arrests.", src: "Human Rights Watch, 'Iran: Abadan Building Collapse', 2022" },
        { year: 2015, title: "Juvenile Offender Executed", desc: "Iran executed another person for a crime committed as a minor. International law prohibits execution of juvenile offenders — Iran violated this regularly.", src: "Amnesty International, 'Iran: Stop Executing Children', 2015" }
    ],
    "5-6": [
        { year: 1981, title: "Press Censorship Total", desc: "All remaining independent publications shut down. Editors imprisoned. Iran's media landscape reduced entirely to state propaganda organs.", src: "CPJ, 'Attacks on the Press', 1982" },
        { year: 2018, title: "US Withdraws from JCPOA — Regime Intensifies Repression", desc: "Following US withdrawal from the nuclear deal, regime used economic pressures as justification to intensify crackdowns on domestic dissent.", src: "Human Rights Watch, World Report 2019" },
        { year: 2003, title: "Student Activism Criminalized", desc: "Regime declared all student political organizations illegal unless they operated under regime supervision, effectively ending campus activism.", src: "Human Rights Watch, 'Iran: Stop Persecution of Students', 2003" }
    ],
    "5-7": [
        { year: 1979, title: "Execution Pace Accelerates", desc: "The pace of revolutionary court executions accelerated dramatically, with mass hangings at dawn in prisons across the country.", src: "Amnesty International, Annual Report 1980" },
        { year: 2019, title: "Workers Protest Unpaid Wages Nationwide", desc: "Workers across multiple industries — steel, sugar, trucking — protested months of unpaid wages while regime spent billions on foreign militias.", src: "Amnesty International, 'Iran: Workers' Rights Violations', 2019" },
        { year: 2014, title: "Iranian-Canadian Professor Homa Hoodfar Harassed", desc: "Regime intensified harassment of dual national academics, a pattern that would lead to Homa Hoodfar's arrest and imprisonment in 2016.", src: "PEN International, 'Iran: Dual Nationals Targeted', 2016" }
    ],
    "5-8": [
        { year: 1982, title: "Mass Executions in Tabriz", desc: "Political prisoners executed en masse at Tabriz prison. Bodies buried in unmarked graves. Families denied any information about their loved ones.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2020, title: "COVID-19 Death Toll Covered Up", desc: "Regime systematically undercounted COVID-19 deaths. BBC Persian investigation revealed true death toll was nearly triple official figures.", src: "BBC Persian, 'Iran's COVID Cover-Up', 2020" },
        { year: 2011, title: "Reformist Leaders Mousavi and Karroubi Under House Arrest", desc: "Green Movement leaders Mir Hossein Mousavi and Mehdi Karroubi entered their second year of house arrest without charges, trial, or legal recourse.", src: "Amnesty International, 'Iran: Free Opposition Leaders', 2011" }
    ],
    "5-9": [
        { year: 1980, title: "Religious Minorities Targeted", desc: "Regime launched coordinated campaigns against religious minorities including Baha'is, Christians, Jews, Sunnis, and Sufis. Hundreds arrested.", src: "Amnesty International, Annual Report 1981" },
        { year: 2016, title: "Homa Hoodfar Arrested in Tehran", desc: "Canadian-Iranian professor Homa Hoodfar arrested in Tehran and held in solitary confinement in Evin Prison for 112 days on propaganda charges.", src: "PEN International, 'Iran: Free Homa Hoodfar', 2016" },
        { year: 2024, title: "Film Director Rasoulof Flees Iran", desc: "Acclaimed filmmaker Mohammad Rasoulof fled Iran before the Cannes premiere of his film about the death penalty. He faced an 8-year prison sentence.", src: "BBC News, May 2024" }
    ],
    "5-10": [
        { year: 1981, title: "Kurdish Autonomy Crushed Militarily", desc: "Regime military forces launched major offensive against Kurdish regions, killing fighters and civilians alike. Entire villages destroyed.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2023, title: "Executions Continue Post-Uprising", desc: "Regime continued executing individuals connected to the Woman Life Freedom uprising, using the death penalty to deter future protests.", src: "Iran Human Rights, May 2023" },
        { year: 2004, title: "Journalists Arrested for Covering Protests", desc: "Multiple journalists arrested for covering student and labor protests. Reporting on demonstrations treated as acting against national security.", src: "CPJ, 'Attacks on the Press 2004'" }
    ],
    "5-11": [
        { year: 1979, title: "Autonomous Regions Crushed by Force", desc: "Regime sent military forces to crush autonomous governance in Kurdistan, Turkmen Sahra, and Khuzestan, using overwhelming force against civilian populations.", src: "IHRDC, 'Witness Statement Archive'" },
        { year: 2019, title: "Political Prisoner Arash Sadeghi Denied Cancer Treatment", desc: "Political prisoner Arash Sadeghi diagnosed with a rare bone cancer was deliberately denied adequate medical treatment in a form of slow-motion execution.", src: "Amnesty International, 'Iran: Cancer-Stricken Prisoner Denied Care', 2019" },
        { year: 2006, title: "Azerbaijan Protests Over Ethnic Slur", desc: "Massive protests by ethnic Azerbaijanis after a state newspaper published a racist cartoon. Security forces responded with violence, killing several.", src: "Human Rights Watch, 'Iran: End Crackdown on Azerbaijani Activists', 2006" }
    ],
    "5-12": [
        { year: 1982, title: "Khomeini Demands 'Complete Obedience'", desc: "Khomeini issued decrees demanding complete submission to clerical authority. Dissent of any kind — political, religious, cultural — was punishable by death.", src: "Amnesty International, Annual Report 1983" },
        { year: 2015, title: "Prisoners of Conscience Denied Medical Care", desc: "Multiple prisoners of conscience reported being denied necessary medical treatment, a systematic policy of medical neglect used as punishment.", src: "Amnesty International, 'Iran: Denial of Medical Care', 2015" },
        { year: 2000, title: "Reform Movement Crushed by Judiciary", desc: "Conservative judiciary systematically dismantled the reform movement by closing publications, jailing activists, and blocking legislation.", src: "Human Rights Watch, World Report 2001" }
    ],
    "5-13": [
        { year: 1981, title: "Bazargan Resigns — Moderates Eliminated", desc: "Former Prime Minister Bazargan's attempts at moderation were completely sidelined. The regime eliminated any voice advocating restraint or rights.", src: "Reuters, 1981" },
        { year: 2022, title: "Abadan Building Collapse Death Toll Rises", desc: "Death toll from the Metropol building collapse in Abadan continued to rise. Corruption by regime-connected officials caused the disaster.", src: "Amnesty International, 'Iran: Justice for Abadan Victims', 2022" },
        { year: 2013, title: "Bahá'í Leaders Remain Imprisoned", desc: "Seven Baha'i leaders (Yaran) remained imprisoned since 2008 on fabricated espionage charges. Each sentenced to 20 years.", src: "Baha'i International Community, 'The Baha'i Question', 2016" }
    ],
    "5-14": [
        { year: 1983, title: "Tudeh Party Leadership Arrested", desc: "Entire leadership of the Tudeh (Communist) Party arrested despite initially supporting the revolution. Many executed after forced televised confessions.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2020, title: "Navy Friendly Fire Kills 19 Sailors", desc: "Iranian navy missile strike killed 19 of its own sailors on the Konarak support vessel during exercises. Regime covered up the incident.", src: "Reuters, May 2020" },
        { year: 2008, title: "Mansour Osanloo Sentenced to 5 Years", desc: "Bus workers' union leader Mansour Osanloo sentenced to 5 years in prison for organizing independent trade union activities.", src: "Amnesty International, MDE 13/108/2008" }
    ],
    "5-15": [
        { year: 1980, title: "Baha'i Leaders Executed in Tabriz", desc: "Members of the Baha'i Local Spiritual Assembly of Tabriz executed solely for practicing their faith and organizing community activities.", src: "Baha'i International Community, 'The Baha'i Question', 2016" },
        { year: 2021, title: "Internet Shutdowns During Khuzestan Protests", desc: "Regime shut down internet across Khuzestan province during water shortage protests, preventing documentation of security force violence against civilians.", src: "NetBlocks, 'Iran Internet Shutdown', Jul 2021" },
        { year: 2014, title: "Reyhaneh Jabbari's Case Gains Global Attention", desc: "The case of Reyhaneh Jabbari, sentenced to death for killing her rapist in self-defense, drew worldwide condemnation. She would be executed in October.", src: "Amnesty International, 'Iran: Stop Execution of Reyhaneh Jabbari', 2014" }
    ],
    "5-16": [
        { year: 1982, title: "Prisoners Denied Contact with Outside World", desc: "Political prisoners held in complete isolation from the outside world. No lawyers, no family visits, no information about charges or proceedings.", src: "Amnesty International, Annual Report 1983" },
        { year: 2018, title: "Iranian Rial Collapses", desc: "Iranian currency collapsed due to regime corruption, mismanagement, and sanctions. Citizens' savings evaporated while regime spent billions on regional militias.", src: "Reuters, May 2018" },
        { year: 2003, title: "Reform Era Ends in Disillusionment", desc: "President Khatami's reform agenda was completely blocked by conservative judiciary and Guardian Council. Eight years of hope crushed.", src: "Human Rights Watch, World Report 2004" }
    ],
    "5-17": [
        { year: 1979, title: "Women Barred from Judiciary", desc: "Regime barred women from serving as judges, reversing decades of progress in women's legal rights. Female judges removed from benches nationwide.", src: "IHRDC, 'Gender Repression in Iran', 2013" },
        { year: 2023, title: "New Hijab Enforcement Law Passed", desc: "Parliament passed draconian new hijab enforcement law imposing prison sentences up to 10 years for women violating mandatory dress codes.", src: "Amnesty International, 'Iran: New Hijab Law', 2023" },
        { year: 2006, title: "Women's Rights Protest Violently Dispersed", desc: "Police violently dispersed a peaceful women's rights demonstration in Tehran, beating and arresting participants demanding equal legal rights.", src: "Human Rights Watch, 'Iran: Release Women's Rights Activists', 2006" }
    ],
    "5-18": [
        { year: 1981, title: "Mass Political Purge", desc: "Regime conducted massive purge of the military, civil service, and judiciary, removing anyone with suspected loyalty to the former government or opposition.", src: "Amnesty International, Annual Report 1982" },
        { year: 2020, title: "Guards Fire on Fuel Protesters", desc: "IRGC-affiliated forces shot at protesters in Khuzestan who demonstrated against fuel rationing and economic hardship, killing several.", src: "Amnesty International, 'Iran: Security Forces Kill Protesters', 2020" },
        { year: 1995, title: "Oil Workers' Protests Suppressed", desc: "Oil workers protesting unsafe conditions and low wages were violently suppressed. The regime viewed any labor organizing as a national security threat.", src: "Human Rights Watch, World Report 1996" }
    ],
    "5-19": [
        { year: 1980, title: "Student Supporters of Mojahedin Arrested", desc: "Mass arrests of university students suspected of supporting the Mojahedin-e Khalq organization. Many would face execution within months.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2022, title: "Water Protests in Isfahan", desc: "Farmers and citizens in Isfahan protested the drying of the Zayandeh-Rud river due to regime water mismanagement. Security forces attacked with tear gas.", src: "Human Rights Watch, 'Iran: Water Crisis Protests', 2022" },
        { year: 2013, title: "Mohammad Rasoulof's 'Manuscripts Don't Burn' Released", desc: "Director Rasoulof secretly made a film about the Chain Murders while under house arrest and banned from filmmaking, risking severe punishment.", src: "PEN International, 'Iran: Mohammad Rasoulof', 2013" }
    ],
    "5-20": [
        { year: 1983, title: "Mass Executions in Tehran", desc: "Dozens of political prisoners executed in a single week at Evin and Gohardasht prisons. Revolutionary courts processed death sentences continuously.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2017, title: "Dervish Mohammed Raji Killed in Custody", desc: "Gonabadi dervish Mohammad Raji died in prison from injuries sustained during beatings. Authorities claimed natural causes.", src: "Iran Human Rights, May 2017" },
        { year: 2004, title: "Intelligence Agents Infiltrate Student Groups", desc: "Regime intelligence agents infiltrated student organizations, leading to mass arrests and forced expulsions from universities.", src: "Human Rights Watch, 'Iran: Student Groups Infiltrated', 2004" }
    ],
    "5-21": [
        { year: 1981, title: "Revolutionary Guard Massacres in Khuzestan", desc: "IRGC forces carried out extrajudicial killings in Khuzestan's Arab villages. Regime used the Iran-Iraq war as cover for ethnic persecution.", src: "IHRDC, 'Crimes Against the Ahwazi Arabs', 2014" },
        { year: 2019, title: "Internet Censorship Ranks Among World's Worst", desc: "Freedom House ranked Iran among the world's worst countries for internet freedom, with extensive censorship, surveillance, and throttling.", src: "Freedom House, 'Freedom on the Net', 2019" },
        { year: 2014, title: "Acid Attack Victim Denied Justice", desc: "Survivors of the Isfahan acid attacks received no justice as regime failed to investigate or prosecute the perpetrators.", src: "Amnesty International, 'Iran: Justice for Acid Attack Victims', 2014" }
    ],
    "5-22": [
        { year: 1982, title: "Children Used as Mine-Clearers", desc: "Child soldiers recruited by the Basij were used to clear minefields during the Iran-Iraq war. Many wore plastic 'keys to paradise' around their necks.", src: "IHRDC, 'Basij and Child Soldiers', 2014" },
        { year: 2023, title: "Dual Nationals Used as Hostages", desc: "Regime continued imprisoning dual nationals including EU and US citizens as diplomatic leverage, a practice of state hostage-taking.", src: "Human Rights Watch, 'Iran: Hostage Diplomacy', 2023" },
        { year: 2007, title: "Scholar Kian Tajbakhsh Arrested", desc: "Iranian-American urban planner Kian Tajbakhsh arrested and imprisoned in solitary at Evin. Part of systematic targeting of dual national academics.", src: "PEN International, 'Iran: Free Kian Tajbakhsh', 2007" }
    ],
    "5-23": [
        { year: 1981, title: "Mojahedin-e Khalq Demonstration", desc: "500,000 Mojahedin supporters marched in Tehran, one of the last mass demonstrations before the regime's violent crackdown began on June 20.", src: "Reuters, May 1981" },
        { year: 2018, title: "Workers' Protests Spread Nationwide", desc: "Labor protests spread across Iran as workers in steel, sugar, and transport industries demanded months of unpaid wages.", src: "Amnesty International, 'Iran: Workers Protest', 2018" },
        { year: 2012, title: "Bahá'í Underground University Raided", desc: "Regime raided the Baha'i Institute for Higher Education (BIHE), the underground university created after Baha'is were banned from higher education.", src: "Baha'i International Community, 'Iran: BIHE Raids', 2012" }
    ],
    "5-24": [
        { year: 1982, title: "Iran Recaptures Khorramshahr — Uses Victory to Justify Repression", desc: "Liberation of Khorramshahr from Iraqi forces gave the regime a propaganda victory it used to justify continued execution of 'traitors' and opposition.", src: "Reuters, May 1982" },
        { year: 2022, title: "Teachers' Syndicate Leaders Jailed", desc: "Multiple leaders of the Iranian Teachers' Trade Association imprisoned for organizing protests. Independent education unions were crushed.", src: "Education International, 'Iran: Jailed Teachers', 2022" },
        { year: 2009, title: "Campaign Season — Dissidents Surveilled", desc: "Intelligence services intensified surveillance of reformist candidates' supporters ahead of the June 2009 presidential election.", src: "Human Rights Watch, World Report 2010" }
    ],
    "5-25": [
        { year: 1981, title: "Legal System Dismantled", desc: "Regime dismantled the secular legal system, replacing trained judges with clerics who applied Sharia law to all criminal and civil matters.", src: "Amnesty International, Annual Report 1982" },
        { year: 2016, title: "Death Sentence for Social Media Posts", desc: "Instagram user Ahmad Reza Jalali, a Swedish-Iranian disaster medicine researcher, arrested on espionage charges. Sentenced to death.", src: "Amnesty International, 'Iran: Halt Execution of Ahmad Reza Jalali', 2017" },
        { year: 2006, title: "Journalist Akbar Ganji Released After 6 Years", desc: "Investigative journalist Akbar Ganji released from Evin after serving 6 years for exposing the Chain Murders. He immediately resumed his activism.", src: "RSF, 'Iran: Akbar Ganji Released', 2006" }
    ],
    "5-26": [
        { year: 1983, title: "Baha'i Community Officials Executed", desc: "Regime executed members of the Baha'i Local Spiritual Assemblies across multiple cities, continuing the systematic campaign against the Baha'i faith.", src: "Baha'i International Community, 'The Baha'i Question', 2016" },
        { year: 2021, title: "Presidential Candidates Mass-Disqualified", desc: "Guardian Council disqualified nearly all candidates for the 2021 presidential election, engineering Ebrahim Raisi's victory. Democracy was a complete facade.", src: "Human Rights Watch, 'Iran: Election Was Neither Free Nor Fair', 2021" },
        { year: 2012, title: "Sattar Beheshti Arrested for Blogging", desc: "Blogger Sattar Beheshti arrested by FATA (cyber police) for criticizing the regime online. He would be tortured to death in custody within days.", src: "CPJ, 'Iran: Blogger Dies in Custody', 2012" }
    ],
    "5-27": [
        { year: 1980, title: "All Universities Closed for 'Islamization'", desc: "Khomeini ordered all universities closed as part of the Cultural Revolution. They would remain shut for three years while curricula were purged.", src: "Human Rights Watch, 'Guardians of Thought', 1993" },
        { year: 2019, title: "Environmental Defenders Still Imprisoned", desc: "Persian Wildlife Heritage Foundation members remained imprisoned over a year after arrest. One had died in custody under suspicious circumstances.", src: "Human Rights Watch, 'Iran: Environmentalists Still Jailed', 2019" },
        { year: 2001, title: "Crackdown on Reform Newspapers Continues", desc: "More reformist publications shut down by judiciary. Over 100 newspapers and magazines closed since 2000 in the press crackdown.", src: "CPJ, 'Attacks on the Press 2001'" }
    ],
    "5-28": [
        { year: 1985, title: "War of the Cities Terrorizes Civilians", desc: "During the 'War of the Cities,' Iran and Iraq exchanged missile attacks on civilian areas. Regime used civilian casualties as propaganda for continued war.", src: "Human Rights Watch, 'Needless Deaths in the Gulf War', 1991" },
        { year: 2020, title: "Internet Remains Throttled Post-Crackdown", desc: "Six months after the November 2019 internet shutdown, regime maintained severe restrictions on internet speed and access across Iran.", src: "NetBlocks, 'Iran Internet Restrictions', 2020" },
        { year: 2008, title: "Yaghoub Mehrnehad Executed", desc: "Baluch civil rights activist Yaghoub Mehrnehad executed after a grossly unfair trial. He had advocated peacefully for Baluch cultural rights.", src: "Amnesty International, 'Iran: Halt Execution', 2008" }
    ],
    "5-29": [
        { year: 1981, title: "Female Political Prisoners Abused", desc: "Female political prisoners subjected to sexual abuse, forced 'virginity tests,' and sham marriages before execution — documented torture practices.", src: "Amnesty International, 'Iran: Sexual Violence Against Political Prisoners', 1990" },
        { year: 2023, title: "EU Sanctions Iranian Officials", desc: "European Union sanctioned additional Iranian officials for human rights abuses during the Woman Life Freedom crackdown, but the regime remained defiant.", src: "Reuters, 2023" },
        { year: 2015, title: "Poet Hashem Shaabani's Execution Condemned", desc: "International outrage continued over the 2014 execution of Ahwazi Arab poet and teacher Hashem Sha'bani, who was forced to confess on state TV.", src: "PEN International, 'Iran: Execution of Poet', 2014" }
    ],
    "5-30": [
        { year: 1982, title: "Prisoners Denied All Medical Care", desc: "Political prisoners denied medical treatment as a form of punishment. Many died from untreated injuries sustained during torture.", src: "Amnesty International, Annual Report 1983" },
        { year: 2018, title: "Currency Collapse Devastates Population", desc: "The Iranian rial lost over 60% of its value. Ordinary citizens' life savings evaporated while the regime continued spending on militias abroad.", src: "Reuters, 2018" },
        { year: 2009, title: "Pre-Election Atmosphere Tense", desc: "With days until the June 2009 presidential election, intelligence services conducted mass surveillance on reformist campaign operations.", src: "Human Rights Watch, World Report 2010" }
    ],
    "5-31": [
        { year: 1981, title: "Regime Eliminates Last Independent Media", desc: "The last independent publication in Iran was shut down, completing the regime's total monopoly on information. Only state propaganda remained.", src: "CPJ, 'Attacks on the Press', 1982" },
        { year: 2020, title: "Navid Afkari Tortured into Confession", desc: "Wrestler Navid Afkari's forced televised confession aired after being extracted through severe torture. International athletes and leaders demanded his release.", src: "Amnesty International, 'Iran: Navid Afkari', 2020" },
        { year: 2016, title: "Sunni Prisoners Executed En Masse", desc: "Multiple Sunni prisoners executed in a single week, part of a pattern of disproportionate execution of religious and ethnic minorities.", src: "Iran Human Rights, 'Sunni Executions', 2016" }
    ],

    // ===================== JUNE =====================

    "6-1": [
        { year: 1981, title: "Anti-Regime Demonstrations Intensify", desc: "Opposition groups organized growing demonstrations against Khomeini's consolidation of power. The regime prepared for a violent crackdown.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2009, title: "Election Campaign — Last Days of Hope", desc: "Final days of the 2009 presidential campaign. Massive rallies for Mousavi gave hope for change that would be crushed by electoral fraud.", src: "Human Rights Watch, World Report 2010" },
        { year: 1993, title: "Dissident Killed in Karachi", desc: "Regime agents assassinated an Iranian dissident in Karachi, Pakistan, extending the campaign of political murders beyond Europe.", src: "IHRDC, 'Condemned by Law', 2008" }
    ],
    "6-2": [
        { year: 1982, title: "Regime Extends War Against Iraq", desc: "After liberating Iranian territory, Khomeini extended the Iran-Iraq war to 'liberate' Iraq, condemning hundreds of thousands more to death.", src: "Reuters, June 1982" },
        { year: 2014, title: "Mass Execution of Drug Offenders", desc: "Iran executed dozens of drug offenders in a single month, disproportionately targeting the poor and ethnic minorities with no access to legal counsel.", src: "Iran Human Rights, 'Drug Executions', 2014" },
        { year: 2022, title: "Teachers' Protests Continue Despite Arrests", desc: "Despite mass arrests of union leaders, teachers continued protesting across Iran, demanding adequate education funding and release of colleagues.", src: "Education International, 'Iran: Teachers Protest', 2022" }
    ],
    "6-3": [
        { year: 1979, title: "Khomeini Consolidates Power", desc: "Khomeini systematically removed moderates from the provisional government, replacing them with hardline clerics loyal only to him.", src: "Reuters, 1979" },
        { year: 2021, title: "Raisi Elected in Engineered Election", desc: "Ebrahim Raisi elected president after Guardian Council disqualified all serious competitors. Raisi had served on the 1988 'death committee.'", src: "Human Rights Watch, 'Iran: Election Was Not Free', 2021" },
        { year: 2005, title: "Zahra Kazemi Case: No Justice Delivered", desc: "Two years after photojournalist Zahra Kazemi was beaten to death in Evin, the sole defendant was acquitted. Iran refused to cooperate with Canadian investigators.", src: "RSF, 'Zahra Kazemi: Justice Denied', 2005" }
    ],
    "6-4": [
        { year: 1982, title: "Kurdish Resistance Fighters Massacred", desc: "Regime forces massacred captured Kurdish fighters and civilians in retaliatory operations. Extrajudicial killings were systematic.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2023, title: "New Crackdown on Women's Clothing", desc: "Regime shut down businesses that served women without hijab, using facial recognition to identify shop owners who failed to enforce dress codes.", src: "Amnesty International, 'Iran: Targeting Women and Businesses', 2023" },
        { year: 2010, title: "Anniversary of 2009 Fraud Marked by Arrests", desc: "Security forces arrested dozens on the anniversary of the 2009 stolen election, preventing any public commemoration of the Green Movement.", src: "Human Rights Watch, 'Iran: Free Detained Activists', 2010" }
    ],
    "6-5": [
        { year: 1981, title: "Mojahedin Supporters Attacked at Rallies", desc: "Hezbollah thugs and Revolutionary Guards attacked Mojahedin rallies. Dozens beaten and stabbed. The regime was setting the stage for mass murder.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2018, title: "Truck Drivers' Nationwide Strike", desc: "Truck drivers launched a nationwide strike over low wages and high costs. Regime responded by arresting strike leaders and threatening them with execution.", src: "Amnesty International, 'Iran: Release Truck Drivers', 2018" },
        { year: 1997, title: "Khatami Elected — False Hope Begins", desc: "Reformist Mohammad Khatami elected president in a landslide, raising hopes for change. The Supreme Leader and Guardian Council would block all meaningful reform.", src: "Reuters, May 1997" }
    ],
    "6-6": [
        { year: 1982, title: "Israel Invades Lebanon — Iran Deploys IRGC", desc: "Following Israel's invasion of Lebanon, Iran deployed Revolutionary Guards to the Bekaa Valley, creating Hezbollah — Iran's terrorist proxy.", src: "IHRDC, 'History of the IRGC', 2008" },
        { year: 2015, title: "Atena Farghadani Sentenced for Drawing Cartoon", desc: "Artist Atena Farghadani sentenced to over 12 years in prison for drawing a cartoon mocking parliamentarians who voted against women's rights.", src: "Amnesty International, 'Iran: Artist Jailed for Cartoon', 2015" },
        { year: 2000, title: "Reform Press Shutdown Continues", desc: "Judiciary shut down more reformist newspapers. Iran had become one of the world's most dangerous countries for journalists.", src: "CPJ, 'Attacks on the Press 2000'" }
    ],
    "6-7": [
        { year: 1981, title: "Baha'i Community Leaders Executed", desc: "Members of the Baha'i National Spiritual Assembly, arrested in 1980, were executed after refusing to recant their faith.", src: "Baha'i International Community, 'The Baha'i Question', 2016" },
        { year: 2009, title: "Pre-Election Tension Mounts", desc: "Days before the June 12 election, security forces were deployed across Tehran. Intelligence agencies prepared for mass arrests.", src: "Human Rights Watch, World Report 2010" },
        { year: 2019, title: "Labor Activist Esmail Bakhshi Recants Torture Claims Under Pressure", desc: "After publicly describing his torture, Haft Tappeh worker Esmail Bakhshi was forced to recant his statements on state television.", src: "Amnesty International, 'Iran: Worker Forced to Retract', 2019" }
    ],
    "6-8": [
        { year: 1982, title: "Forced Veiling Enforced with Violence", desc: "Morality police began systematic enforcement of mandatory hijab, beating, arresting, and imprisoning women found with 'improper' dress.", src: "IHRDC, 'Gender Repression in Iran', 2013" },
        { year: 2022, title: "Inmates Set Fire to Evin Prison", desc: "Massive fire broke out at Evin Prison amid nationwide protests. Gunfire heard inside. At least 8 prisoners killed. Families left in terror.", src: "BBC News, October 2022" },
        { year: 2014, title: "Mass Execution Under Rouhani Continues", desc: "Despite his international image as a moderate, Rouhani's government executed over 250 people in the first half of 2014 alone.", src: "Amnesty International, 'Iran: Death Sentences and Executions', 2014" }
    ],
    "6-9": [
        { year: 1979, title: "Opposition Newspapers Banned", desc: "Revolutionary authorities shut down Ayandegan, Iran's largest independent newspaper, signaling the beginning of total media censorship.", src: "CPJ, 'Attacks on the Press', 1980" },
        { year: 2021, title: "Engineered Election Boycotted by Millions", desc: "Millions of Iranians boycotted the presidential election in which Raisi ran virtually unopposed. Turnout was the lowest in the regime's history.", src: "Reuters, June 2021" },
        { year: 2005, title: "Women Banned from Entering Soccer Stadium", desc: "Women prevented from entering Azadi Stadium to watch football matches, a ban that would be maintained for over a decade despite international pressure.", src: "Human Rights Watch, 'Iran: Let Women Watch Football', 2005" }
    ],
    "6-10": [
        { year: 1981, title: "Political Tensions Reach Breaking Point", desc: "Massive anti-regime rallies across Iran as the conflict between the Mojahedin and the clerical establishment reached a violent climax.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2017, title: "Tehran Twin Attacks", desc: "ISIS attacked the Iranian parliament and Khomeini's mausoleum, killing 17 people. Regime used the attack to justify further security crackdowns.", src: "BBC News, June 2017" },
        { year: 2004, title: "Political Prisoner Abbas Amir-Entezam Still Held", desc: "Former deputy prime minister Abbas Amir-Entezam remained Iran's longest-held political prisoner, imprisoned since 1981 for advocating moderation.", src: "Human Rights Watch, 'Iran: Free Political Prisoners', 2004" }
    ],
    "6-11": [
        { year: 1982, title: "War Casualties Mount as Khomeini Refuses Peace", desc: "Iran-Iraq war death toll mounted as Khomeini rejected all peace proposals, extending the war for six more years at the cost of hundreds of thousands of lives.", src: "Human Rights Watch, 'Needless Deaths in the Gulf War', 1991" },
        { year: 2023, title: "Narges Mohammadi's Health Deteriorating", desc: "Nobel laureate Narges Mohammadi's health deteriorated in Evin Prison. She was denied adequate medical care despite heart and pulmonary conditions.", src: "Amnesty International, 'Iran: Free Narges Mohammadi', 2023" },
        { year: 2008, title: "One Million Signatures Campaign Activists Jailed", desc: "More activists from the women's rights One Million Signatures Campaign sentenced to prison. The campaign was declared a national security threat.", src: "Human Rights Watch, 'Iran: Free Women's Activists', 2008" }
    ],
    "6-12": [
        { year: 2009, title: "Election Stolen — Green Movement Begins", desc: "Mahmoud Ahmadinejad declared winner of the presidential election in what was widely recognized as massive fraud. Millions took to the streets in the largest protests since 1979.", src: "Human Rights Watch, 'Iran: Stop Violence Against Protesters', June 2009", url: "https://www.hrw.org/news/2009/06/16/iran-stop-violence-against-protesters" },
        { year: 1981, title: "Anti-Regime Protests Across Universities", desc: "Students held anti-regime protests across universities. Within days, the regime would launch a bloody crackdown killing hundreds.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2003, title: "Student Uprising Anniversary Protests", desc: "Students attempted to mark the anniversary of the 1999 dormitory raids. Police preemptively sealed campuses and arrested organizers.", src: "Human Rights Watch, 'Iran: Student Protests', 2003" }
    ],
    "6-13": [
        { year: 2009, title: "Millions March in Silence", desc: "An estimated three million people marched silently through Tehran protesting the stolen election. It was the largest demonstration in Iran since the 1979 revolution.", src: "BBC News, June 2009" },
        { year: 1981, title: "Khomeini Orders Crackdown on Opposition", desc: "Khomeini explicitly authorized the use of lethal force against opposition demonstrators, calling them 'enemies of God.'", src: "Amnesty International, Annual Report 1982" },
        { year: 2001, title: "Chain Murders Trial Ends Without Justice", desc: "Trial of Chain Murders suspects concluded with light sentences for low-ranking agents. The masterminds at the top of the regime were never charged.", src: "IHRDC, 'No One is Safe', 2009" }
    ],
    "6-14": [
        { year: 2009, title: "Security Forces Attack Green Protesters", desc: "Basij militias on motorcycles attacked peaceful protesters with batons, chains, and electric shock weapons. Dozens beaten unconscious.", src: "Amnesty International, 'Iran: Election Aftermath', 2009" },
        { year: 1982, title: "Kurdish Civilian Casualties Mount", desc: "Military operations in Kurdistan continued to cause civilian casualties. Regime used artillery and air strikes against villages suspected of harboring fighters.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2017, title: "Dual National Nazanin Zaghari-Ratcliffe Remains Jailed", desc: "British-Iranian Nazanin Zaghari-Ratcliffe continued to be held in Evin Prison as a hostage. Her case became emblematic of Iran's hostage diplomacy.", src: "Amnesty International, 'Iran: Free Nazanin', 2017" }
    ],
    "6-15": [
        { year: 2009, title: "Mass Arrests of Green Protesters Begin", desc: "Security forces began mass arrests of Green Movement supporters. Universities raided, dormitories stormed, students beaten and detained.", src: "Human Rights Watch, 'Iran: Free University Students', 2009" },
        { year: 1983, title: "Ten Baha'i Women Executed in Shiraz", desc: "Ten Baha'i women, including a 17-year-old, hanged in Shiraz for refusing to recant their faith. Their courage became a symbol of resistance.", src: "Baha'i International Community, 'The Baha'i Question', 2016" },
        { year: 2003, title: "Student Protests Erupt Over Privatization", desc: "Students protested university privatization plans. Security forces attacked dormitories, reprising the violence of the 1999 raids.", src: "Human Rights Watch, 'Iran: Student Protests', 2003" }
    ],
    "6-16": [
        { year: 2009, title: "Khamenei Threatens Protesters with Bloodshed", desc: "Supreme Leader Khamenei gave Friday sermon warning protesters to stop or face violent consequences. He endorsed the fraudulent election results.", src: "BBC News, June 19, 2009" },
        { year: 1981, title: "Regime Prepares for Mass Violence", desc: "Revolutionary Guards and Basij militias mobilized across Iran in preparation for what would become the bloodiest crackdown since the revolution.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2015, title: "Amnesty Condemns Iran's Execution Record", desc: "Amnesty International condemned Iran for executing more people per capita than any other country, with at least 977 executions in 2015.", src: "Amnesty International, 'Iran's Staggering Execution Spree', 2015" }
    ],
    "6-17": [
        { year: 2009, title: "Millions Defy Khamenei's Warning", desc: "Despite Khamenei's threats, hundreds of thousands returned to the streets. Security forces opened fire, beginning the bloody crackdown.", src: "Amnesty International, 'Iran: Blood-Stained Aftermath', 2009" },
        { year: 1982, title: "Revolutionary Courts Never Stop", desc: "Revolutionary courts operated continuously, processing political prisoners for execution at industrial scale. No holidays, no pauses, no mercy.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2005, title: "Ahmadinejad Elected — Hardliners Triumphant", desc: "Mahmoud Ahmadinejad elected president, marking the complete takeover by hardliners. Executions and repression would surge dramatically.", src: "Human Rights Watch, World Report 2006" }
    ],
    "6-18": [
        { year: 2009, title: "Rooftop Cries of 'Allahu Akbar' Echo Across Tehran", desc: "Iranians took to rooftops at night shouting 'Allahu Akbar' and 'Death to the Dictator,' reviving a tactic from the 1979 revolution against the regime itself.", src: "BBC News, June 2009" },
        { year: 1987, title: "Mass Executions of Drug Offenders Begin", desc: "Following the passage of new anti-narcotics legislation, regime began mass executions of drug offenders, killing hundreds annually.", src: "Amnesty International, MDE 13/021/1990" },
        { year: 2022, title: "Political Prisoner Denied Surgery", desc: "Imprisoned human rights defender denied critical surgery, joining dozens of prisoners of conscience subjected to deliberate medical neglect.", src: "Amnesty International, 'Iran: Denial of Medical Care', 2022" }
    ],
    "6-19": [
        { year: 1981, title: "Eve of the Bloodbath", desc: "On the eve of June 20, regime forces prepared for the largest single act of political violence since the revolution — the crackdown on the Mojahedin.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2009, title: "Internet and Communications Cut Nationwide", desc: "Regime cut internet, mobile phone, and SMS services nationwide to prevent protesters from organizing and documenting the crackdown.", src: "NetBlocks, 'Iran Communications Shutdown', 2009" },
        { year: 2017, title: "Kurdish Political Prisoner Ramin Hossein Panahi Tortured", desc: "Kurdish activist Ramin Hossein Panahi arrested and severely tortured. He would be executed in 2018 despite international campaigns for clemency.", src: "Amnesty International, 'Iran: Kurdish Activist on Death Row', 2018" }
    ],
    "6-20": [
        { year: 1981, title: "Regime Opens Fire on Mass Demonstration", desc: "Revolutionary Guards and Hezbollah thugs opened fire on a massive peaceful demonstration of 500,000 in Tehran. Hundreds killed, thousands arrested. The start of a reign of terror.", src: "Amnesty International, 'Iran: Political Executions', 1982", deaths: 50 },
        { year: 2009, title: "Neda Agha-Soltan Shot Dead", desc: "26-year-old Neda Agha-Soltan shot dead by a Basij sniper while watching protests. Her death, captured on video, became the defining image of the Green Movement.", src: "BBC News, June 2009", url: "https://www.bbc.com/news/world-middle-east-10085428", deaths: 1 },
        { year: 2003, title: "Student Dormitory Raids", desc: "Security forces raided university dormitories across Tehran, beating students and arresting dozens — reprising the brutal 1999 attacks.", src: "Human Rights Watch, 'Iran: Stop Attacks on Students', 2003" }
    ],
    "6-21": [
        { year: 2009, title: "World Mourns Neda — Regime Denies Responsibility", desc: "Video of Neda Agha-Soltan's death went viral worldwide. The regime denied responsibility and tried to claim it was staged propaganda.", src: "BBC News, 'Neda Agha-Soltan', 2009" },
        { year: 1981, title: "Mass Executions Begin", desc: "Following the June 20 crackdown, regime began executing arrested protesters at Evin Prison. Firing squads operated around the clock.", src: "Amnesty International, 'Iran: Political Executions', 1982" },
        { year: 2018, title: "Environmental Activist Taher Ghadirian Still Imprisoned", desc: "Environmental researchers from the Persian Wildlife Heritage Foundation remained imprisoned on espionage charges for conducting conservation work.", src: "Human Rights Watch, 'Iran: Free Environmentalists', 2018" }
    ],
    "6-22": [
        { year: 1981, title: "Firing Squads at Evin Run Nonstop", desc: "Mass executions at Evin Prison continued without pause. Prisoners executed in groups, their bodies dumped in unmarked graves.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2009, title: "Kahrizak Detention Center Horrors Begin", desc: "Arrested Green Movement protesters taken to Kahrizak detention center where they were tortured, raped, and at least three beaten to death.", src: "Human Rights Watch, 'Iran: Investigate Kahrizak Abuses', 2009" },
        { year: 2015, title: "Kurdish Prisoner Executed Despite Global Campaign", desc: "Kurdish political prisoner executed despite widespread international campaign for clemency. Conviction based entirely on forced confession.", src: "Amnesty International, 'Iran: Kurdish Prisoner Executed', 2015" }
    ],
    "6-23": [
        { year: 1981, title: "Thousands Imprisoned After June 20 Crackdown", desc: "Prisons overflowed with arrested demonstrators. Temporary detention centers established in military barracks to hold the thousands swept up.", src: "Amnesty International, Annual Report 1982" },
        { year: 2009, title: "Protesters Held at Kahrizak Tortured to Death", desc: "Mohsen Ruholamini, son of a prominent conservative, among those tortured to death at Kahrizak. His father's public outcry forced a partial investigation.", src: "Reuters, 2009" },
        { year: 2013, title: "Baha'i Educator Sentenced to Prison", desc: "Baha'i professors and administrators of the underground BIHE university sentenced to prison for providing higher education to Baha'i youth.", src: "Baha'i International Community, 'Education Under Fire', 2013" }
    ],
    "6-24": [
        { year: 1981, title: "Teenagers Among Those Executed", desc: "Regime executed teenagers arrested at the June 20 demonstration, including girls as young as 15. Many were killed for carrying opposition pamphlets.", src: "Amnesty International, 'Iran: Political Executions', 1982" },
        { year: 2009, title: "Mass Arrests Fill Evin and Kahrizak", desc: "Thousands of Green Movement supporters detained in Evin, Kahrizak, and other facilities. Systematic torture used to extract false confessions.", src: "Amnesty International, 'Iran: Mass Detentions', 2009" },
        { year: 1996, title: "Khobar Towers Bombing", desc: "A truck bomb detonated at the Khobar Towers housing complex in Saudi Arabia, killing 19 US servicemen. US investigation implicated Iran and Hezbollah al-Hejaz.", src: "FBI, 'Khobar Towers Investigation'", deaths: 19 }
    ],
    "6-25": [
        { year: 1996, title: "Khobar Towers Aftermath — Iran Denies Involvement", desc: "The Khobar Towers bombing killed 19 US Air Force personnel. FBI investigation concluded that the attack was carried out with Iranian government support.", src: "US Department of Justice, 'Khobar Towers Indictment', 2001", url: "https://www.justice.gov/archive/opa/pr/2001/June/275ag.htm" },
        { year: 2009, title: "Green Protesters Disappeared", desc: "Families of arrested protesters unable to locate their loved ones. Regime refused to provide information about detainees held in secret facilities.", src: "Human Rights Watch, 'Iran: Account for Disappeared Protesters', 2009" },
        { year: 1982, title: "Kurdish Civilians Forcibly Displaced", desc: "Entire Kurdish villages forcibly evacuated and destroyed. Thousands displaced to create military-controlled buffer zones.", src: "IHRDC, 'Crimes Against the Kurds', 2011" }
    ],
    "6-26": [
        { year: 1981, title: "Bani-Sadr Impeached and Forced to Flee", desc: "President Bani-Sadr officially impeached by parliament and forced to flee Iran, demonstrating that even an elected president had no power against Khomeini.", src: "Reuters, June 1981" },
        { year: 2009, title: "International Condemnation of Iran Crackdown", desc: "Governments worldwide condemned Iran's violent crackdown on peaceful protesters. UN High Commissioner for Human Rights called for an investigation.", src: "UN OHCHR, June 2009" },
        { year: 2013, title: "Rouhani Elected — False Promise of Moderation", desc: "Hassan Rouhani elected president promising moderation. His tenure would see record executions and continued systematic human rights violations.", src: "Human Rights Watch, World Report 2014" }
    ],
    "6-27": [
        { year: 1981, title: "Executions Escalate After Bani-Sadr Removal", desc: "With the last moderate voice removed, executions of political prisoners accelerated dramatically. Hundreds killed in the summer of 1981.", src: "Amnesty International, Annual Report 1982" },
        { year: 2009, title: "Tortured Detainees Forced to Confess on TV", desc: "Arrested Green Movement supporters paraded on state television making forced confessions, visibly bruised and reading from scripts.", src: "Human Rights Watch, 'Iran: Forced Confessions', 2009" },
        { year: 2019, title: "Iranian Drone Shot Down by US Navy", desc: "Escalating tensions as Iran shot down a US drone and the US shot down an Iranian drone. Regime's military provocations risked regional war.", src: "Reuters, June 2019" }
    ],
    "6-28": [
        { year: 1981, title: "IRP Headquarters Bombed — Retaliation Begins", desc: "A bomb destroyed the Islamic Republic Party headquarters, killing over 70 officials including Chief Justice Beheshti. The regime used this to justify mass executions.", src: "Reuters, June 1981" },
        { year: 2009, title: "Kahrizak Closed After Deaths Exposed", desc: "After deaths under torture at Kahrizak were exposed, Khamenei ordered it closed. But most prisoners had already been transferred to other facilities.", src: "Reuters, 2009" },
        { year: 2016, title: "Annual UN Resolution Condemns Iran", desc: "UN General Assembly passed yet another resolution condemning Iran's human rights record — the regime continued to ignore all international pressure.", src: "UN General Assembly, 2016" }
    ],
    "6-29": [
        { year: 1982, title: "IRGC Creates Hezbollah in Lebanon", desc: "IRGC deployed 1,500 troops to Lebanon's Bekaa Valley, establishing Hezbollah — a terrorist organization that would carry out bombings, kidnappings, and assassinations worldwide.", src: "IHRDC, 'History of the IRGC', 2008" },
        { year: 2009, title: "Guardian Council Certifies Fraudulent Results", desc: "Despite massive evidence of fraud, the Guardian Council certified Ahmadinejad's reelection, crushing hopes for any democratic resolution.", src: "Reuters, June 2009" },
        { year: 2019, title: "IRGC Sanctions Tightened", desc: "International sanctions tightened against IRGC leaders and entities. The regime's military-industrial complex continued to enrich insiders while citizens suffered.", src: "US Treasury Department, June 2019" }
    ],
    "6-30": [
        { year: 1981, title: "Summer of Blood Begins", desc: "June 1981 marked the beginning of the most intense period of political executions in modern Iranian history, with hundreds killed monthly through 1983.", src: "Amnesty International, 'Iran: Political Executions', 1982" },
        { year: 2009, title: "Green Movement Driven Underground", desc: "After weeks of violent crackdown, the Green Movement was forced underground. Leaders Mousavi and Karroubi would be placed under permanent house arrest.", src: "Human Rights Watch, World Report 2010" },
        { year: 2003, title: "Zahra Kazemi Beaten to Death in Evin", desc: "Iranian-Canadian photojournalist Zahra Kazemi died from a brain hemorrhage caused by severe beating in Evin Prison. She had been arrested for photographing families of prisoners.", src: "RSF, 'Zahra Kazemi', 2003", url: "https://rsf.org/en/news/zahra-kazemi", deaths: 1 }
    ],

    // ===================== JULY =====================

    "7-1": [
        { year: 1981, title: "Mass Executions Intensify", desc: "Executions after the June 20 crackdown reached fever pitch. Groups of prisoners shot by firing squad at dawn daily at Evin and Gohardasht prisons.", src: "Amnesty International, 'Iran: Political Executions', 1982" },
        { year: 2009, title: "Kahrizak Torture Victims Identified", desc: "Families began identifying young men who had been tortured to death at Kahrizak detention center, including the son of a prominent conservative figure.", src: "Human Rights Watch, 'Iran: Investigate Kahrizak', 2009" },
        { year: 2003, title: "Canadian Demands Justice for Zahra Kazemi", desc: "Canada demanded an independent investigation into the death of photojournalist Zahra Kazemi in Evin Prison. Iran refused any international inquiry.", src: "Reuters, July 2003" }
    ],
    "7-2": [
        { year: 1982, title: "Baha'i Properties Demolished", desc: "Regime demolished Baha'i holy sites and community centers across Iran. The Baha'i cemetery in Tehran was bulldozed and turned into a construction site.", src: "Baha'i International Community, 'The Baha'i Question', 2016" },
        { year: 2021, title: "Water Protests Erupt in Khuzestan", desc: "Protests erupted across Khuzestan province over severe water shortages caused by regime mismanagement. Security forces killed at least 8 protesters.", src: "Amnesty International, 'Iran: Shooting at Water Protesters', Jul 2021" },
        { year: 2013, title: "Execution Surge Under Rouhani Begins", desc: "Despite his reformist image, Rouhani's first month saw executions continue at record pace. Over 500 executed in his first year alone.", src: "Iran Human Rights, Annual Report 2013" }
    ],
    "7-3": [
        { year: 1988, title: "US Navy Shoots Down Iran Air 655", desc: "USS Vincennes shot down Iran Air Flight 655, killing all 290 passengers. The regime exploited the tragedy while simultaneously massacring its own political prisoners.", src: "AP, July 3, 1988" },
        { year: 2009, title: "Post-Election Show Trials Begin", desc: "Regime staged mass show trials of over 100 Green Movement supporters in Tehran's revolutionary court. Defendants appeared broken and bruised.", src: "Human Rights Watch, 'Iran: Halt Show Trials', 2009" },
        { year: 2019, title: "UK-Flagged Tanker Seized by IRGC", desc: "IRGC seized British-flagged tanker Stena Impero in the Strait of Hormuz — an act of state piracy that escalated regional tensions.", src: "BBC News, July 2019" }
    ],
    "7-4": [
        { year: 1981, title: "Teenage Girls Executed at Evin", desc: "Revolutionary courts executed teenage girls arrested at protests and for distributing opposition literature. Some victims were as young as 13.", src: "Amnesty International, Annual Report 1982" },
        { year: 2022, title: "Kurdish Prisoners Face Execution", desc: "Multiple Kurdish political prisoners faced imminent execution on national security charges, convicted in trials lasting minutes based on tortured confessions.", src: "Kurdistan Human Rights Network, July 2022" },
        { year: 2009, title: "Detained Green Protesters Sexually Assaulted", desc: "Reports emerged of systematic sexual assault of male and female detainees in Iran's prisons following the Green Movement arrests.", src: "Amnesty International, 'Iran: Sexual Violence Against Detainees', 2009" }
    ],
    "7-5": [
        { year: 1979, title: "Kurds Resist Regime Military Assault", desc: "Kurdish peshmerga forces resisted regime military assaults on their communities. Khomeini declared a 'holy war' against the Kurds.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2021, title: "Khuzestan Protesters Shot with Live Ammunition", desc: "Security forces used live ammunition against water shortage protesters in multiple Khuzestan cities. At least two killed including a young man named Mostafa Naimavi.", src: "Amnesty International, 'Iran: Stop Killing Khuzestan Protesters', 2021" },
        { year: 2016, title: "Narges Mohammadi Sentenced to 16 Years", desc: "Human rights defender Narges Mohammadi sentenced to 16 years in prison for opposing the death penalty. She would later win the Nobel Peace Prize.", src: "Amnesty International, 'Iran: Free Narges Mohammadi', 2016" }
    ],
    "7-6": [
        { year: 1982, title: "War Dead Used for Regime Propaganda", desc: "Regime used massive death toll of the Iran-Iraq war for propaganda purposes, glorifying martyrdom while sending waves of poorly trained youth to their deaths.", src: "IHRDC, 'Basij and Child Soldiers', 2014" },
        { year: 2009, title: "Ashura Protests — Security Forces Kill 8", desc: "Security forces killed at least 8 protesters during Ashura religious commemorations that turned into anti-government demonstrations.", src: "Amnesty International, 'Iran: Ashura Day Violence', Dec 2009" },
        { year: 2017, title: "Kurdish Border Couriers Killed Regularly", desc: "Kurdish kolbars (border couriers) were routinely shot and killed by border guards while carrying goods across the Iraq-Iran border to survive poverty.", src: "Kurdistan Human Rights Network, 2017" }
    ],
    "7-7": [
        { year: 1999, title: "Student Dormitory Raid at Tehran University", desc: "Security forces and Basij militia stormed the Tehran University dormitory complex, beating sleeping students, throwing some from upper floors, and killing at least one.", src: "Human Rights Watch, 'Iran: Student Dormitory Raid', 1999", url: "https://www.hrw.org/news/1999/07/12/iran-crackdown-students-intensifies" },
        { year: 2023, title: "Political Prisoner Dies from Medical Neglect", desc: "Another political prisoner died in custody from deliberate denial of medical treatment, continuing the regime's policy of killing prisoners through neglect.", src: "HRANA, July 2023" },
        { year: 1986, title: "Montazeri Begins Questioning Executions", desc: "Khomeini's designated successor Montazeri privately began questioning the pace and scope of executions, a stance that would lead to his removal.", src: "Montazeri Memoirs, published posthumously" }
    ],
    "7-8": [
        { year: 1999, title: "Student Uprising Erupts Across Iran", desc: "Following the dormitory raids, student protests erupted across Iran for six days — the largest demonstrations since 1979. Regime used lethal force.", src: "Human Rights Watch, 'Iran: Student Uprising', 1999" },
        { year: 2021, title: "Internet Shut Down in Khuzestan", desc: "Regime imposed a complete internet blackout across Khuzestan during water shortage protests, preventing documentation of security force violence.", src: "NetBlocks, 'Iran: Khuzestan Shutdown', 2021" },
        { year: 2014, title: "Ghoncheh Ghavami Arrested at Volleyball Match", desc: "British-Iranian Ghoncheh Ghavami arrested for trying to attend a men's volleyball match. She would be sentenced to one year for 'propaganda.'", src: "Amnesty International, 'Iran: Free Ghoncheh Ghavami', 2014" }
    ],
    "7-9": [
        { year: 1999, title: "18 Tir Student Massacre", desc: "On the anniversary of the dormitory raids, known as 18 Tir, security forces killed multiple students and arrested hundreds. The uprising was crushed with overwhelming force.", src: "Human Rights Watch, 'Iran: Student Protests', 1999" },
        { year: 2020, title: "COVID Prison Deaths Covered Up", desc: "Regime covered up deaths of prisoners from COVID-19, refusing to release accurate numbers or provide adequate healthcare in overcrowded facilities.", src: "Amnesty International, 'Iran: Prisoners Dying of COVID', 2020" },
        { year: 1988, title: "Iran Accepts Ceasefire — 'Drinking Poison'", desc: "Khomeini accepted UN ceasefire to end the Iran-Iraq war, calling it 'drinking a cup of poison.' The war cost over one million lives.", src: "BBC News, July 1988" }
    ],
    "7-10": [
        { year: 1999, title: "Student Leaders Arrested and Tortured", desc: "Student leaders arrested during the 18 Tir uprising subjected to severe torture. Many forced to make televised confessions denouncing the protests.", src: "Human Rights Watch, 'Iran: Detain Student Leaders', 1999" },
        { year: 2015, title: "Nuclear Deal Signed — No Human Rights Progress", desc: "The JCPOA nuclear deal was signed but contained no provisions for human rights. Executions and repression continued unabated.", src: "Human Rights Watch, 'Iran: Nuclear Deal Won't Improve Rights', 2015" },
        { year: 2003, title: "Student Protests Commemorating 18 Tir Crushed", desc: "Students attempting to mark the fourth anniversary of the 1999 uprising were preemptively arrested. Campuses sealed by security forces.", src: "Human Rights Watch, 'Iran: Student Protests', 2003" }
    ],
    "7-11": [
        { year: 1988, title: "1988 Prison Massacre Begins", desc: "Following the ceasefire, Khomeini issued a fatwa ordering the execution of all political prisoners who remained loyal to their beliefs. The massacre of thousands began.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017", url: "https://www.amnesty.org/en/documents/mde13/9421/2018/en/", deaths: 30000 },
        { year: 2009, title: "Green Movement Supporters Continue Disappearing", desc: "Families searched desperately for disappeared protesters. Many would never be found; others discovered in mass graves months later.", src: "Human Rights Watch, 'Iran: Account for Missing Protesters', 2009" },
        { year: 2021, title: "Internet Censorship Tightens Further", desc: "Regime accelerated plans for a 'National Information Network' — an isolated Iranian intranet designed to cut citizens off from the global internet.", src: "Freedom House, 'Freedom on the Net', 2021" }
    ],
    "7-12": [
        { year: 1988, title: "'Death Commissions' Begin Interrogations", desc: "Three-member 'death commissions' began interrogating political prisoners. Those who refused to denounce their beliefs were sent directly to execution.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2020, title: "Mustafa Salehi Executed for 2018 Protests", desc: "Mustafa Salehi executed in connection with 2018 Dey protests, convicted based on a forced confession obtained under torture.", src: "Iran Human Rights, 'Mustafa Salehi Executed', 2020" },
        { year: 2005, title: "Dissident Blogger Killed Under Torture", desc: "Akbar Mohammadi, student leader imprisoned since the 1999 protests, died in Evin Prison under suspicious circumstances. His family reported torture marks.", src: "Human Rights Watch, 'Iran: Prison Death', 2006" }
    ],
    "7-13": [
        { year: 1988, title: "Thousands Executed in Weeks", desc: "The 1988 massacre claimed thousands of lives within weeks. Prisoners were executed in groups, their bodies buried in mass graves at Khavaran cemetery.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2019, title: "UK Tanker Crew Held Hostage", desc: "IRGC continued to hold the crew of the seized British tanker Stena Impero, using them as bargaining chips in diplomatic negotiations.", src: "BBC News, July 2019" },
        { year: 2003, title: "Canadian Parliament Demands Kazemi Investigation", desc: "Canadian Parliament called for an independent investigation into Zahra Kazemi's death in Evin. Iran refused all cooperation.", src: "Reuters, July 2003" }
    ],
    "7-14": [
        { year: 1988, title: "Mojahedin Prisoners Massacred", desc: "Members and supporters of the Mojahedin-e Khalq were the primary targets of the 1988 massacre. Asked one question — 'Are you still loyal?' — and executed if they said yes.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2022, title: "Regime Increases Surveillance Technology", desc: "Iran expanded deployment of Chinese-manufactured surveillance systems to monitor citizens, using facial recognition and AI to enforce dress codes.", src: "Freedom House, 'Freedom on the Net', 2022" },
        { year: 2011, title: "Mousavi and Karroubi House Arrest Continues", desc: "Green Movement leaders remained under house arrest without charges or trial. Their families reported they were denied medical care and visitors.", src: "Amnesty International, 'Iran: Free Opposition Leaders', 2011" }
    ],
    "7-15": [
        { year: 1988, title: "Leftist Prisoners Targeted in Massacre", desc: "After Mojahedin supporters, the death commissions turned to leftist prisoners — members of Fadaiyan, Tudeh, and other organizations.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2021, title: "Khuzestan Death Toll Rises", desc: "Death toll from Khuzestan water protests continued to rise as more victims were identified. Regime forces had used live ammunition against unarmed civilians.", src: "Amnesty International, 'Iran: Khuzestan Killings', 2021" },
        { year: 2005, title: "Kurdish Activist Shivan Qaderi Killed", desc: "Kurdish activist Shivan Qaderi shot dead by security forces in Mahabad. His death sparked widespread protests across Kurdish regions.", src: "Human Rights Watch, 'Iran: Kurdish Protests', 2005" }
    ],
    "7-16": [
        { year: 1988, title: "Bodies Buried in Mass Graves at Night", desc: "Executed prisoners were buried in mass graves at Khavaran cemetery under cover of darkness. Families were not notified of deaths or burial locations.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 2015, title: "Jason Rezaian Trial Concludes Behind Closed Doors", desc: "Washington Post journalist Jason Rezaian's closed-door trial concluded. He had been held for over a year on fabricated espionage charges.", src: "Washington Post, 'Jason Rezaian', 2015" },
        { year: 2003, title: "Zahra Kazemi's Death Sparks Outrage", desc: "Zahra Kazemi's death in custody from brain hemorrhage caused international outrage. A cover-up was already underway inside the regime.", src: "RSF, 'Zahra Kazemi', 2003" }
    ],
    "7-17": [
        { year: 1988, title: "Montazeri Protests Massacre — Loses Position", desc: "Khomeini's designated successor Ayatollah Montazeri protested the mass executions, calling them a crime. Khomeini stripped him of the succession.", src: "Montazeri Memoirs, published posthumously" },
        { year: 2020, title: "Three Protesters Sentenced to Death", desc: "Amirhossein Moradi, Saeed Tamjidi, and Mohammad Rajabi sentenced to death for November 2019 protests. Massive international campaign demanded clemency.", src: "Amnesty International, 'Iran: Halt Executions of Three Protesters', 2020" },
        { year: 2012, title: "Cyber Police Established to Monitor Online Activity", desc: "Iran established FATA (cyber police) to monitor and arrest citizens for online expression. Social media posts became grounds for imprisonment.", src: "Freedom House, 'Freedom on the Net', 2012" }
    ],
    "7-18": [
        { year: 1994, title: "AMIA Bombing in Buenos Aires", desc: "A massive truck bomb destroyed the AMIA Jewish community center in Buenos Aires, killing 85 people. Argentine investigation concluded Iran and Hezbollah were responsible.", src: "AMIA Special Prosecutor, Argentina", url: "https://www.justice.gov/archive/opa/pr/2007/November/07_nsd_921.html", deaths: 85 },
        { year: 2009, title: "Rafsanjani Delivers Critical Friday Sermon", desc: "Former President Rafsanjani gave a Friday sermon acknowledging the crisis and calling for release of detained protesters — a rare crack in the establishment.", src: "BBC News, July 2009" },
        { year: 2022, title: "Heat and Water Crisis in Southern Iran", desc: "Extreme heat combined with water mismanagement created humanitarian crisis in southern Iran. Regime's corruption and neglect devastated civilian infrastructure.", src: "Reuters, July 2022" }
    ],
    "7-19": [
        { year: 1988, title: "Families Told Their Relatives Are Dead", desc: "Families of 1988 massacre victims began receiving terse notifications — or no notification at all — that their loved ones had been executed.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2009, title: "Detained Journalists Forced to Confess", desc: "Imprisoned journalists from Newsweek, BBC, and other outlets forced to make televised confessions admitting to foreign conspiracy.", src: "CPJ, 'Iran: Jailed Journalists', 2009" },
        { year: 2014, title: "Execution of Kurdish Activist Hossein Khezri", desc: "Kurdish political activist Hossein Khezri executed on national security charges. He had been held for years on death row.", src: "Kurdistan Human Rights Network, 2014" }
    ],
    "7-20": [
        { year: 1981, title: "More Than 100 Executed in One Week", desc: "Over 100 political prisoners executed in a single week at Evin Prison. Firing squads operated at dawn and dusk without pause.", src: "Amnesty International, 'Iran: Political Executions', 1982" },
        { year: 2021, title: "Protests Spread from Khuzestan to Other Provinces", desc: "Water shortage protests in Khuzestan inspired solidarity protests across Iran. Security forces deployed massively to prevent spread.", src: "Amnesty International, 'Iran: Protest Crackdown', 2021" },
        { year: 2011, title: "Journalist Isa Saharkhiz Imprisoned", desc: "Journalist and media critic Isa Saharkhiz sentenced to 3 years in prison for criticizing the Supreme Leader. His son was also arrested.", src: "CPJ, 'Iran: Journalist Isa Saharkhiz', 2011" }
    ],
    "7-21": [
        { year: 1988, title: "Khavaran Cemetery: Mass Grave of 1988 Victims", desc: "Bodies of massacre victims dumped in trenches at Khavaran cemetery. The site would become a place of pilgrimage for families — repeatedly vandalized by the regime.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 2009, title: "Detained Protesters Report Rape in Prison", desc: "Male and female Green Movement detainees reported being raped in custody. Mehdi Karroubi publicly disclosed the abuse, which the regime denied.", src: "Reuters, August 2009" },
        { year: 2015, title: "Shahram Ahmadi and 5 Others Executed", desc: "Six Sunni Kurdish prisoners executed together at Rajai Shahr prison, all convicted based on forced confessions and denied fair trials.", src: "Amnesty International, 'Iran: Mass Execution of Sunni Prisoners', 2016" }
    ],
    "7-22": [
        { year: 1988, title: "Massacre Spreads to Prisons Nationwide", desc: "The 1988 prison massacre extended from Tehran to prisons across Iran. Death commissions traveled to provincial prisons to conduct mass executions.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2020, title: "Execution of Navid Afkari Imminent", desc: "Reports emerged that champion wrestler Navid Afkari faced imminent execution despite a global campaign for clemency. Athletes and leaders pleaded for his life.", src: "Amnesty International, 'Iran: Save Navid Afkari', 2020" },
        { year: 2010, title: "Green Movement Anniversary Blocked", desc: "Security forces blocked all attempts to hold gatherings marking the anniversary of the 2009 stolen election. Dozens arrested preemptively.", src: "Human Rights Watch, 'Iran: Green Movement Anniversary', 2010" }
    ],
    "7-23": [
        { year: 1999, title: "Student Uprising Crushed — Mass Arrests", desc: "After six days, the July 1999 student uprising was crushed. Thousands arrested, hundreds imprisoned for years. Ahmad Batebi's bloodied shirt photo went viral.", src: "Human Rights Watch, 'Iran: Student Protests', 1999" },
        { year: 2014, title: "Jason Rezaian Arrested at Home", desc: "Washington Post Tehran bureau chief Jason Rezaian arrested at his home with his wife. He would be held in Evin for 544 days on espionage charges.", src: "Washington Post, 'Jason Rezaian', 2014" },
        { year: 1985, title: "Mass Execution of Drug Offenders", desc: "Regime began mass execution of drug offenders under new legislation. Hundreds killed annually, disproportionately from ethnic minorities.", src: "Amnesty International, Annual Report 1986" }
    ],
    "7-24": [
        { year: 1988, title: "Khomeini's Death Fatwa Continues", desc: "The execution of political prisoners under Khomeini's fatwa continued unabated. Estimates of total killed range from 4,000 to over 30,000.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2021, title: "Security Forces Kill More Khuzestan Protesters", desc: "More civilians killed in Khuzestan as security forces fired on protesters demanding water. Regime imposed internet blackouts to conceal the violence.", src: "Iran Human Rights, July 2021" },
        { year: 2012, title: "Nasrin Sotoudeh Released — Then Re-Arrested Later", desc: "Human rights lawyer Nasrin Sotoudeh temporarily released from Evin. She would be arrested again in 2018 and sentenced to 38 years.", src: "Amnesty International, 'Iran: Nasrin Sotoudeh', 2012" }
    ],
    "7-25": [
        { year: 1988, title: "Surviving Prisoners Describe Horror", desc: "Surviving prisoners later described the horror of the 1988 massacre — hearing execution volleys, watching cellmates taken away and never returning.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2016, title: "Kurdish Political Prisoners Executed", desc: "Three Kurdish political prisoners executed at Rajai Shahr prison after years on death row. All had been tortured into confessing.", src: "Kurdistan Human Rights Network, 2016" },
        { year: 2009, title: "Ayatollah Montazeri Condemns Green Crackdown", desc: "Grand Ayatollah Montazeri, who had protested the 1988 massacre, condemned the violent crackdown on Green Movement protesters as un-Islamic.", src: "Reuters, July 2009" }
    ],
    "7-26": [
        { year: 1981, title: "Regime Executes Opposition Leaders", desc: "Senior members of opposition organizations executed after show trials. The regime systematically eliminated any potential alternative leadership.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2020, title: "Iran Conducts Missile Tests Amid Tensions", desc: "IRGC conducted provocative missile tests while its allies targeted US forces in the region, risking wider conflict that would endanger Iranian civilians.", src: "Reuters, July 2020" },
        { year: 2004, title: "Journalists Arrested En Masse", desc: "Iran arrested more journalists than any other country in 2004. Over 20 journalists imprisoned at any given time during the year.", src: "CPJ, 'Attacks on the Press 2004'" }
    ],
    "7-27": [
        { year: 1988, title: "1988 Massacre: Largest Mass Execution Since WWII", desc: "The 1988 prison massacre was the largest mass execution of political prisoners since World War II. The regime has never been held accountable.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2019, title: "British Tanker Crew Released After 73 Days", desc: "IRGC released the British tanker Stena Impero after 73 days of illegal seizure, demonstrating the regime's willingness to use piracy as state policy.", src: "BBC News, September 2019" },
        { year: 2006, title: "Kurdish Protests Erupt After Activist Killed", desc: "Widespread protests in Kurdish cities after security forces killed demonstrators. Regime responded with mass arrests and military deployment.", src: "Human Rights Watch, 'Iran: Stop Crackdown on Kurdish Protests', 2006" }
    ],
    "7-28": [
        { year: 1988, title: "Families Search for Disappeared Prisoners", desc: "Families of political prisoners frantically searched prisons for information about loved ones. Many discovered their relatives had already been executed.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 2018, title: "Currency Protests Spread Nationwide", desc: "Protests over the collapsed rial spread to dozens of cities. Citizens chanted 'Death to the Dictator' as regime corruption destroyed the economy.", src: "Reuters, July 2018" },
        { year: 2009, title: "Karroubi Reveals Prison Rape of Detainees", desc: "Opposition leader Mehdi Karroubi published letter detailing sexual abuse and rape of detained Green Movement protesters in regime prisons.", src: "Reuters, August 2009" }
    ],
    "7-29": [
        { year: 1988, title: "Execution Lists Grow Daily", desc: "Death commissions added names to execution lists daily. No lawyer, no appeal, no mercy. Prisoners' fate decided in minutes.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2021, title: "Protests Spread to Isfahan and Tehran", desc: "Solidarity protests with Khuzestan water protesters spread to Isfahan and Tehran. Security forces cracked down violently across the country.", src: "Amnesty International, 'Iran: Stop Killing Protesters', 2021" },
        { year: 2004, title: "Atefeh Rajabi's Execution Approaches", desc: "16-year-old Atefeh Rajabi Sahaaleh, victim of sexual abuse, sat on death row in Neka. Her judge personally arranged for the execution.", src: "Amnesty International, 'Iran: The Last Executioner of Children', 2007" }
    ],
    "7-30": [
        { year: 1988, title: "Massacre Victims Include Women and Teenagers", desc: "Women and teenagers were among the massacre victims. Some female prisoners were subjected to forced 'marriages' and raped before execution.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2022, title: "Kurdish Kolbars Shot at Border", desc: "Kurdish border couriers (kolbars) continued to be shot and killed by Iranian border guards. At least 61 kolbars killed in 2022 alone.", src: "Kurdistan Human Rights Network, Annual Report 2022" },
        { year: 2013, title: "Hassan Rouhani Inaugurated", desc: "Hassan Rouhani inaugurated as president promising engagement with the world. His government would oversee more executions than any modern Iranian president.", src: "Reuters, August 2013" }
    ],
    "7-31": [
        { year: 1988, title: "Khavaran Becomes a Killing Field", desc: "Khavaran cemetery transformed into a killing field as hundreds of massacre victims were buried in mass graves. Families' attempts to visit were blocked.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 2009, title: "Iran's Supreme Leader Admits Some Torture", desc: "Under intense pressure, Khamenei acknowledged some abuses at Kahrizak but blamed low-ranking officials. No senior figures were held accountable.", src: "Reuters, August 2009" },
        { year: 2016, title: "20 Sunni Prisoners Executed in One Week", desc: "At least 20 Sunni prisoners, mostly Kurds, executed in a single week at Rajai Shahr prison in one of the largest mass executions in years.", src: "Amnesty International, 'Iran: Mass Execution', Aug 2016" }
    ],

    // ===================== AUGUST =====================

    "8-1": [
        { year: 1988, title: "Prison Massacre Continues Into Second Month", desc: "The 1988 prison massacre entered its second month with no sign of stopping. Executions continued at prisons across the country.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2016, title: "Kurdish Journalist Executed", desc: "Kurdish journalist and photographer executed on charges of 'enmity against God.' His reporting on life in Kurdistan was deemed a national security crime.", src: "RSF, 'Iran: Kurdish Journalist Executed', 2016" },
        { year: 2009, title: "Show Trials of Reformists Continue", desc: "Regime continued staging show trials of prominent reformists, journalists, and activists, forcing them to make false confessions on state television.", src: "Human Rights Watch, 'Iran: Stop Show Trials', 2009" }
    ],
    "8-2": [
        { year: 1988, title: "Leftist Prisoners Interrogated by Death Commissions", desc: "The death commissions shifted focus to leftist prisoners, asking them about their religious beliefs. Those who identified as atheists or agnostics were executed.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2022, title: "Salman Rushdie Stabbed in New York", desc: "Author Salman Rushdie stabbed on stage in New York, 33 years after Khomeini's fatwa calling for his death. Iranian media praised the attack.", src: "BBC News, August 2022", url: "https://www.bbc.com/news/world-us-canada-62521080" },
        { year: 2018, title: "Economic Protests Spread", desc: "Protests over economic collapse spread to dozens of cities. Citizens blamed regime corruption and military spending abroad for their poverty.", src: "Amnesty International, 'Iran: End Crackdown on Protesters', 2018" }
    ],
    "8-3": [
        { year: 1988, title: "Families Discover Loved Ones Executed", desc: "Families visiting prisons were told their relatives had been executed and buried, with no prior notification and no information about burial locations.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 2021, title: "Raisi Inaugurated — 'Butcher of Tehran'", desc: "Ebrahim Raisi, member of the 1988 death commission, inaugurated as president. Human rights groups called him the 'Butcher of Tehran.'", src: "Amnesty International, 'Iran: Raisi Must Be Investigated', 2021" },
        { year: 2014, title: "Gay Men Executed for Consensual Relations", desc: "Iran continued to execute men for consensual homosexual relations. Iran was one of six countries imposing the death penalty for homosexuality.", src: "Human Rights Watch, 'Iran: Discrimination and Violence Against LGBT People', 2010" }
    ],
    "8-4": [
        { year: 1988, title: "Prisoners Refuse to Recant — Face Death", desc: "Political prisoners who refused to denounce their political beliefs or renounce their organizations were automatically sent to execution.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2019, title: "UK-Flagged Tanker Still Held by IRGC", desc: "IRGC continued holding the British-flagged tanker and its international crew hostage in Bandar Abbas port.", src: "BBC News, August 2019" },
        { year: 2010, title: "Sakineh Mohammadi Ashtiani Faces Stoning", desc: "Sakineh Mohammadi Ashtiani's sentence of death by stoning for adultery sparked global outrage. International pressure eventually prevented the stoning.", src: "Amnesty International, 'Iran: Stop Stoning Sakineh', 2010" }
    ],
    "8-5": [
        { year: 1988, title: "Execution Pace Reaches Peak", desc: "The 1988 massacre reached its peak intensity, with hundreds executed per week across Iran's prison system.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2009, title: "Ahmadinejad Inaugurated Despite Fraud", desc: "Ahmadinejad inaugurated for second term despite stolen election. Opposition boycotted the ceremony; several reformist lawmakers refused to attend.", src: "Reuters, August 2009" },
        { year: 2022, title: "Drought and Water Crisis Continue", desc: "Iran's water crisis, caused by regime mismanagement and corruption, worsened across multiple provinces. Citizens left without basic water supply.", src: "Reuters, August 2022" }
    ],
    "8-6": [
        { year: 1991, title: "Shapour Bakhtiar Assassinated in Paris", desc: "Former Prime Minister Shapour Bakhtiar assassinated by Iranian agents at his home in Paris. His bodyguard was also killed. Assassins traced to Iranian embassy.", src: "Reuters, August 6, 1991", url: "https://www.bbc.com/news/world-europe-29854426" },
        { year: 2023, title: "One Year Since Woman Life Freedom Uprising", desc: "One year after Mahsa Amini's death sparked the Woman Life Freedom uprising, regime maintained its crackdown. Over 500 killed, 20,000+ arrested.", src: "Iran Human Rights, Annual Report 2023" },
        { year: 2004, title: "Journalists Banned from Covering Protests", desc: "Regime banned all media coverage of protests and public demonstrations. Journalists who defied the ban faced immediate arrest.", src: "CPJ, 'Iran: Media Blackout', 2004" }
    ],
    "8-7": [
        { year: 1988, title: "Montazeri's Protest Letter to Khomeini", desc: "Montazeri wrote to Khomeini protesting the massacre, calling it a crime that would haunt the regime. Khomeini responded by stripping his succession.", src: "Montazeri Memoirs, published posthumously" },
        { year: 2018, title: "Ramin Hossein Panahi Executed Despite Torture Claims", desc: "Kurdish activist Ramin Hossein Panahi executed despite documented evidence that his confession was obtained through severe torture.", src: "Amnesty International, 'Iran: Kurdish Activist Executed', 2018" },
        { year: 2015, title: "Journalist Sentenced to 7 Years", desc: "Journalist sentenced to 7 years in prison for 'insulting the Supreme Leader.' The charge was based on social media posts.", src: "CPJ, 'Iran: Journalist Sentenced', 2015" }
    ],
    "8-8": [
        { year: 1988, title: "Mass Graves at Khavaran Grow", desc: "Mass graves at Khavaran cemetery expanded as more victims of the ongoing massacre were buried in secret. Bulldozers covered the evidence.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 2022, title: "Cultural Repression of Music and Art", desc: "Regime arrested musicians, filmmakers, and artists for creating works deemed un-Islamic. Cultural expression remained criminalized.", src: "PEN International, 'Iran: Cultural Repression', 2022" },
        { year: 2009, title: "Reformist Politicians Put on Trial", desc: "Prominent reformist politicians including former vice president Mohammad Ali Abtahi put on show trial, visibly broken and reading scripted confessions.", src: "Human Rights Watch, 'Iran: Show Trials', 2009" }
    ],
    "8-9": [
        { year: 1979, title: "Provisional Government Powerless", desc: "Bazargan's provisional government was powerless as revolutionary komitehs and the IRGC seized real control. Democratic governance was dead on arrival.", src: "Reuters, 1979" },
        { year: 2016, title: "Nuclear Scientist Shahram Amiri Executed", desc: "Nuclear scientist Shahram Amiri executed for espionage after voluntarily returning to Iran from the US. His return was supposed to be celebrated.", src: "BBC News, August 2016" },
        { year: 2019, title: "Nasrin Sotoudeh's Sentence Upheld on Appeal", desc: "Appeals court upheld Nasrin Sotoudeh's 38-year sentence and 148 lashes, confirming the regime's determination to punish her for defending human rights.", src: "Amnesty International, 'Iran: Sotoudeh Sentence Upheld', 2019" }
    ],
    "8-10": [
        { year: 1988, title: "Provincial Prison Massacres", desc: "Death commissions traveled to provincial prisons across Iran, conducting mass interrogations and executions far from international attention.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2018, title: "Protests Spread to Isfahan and Shiraz", desc: "Anti-regime protests over economic collapse spread to Isfahan, Shiraz, and other major cities. Security forces used water cannons and live ammunition.", src: "Reuters, August 2018" },
        { year: 2004, title: "Reformist MPs Stage Sit-In", desc: "Over 100 reformist parliamentarians staged a sit-in to protest the mass disqualification of candidates, but were powerless against the Guardian Council.", src: "Human Rights Watch, 'Iran: Reformists Protest', 2004" }
    ],
    "8-11": [
        { year: 1979, title: "Free Press Era Ends", desc: "The brief period of press freedom after the revolution ended as the regime shut down all publications that questioned clerical authority.", src: "CPJ, 'Attacks on the Press', 1980" },
        { year: 2023, title: "Toomaj Salehi Remains on Death Row", desc: "Rapper Toomaj Salehi remained on death row for songs supporting the Woman Life Freedom protests. International musicians campaigned for his release.", src: "Amnesty International, 'Iran: Free Toomaj Salehi', 2023" },
        { year: 2012, title: "Earthquake Victims Denied Aid", desc: "Earthquake in East Azerbaijan killed over 300 people. Regime's response was inadequate, with victims left without shelter for months.", src: "Reuters, August 2012" }
    ],
    "8-12": [
        { year: 1988, title: "Massacre Begins to Wind Down", desc: "After six weeks of mass executions, the pace began to slow, but sporadic killings continued. The total death toll would never be fully determined.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2022, title: "Salman Rushdie Attack Praised by Iranian Media", desc: "Iranian state media and regime officials praised the stabbing attack on Salman Rushdie, calling it 'divine retribution.' The fatwa remains in effect.", src: "Reuters, August 2022" },
        { year: 2006, title: "Kurdistan Crackdown Intensifies", desc: "Regime intensified military operations and arrests in Kurdish regions following ongoing protests and unrest throughout 2005-2006.", src: "Human Rights Watch, 'Iran: Kurdistan Crackdown', 2006" }
    ],
    "8-13": [
        { year: 1988, title: "Survivors Bear Witness", desc: "Surviving prisoners of the 1988 massacre began secretly documenting what they had witnessed, compiling testimonies that would emerge years later.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2021, title: "Raisi Government Cracks Down Harder", desc: "The Raisi government signaled an even harder line on dissent, appointing known hardliners to key security and intelligence positions.", src: "Human Rights Watch, World Report 2022" },
        { year: 2010, title: "Stoning Sentence for Sakineh Sparks Global Campaign", desc: "The case of Sakineh Mohammadi Ashtiani, sentenced to stoning, became a global cause. Millions signed petitions demanding Iran abolish stoning.", src: "Amnesty International, 'Iran: Stop Stoning', 2010" }
    ],
    "8-14": [
        { year: 1988, title: "Khavaran Families Threatened", desc: "Families who visited Khavaran cemetery to mourn massacre victims were threatened, photographed, and warned against speaking publicly.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 2019, title: "Dual Nationals Used as Hostages", desc: "Regime continued using imprisoned dual nationals as diplomatic bargaining chips. Multiple Western citizens held in Evin on fabricated charges.", src: "Human Rights Watch, 'Iran: Hostage Diplomacy', 2019" },
        { year: 2005, title: "Kurdish Unrest Across Western Iran", desc: "Widespread protests and unrest in Kurdish cities following the killing of Shivan Qaderi. Regime deployed military forces to restore control.", src: "Human Rights Watch, 'Iran: Kurdish Protests', 2005" }
    ],
    "8-15": [
        { year: 2004, title: "Atefeh Rajabi Hanged Publicly", desc: "16-year-old Atefeh Rajabi Sahaaleh publicly hanged in Neka for 'crimes against chastity.' She was a victim of rape and abuse. The judge personally placed the noose.", src: "Amnesty International, 'Iran: The Last Executioner of Children', 2007", url: "https://www.amnesty.org/en/documents/mde13/059/2007/en/" },
        { year: 2012, title: "Earthquake Response Reveals Regime Priorities", desc: "Regime's slow response to the East Azerbaijan earthquakes contrasted with billions spent on Syria and Lebanon militias.", src: "Reuters, August 2012" },
        { year: 1988, title: "1988 Massacre Aftermath", desc: "As the worst of the massacre subsided, the regime worked to erase all evidence, threatening families into silence and bulldozing mass graves.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" }
    ],
    "8-16": [
        { year: 1979, title: "Kurdish Cities Under Military Siege", desc: "Regime declared siege of major Kurdish cities. Artillery and air strikes targeted civilian areas. Thousands killed in the military campaign.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2022, title: "Hijab Enforcement Cameras Deployed", desc: "Regime deployed new surveillance cameras capable of detecting hijab violations in vehicles, automatically issuing fines and warnings to car owners.", src: "Amnesty International, 'Iran: Surveillance of Women', 2022" },
        { year: 2007, title: "Scholar Haleh Esfandiari Released from Evin", desc: "After months of international pressure, Iranian-American scholar Haleh Esfandiari released from Evin on bail. Part of systematic targeting of dual nationals.", src: "Human Rights Watch, 'Iran: Haleh Esfandiari Released', 2007" }
    ],
    "8-17": [
        { year: 1988, title: "Regime Covers Up Massacre Evidence", desc: "Regime systematically destroyed evidence of the 1988 massacre, including prisoner records, execution orders, and burial documentation.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2020, title: "Journalist Ruhollah Zam Lured and Kidnapped", desc: "Dissident journalist Ruhollah Zam, who ran the Amad News Telegram channel, was lured from France to Iraq and kidnapped by Iranian agents.", src: "RSF, 'Iran: Journalist Kidnapped', 2020" },
        { year: 2014, title: "Over 600 Executions Under Rouhani's First Year", desc: "President Rouhani's first full year in office saw over 600 executions — belying Western hopes that his administration would moderate.", src: "Iran Human Rights, Annual Report 2014" }
    ],
    "8-18": [
        { year: 1981, title: "Chief Justice and President Killed in Bombing", desc: "President Rajai and Prime Minister Bahonar killed in a bombing. The regime used the attack to justify intensifying executions of opposition.", src: "Reuters, August 1981" },
        { year: 2023, title: "Labor Activist Imprisoned for Organizing", desc: "Labor activists continued to be arrested for organizing strikes and demanding basic workers' rights. Independent unions remained illegal.", src: "Amnesty International, 'Iran: Free Labor Activists', 2023" },
        { year: 1999, title: "Student Uprising Aftermath — Trials Begin", desc: "Trials of students arrested during the July 1999 uprising began, with many sentenced to long prison terms based on tortured confessions.", src: "Human Rights Watch, 'Iran: Free Students', 1999" }
    ],
    "8-19": [
        { year: 1953, title: "CIA-MI6 Coup Against Mossadegh", desc: "The CIA and MI6 orchestrated a coup overthrowing democratically elected Prime Minister Mossadegh — setting in motion events that led to the 1979 revolution and 47 years of theocratic rule.", src: "CIA, 'The Battle for Iran', declassified 2013" },
        { year: 2016, title: "20 Sunni Kurds Executed in Mass Execution", desc: "At least 20 Sunni Kurdish prisoners executed in the largest mass execution in years. All convicted in grossly unfair trials.", src: "Amnesty International, 'Iran: Mass Execution of Sunni Men', Aug 2016" },
        { year: 2009, title: "Green Movement Goes Underground", desc: "After months of violent crackdown, the Green Movement was forced underground. The regime had successfully crushed the largest pro-democracy movement in decades.", src: "Human Rights Watch, World Report 2010" }
    ],
    "8-20": [
        { year: 1988, title: "Families Find Khavaran Mass Graves", desc: "Families searching for their executed loved ones discovered mass burial sites at Khavaran cemetery outside Tehran, confirming the regime's secret mass murder.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 2022, title: "Pre-Mahsa Amini Crackdowns on Women", desc: "Weeks before Mahsa Amini's arrest, regime had intensified hijab enforcement, foreshadowing the crackdown that would spark a nationwide uprising.", src: "Amnesty International, 'Iran: Intensified Hijab Crackdown', 2022" },
        { year: 2002, title: "Student Activist Arrested Again", desc: "Student activists from the 1999 uprising continued to face re-arrest and harassment years later. The regime maintained files on all participants.", src: "Human Rights Watch, 'Iran: Student Activists', 2002" }
    ],
    "8-21": [
        { year: 1981, title: "Mass Graves Fill Across Iran", desc: "Mass graves in cemeteries across Iran filled with bodies of executed political prisoners. Behesht-e Zahra in Tehran became a vast killing field.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2020, title: "Ruhollah Zam Sentenced to Death", desc: "Kidnapped journalist Ruhollah Zam sentenced to death for 'corruption on earth' for running a news channel that covered the 2017-2018 protests.", src: "RSF, 'Iran: Journalist Sentenced to Death', 2020" },
        { year: 2011, title: "Five Kurdish Activists Executed", desc: "Five Kurdish political activists executed despite international appeals. All five had been tortured and denied fair trials.", src: "Amnesty International, 'Iran: Kurdish Activists Executed', 2011" }
    ],
    "8-22": [
        { year: 1988, title: "1988 Massacre — The World's Silence", desc: "The international community largely failed to respond to the 1988 prison massacre. The regime's campaign of mass murder went effectively unpunished.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2015, title: "Kurdish Border Courier Shot Dead", desc: "Another Kurdish kolbar (border courier) shot dead by border guards while carrying goods to earn a living. Dozens killed annually in border shootings.", src: "Kurdistan Human Rights Network, 2015" },
        { year: 2009, title: "Political Prisoners Denied Lawyers", desc: "Green Movement detainees denied access to lawyers of their choosing, forced to accept regime-appointed attorneys who collaborated with prosecutors.", src: "Amnesty International, 'Iran: Fair Trial Denied', 2009" }
    ],
    "8-23": [
        { year: 1979, title: "Military Offensive Against Kurdistan Begins", desc: "Khomeini ordered a full military offensive against Kurdistan, calling it a jihad. Fighter jets bombed cities and villages, killing thousands of civilians.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2021, title: "Taliban Takeover Threatens Afghan Refugees in Iran", desc: "Taliban's return to power in Afghanistan left millions of Afghan refugees in Iran even more vulnerable to exploitation, forced military service, and deportation.", src: "Human Rights Watch, 'Iran: Afghan Refugees', 2021" },
        { year: 2013, title: "Baluch Prisoners Executed in Secret", desc: "Multiple Baluch prisoners executed in secret without family notification, continuing the pattern of disproportionate execution of ethnic minorities.", src: "Iran Human Rights, August 2013" }
    ],
    "8-24": [
        { year: 1981, title: "Thousands of Political Prisoners Held Without Trial", desc: "Thousands languished in Iran's prisons without charge or trial. Some would wait years before facing sham revolutionary courts.", src: "Amnesty International, Annual Report 1982" },
        { year: 2020, title: "Wrestler Navid Afkari Execution Imminent", desc: "International campaign to save wrestler Navid Afkari intensified as execution date approached. FIFA, IOC, and world leaders urged clemency.", src: "Amnesty International, 'Iran: Save Navid Afkari', 2020" },
        { year: 2006, title: "Teacher Trade Unionist Mahmoud Salehi Arrested", desc: "Kurdish labor activist and teacher Mahmoud Salehi arrested for organizing May Day gathering. He would spend years in and out of prison.", src: "Amnesty International, 'Iran: Free Mahmoud Salehi', 2006" }
    ],
    "8-25": [
        { year: 1988, title: "Last Phase of 1988 Massacre", desc: "The final phase of the prison massacre wound down, though sporadic executions continued into September. The full death toll may never be known.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2023, title: "Woman Life Freedom Anniversary Approaches", desc: "As the anniversary of Mahsa Amini's death approached, regime deployed massive security presence across Iran to prevent any commemorative gatherings.", src: "Amnesty International, 'Iran: Pre-Anniversary Crackdown', 2023" },
        { year: 2012, title: "Political Prisoner Mohammad Sadiq Kaboudvand Ill", desc: "Kurdish journalist and human rights activist Mohammad Sadiq Kaboudvand's health deteriorated in prison. He was denied adequate medical treatment for years.", src: "RSF, 'Iran: Free Mohammad Kaboudvand', 2012" }
    ],
    "8-26": [
        { year: 1979, title: "Kurdish Autonomy Demands Met with Violence", desc: "Regime responded to Kurdish political demands with pure military force, beginning a decades-long campaign of persecution against the Kurdish people.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2018, title: "Iran's Economy in Freefall", desc: "Iran's economy collapsed under weight of regime corruption, mismanagement, and sanctions. Inflation soared while regime leaders maintained lavish lifestyles.", src: "Reuters, 2018" },
        { year: 2007, title: "Police Crack Down on 'Un-Islamic' Dress", desc: "Regime launched 'Operation Chastity,' arresting thousands of women and men for 'un-Islamic' appearance in a campaign of cultural terrorism.", src: "Human Rights Watch, 'Iran: Stop Persecuting Women', 2007" }
    ],
    "8-27": [
        { year: 1988, title: "Khavaran Families Mourn in Secret", desc: "Families of 1988 massacre victims began secret pilgrimages to Khavaran cemetery to mourn. Security forces surveilled and harassed them.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 2020, title: "Global Campaign Fails to Save Navid Afkari", desc: "Despite unprecedented international campaign including personal appeals from world leaders, the regime refused to commute Navid Afkari's death sentence.", src: "Amnesty International, 'Iran: Navid Afkari', 2020" },
        { year: 2010, title: "Kurdish Journalist Imprisoned", desc: "Kurdish journalist sentenced to 11 years for reporting on human rights abuses in Kurdish regions. His reporting was deemed espionage.", src: "RSF, 'Iran: Kurdish Journalist Sentenced', 2010" }
    ],
    "8-28": [
        { year: 1981, title: "Regime Installs Khamenei as President", desc: "Ali Khamenei installed as president after the assassination of Rajai. He would later become Supreme Leader, ruling Iran with an iron fist for over 35 years.", src: "Reuters, October 1981" },
        { year: 2022, title: "Crackdown on Independent Media Intensifies", desc: "Regime arrested and silenced independent journalists and citizen reporters ahead of what would become the Woman Life Freedom uprising.", src: "CPJ, 'Iran: Journalist Arrests', 2022" },
        { year: 2003, title: "Iran Admits to Having Nuclear Program", desc: "Under international pressure, Iran acknowledged a covert nuclear enrichment program, raising tensions while the regime continued domestic repression.", src: "IAEA, 'Iran Report', 2003" }
    ],
    "8-29": [
        { year: 1988, title: "Iran-Iraq Ceasefire — No Peace for Prisoners", desc: "While the Iran-Iraq war ended, the war against Iran's own citizens continued. The 1988 massacre was carried out under the cover of the ceasefire.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2019, title: "Teachers' Union Leader Re-Arrested", desc: "Teachers' union leaders re-arrested for continuing to organize despite repeated imprisonment. The right to form independent unions remained denied.", src: "Education International, 'Iran: Free Teachers', 2019" },
        { year: 2014, title: "LGBTQ Individuals Face Execution", desc: "Iran continued executing individuals for consensual same-sex relations. LGBTQ Iranians lived in constant fear of persecution and death.", src: "Human Rights Watch, 'Iran: LGBTQ Rights', 2014" }
    ],
    "8-30": [
        { year: 1981, title: "Prime Minister Rajai and PM Bahonar Killed", desc: "A bomb killed President Rajai and Prime Minister Bahonar. The regime used the attack to justify escalating its already massive execution campaign.", src: "Reuters, August 1981" },
        { year: 2020, title: "COVID Deaths in Prisons Undercounted", desc: "Despite dozens of prisoner deaths from COVID-19, regime continued to deny adequate medical care and refused to release political prisoners.", src: "Amnesty International, 'Iran: COVID in Prisons', 2020" },
        { year: 2005, title: "Ahmadinejad Appoints Hard-Line Security Chiefs", desc: "President Ahmadinejad appointed hardline security and intelligence chiefs, signaling escalation of domestic repression and confrontation abroad.", src: "Human Rights Watch, World Report 2006" }
    ],
    "8-31": [
        { year: 1988, title: "1988 Massacre Winds Down — Thousands Dead", desc: "As the worst of the 1988 massacre subsided, an estimated 4,000 to 30,000 political prisoners had been executed in approximately two months.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2022, title: "Regime Tightens Internet Controls Before Anniversary", desc: "Regime further restricted internet access and deployed new filtering technologies ahead of the anniversary of 2019 protests.", src: "Freedom House, 'Freedom on the Net', 2022" },
        { year: 2013, title: "Chemical Weapons Attack in Syria — Iran's Role", desc: "Assad regime used chemical weapons in Ghouta, killing over 1,400 civilians. Iran provided military and intelligence support to the Assad regime's atrocities.", src: "Human Rights Watch, 'Syria: Government Likely Culprit', 2013" }
    ],

    // ===================== SEPTEMBER =====================

    "9-1": [
        { year: 1981, title: "Executions Continue at Industrial Scale", desc: "Three months after the June 20 crackdown, executions continued at industrial scale. Hundreds more killed through the fall of 1981.", src: "Amnesty International, Annual Report 1982" },
        { year: 2020, title: "Navid Afkari's Execution Date Set", desc: "Despite worldwide pleas from athletes, heads of state, and human rights organizations, the regime set an execution date for wrestler Navid Afkari.", src: "Amnesty International, 'Iran: Navid Afkari', 2020" },
        { year: 2013, title: "Teachers' Union Leader Imprisoned", desc: "Esmail Abdi, head of the Iranian Teachers' Trade Association, arrested for organizing teachers' protests. He would spend years in prison.", src: "Education International, 'Iran: Free Esmail Abdi', 2013" }
    ],
    "9-2": [
        { year: 1981, title: "Political Prisoners Executed Without Trial", desc: "Regime executed political prisoners who had never been formally charged or tried. Summary execution was standard practice.", src: "Amnesty International, 'Iran: Political Executions', 1982" },
        { year: 2022, title: "Morality Police Expand Operations", desc: "Weeks before Mahsa Amini's arrest, the morality police expanded patrols and arrests of women for hijab violations across Tehran.", src: "Amnesty International, 'Iran: Stop Policing Women's Bodies', 2022" },
        { year: 2015, title: "Kurdish Kolbar Shot at Border", desc: "Kurdish kolbars (border couriers) continued to be shot by border guards. The impoverished Kurdish community relied on border trade for survival.", src: "Kurdistan Human Rights Network, 2015" }
    ],
    "9-3": [
        { year: 1988, title: "Sporadic Executions Continue Post-Massacre", desc: "Though the worst of the 1988 massacre had passed, sporadic executions of political prisoners continued through September and beyond.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2020, title: "World Reacts to Navid Afkari's Impending Execution", desc: "IOC President Thomas Bach, FIFA, and world leaders made direct appeals to Iran to spare Navid Afkari. The regime ignored all pleas.", src: "BBC News, September 2020" },
        { year: 2007, title: "Academic Freedom Under Attack", desc: "Regime forced retirement of additional professors and expanded 'starred' student lists — students barred from education for political activities.", src: "Human Rights Watch, World Report 2008" }
    ],
    "9-4": [
        { year: 1981, title: "Revolutionary Courts Expand to All Provinces", desc: "Revolutionary courts now operated in every province, processing and executing political prisoners far from Tehran and international attention.", src: "Amnesty International, Annual Report 1982" },
        { year: 2022, title: "Woman Life Freedom Protests Foreshadowed", desc: "Growing frustration with hijab enforcement and economic collapse created conditions for the uprising that would erupt within weeks.", src: "Human Rights Watch, World Report 2023" },
        { year: 2012, title: "Blogger Sattar Beheshti Arrested by Cyber Police", desc: "Blogger Sattar Beheshti arrested by FATA cyber police for criticizing the regime. He would be tortured to death within a week.", src: "CPJ, 'Iran: Blogger Tortured to Death', 2012" }
    ],
    "9-5": [
        { year: 1979, title: "Kurdish Fighters Resist Regime Assault", desc: "Kurdish peshmerga fighters defended their communities against the regime's military onslaught. Civilians caught in crossfire suffered tremendous casualties.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2020, title: "Three November Protesters Face Execution", desc: "Three young men — Moradi, Tamjidi, and Rajabi — faced execution for participation in November 2019 protests. Their forced confessions were broadcast on TV.", src: "Amnesty International, 'Iran: Halt Three Executions', 2020" },
        { year: 2016, title: "Mass Execution at Rajai Shahr", desc: "25 Sunni prisoners executed in a mass execution at Rajai Shahr prison, drawing international condemnation.", src: "Amnesty International, 'Iran: Mass Execution', 2016" }
    ],
    "9-6": [
        { year: 1982, title: "War Continues — Regime Refuses Peace", desc: "Khomeini refused all peace proposals, declaring the war would continue until the 'liberation of Jerusalem through Baghdad.' Hundreds of thousands more would die.", src: "Human Rights Watch, 'Needless Deaths in the Gulf War', 1991" },
        { year: 2023, title: "Anniversary Crackdown Begins", desc: "As the anniversary of Mahsa Amini's death approached, regime arrested dozens of activists and families of killed protesters preemptively.", src: "Amnesty International, 'Iran: Pre-Anniversary Arrests', 2023" },
        { year: 2011, title: "Filmmaker Rasoulof Wins Cannes Prize Under Ban", desc: "Mohammad Rasoulof won the Un Certain Regard prize at Cannes while banned from filmmaking and under travel ban in Iran.", src: "BBC News, May 2011" }
    ],
    "9-7": [
        { year: 1981, title: "Regime Attacks Kurdish Regions Again", desc: "Fresh military offensive against Kurdish regions as regime sought to crush all resistance. Air force bombed villages and cities.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2022, title: "Jina (Mahsa) Amini Arrested by Morality Police", desc: "22-year-old Kurdish-Iranian woman Jina (Mahsa) Amini arrested by morality police at a Tehran metro station for allegedly violating hijab laws.", src: "Amnesty International, 'Iran: Mahsa Amini', 2022" },
        { year: 2015, title: "Hajj Stampede Kills Over 400 Iranians", desc: "Over 400 Iranian pilgrims killed in a stampede at the Hajj in Saudi Arabia. Regime used the tragedy for propaganda while continuing executions at home.", src: "Reuters, September 2015" }
    ],
    "9-8": [
        { year: 1979, title: "Regime Bans Independent Political Organizations", desc: "Khomeini's government moved to ban independent political organizations, labor unions, and civil society groups, establishing one-party theocratic rule.", src: "Amnesty International, Annual Report 1980" },
        { year: 2020, title: "Navid Afkari Executed Despite Global Outcry", desc: "The regime executed champion wrestler Navid Afkari in secret, notifying his family only after the fact. The world condemned the barbaric act.", src: "BBC News, September 12, 2020", url: "https://www.bbc.com/news/world-middle-east-54121109", deaths: 1 },
        { year: 2005, title: "New Nuclear Standoff Begins", desc: "Iran resumed uranium enrichment, escalating the nuclear standoff. Regime used nationalist sentiment over the nuclear program to distract from domestic repression.", src: "Reuters, September 2005" }
    ],
    "9-9": [
        { year: 1988, title: "Families Forbidden from Mourning", desc: "Regime forbade families from holding mourning ceremonies for 1988 massacre victims. Any display of grief was treated as political opposition.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2020, title: "World Condemns Navid Afkari's Execution", desc: "International community, athletes, and human rights organizations condemned the execution of Navid Afkari. The IOC said it was 'shocked and saddened.'", src: "Reuters, September 2020" },
        { year: 2014, title: "Political Prisoners on Mass Hunger Strike", desc: "Over a dozen political prisoners at Evin launched a mass hunger strike to protest inhumane conditions and lack of due process.", src: "HRANA, September 2014" }
    ],
    "9-10": [
        { year: 1981, title: "Amnesty Documents Thousands of Executions", desc: "Amnesty International documented thousands of political executions since the June 20 crackdown, calling it a systematic campaign of extermination.", src: "Amnesty International, 'Iran: Political Executions', 1982" },
        { year: 2022, title: "Mahsa Amini in Coma After Morality Police Custody", desc: "After being detained by morality police, Jina (Mahsa) Amini fell into a coma. Witnesses reported she was beaten in the police van.", src: "Iran Human Rights, September 2022" },
        { year: 2001, title: "Post-9/11 — Iran's Terror Network Exposed", desc: "After 9/11, international focus on terrorism exposed Iran's network of proxy militias, but the regime continued supporting Hezbollah, Hamas, and others.", src: "US State Department, 'State Sponsors of Terrorism', 2002" }
    ],
    "9-11": [
        { year: 1979, title: "Khomeini Targets Remaining Opposition", desc: "Khomeini intensified efforts to eliminate all remaining political opposition, declaring any form of dissent equivalent to war against Islam.", src: "Amnesty International, Annual Report 1980" },
        { year: 2022, title: "Mahsa Amini's Family Arrives at Hospital", desc: "Amini's family rushed to Kasra Hospital in Tehran. Doctors reported severe brain trauma consistent with a blow to the head.", src: "Iran Human Rights, September 2022" },
        { year: 2003, title: "Canadian-Iranian Journalist Zahra Kazemi Killed", desc: "The death of Zahra Kazemi in July 2003 continued to generate international pressure. Iran refused to allow repatriation of her body.", src: "Reuters, September 2003" }
    ],
    "9-12": [
        { year: 1982, title: "Regime Extends War — More Child Soldiers", desc: "As the war with Iraq extended into its third year, the regime increased recruitment of child soldiers through the Basij militia.", src: "IHRDC, 'Basij and Child Soldiers', 2014" },
        { year: 2020, title: "Navid Afkari's Brothers Still Imprisoned", desc: "After Navid Afkari's execution, his brothers Vahid and Habib remained in prison, subjected to ongoing torture and harassment.", src: "Amnesty International, 'Iran: Free Afkari Brothers', 2020" },
        { year: 2015, title: "Jason Rezaian Convicted in Closed Trial", desc: "Washington Post journalist Jason Rezaian convicted on espionage charges after a trial entirely closed to the public. No evidence was presented.", src: "Washington Post, September 2015" }
    ],
    "9-13": [
        { year: 1981, title: "Forced Confessions Become Routine", desc: "Tortured political prisoners routinely paraded on state television to make false confessions, a practice of psychological warfare against the population.", src: "Human Rights Watch, 'Like the Dead in Their Coffins', 2004" },
        { year: 2022, title: "Brain Scans Show Mahsa Amini's Injuries", desc: "Medical records leaked showing Mahsa Amini suffered skull fracture and brain hemorrhage while in morality police custody.", src: "Iran Human Rights, September 2022" },
        { year: 2004, title: "Iran Threatens Nuclear Escalation", desc: "Regime threatened to resume enrichment activities, using nuclear brinkmanship to distract from domestic human rights abuses.", src: "Reuters, September 2004" }
    ],
    "9-14": [
        { year: 1981, title: "Evin Prison Overflowing", desc: "Evin Prison held thousands beyond capacity. Political prisoners packed into cells designed for far fewer, with disease rampant and food scarce.", src: "Amnesty International, Annual Report 1982" },
        { year: 2022, title: "Mahsa Amini Dies in Custody", desc: "Jina (Mahsa) Amini was declared dead on September 16, but reports indicate she may have died on September 14. The regime tried to conceal the exact circumstances.", src: "BBC News, September 2022" },
        { year: 2019, title: "Drone Attack on Saudi Oil Facility", desc: "Iran-backed drones and missiles struck Saudi Aramco oil facilities, temporarily halving Saudi oil production. The regime denied involvement.", src: "Reuters, September 2019" }
    ],
    "9-15": [
        { year: 1982, title: "Prisoners Executed for Distributing Leaflets", desc: "Young people executed for the 'crime' of distributing political leaflets. The death penalty applied to virtually any form of political expression.", src: "Amnesty International, Annual Report 1983" },
        { year: 2022, title: "Vigils for Mahsa Amini Attacked", desc: "Security forces attacked vigils held for Mahsa Amini outside the hospital. Women removed their headscarves in protest — the beginning of the uprising.", src: "Amnesty International, 'Iran: Mahsa Amini', 2022" },
        { year: 2008, title: "Iran's IRGC Designated as Terrorist", desc: "International pressure grew to designate the IRGC as a terrorist organization for its role in supporting terrorist groups across the Middle East.", src: "US Treasury Department, 2008" }
    ],
    "9-16": [
        { year: 2022, title: "Mahsa Amini Dies — Woman Life Freedom Uprising Begins", desc: "22-year-old Jina (Mahsa) Amini died in morality police custody. Her death sparked the Woman Life Freedom uprising — the largest protests in Iran since 1979.", src: "Amnesty International, 'Iran: Mahsa Amini's Death', Sep 2022", url: "https://www.amnesty.org/en/latest/news/2022/09/iran-authorities-brutality-against-mourners-at-funeral-of-mahsa-amini/", deaths: 551 },
        { year: 1979, title: "Kurdish Cities Under Siege", desc: "Regime forces besieged Kurdish cities as the military campaign against Kurdistan intensified. Civilians bore the brunt of the violence.", src: "IHRDC, 'Crimes Against the Kurds', 2011" },
        { year: 2010, title: "Political Prisoners Go on Hunger Strike", desc: "Multiple political prisoners launched hunger strikes protesting inhumane conditions, denial of medical care, and unfair imprisonment.", src: "HRANA, September 2010" }
    ],
    "9-17": [
        { year: 1992, title: "Mykonos Restaurant Assassination in Berlin", desc: "Iranian intelligence agents assassinated Kurdish Democratic Party leaders Sadegh Sharafkandi, Fattah Abdoli, Homayoun Ardalan, and Nouri Dehkordi at the Mykonos restaurant in Berlin.", src: "IHRDC, 'Murder at Mykonos', 2007", url: "https://iranhrdc.org/murder-at-mykonos-anatomy-of-a-political-assassination/", deaths: 4 },
        { year: 2022, title: "Protests Spread Across Iran", desc: "Protests over Mahsa Amini's death spread from Kurdistan to Tehran and dozens of other cities. Women burned headscarves and cut their hair in public.", src: "Human Rights Watch, 'Iran: Security Forces Fire on Protesters', 2022" },
        { year: 1981, title: "Regime Consolidates One-Party Rule", desc: "With all opposition eliminated, killed, or imprisoned, the regime consolidated total one-party theocratic rule under the Supreme Leader.", src: "Amnesty International, Annual Report 1982" }
    ],
    "9-18": [
        { year: 2022, title: "Internet Shut Down Nationwide", desc: "Regime imposed near-total internet shutdown to prevent protesters from communicating and documenting security force violence against civilians.", src: "NetBlocks, 'Iran Internet Shutdown', Sep 2022" },
        { year: 1981, title: "Teenagers Executed for Political Activity", desc: "The regime continued executing teenagers for political activities including membership in opposition groups or even distributing leaflets.", src: "Amnesty International, 'Iran: Political Executions', 1982" },
        { year: 2014, title: "Jailed Journalist Goes on Hunger Strike", desc: "Imprisoned journalists launched hunger strikes protesting unjust imprisonment and inhumane conditions in Iranian prisons.", src: "CPJ, 'Iran: Jailed Journalists', 2014" }
    ],
    "9-19": [
        { year: 2022, title: "'Woman, Life, Freedom' Chant Sweeps Iran", desc: "The Kurdish slogan 'Jin, Jiyan, Azadi' (Woman, Life, Freedom) became the rallying cry of the nationwide uprising against the Islamic Republic.", src: "BBC News, September 2022" },
        { year: 1980, title: "Iran-Iraq War Begins", desc: "Iraq invaded Iran, beginning an 8-year war that would kill over a million people. The regime used the war to consolidate power and suppress all dissent.", src: "Reuters, September 22, 1980" },
        { year: 2009, title: "Quds Day — Green Protesters Attacked", desc: "Green Movement supporters who tried to protest during Quds Day rallies were violently attacked by security forces and pro-regime thugs.", src: "Amnesty International, 'Iran: Quds Day Violence', 2009" }
    ],
    "9-20": [
        { year: 2022, title: "Security Forces Kill Protesters in Kurdistan", desc: "Security forces used live ammunition against protesters in Sanandaj, Mahsa Amini's hometown, and other Kurdish cities. Multiple killed.", src: "Iran Human Rights, September 2022" },
        { year: 1981, title: "Regime Executes Former Allies", desc: "The regime executed members of the Tudeh Party and other groups that had initially supported the revolution, demonstrating that loyalty offered no protection.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2015, title: "Stampede Victims' Families Denied Information", desc: "Families of Iranians killed in the Hajj stampede were denied information and compensation, with the regime using their deaths for political purposes.", src: "Reuters, September 2015" }
    ],
    "9-21": [
        { year: 2022, title: "Universities Join the Uprising", desc: "University students across Iran joined the protests, staging sit-ins and demonstrations on campuses. Security forces raided dormitories.", src: "Human Rights Watch, 'Iran: Student Protests', 2022" },
        { year: 1982, title: "Political Prisoners Used as Hostages", desc: "Regime held political prisoners as leverage, threatening to execute them if opposition groups didn't surrender. Many were killed regardless.", src: "Amnesty International, Annual Report 1983" },
        { year: 2011, title: "UN Establishes Iran Human Rights Monitor", desc: "UN Human Rights Council established a Special Rapporteur on Iran, acknowledging the systematic nature of the regime's human rights violations.", src: "UN Human Rights Council, 2011" }
    ],
    "9-22": [
        { year: 1980, title: "Iran-Iraq War — Eight Years of Horror Begins", desc: "The Iran-Iraq war officially began, ultimately killing over a million people. The regime used it to crush domestic opposition under the guise of wartime security.", src: "Reuters, September 22, 1980" },
        { year: 2022, title: "Bloody Friday in Zahedan", desc: "Security forces opened fire on worshippers after Friday prayers in Zahedan, killing at least 66 people in what became known as 'Bloody Friday.'", src: "Amnesty International, 'Iran: Zahedan Massacre', 2022", url: "https://www.amnesty.org/en/latest/news/2022/10/iran-at-least-66-people-killed-in-zahedan-crackdown/", deaths: 66 },
        { year: 2013, title: "Rouhani Addresses UN — Executions Continue", desc: "President Rouhani spoke at the UN about engagement and moderation while his government executed hundreds at home.", src: "Human Rights Watch, 'Iran: Rouhani's Empty Promises', 2013" }
    ],
    "9-23": [
        { year: 2022, title: "Schoolgirls Join Woman Life Freedom Protests", desc: "Schoolgirls across Iran joined the uprising, removing headscarves and chanting against the regime in their classrooms and schoolyards.", src: "BBC News, October 2022" },
        { year: 1981, title: "Regime Tightens Media Blackout", desc: "Regime imposed total media blackout on execution numbers and prison conditions, making independent verification of killings nearly impossible.", src: "CPJ, 'Attacks on the Press', 1982" },
        { year: 2016, title: "Narges Mohammadi Re-Arrested", desc: "Human rights defender Narges Mohammadi re-arrested and returned to prison. She would spend years behind bars for opposing the death penalty.", src: "Amnesty International, 'Iran: Free Narges Mohammadi', 2016" }
    ],
    "9-24": [
        { year: 2022, title: "Nika Shakarami Disappears During Protests", desc: "16-year-old Nika Shakarami disappeared after attending a protest in Tehran. Her body was found days later showing signs of violence. The regime denied killing her.", src: "BBC News, October 2022", url: "https://www.bbc.com/news/world-middle-east-63171489" },
        { year: 1982, title: "War Economy Devastates Civilians", desc: "The war economy devastated ordinary Iranians while regime officials enriched themselves. Rationing and shortages became permanent features of life.", src: "Reuters, 1982" },
        { year: 2015, title: "Stampede Deaths Strain Iran-Saudi Relations", desc: "Death of over 400 Iranian pilgrims in the Hajj stampede further strained Iran-Saudi relations, but the regime used the tragedy for domestic propaganda.", src: "Reuters, September 2015" }
    ],
    "9-25": [
        { year: 2022, title: "Hadis Najafi Shot Dead at Protest", desc: "23-year-old Hadis Najafi, who went viral for tying her hair back before joining protests in Karaj, was shot dead by security forces.", src: "Iran Human Rights, September 2022" },
        { year: 1981, title: "Families of Executed Denied Bodies", desc: "Regime routinely denied families the bodies of executed relatives. Burial locations kept secret, mourning forbidden.", src: "Amnesty International, Annual Report 1982" },
        { year: 2003, title: "Nobel Peace Prize for Shirin Ebadi", desc: "Iranian human rights lawyer Shirin Ebadi awarded the Nobel Peace Prize. The regime initially downplayed the award and later confiscated her medal.", src: "Nobel Prize Committee, October 2003" }
    ],
    "9-26": [
        { year: 2022, title: "Protests Enter Second Week — Regime Escalates", desc: "As protests entered their second week, regime deployed special forces and IRGC units. Death toll rose as security forces used shotgun pellets and live ammunition.", src: "Amnesty International, 'Iran: Crackdown on Protesters', 2022" },
        { year: 1988, title: "Aftermath of 1988 Massacre — Silence Imposed", desc: "The regime imposed total silence about the 1988 massacre, threatening families of victims and erasing all records of the mass executions.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2013, title: "Phone Call Between Obama and Rouhani", desc: "Historic phone call between Obama and Rouhani raised hopes for change. Rouhani's government would execute more people than any since the 1980s.", src: "Reuters, September 2013" }
    ],
    "9-27": [
        { year: 2022, title: "Sarina Esmailzadeh Killed by Security Forces", desc: "16-year-old Sarina Esmailzadeh killed by security forces during protests. Regime forced her family to say she committed suicide.", src: "Iran Human Rights, October 2022" },
        { year: 1980, title: "Iraqi Invasion — Regime Uses War as Excuse", desc: "The Iraqi invasion gave the regime a pretext to arrest and execute dissidents under wartime emergency powers.", src: "Amnesty International, Annual Report 1981" },
        { year: 2010, title: "Green Movement Leaders Still Under House Arrest", desc: "Mousavi and Karroubi remained under house arrest without charges or trial — a form of indefinite detention without due process.", src: "Amnesty International, 'Iran: Free Opposition Leaders', 2010" }
    ],
    "9-28": [
        { year: 2022, title: "Abadan Protesters Join Uprising", desc: "Protesters in Abadan, still angry over the Metropol building collapse, joined the nationwide Woman Life Freedom uprising.", src: "Human Rights Watch, 'Iran: Protests', 2022" },
        { year: 1981, title: "More Opposition Leaders Executed", desc: "Remaining leaders of opposition groups captured and executed. The regime eliminated an entire generation of political activists.", src: "Boroumand Foundation, Omid Memorial Database" },
        { year: 2019, title: "Nasrin Sotoudeh Appeals Rejected", desc: "All appeals of Nasrin Sotoudeh's 38-year sentence were rejected, confirming the regime's determination to silence the iconic human rights lawyer.", src: "Amnesty International, 'Iran: Sotoudeh Appeals Rejected', 2019" }
    ],
    "9-29": [
        { year: 2022, title: "Oil Workers Threaten to Join Strikes", desc: "Oil workers in Bushehr and Assaluyeh threatened to join the uprising, raising the specter of the 1979 oil strikes that helped topple the Shah.", src: "Reuters, October 2022" },
        { year: 1982, title: "Regime Launches Ramadan Executions", desc: "Executions continued even during the holy month of Ramadan, demonstrating the regime's total disregard for the religious principles it claimed to uphold.", src: "Amnesty International, Annual Report 1983" },
        { year: 2015, title: "Mass Grave Site Threatened with Destruction", desc: "Reports that regime planned to build on Khavaran mass grave site, destroying evidence of the 1988 massacre.", src: "Amnesty International, 'Iran: Protect Khavaran', 2015" }
    ],
    "9-30": [
        { year: 2022, title: "Over 100 Killed in First Two Weeks of Protests", desc: "At least 100 people killed by security forces in the first two weeks of the Woman Life Freedom uprising. True death toll believed higher.", src: "Iran Human Rights, September 2022" },
        { year: 1980, title: "Abadan Refinery Bombed — Civilians Suffer", desc: "Iraqi bombing of Abadan refinery caused massive civilian casualties and displacement. Regime used civilian suffering for propaganda.", src: "Reuters, September 1980" },
        { year: 2014, title: "Reyhaneh Jabbari's Execution Imminent", desc: "Despite worldwide campaign for clemency, the regime prepared to execute Reyhaneh Jabbari, who had killed her rapist in self-defense.", src: "Amnesty International, 'Iran: Stop Execution of Reyhaneh Jabbari', 2014" }
    ],

    // ===================== OCTOBER =====================

    "10-1": [
        { year: 2022, title: "Nationwide General Strike Called", desc: "Workers and shopkeepers observed a general strike in solidarity with the Woman Life Freedom uprising, shutting down bazaars in dozens of cities.", src: "Reuters, October 2022" },
        { year: 1981, title: "Regime Consolidates Terror Apparatus", desc: "IRGC and Intelligence Ministry consolidated their terror apparatus, establishing the surveillance and repression infrastructure that operates to this day.", src: "IHRDC, 'History of the IRGC', 2008" },
        { year: 2013, title: "Amnesty Reports on Torture Epidemic", desc: "Amnesty International documented systematic torture across Iran's prison system, including flogging, electric shocks, and sexual violence.", src: "Amnesty International, 'Iran: Torture of Prisoners', 2013" }
    ],
    "10-2": [
        { year: 2022, title: "Sharif University Siege", desc: "Security forces besieged Sharif University of Technology, firing tear gas and paintball rounds at students. Many trapped inside, some arrested.", src: "Human Rights Watch, 'Iran: Sharif University Under Siege', 2022" },
        { year: 1983, title: "Marine Barracks Bombing in Beirut", desc: "Truck bomb destroyed US Marine barracks in Beirut, killing 241 American servicemen. The attack was carried out by Hezbollah with Iranian direction and funding.", src: "FBI, 'Hezbollah and the Beirut Barracks Bombing'", deaths: 241 },
        { year: 2009, title: "Green Protesters Given Long Sentences", desc: "Revolutionary courts handed down sentences of 6-15 years to Green Movement protesters in proceedings lacking any due process.", src: "Amnesty International, 'Iran: Unfair Trials of Protesters', 2009" }
    ],
    "10-3": [
        { year: 2022, title: "Kurdish Cities Under Military Siege", desc: "Regime deployed military forces to Kurdish cities of Sanandaj, Saqqez, and Mahabad. Armored vehicles patrolled streets as protests continued.", src: "Kurdistan Human Rights Network, October 2022" },
        { year: 1981, title: "Child Soldiers Recruited for War", desc: "Basij militia began large-scale recruitment of children for the Iran-Iraq war, promising martyrdom and paradise to boys as young as 12.", src: "IHRDC, 'Basij and Child Soldiers', 2014" },
        { year: 2017, title: "Political Prisoner Dies of Medical Neglect", desc: "Political prisoner died in custody from deliberate denial of medical treatment, continuing the regime's pattern of killing through medical neglect.", src: "HRANA, October 2017" }
    ],
    "10-4": [
        { year: 2022, title: "Workers Join General Strike", desc: "Workers in oil, petrochemical, and industrial sectors joined the general strike, threatening the regime's economic lifeline.", src: "Reuters, October 2022" },
        { year: 1982, title: "IRGC Expands Quds Force Operations", desc: "IRGC expanded Quds Force operations to Lebanon, creating and funding Hezbollah — which would become the world's most heavily armed non-state actor.", src: "IHRDC, 'History of the IRGC', 2008" },
        { year: 2010, title: "Stoning Sentence Draws Global Outrage", desc: "The case of Sakineh Mohammadi Ashtiani, sentenced to death by stoning, continued to draw worldwide condemnation and advocacy campaigns.", src: "Amnesty International, 'Iran: Stop Stoning', 2010" }
    ],
    "10-5": [
        { year: 2022, title: "Regime Cuts Internet for 40+ Days", desc: "Iran's internet remained severely restricted or completely shut down for over 40 consecutive days during the Woman Life Freedom uprising.", src: "NetBlocks, 'Iran Shutdown Timeline', 2022" },
        { year: 1980, title: "Bani-Sadr Protests Regime Violence", desc: "President Bani-Sadr protested the regime's violence against opposition groups, sealing his own political fate.", src: "Reuters, 1980" },
        { year: 2014, title: "Execution of Juvenile Offenders Condemned", desc: "UN condemned Iran for executing individuals for crimes committed as minors, calling it a flagrant violation of international law.", src: "UN Committee on the Rights of the Child, 2014" }
    ],
    "10-6": [
        { year: 2022, title: "Evin Prison Fire During Protests", desc: "Massive fire broke out at Evin Prison amid nationwide unrest. Gunfire heard inside the compound. At least 8 prisoners killed.", src: "BBC News, October 2022" },
        { year: 1981, title: "Mass Executions Mark Darkest Chapter", desc: "The period from June to October 1981 marked the darkest chapter yet in the Islamic Republic's history, with thousands executed.", src: "Amnesty International, Annual Report 1982" },
        { year: 2011, title: "Iranian Pastor Youcef Nadarkhani Faces Death", desc: "Christian pastor Youcef Nadarkhani sentenced to death for apostasy. International campaign eventually secured his release.", src: "Amnesty International, 'Iran: Pastor Nadarkhani', 2011" }
    ],
    "10-7": [
        { year: 2022, title: "Baluch Community Protests Continue", desc: "Despite the Zahedan massacre, the Baluch community continued weekly protests after Friday prayers, making it the most sustained resistance.", src: "Amnesty International, 'Iran: Zahedan Protests', 2022" },
        { year: 1983, title: "Hezbollah Bombs French Barracks in Beirut", desc: "Minutes after the US Marine barracks attack, another truck bomb destroyed the French paratrooper barracks, killing 58. Iran directed and funded both attacks.", src: "FBI, 'Beirut Bombing Investigation'" },
        { year: 2015, title: "Jason Rezaian's Closed-Door Verdict", desc: "Washington Post journalist Jason Rezaian received his verdict in a closed trial. He would be released in January 2016 as part of a prisoner exchange.", src: "Washington Post, October 2015" }
    ],
    "10-8": [
        { year: 2022, title: "Mahabad Uprising and Military Response", desc: "The Kurdish city of Mahabad rose up against the regime. Military forces besieged the city with tanks and armored vehicles.", src: "Kurdistan Human Rights Network, November 2022" },
        { year: 1988, title: "UN Ceasefire Takes Effect — Regime Turns Inward", desc: "With the Iran-Iraq war officially over, the regime turned its full repressive apparatus inward, having already massacred thousands of prisoners.", src: "Reuters, August 1988" },
        { year: 2004, title: "Nobel Laureate Shirin Ebadi Threatened", desc: "Nobel Peace Prize laureate Shirin Ebadi received death threats from regime-linked groups for her human rights advocacy.", src: "Amnesty International, 'Iran: Protect Shirin Ebadi', 2004" }
    ],
    "10-9": [
        { year: 2022, title: "Children Among Protest Victims", desc: "UNICEF and human rights groups confirmed that children as young as 10 were among those killed, arrested, and tortured during the uprising.", src: "UNICEF, 'Iran: Protect Children', November 2022" },
        { year: 1981, title: "Regime Formalizes Death Committees", desc: "Revolutionary courts formalized rapid-processing committees that would decide prisoners' fates in minutes — the precursors to the 1988 death commissions.", src: "Amnesty International, Annual Report 1982" },
        { year: 2019, title: "Hengaw Reports Kurdish Casualties", desc: "Hengaw Organization for Human Rights documented ongoing killing and arbitrary detention of Kurdish activists and civilians.", src: "Hengaw, Annual Report 2019" }
    ],
    "10-10": [
        { year: 2022, title: "Global Solidarity with Iranian Uprising", desc: "Protests in solidarity with Iran's Woman Life Freedom uprising held in over 150 cities worldwide. Millions demanded accountability.", src: "Reuters, October 2022" },
        { year: 1984, title: "CIA Station Chief Kidnapped in Beirut", desc: "Hezbollah, funded and directed by Iran, kidnapped CIA Station Chief William Buckley in Beirut. He was tortured and killed in captivity.", src: "CIA, 'William Buckley Investigation'" },
        { year: 2011, title: "Iran Assassination Plot in Washington", desc: "US authorities foiled an Iranian plot to assassinate the Saudi ambassador on American soil, demonstrating the regime's willingness to commit terrorism anywhere.", src: "FBI, 'Iran Assassination Plot', 2011" }
    ],
    "10-11": [
        { year: 2022, title: "Crackdown Intensifies — Mass Arrests", desc: "Regime escalated crackdowns with mass arrests of protesters, journalists, lawyers, and activists. Over 15,000 arrested since the uprising began.", src: "Human Rights Watch, 'Iran: Mass Arrests', 2022" },
        { year: 1983, title: "Baha'i Underground Education Begins", desc: "Banned from higher education, the Baha'i community established the Baha'i Institute for Higher Education (BIHE), conducting classes in private homes.", src: "Baha'i International Community, 'Closed Doors', 2005" },
        { year: 2006, title: "Nuclear Enrichment Resumes", desc: "Iran resumed uranium enrichment, escalating tensions with the international community while continuing to execute and imprison citizens at home.", src: "IAEA Report, October 2006" }
    ],
    "10-12": [
        { year: 2022, title: "Niloufar Hamedi and Elahe Mohammadi Imprisoned", desc: "Journalists Niloufar Hamedi and Elahe Mohammadi, who broke the Mahsa Amini story and covered her funeral, arrested and charged with espionage.", src: "CPJ, 'Iran: Journalists Arrested', 2022" },
        { year: 1981, title: "Khamenei Survives Assassination Attempt", desc: "Ali Khamenei survived a bombing that permanently injured his right arm. The attack was used to justify further intensification of executions.", src: "Reuters, June 1981" },
        { year: 2020, title: "Ruhollah Zam Executed", desc: "Dissident journalist Ruhollah Zam, kidnapped from Iraq by Iranian agents, was executed. He had been sentenced to death for running a news channel.", src: "RSF, 'Iran: Journalist Executed', Dec 2020", url: "https://rsf.org/en/news/iran-executes-journalist-ruhollah-zam", deaths: 1 }
    ],
    "10-13": [
        { year: 2022, title: "Protesters Chant 'Death to the Dictator'", desc: "Protesters across Iran chanted 'Death to Khamenei' and 'This is the year of blood — Seyyed Ali will be toppled,' directly challenging the Supreme Leader.", src: "BBC News, October 2022" },
        { year: 1979, title: "Provisional Government Impotent", desc: "Bazargan's provisional government was completely sidelined as revolutionary komitehs and the IRGC controlled the country.", src: "Reuters, 1979" },
        { year: 2012, title: "Sattar Beheshti Tortured to Death", desc: "Blogger Sattar Beheshti tortured to death in Evin Prison just days after his arrest for criticizing the regime online. He was 35 years old.", src: "CPJ, 'Iran: Blogger Dies Under Torture', November 2012" }
    ],
    "10-14": [
        { year: 2022, title: "Bazaar Workers Strike in Solidarity", desc: "Bazaar merchants and shopkeepers across Iran joined the general strike, closing their shops in solidarity with the Woman Life Freedom uprising.", src: "Reuters, October 2022" },
        { year: 1988, title: "Regime Destroys Evidence of Massacre", desc: "Regime bulldozed sections of Khavaran cemetery and other mass grave sites to destroy evidence of the 1988 prison massacre.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2007, title: "Iranian Dissidents Targeted in Turkey", desc: "Iranian dissidents in Turkey faced kidnapping, assassination, and forced return attempts by regime agents operating across borders.", src: "Human Rights Watch, 'Iran: Targeting Dissidents Abroad', 2007" }
    ],
    "10-15": [
        { year: 2022, title: "Death Toll Passes 200", desc: "Iran Human Rights confirmed over 200 people killed by security forces since the start of the Woman Life Freedom uprising, including children.", src: "Iran Human Rights, October 2022" },
        { year: 1981, title: "Political Executions Continue Unabated", desc: "Five months after the June 20 crackdown, political executions continued. The regime showed no signs of slowing its campaign of terror.", src: "Amnesty International, Annual Report 1982" },
        { year: 2009, title: "Dissident Montazeri Dies Under House Arrest", desc: "Grand Ayatollah Montazeri, who had protested the 1988 massacre and the 2009 crackdown, died under house arrest. His funeral became a massive protest.", src: "BBC News, December 2009" }
    ],
    "10-16": [
        { year: 2022, title: "Workers at Isfahan Steel Mill Strike", desc: "Steel workers at the Isfahan steel mill joined the national strike, echoing the industrial strikes that helped topple the Shah in 1979.", src: "Reuters, October 2022" },
        { year: 1986, title: "Iran-Contra Affair Exposed", desc: "The Iran-Contra affair revealed the US had secretly sold arms to Iran. The regime used the affair to claim Western hypocrisy.", src: "Reuters, November 1986" },
        { year: 2014, title: "Political Prisoner's Family Harassed", desc: "Families of political prisoners routinely harassed, threatened, and arrested for speaking publicly about their loved ones' cases.", src: "HRANA, October 2014" }
    ],
    "10-17": [
        { year: 2022, title: "Regime Uses Pellet Guns on Protesters", desc: "Security forces used shotgun pellets against protesters, blinding and maiming dozens. Hospitals were ordered not to treat wounded protesters.", src: "Amnesty International, 'Iran: Shotgun Pellets', 2022" },
        { year: 1981, title: "Amnesty Calls for End to Executions", desc: "Amnesty International issued urgent appeal to end mass political executions in Iran, documenting at least 2,500 killed since June.", src: "Amnesty International, 'Iran: Political Executions', 1982" },
        { year: 2005, title: "Blogger Mojtaba Saminejad Sentenced", desc: "Blogger Mojtaba Saminejad sentenced to 2 years for his writings criticizing the regime — one of the first bloggers imprisoned in Iran.", src: "RSF, 'Iran: Blogger Sentenced', 2005" }
    ],
    "10-18": [
        { year: 2022, title: "Regime Threatens Protesters with Execution", desc: "Regime officials publicly threatened Woman Life Freedom protesters with execution, calling them 'mohareb' (enemy of God) — a charge carrying mandatory death.", src: "Iran Human Rights, October 2022" },
        { year: 1979, title: "US Embassy Seizure Preparations Begin", desc: "Students loyal to Khomeini began planning the seizure of the US embassy, which would result in the 444-day hostage crisis.", src: "Reuters, November 1979" },
        { year: 2016, title: "Kurdish Activists Arrested en Masse", desc: "Dozens of Kurdish political activists arrested in coordinated raids across Kurdish regions, many charged with national security offenses.", src: "Kurdistan Human Rights Network, 2016" }
    ],
    "10-19": [
        { year: 2022, title: "40th Day Memorial for Mahsa Amini", desc: "Massive demonstrations on the 40th day memorial of Mahsa Amini's death. Security forces fired on crowds in her hometown of Saqqez.", src: "BBC News, October 2022" },
        { year: 1981, title: "Revolutionary Guards Expand Powers", desc: "IRGC expanded its powers and organizational structure, becoming a parallel military and economic empire answerable only to the Supreme Leader.", src: "IHRDC, 'History of the IRGC', 2008" },
        { year: 2012, title: "Internet Censorship Reaches New Levels", desc: "Regime blocked access to virtually all VPN services and encrypted communications, attempting to create a closed domestic internet.", src: "Freedom House, 'Freedom on the Net', 2012" }
    ],
    "10-20": [
        { year: 2022, title: "Security Forces Storm Schools", desc: "Security forces entered girls' schools, beating and arresting students who had been chanting protest slogans and removing headscarves.", src: "Amnesty International, 'Iran: Protect Children', 2022" },
        { year: 1983, title: "Hezbollah Takes Western Hostages", desc: "Iran-backed Hezbollah began kidnapping Western hostages in Lebanon, holding them for years as diplomatic leverage. Iran directed the operations.", src: "AP, 'Hostage Crisis in Lebanon', 1992" },
        { year: 2015, title: "Jason Rezaian Sentenced to Prison", desc: "Washington Post journalist Jason Rezaian sentenced to an undisclosed prison term after closed-door trial on fabricated espionage charges.", src: "Washington Post, November 2015" }
    ],
    "10-21": [
        { year: 2022, title: "Abolfazl Adinezadeh Shot Dead at Age 17", desc: "17-year-old Abolfazl Adinezadeh shot dead by security forces during protests. He was among dozens of children killed in the crackdown.", src: "Iran Human Rights, November 2022" },
        { year: 1988, title: "Regime Denies 1988 Massacre Ever Happened", desc: "Regime officials flatly denied any mass execution had taken place, beginning a decades-long campaign of denial about the 1988 prison massacre.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2009, title: "House Arrest for Mousavi Becomes Permanent", desc: "It became clear that Green Movement leader Mir Hossein Mousavi's house arrest was intended to be permanent — no charges, no trial, no end date.", src: "Amnesty International, 'Iran: Free Mousavi', 2009" }
    ],
    "10-22": [
        { year: 2022, title: "Mass Protests on 40th Day of Hadis Najafi", desc: "Tens of thousands gathered for the 40th day memorial of Hadis Najafi, turning mourning ceremonies into massive anti-regime demonstrations.", src: "Reuters, October 2022" },
        { year: 1980, title: "Hostage Crisis Enters Second Year", desc: "The American embassy hostage crisis entered its second year with no resolution in sight, as the regime used the hostages for domestic propaganda.", src: "AP, 'Iran Hostage Crisis', 1980" },
        { year: 2015, title: "Mass Execution of Drug Offenders", desc: "Dozens executed for drug offenses in October 2015. Despite promises of reform, Iran continued mass executions under draconian drug laws.", src: "Iran Human Rights, October 2015" }
    ],
    "10-23": [
        { year: 1983, title: "Beirut Marine Barracks Bombing — 241 Killed", desc: "Iran-directed Hezbollah truck bombers killed 241 US Marines and 58 French paratroopers in Beirut — the deadliest terrorist attack against Americans before 9/11.", src: "FBI, 'Beirut Barracks Bombing Investigation'", url: "https://www.fbi.gov/history/famous-cases/beirut-barracks-bombing", deaths: 299 },
        { year: 2022, title: "Kurdish City Mahabad Under Siege", desc: "Regime deployed military forces to besiege the Kurdish city of Mahabad after days of intense protests, cutting off communications and movement.", src: "Kurdistan Human Rights Network, November 2022" },
        { year: 2000, title: "Khatami's Reforms Blocked Completely", desc: "President Khatami's attempt to push through press freedom and civil society reforms were completely blocked by the Guardian Council and judiciary.", src: "Human Rights Watch, World Report 2001" }
    ],
    "10-24": [
        { year: 2022, title: "Over 250 Killed in Woman Life Freedom Uprising", desc: "Death toll from the Woman Life Freedom uprising surpassed 250, with security forces using increasingly lethal force against unarmed civilians.", src: "Iran Human Rights, October 2022" },
        { year: 1981, title: "More Political Groups Banned and Destroyed", desc: "Regime completed the destruction of all political organizations, labor unions, and civil society groups that existed before and after the revolution.", src: "Amnesty International, Annual Report 1982" },
        { year: 2012, title: "EU Sanctions Iran Over Human Rights", desc: "European Union imposed additional sanctions on Iranian officials responsible for human rights violations. The regime denounced them as interference.", src: "EU Council Decision, October 2012" }
    ],
    "10-25": [
        { year: 2014, title: "Reyhaneh Jabbari Executed", desc: "26-year-old Reyhaneh Jabbari hanged for killing her rapist in self-defense. She had spent 7 years on death row. Her execution provoked worldwide outrage.", src: "Amnesty International, 'Iran: Reyhaneh Jabbari Executed', Oct 2014", url: "https://www.amnesty.org/en/latest/news/2014/10/iran-execution-reyhaneh-jabbari-deeply-disappointing/", deaths: 1 },
        { year: 2022, title: "Regime Issues First Protest Death Sentences", desc: "Revolutionary courts began issuing death sentences for Woman Life Freedom protesters, in proceedings lasting minutes with no real defense.", src: "Iran Human Rights, November 2022" },
        { year: 2003, title: "Shirin Ebadi Wins Nobel Peace Prize", desc: "Iranian lawyer Shirin Ebadi became the first Iranian and Muslim woman to win the Nobel Peace Prize for her defense of human rights.", src: "Nobel Prize Committee, October 2003" }
    ],
    "10-26": [
        { year: 2022, title: "Bloody Crackdown in Zahedan Continues", desc: "Regime continued its violent crackdown on the Baluch community in Zahedan and surrounding areas following the September 30 massacre.", src: "Amnesty International, 'Iran: Zahedan', 2022" },
        { year: 1979, title: "Iran Hostage Crisis Planning Underway", desc: "Students loyal to Khomeini finalized plans to seize the US embassy, a calculated act of state-sponsored terrorism.", src: "Reuters, November 1979" },
        { year: 2016, title: "Narges Mohammadi's Health Deteriorates in Prison", desc: "Human rights defender Narges Mohammadi's health deteriorated severely in prison. Regime denied her adequate medical care despite heart problems.", src: "Amnesty International, 'Iran: Free Narges Mohammadi', 2016" }
    ],
    "10-27": [
        { year: 2022, title: "Protests Enter 42nd Day", desc: "The Woman Life Freedom uprising proved to be the most sustained challenge to the regime since its founding, with protests continuing daily for over six weeks.", src: "Reuters, October 2022" },
        { year: 1988, title: "Families Discover Khavaran Through Word of Mouth", desc: "Word spread among families that their executed relatives were buried at Khavaran. Small groups began secretly visiting to leave flowers.", src: "Boroumand Foundation, 'Khavaran Memorial'" },
        { year: 2009, title: "Internet Restrictions Become Permanent", desc: "Internet restrictions imposed during the Green Movement became permanent features, with the regime building an increasingly sophisticated censorship apparatus.", src: "Freedom House, 'Freedom on the Net', 2009" }
    ],
    "10-28": [
        { year: 2022, title: "Death Toll Continues Rising", desc: "More protesters killed as security forces maintained their violent crackdown across the country. Children and teenagers continued to be among victims.", src: "Iran Human Rights, October 2022" },
        { year: 1981, title: "Prison Conditions Worsen", desc: "Conditions in Iran's overflowing prisons deteriorated further: rampant torture, disease, malnutrition, and complete denial of legal rights.", src: "Amnesty International, Annual Report 1982" },
        { year: 2017, title: "Dervish Activists Arrested", desc: "Regime continued its campaign against Gonabadi Sufi dervishes, arresting community leaders and demolishing prayer houses.", src: "Human Rights Watch, 'Iran: Dervishes Targeted', 2017" }
    ],
    "10-29": [
        { year: 2022, title: "Regime Blames Foreign Enemies for Uprising", desc: "Khamenei blamed the US, Israel, and Saudi Arabia for the uprising, refusing to acknowledge that his regime's brutality had sparked the revolution.", src: "BBC News, November 2022" },
        { year: 1980, title: "Iran-Iraq War Escalates — Civilians Bear Cost", desc: "As the war escalated, Iranian civilians bore the catastrophic cost while the regime channeled national resources into military operations.", src: "Human Rights Watch, 'Needless Deaths', 1991" },
        { year: 2013, title: "Amnesty Condemns Rouhani's Execution Record", desc: "Amnesty International condemned the Rouhani government for overseeing an unprecedented surge in executions despite promises of moderation.", src: "Amnesty International, 'Iran: Rouhani's Broken Promises', 2013" }
    ],
    "10-30": [
        { year: 2022, title: "Security Forces Attack Sharif University Again", desc: "Security forces raided Sharif University campus for the second time, arresting students participating in sit-in protests.", src: "Human Rights Watch, 'Iran: University Crackdowns', 2022" },
        { year: 1988, title: "1988 Massacre: Regime Refuses Investigation", desc: "Regime categorically refused any investigation into the 1988 prison massacre, threatening families who spoke about it with imprisonment.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2007, title: "Baha'i Institute Raided Again", desc: "Regime raided facilities of the Baha'i Institute for Higher Education, arresting instructors and confiscating educational materials.", src: "Baha'i International Community, 'BIHE Raids', 2007" }
    ],
    "10-31": [
        { year: 2022, title: "Over 300 Killed in Woman Life Freedom Uprising", desc: "Death toll from the Woman Life Freedom uprising surpassed 300, making it the deadliest crackdown since the November 2019 massacre.", src: "Iran Human Rights, November 2022" },
        { year: 1979, title: "Eve of US Embassy Seizure", desc: "On the eve of the embassy seizure, students loyal to Khomeini finalized their plans for what would become the longest hostage crisis in modern history.", src: "Reuters, November 1979" },
        { year: 2023, title: "Narges Mohammadi Awarded Nobel Peace Prize", desc: "Imprisoned human rights defender Narges Mohammadi awarded the 2023 Nobel Peace Prize while still behind bars in Evin Prison.", src: "Nobel Prize Committee, October 2023", url: "https://www.nobelprize.org/prizes/peace/2023/mohammadi/facts/" }
    ],

    // ===================== NOVEMBER =====================

    "11-1": [
        { year: 2022, title: "Woman Life Freedom Protests Continue", desc: "Protests continued into their seventh week, making the Woman Life Freedom uprising the longest sustained challenge to the Islamic Republic.", src: "Reuters, November 2022" },
        { year: 1979, title: "Khomeini Calls US the 'Great Satan'", desc: "Khomeini publicly called the United States the 'Great Satan,' establishing anti-American rhetoric as a cornerstone of the regime's ideology.", src: "BBC News, 'Iran: The Great Satan', 2019" },
        { year: 2013, title: "Mass Execution in Baluchestan", desc: "16 Baluch border guards killed in a militant attack, followed by regime execution of 16 Baluch prisoners in 'retaliation' — collective punishment.", src: "Amnesty International, 'Iran: Halt Retaliatory Executions', 2013" }
    ],
    "11-2": [
        { year: 2022, title: "Regime Uses Sexual Violence Against Detainees", desc: "CNN investigation documented systematic sexual violence against detained Woman Life Freedom protesters, including rape and sexual assault of men and women.", src: "CNN, 'Iran: Sexual Violence Against Detainees', November 2022" },
        { year: 1979, title: "Bazargan Government Resigns", desc: "Bazargan's provisional government resigned in protest, recognizing that democratic governance was impossible under Khomeini's theocracy.", src: "Reuters, November 1979" },
        { year: 2012, title: "Blogger Sattar Beheshti Confirmed Dead Under Torture", desc: "Death of blogger Sattar Beheshti confirmed. Parliamentary investigation revealed he was tortured to death by cyber police within days of his arrest.", src: "CPJ, 'Iran: Blogger Dies in Custody', November 2012" }
    ],
    "11-3": [
        { year: 1979, title: "52 American Hostages Taken at US Embassy", desc: "Students loyal to Khomeini seized the US embassy in Tehran, taking 52 diplomats hostage for 444 days — the longest hostage crisis in modern history.", src: "BBC News, 'Iran Hostage Crisis', 2019", url: "https://www.bbc.com/news/world-us-canada-36431160" },
        { year: 2022, title: "Mahabad Under Military Siege for Days", desc: "Kurdish city of Mahabad remained under military siege, with tanks in streets and snipers on rooftops. Communications cut to prevent documentation.", src: "Kurdistan Human Rights Network, November 2022" },
        { year: 2015, title: "Execution Rate Reaches New High", desc: "With over 800 executions already in 2015, Iran was on pace for the highest execution rate in decades, even under the 'moderate' Rouhani.", src: "Iran Human Rights, Annual Report 2015" }
    ],
    "11-4": [
        { year: 1979, title: "Embassy Hostage Crisis — World Watches in Horror", desc: "The embassy seizure shocked the world. The hostage-takers, with Khomeini's blessing, demanded the return of the Shah for trial.", src: "Reuters, November 1979" },
        { year: 2019, title: "Fuel Price Hike — Protests Erupt Nationwide", desc: "Regime's sudden 300% fuel price increase sparked protests in over 100 cities within hours. The response would be the bloodiest crackdown since 1988.", src: "Amnesty International, 'Iran: Thousands at Risk', November 2019" },
        { year: 2009, title: "Green Movement Student Day Protests", desc: "Students organized protests for Student Day (December 7), but security forces preemptively arrested organizers across universities.", src: "Human Rights Watch, 'Iran: Free Students', 2009" }
    ],
    "11-5": [
        { year: 2022, title: "Death Sentences for Protesters Fast-Tracked", desc: "Revolutionary courts fast-tracked death sentences for protesters, issuing at least 6 sentences in proceedings lasting under an hour.", src: "Iran Human Rights, November 2022" },
        { year: 1979, title: "Hostages Paraded Before Cameras", desc: "Blindfolded American hostages paraded before international media. The regime used the hostages as propaganda tools and diplomatic leverage.", src: "AP, November 1979" },
        { year: 1998, title: "Chain Murders: Dariush Foruhar and Wife Stabbed to Death", desc: "Dissident leader Dariush Foruhar and his wife Parvaneh found stabbed to death in their home — murdered by Intelligence Ministry agents in the most prominent of the Chain Murders.", src: "IHRDC, 'No One is Safe', 2009" }
    ],
    "11-6": [
        { year: 2022, title: "Protesters Shot in Multiple Cities", desc: "Security forces continued shooting protesters in multiple cities. Shotgun pellets caused mass blindings and serious injuries.", src: "Amnesty International, 'Iran: Stop Shooting Protesters', 2022" },
        { year: 1979, title: "Bazargan Fired — Theocracy Consolidated", desc: "With Bazargan gone, Khomeini appointed the Revolutionary Council as the governing body, completing the consolidation of theocratic power.", src: "Reuters, November 1979" },
        { year: 2012, title: "Filmmaker Jafar Panahi Wins Awards Under Ban", desc: "Despite being banned from filmmaking, Jafar Panahi continued making secret films that won international awards, documenting Iranian cultural resistance.", src: "BBC News, 'Panahi Wins Prize', 2012" }
    ],
    "11-7": [
        { year: 2022, title: "First Protest-Related Execution Carried Out", desc: "Mohsen Shekari became the first person executed in connection with the Woman Life Freedom protests, hanged for 'war against God.'", src: "Iran Human Rights, December 8, 2022" },
        { year: 1979, title: "International Outrage Over Hostage Crisis", desc: "UN Security Council demanded release of hostages. The regime defied international law, demonstrating its disregard for all norms of civilized behavior.", src: "UN Security Council Resolution 457, December 1979" },
        { year: 2005, title: "Execution of Juvenile Offender", desc: "Iran executed a young man for a crime committed at age 16, violating the Convention on the Rights of the Child which Iran had ratified.", src: "Amnesty International, 'Iran: Stop Executing Children', 2005" }
    ],
    "11-8": [
        { year: 2022, title: "Schoolgirls Continue to Defy Regime", desc: "Schoolgirls across Iran continued to defy the regime by removing headscarves in classrooms, tearing down pictures of Khamenei, and chanting protest slogans.", src: "BBC News, November 2022" },
        { year: 1998, title: "Chain Murders: Writers Mokhtari and Pouyandeh Killed", desc: "Writers Mohammad Mokhtari and Mohammad Jafar Pouyandeh found murdered in quick succession — strangled by Intelligence Ministry agents.", src: "PEN International, 'Iran: Chain Murders', 1998" },
        { year: 2010, title: "Nasrin Sotoudeh Arrested in Her Office", desc: "Human rights lawyer Nasrin Sotoudeh arrested at her law office and taken to Evin Prison, beginning her first major imprisonment.", src: "Amnesty International, 'Iran: Free Nasrin Sotoudeh', 2010" }
    ],
    "11-9": [
        { year: 2022, title: "Regime Threatens Celebrities Who Supported Protests", desc: "Regime arrested and threatened Iranian celebrities, athletes, and artists who expressed support for the Woman Life Freedom uprising.", src: "Human Rights Watch, 'Iran: Celebrity Arrests', 2022" },
        { year: 1979, title: "Hostage Crisis Continues — Diplomacy Fails", desc: "All diplomatic efforts to resolve the hostage crisis failed. The regime demanded impossible conditions, using the crisis to consolidate power.", src: "Reuters, November 1979" },
        { year: 1998, title: "Chain Murders Exposed", desc: "The body of Majid Sharif, another victim, was discovered. The series of killings became known as the Chain Murders (Ghatl-haye Zanjirei).", src: "IHRDC, 'No One is Safe', 2009" }
    ],
    "11-10": [
        { year: 2022, title: "Majidreza Rahnavard Executed Publicly", desc: "Majidreza Rahnavard publicly hanged from a crane in Mashhad in connection with the Woman Life Freedom protests — the second protester executed.", src: "Iran Human Rights, December 12, 2022" },
        { year: 1981, title: "Executions Approach 3,000 Mark", desc: "By November 1981, an estimated 3,000 political prisoners had been executed since the June 20 crackdown — less than five months earlier.", src: "Amnesty International, 'Iran: Political Executions', 1982" },
        { year: 2003, title: "Shirin Ebadi Accepts Nobel Prize", desc: "Shirin Ebadi accepted her Nobel Peace Prize in Oslo, using the platform to highlight Iran's human rights abuses. Regime officials boycotted the ceremony.", src: "Nobel Prize Committee, December 2003" }
    ],
    "11-11": [
        { year: 2022, title: "Artists and Athletes Arrested for Supporting Protests", desc: "Prominent Iranian actors, musicians, and athletes arrested for expressing solidarity with the Woman Life Freedom movement.", src: "PEN International, 'Iran: Artists Arrested', 2022" },
        { year: 1979, title: "Students at US Embassy Release Some Hostages", desc: "Hostage-takers released 13 hostages (women and African Americans), a calculated propaganda move. 52 remained captive.", src: "Reuters, November 1979" },
        { year: 2004, title: "Iran Refuses to Halt Nuclear Enrichment", desc: "Despite international pressure, Iran refused to halt uranium enrichment, using the nuclear program to rally nationalist sentiment and distract from rights abuses.", src: "IAEA, 'Iran Report', 2004" }
    ],
    "11-12": [
        { year: 2019, title: "Bloody November — Regime Opens Fire on Protesters", desc: "Following the fuel price protests, the regime imposed a near-total internet blackout and unleashed security forces who killed at least 1,500 people in days.", src: "Reuters Special Report, December 2019", url: "https://www.reuters.com/article/us-iran-protests-specialreport-idUSKBN1YR0QR", deaths: 1500 },
        { year: 1982, title: "Forced Veiling Enforcement Intensified", desc: "Regime escalated enforcement of mandatory hijab, arresting and publicly shaming women who resisted compulsory veiling.", src: "IHRDC, 'Gender Repression in Iran', 2013" },
        { year: 2008, title: "Shirin Ebadi's Office Shut Down", desc: "Regime shut down the office of Nobel laureate Shirin Ebadi's Defenders of Human Rights Center, confiscating files and computers.", src: "Amnesty International, 'Iran: Close of Ebadi's Office', 2008" }
    ],
    "11-13": [
        { year: 2019, title: "Internet Shut Down — Mass Killing Begins", desc: "Regime imposed a complete internet shutdown lasting over a week as security forces massacred protesters in the dark. At least 1,500 killed.", src: "Amnesty International, 'Iran: At Least 304 Killed', 2019" },
        { year: 1979, title: "International Condemnation of Hostage Taking", desc: "World governments condemned the hostage-taking. UN demanded immediate release. The regime ignored all demands.", src: "UN Security Council, November 1979" },
        { year: 2022, title: "Protest Death Toll Surpasses 350", desc: "At least 350 people confirmed killed during the Woman Life Freedom uprising, with the true toll believed to be significantly higher.", src: "Iran Human Rights, November 2022" }
    ],
    "11-14": [
        { year: 2019, title: "Mahshahr Massacre — Dozens Killed in Marshes", desc: "Security forces hunted and killed dozens of fleeing protesters in the marshes outside Mahshahr, using machine gun fire against unarmed civilians.", src: "Amnesty International, 'Iran: Mahshahr Killings', 2020" },
        { year: 1982, title: "War Casualties Hidden from Public", desc: "Regime hid true war casualty figures from the public, exploiting 'martyrdom' for propaganda while sending more young men to die.", src: "Human Rights Watch, 'Needless Deaths in the Gulf War', 1991" },
        { year: 2012, title: "Bloggers and Social Media Users Imprisoned", desc: "Iran imprisoned dozens of bloggers and social media users for online expression. Posting on Facebook or Twitter could result in years in prison.", src: "Freedom House, 'Freedom on the Net', 2012" }
    ],
    "11-15": [
        { year: 2019, title: "Bloody November — Bodies Hidden from Families", desc: "Regime hid bodies of killed protesters from families, burying some in unmarked graves and forcing families to sign false death certificates.", src: "Amnesty International, 'Iran: Cover-Up of Mass Killing', 2020" },
        { year: 1998, title: "Chain Murders Investigation Begins", desc: "Under President Khatami's pressure, investigation into the Chain Murders began, revealing Intelligence Ministry agents as perpetrators.", src: "PBS Frontline/Tehran Bureau, 'The Chain Murders', 2011" },
        { year: 2006, title: "Baha'i Homes Raided Nationwide", desc: "Over 50 Baha'i homes raided simultaneously across Iran, with residents arrested and property confiscated in coordinated campaign.", src: "Baha'i International Community, 'Iran: Raids on Baha'i Homes', 2006" }
    ],
    "11-16": [
        { year: 2019, title: "Internet Blackout Continues as Killing Continues", desc: "Iran's internet remained completely shut down for the sixth day as security forces continued to kill, arrest, and terrorize protesters.", src: "NetBlocks, 'Iran Internet Shutdown', November 2019" },
        { year: 1979, title: "New Islamic Constitution Imposed", desc: "The regime imposed a new constitution enshrining velayat-e faqih (guardianship of the jurist), giving the Supreme Leader absolute power.", src: "Reuters, December 1979" },
        { year: 2015, title: "Amnesty Documents Torture Methods", desc: "Amnesty International documented systematic torture across Iran's prisons including flogging, suspension, white torture (sensory deprivation), and sexual violence.", src: "Amnesty International, 'Iran: Systematic Torture', 2015" }
    ],
    "11-17": [
        { year: 2019, title: "Bloody November Protests Crushed", desc: "After days of mass killing, the November 2019 protests were crushed. At least 1,500 killed, 7,000 arrested, thousands wounded.", src: "Reuters Special Report, December 2019" },
        { year: 2022, title: "Second Protester Publicly Executed", desc: "Majidreza Rahnavard publicly hanged from a crane — a medieval punishment intended to terrorize the population into submission.", src: "Amnesty International, 'Iran: Stop Protest Executions', 2022" },
        { year: 2009, title: "Green Movement — Student Day Protests", desc: "Students marked December 7 Student Day with protests despite massive security presence. Hundreds arrested at campuses across Iran.", src: "Human Rights Watch, 'Iran: Student Day Crackdown', 2009" }
    ],
    "11-18": [
        { year: 2019, title: "Mahshahr Aftermath — Regime Covers Up Massacre", desc: "Regime attempted to cover up the Mahshahr massacre, threatening families of victims and preventing them from speaking to media.", src: "Amnesty International, 'Iran: Cover-Up', 2020" },
        { year: 1979, title: "Hostages Used for Propaganda", desc: "Regime continued using hostages as propaganda tools, broadcasting images of blindfolded Americans to whip up anti-Western fervor.", src: "AP, November 1979" },
        { year: 2014, title: "Execution Spree Continues Under Rouhani", desc: "Iran executed over 750 people in 2014 under Rouhani — more than almost any other country in the world.", src: "Amnesty International, 'Death Sentences and Executions 2014'" }
    ],
    "11-19": [
        { year: 2019, title: "Internet Partially Restored — World Sees Damage", desc: "As internet was partially restored, videos emerged showing the horrific scale of the November massacre — bodies in streets, hospitals overwhelmed.", src: "Amnesty International, 'Iran: Shocking Evidence', 2019" },
        { year: 1979, title: "Release of Some Embassy Hostages", desc: "Regime released 13 hostages as a propaganda gesture. 52 Americans remained in captivity.", src: "Reuters, November 1979" },
        { year: 2008, title: "Seven Baha'i Leaders Arrested", desc: "Seven members of an informal Baha'i leadership group (Yaran) arrested and ultimately sentenced to 20 years each — among the longest sentences for prisoners of conscience.", src: "Baha'i International Community, 'Seven Baha'i Leaders', 2008" }
    ],
    "11-20": [
        { year: 2019, title: "Families of Killed Protesters Threatened", desc: "Security forces threatened families of those killed in Bloody November, warning them against speaking publicly or seeking justice.", src: "Amnesty International, 'Iran: Threatening Families', 2020" },
        { year: 1980, title: "Iran-Iraq War Stalemate Begins", desc: "The initial Iraqi advance stalled. What was expected to be a short war would become an eight-year catastrophe claiming over a million lives.", src: "Reuters, 1980" },
        { year: 2022, title: "Iranian Soccer Team Refuses to Sing Anthem", desc: "Iran's World Cup soccer team refused to sing the national anthem before their opening match, in apparent solidarity with protesters back home.", src: "BBC News, November 2022" }
    ],
    "11-21": [
        { year: 2019, title: "UN Calls for Investigation into Protest Killings", desc: "UN High Commissioner for Human Rights called for an investigation into the killing of protesters. Iran rejected the demand.", src: "UN OHCHR, November 2019" },
        { year: 1982, title: "War Dead Exploited for Propaganda", desc: "Regime used funerals of war dead as mass propaganda events, pressuring families to portray their sons' deaths as glorious martyrdom.", src: "IHRDC, 'Basij and Child Soldiers', 2014" },
        { year: 2020, title: "First Anniversary of Bloody November Marked by Arrests", desc: "Regime preemptively arrested activists before the first anniversary of the November 2019 massacre to prevent any commemoration.", src: "Amnesty International, 'Iran: Pre-Anniversary Arrests', 2020" }
    ],
    "11-22": [
        { year: 2019, title: "At Least 1,500 Killed in Bloody November", desc: "Reuters confirmed at least 1,500 people killed in the November 2019 protests — making it the deadliest crackdown since the 1988 massacre.", src: "Reuters Special Report, December 2019" },
        { year: 1979, title: "Constitution Ratified with Supreme Leader Authority", desc: "The new Islamic constitution was ratified, enshrining the Supreme Leader's absolute authority over all branches of government and the military.", src: "Reuters, December 1979" },
        { year: 2012, title: "Sattar Beheshti Death: Parliament Investigates", desc: "Iranian parliament launched investigation into blogger Sattar Beheshti's death under torture. The investigation was ultimately blocked by intelligence services.", src: "CPJ, 'Iran: Beheshti Investigation', 2012" }
    ],
    "11-23": [
        { year: 2019, title: "Mass Graves for November Victims", desc: "Reports emerged that regime buried some November massacre victims in mass graves, reprising the practices of the 1988 prison massacre.", src: "Amnesty International, 'Iran: Concealing Mass Killings', 2020" },
        { year: 1979, title: "New Theocratic Constitution Approved", desc: "Constitutional referendum approved the Islamic Republic's founding document, giving Khomeini as Supreme Leader power over all state institutions.", src: "Reuters, December 1979" },
        { year: 2003, title: "Zahra Kazemi: Doctor Confirms Torture", desc: "A doctor who examined Zahra Kazemi confirmed she had been raped and severely beaten. His testimony was suppressed by Iranian authorities.", src: "RSF, 'Zahra Kazemi: Cover-Up', 2003" }
    ],
    "11-24": [
        { year: 2019, title: "Detained Protesters Tortured for 'Confessions'", desc: "Thousands arrested during Bloody November subjected to severe torture to extract false confessions for broadcast on state television.", src: "Amnesty International, 'Iran: Tortured Detainees', 2020" },
        { year: 1979, title: "Grand Ayatollah Shariatmadari Silenced", desc: "Grand Ayatollah Shariatmadari, who opposed Khomeini's absolute power, was placed under effective house arrest and stripped of his religious authority.", src: "Reuters, 1979" },
        { year: 2015, title: "Human Rights Day Marked by Arrests", desc: "Regime arrested human rights activists who planned to mark International Human Rights Day, criminalizing the very concept of human rights.", src: "Amnesty International, 'Iran: Human Rights Day Arrests', 2015" }
    ],
    "11-25": [
        { year: 2019, title: "International Community Condemns Bloody November", desc: "The full scale of the November massacre emerged as internet was restored. International condemnation was widespread but the regime remained defiant.", src: "Human Rights Watch, 'Iran: Bloody Crackdown', 2019" },
        { year: 1979, title: "Revolution Devours Its Own", desc: "As the revolution consolidated, former allies and supporters were eliminated. Leftists, nationalists, moderates — all were targeted for destruction.", src: "Amnesty International, Annual Report 1980" },
        { year: 2022, title: "Third Protest Execution Imminent", desc: "More Woman Life Freedom protesters faced imminent execution as revolutionary courts processed death sentences at accelerating pace.", src: "Iran Human Rights, December 2022" }
    ],
    "11-26": [
        { year: 2022, title: "Family Members of Protesters Arrested", desc: "Regime arrested family members of killed and imprisoned protesters to pressure them into silence and prevent them from seeking justice.", src: "Amnesty International, 'Iran: Targeting Families', 2022" },
        { year: 1980, title: "Hostage Rescue Attempt Consequences", desc: "Following the failed April rescue attempt, the regime dispersed hostages across the country, making future rescue impossible.", src: "Reuters, 1980" },
        { year: 1998, title: "Chain Murders Investigation Leads to Intelligence Ministry", desc: "Investigation into the Chain Murders led directly to the Intelligence Ministry. Key suspect Saeed Emami arrested.", src: "PBS Frontline/Tehran Bureau, 'The Chain Murders', 2011" }
    ],
    "11-27": [
        { year: 2019, title: "Bloody November — 7,000 Arrested", desc: "Over 7,000 people arrested during the November protests. Many detained in military barracks and sports stadiums, subjected to mass torture.", src: "Amnesty International, 'Iran: Mass Detention', 2020" },
        { year: 1979, title: "Regime Rejects All Negotiations for Hostages", desc: "Khomeini rejected all international mediation efforts for the hostage crisis, insisting on impossible conditions.", src: "Reuters, November 1979" },
        { year: 2009, title: "Grand Ayatollah Montazeri Dies — Funeral Becomes Protest", desc: "Grand Ayatollah Montazeri died. Hundreds of thousands attended his funeral, which became the largest Green Movement demonstration since the summer.", src: "BBC News, December 2009" }
    ],
    "11-28": [
        { year: 2019, title: "Evidence of Killing Emerges from Bloody November", desc: "Despite the internet blackout, evidence of the November massacre leaked out through satellite phones and smuggled footage.", src: "Amnesty International, 'Iran: Video Evidence', 2019" },
        { year: 1979, title: "Islamic Constitution Finalizing", desc: "Final version of the Islamic Republic constitution drafted, codifying the Supreme Leader's unlimited powers and the Guardian Council's veto authority.", src: "Reuters, December 1979" },
        { year: 2014, title: "Over 800 Executed Under Rouhani by Year End", desc: "The Rouhani government's execution toll approached 800 for 2014, obliterating any pretense of moderation.", src: "Iran Human Rights, Annual Report 2014" }
    ],
    "11-29": [
        { year: 2019, title: "Banks and Government Buildings Burned by Protesters", desc: "In their rage, protesters burned hundreds of bank branches and government buildings. Regime used the property damage to justify the mass killing.", src: "Reuters, November 2019" },
        { year: 1982, title: "Regime Uses Chemical Weapons Intelligence from West", desc: "Regime explored chemical weapons development during the Iran-Iraq war, while at the same time its opponents in Iraq used them against Iranian soldiers and Kurds.", src: "Human Rights Watch, 'Needless Deaths in the Gulf War', 1991" },
        { year: 2022, title: "Iran Eliminated from World Cup — Players Face Consequences", desc: "After Iran's World Cup elimination, players who showed solidarity with protesters during the tournament faced interrogation and threats from the regime.", src: "BBC News, December 2022" }
    ],
    "11-30": [
        { year: 2022, title: "Woman Life Freedom — Over 400 Killed", desc: "Death toll from the Woman Life Freedom uprising surpassed 400. Thousands remained in detention, subjected to torture and sexual violence.", src: "Iran Human Rights, December 2022" },
        { year: 1979, title: "New Constitution Ratified", desc: "The constitution of the Islamic Republic ratified by referendum, with the Supreme Leader given absolute authority over the judiciary, military, and all state institutions.", src: "Reuters, December 1979" },
        { year: 2012, title: "Sattar Beheshti Buried Without Family Present", desc: "Regime buried blogger Sattar Beheshti without allowing his family to be present, in a final act of cruelty after his torture and death.", src: "CPJ, 'Iran: Beheshti Burial', 2012" }
    ],

    // ===================== DECEMBER =====================

    "12-1": [
        { year: 2022, title: "Mohsen Shekari Sentenced to Death", desc: "23-year-old Mohsen Shekari sentenced to death for 'war against God' for blocking a street during protests. He would be executed on December 8.", src: "Iran Human Rights, December 2022" },
        { year: 1979, title: "Islamic Constitution Takes Effect", desc: "The Islamic Republic constitution officially took effect, establishing the Supreme Leader as the absolute authority above all branches of government.", src: "Reuters, December 1979" },
        { year: 2017, title: "Dey Protests Begin Over Economy", desc: "Protests over economic hardship began in Mashhad and quickly spread nationwide. Citizens chanted against both Rouhani and Khamenei.", src: "Human Rights Watch, 'Iran: Stop Using Excessive Force', January 2018" }
    ],
    "12-2": [
        { year: 2022, title: "Global Outrage Over Protest Executions", desc: "International condemnation grew as Iran prepared to execute more Woman Life Freedom protesters. EU, US, and UN called for a moratorium.", src: "Reuters, December 2022" },
        { year: 1979, title: "Hostage Crisis Enters Second Month", desc: "The US embassy hostage crisis entered its second month with no resolution. The regime used the crisis to consolidate domestic power.", src: "AP, December 1979" },
        { year: 2009, title: "Green Movement — Student Day", desc: "Students across Iran attempted to mark Student Day with protests. Regime deployed massive security forces and arrested hundreds.", src: "Human Rights Watch, 'Iran: Student Day Crackdown', 2009" }
    ],
    "12-3": [
        { year: 1979, title: "Referendum Approves Islamic Constitution", desc: "A referendum ratified the Islamic Republic's constitution, with the Supreme Leader given authority to override any branch of government.", src: "Reuters, December 1979" },
        { year: 2022, title: "Morality Police 'Suspended' — Promise Quickly Broken", desc: "Iran's Attorney General suggested the morality police had been suspended. The promise was quickly revealed as false — patrols continued.", src: "BBC News, December 2022" },
        { year: 2013, title: "Amnesty Documents Execution Epidemic", desc: "Amnesty International called Iran's execution rate an 'epidemic,' documenting at least 369 official executions in 2013 with the true number far higher.", src: "Amnesty International, 'Death Sentences and Executions 2013'" }
    ],
    "12-4": [
        { year: 2022, title: "Iran Disbands Morality Police? A Lie", desc: "Reports that Iran disbanded the morality police proved false. It was a PR stunt; hijab enforcement continued through other security forces.", src: "Human Rights Watch, 'Iran: Morality Police Claim', 2022" },
        { year: 1981, title: "End of First Year of Terror", desc: "By December 1981, the regime had executed an estimated 4,000-8,000 political prisoners since the June 20 crackdown — a genocidal campaign.", src: "Amnesty International, Annual Report 1982" },
        { year: 2005, title: "Bus Workers' Union Formation Blocked", desc: "Workers attempting to form an independent bus drivers' union had their founding meeting raided. Organizer Mansour Osanloo arrested.", src: "Amnesty International, MDE 13/007/2006" }
    ],
    "12-5": [
        { year: 2022, title: "Protesters Face Sham Trials", desc: "Mass show trials of Woman Life Freedom protesters continued, with proceedings lasting minutes and defendants denied access to lawyers.", src: "Amnesty International, 'Iran: Sham Trials', 2022" },
        { year: 1979, title: "Ethnic Minorities' Rights Crushed", desc: "The new constitution made no provision for ethnic minority rights. Kurds, Baluch, Arabs, Turkmen, and Azerbaijanis all denied cultural and linguistic autonomy.", src: "IHRDC, 'Witness Statement Archive'" },
        { year: 2019, title: "Bloody November Aftermath — Mass Detentions Continue", desc: "Thousands remained in detention following the November massacre. Reports of widespread torture in military facilities and stadiums.", src: "Amnesty International, 'Iran: Mass Detention After November', 2019" }
    ],
    "12-6": [
        { year: 2022, title: "Third Protester Executed", desc: "Regime executed another Woman Life Freedom protester, bringing the total of protest-related executions to three in rapid succession.", src: "Iran Human Rights, December 2022" },
        { year: 1984, title: "Kuwait Airways Hijacked by Hezbollah", desc: "Iran-backed Hezbollah hijacked Kuwait Airways Flight 221, killing two passengers. The hijackers demanded release of prisoners in Kuwait.", src: "AP, December 1984" },
        { year: 2010, title: "Green Movement Anniversary Blocked", desc: "Security forces prevented any public commemoration of the first anniversary of the disputed 2009 election with massive deployment.", src: "Human Rights Watch, 'Iran: Green Movement Anniversary', 2010" }
    ],
    "12-7": [
        { year: 2022, title: "Student Day — Universities Defiant", desc: "Despite the crackdown, students at Iranian universities marked Student Day with defiant gatherings, chanting Woman Life Freedom slogans.", src: "HRANA, December 2022" },
        { year: 1953, title: "Student Day Marks 1953 Killings", desc: "Student Day commemorates three students shot dead by security forces at Tehran University in 1953 during protests against the Shah. The cycle of violence continues.", src: "Reuters, December 1953" },
        { year: 2009, title: "Massive Green Movement Protests on Student Day", desc: "Hundreds of thousands took to the streets on Student Day in the largest Green Movement demonstrations in months. Security forces responded violently.", src: "BBC News, December 2009" }
    ],
    "12-8": [
        { year: 2022, title: "Mohsen Shekari Executed", desc: "23-year-old Mohsen Shekari hanged — the first person executed for the Woman Life Freedom protests. The execution was carried out 23 days after sentencing.", src: "Iran Human Rights, December 8, 2022", url: "https://iranhr.net/en/articles/5641/", deaths: 1 },
        { year: 1988, title: "1988 Massacre Survivors Face Ongoing Persecution", desc: "Survivors of the 1988 massacre who had completed their sentences continued to face harassment, surveillance, and re-arrest.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2016, title: "Mass Execution — 12 in One Day", desc: "12 people executed in a single day at Rajai Shahr prison, most for drug offenses. The wave of executions drew international condemnation.", src: "Iran Human Rights, December 2016" }
    ],
    "12-9": [
        { year: 2022, title: "International Outrage Over Shekari Execution", desc: "The execution of Mohsen Shekari drew global condemnation. World leaders demanded Iran stop executing protesters.", src: "Reuters, December 2022" },
        { year: 1979, title: "Khomeini Consolidates Absolute Power", desc: "With the constitution ratified and all opposition crushed, Khomeini held absolute power — Supreme Leader above all law and accountability.", src: "Reuters, December 1979" },
        { year: 2011, title: "Green Movement Leaders Still Under House Arrest", desc: "Mousavi, Karroubi, and Rahnavard remained under house arrest with no end in sight. No charges filed, no trial held.", src: "Amnesty International, 'Iran: Free Opposition Leaders', 2011" }
    ],
    "12-10": [
        { year: 2022, title: "Human Rights Day — Iran Executes Protesters", desc: "On International Human Rights Day, the regime executed more people, mocking the very concept of human rights.", src: "Amnesty International, 'Iran: Human Rights Day', 2022" },
        { year: 1948, title: "Universal Declaration of Human Rights — Iran a Signatory", desc: "Iran was one of the original signatories of the Universal Declaration of Human Rights. The Islamic Republic has violated every article since 1979.", src: "UN General Assembly, December 10, 1948" },
        { year: 2003, title: "Shirin Ebadi Receives Nobel Prize in Oslo", desc: "Shirin Ebadi received her Nobel Peace Prize, telling the world about Iran's human rights crisis. The regime confiscated her medal years later.", src: "Nobel Prize Committee, December 2003" }
    ],
    "12-11": [
        { year: 2022, title: "Executions Continue Despite Global Condemnation", desc: "Regime defied worldwide condemnation by continuing to execute and sentence to death Woman Life Freedom protesters.", src: "Iran Human Rights, December 2022" },
        { year: 1981, title: "Year of Political Terror Draws to Close", desc: "1981 was the bloodiest year in the Islamic Republic's history up to that point, with thousands executed in the regime's campaign of political terror.", src: "Amnesty International, Annual Report 1982" },
        { year: 2006, title: "Holocaust Denial Conference in Tehran", desc: "Regime hosted an international Holocaust denial conference in Tehran, drawing neo-Nazis and extremists from around the world. A global disgrace.", src: "BBC News, December 2006" }
    ],
    "12-12": [
        { year: 2022, title: "Majidreza Rahnavard Publicly Hanged from Crane", desc: "23-year-old Majidreza Rahnavard publicly hanged from a crane in Mashhad — a medieval spectacle of terror intended to crush the uprising.", src: "Amnesty International, 'Iran: Public Execution', 2022" },
        { year: 1997, title: "Khatami Fails to Deliver Reform", desc: "Despite winning office with a landslide, President Khatami proved unable to deliver meaningful reform against the hardline establishment.", src: "Human Rights Watch, World Report 1998" },
        { year: 2020, title: "Ruhollah Zam Executed", desc: "Journalist Ruhollah Zam, kidnapped from Iraq, was executed after being sentenced to death for running a Telegram news channel.", src: "RSF, December 12, 2020" }
    ],
    "12-13": [
        { year: 2022, title: "Mass Trials of Protesters Continue", desc: "Revolutionary courts continued processing mass trials of arrested protesters, with over 100 facing charges carrying the death penalty.", src: "Amnesty International, 'Iran: Mass Trials', 2022" },
        { year: 1981, title: "Gohardasht Prison Overflows", desc: "Gohardasht (Rajai Shahr) Prison overflowed with political prisoners. Conditions were catastrophic: overcrowding, disease, and systematic torture.", src: "Amnesty International, Annual Report 1982" },
        { year: 2019, title: "Bloody November — Bodies Return to Families with Bullet Wounds", desc: "Families who managed to recover their loved ones' bodies from the November massacre found bullet wounds to the head and torso.", src: "Amnesty International, 'Iran: Evidence of Mass Killing', 2020" }
    ],
    "12-14": [
        { year: 2022, title: "Fourth Protester Executed", desc: "Regime executed yet another person linked to the Woman Life Freedom protests, confirming it would use mass execution to crush the uprising.", src: "Iran Human Rights, January 2023" },
        { year: 1988, title: "1988 Massacre: Demands for Justice Grow", desc: "Demands for an international investigation into the 1988 prison massacre grew, but the regime continued to deny it ever happened.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2006, title: "IRGC Economic Empire Expands", desc: "IRGC-affiliated companies expanded their control over Iran's economy, from construction to telecommunications to oil, enriching regime insiders.", src: "Reuters, 2006" }
    ],
    "12-15": [
        { year: 2022, title: "EU Sanctions IRGC Officials Over Protest Crackdown", desc: "European Union imposed new sanctions on IRGC officials and entities responsible for the violent crackdown on Woman Life Freedom protesters.", src: "EU Council Decision, December 2022" },
        { year: 1979, title: "Hostage Crisis Continues — No End in Sight", desc: "The American hostage crisis continued with no resolution. The regime consolidated power while holding 52 Americans captive.", src: "AP, December 1979" },
        { year: 2013, title: "Mass Drug Executions Continue", desc: "Regime continued mass execution of drug offenders, most from impoverished ethnic minority communities in eastern Iran.", src: "Iran Human Rights, December 2013" }
    ],
    "12-16": [
        { year: 2022, title: "Narges Mohammadi Continues Resistance from Prison", desc: "Nobel laureate Narges Mohammadi continued her activism from inside Evin Prison, issuing statements supporting the Woman Life Freedom movement.", src: "Amnesty International, 'Iran: Narges Mohammadi', 2022" },
        { year: 1981, title: "Executions of Minors Documented", desc: "Amnesty documented execution of minors as young as 13 since the June crackdown. Children were executed for distributing pamphlets.", src: "Amnesty International, 'Iran: Political Executions', 1982" },
        { year: 1998, title: "Chain Murders: MOIS Agents Identified", desc: "Investigation identified Intelligence Ministry agents Saeed Emami and others as perpetrators of the Chain Murders. Emami would die suspiciously in prison.", src: "IHRDC, 'No One is Safe', 2009" }
    ],
    "12-17": [
        { year: 2022, title: "Protest Families Harassed and Threatened", desc: "Families of killed and detained protesters continued to face harassment, surveillance, and threats from intelligence agents.", src: "Amnesty International, 'Iran: Targeting Families', 2022" },
        { year: 2010, title: "Green Movement — Ashura Day Protests", desc: "Massive protests on Ashura Day turned into violent confrontations. Security forces killed at least 8 people including Neda's nephew.", src: "Amnesty International, 'Iran: Ashura Violence', Dec 2009" },
        { year: 2001, title: "Iran Shelters Al-Qaeda Members Post-9/11", desc: "Iran sheltered senior al-Qaeda members who fled Afghanistan, maintaining relationships with multiple terrorist organizations simultaneously.", src: "US Treasury Department, 'Iran and al-Qaeda', 2012" }
    ],
    "12-18": [
        { year: 2022, title: "Internet Restrictions Continue Months After Protests", desc: "Regime maintained severe internet restrictions months after the start of the Woman Life Freedom uprising, keeping citizens isolated.", src: "NetBlocks, 'Iran: Ongoing Restrictions', 2022" },
        { year: 1982, title: "Regime Exports Revolution and Terror", desc: "The regime actively exported its revolution, funding and training terrorist groups across the Middle East to destabilize neighboring countries.", src: "US State Department, 'Patterns of Global Terrorism', 1982" },
        { year: 2019, title: "Bloody November Victims' Families Denied Justice", desc: "One month after the massacre, families of November victims were denied any information about their loved ones and threatened against speaking out.", src: "Amnesty International, 'Iran: No Justice for November Victims', 2020" }
    ],
    "12-19": [
        { year: 2022, title: "Woman Life Freedom Movement Continues Underground", desc: "Despite the crackdown, the Woman Life Freedom movement continued through strikes, civil disobedience, and underground organizing.", src: "Human Rights Watch, 'Iran: Uprising Continues', 2022" },
        { year: 1979, title: "Year of Revolution — Year of Terror", desc: "1979 ended with the hostage crisis ongoing, hundreds executed, minorities under siege, and a theocratic dictatorship firmly in control of Iran.", src: "Amnesty International, Annual Report 1980" },
        { year: 2009, title: "Grand Ayatollah Montazeri Dies", desc: "Grand Ayatollah Montazeri, the regime's most prominent internal critic, died under house arrest. His funeral became a massive Green Movement demonstration.", src: "BBC News, December 20, 2009" }
    ],
    "12-20": [
        { year: 2022, title: "UN Votes to Investigate Iran's Crackdown", desc: "UN Human Rights Council voted to establish an independent investigation into Iran's violent crackdown on the Woman Life Freedom uprising.", src: "UN Human Rights Council, November 2022" },
        { year: 1983, title: "Hezbollah Bombs US and French Embassies in Kuwait", desc: "Iran-backed Hezbollah bombed the US and French embassies in Kuwait, killing 6 and injuring 86 — part of Tehran's campaign of international terrorism.", src: "FBI, 'Kuwait Bombings Investigation'" },
        { year: 2009, title: "Montazeri's Funeral Becomes Mass Protest", desc: "Grand Ayatollah Montazeri's funeral in Qom drew hundreds of thousands, turning into the largest Green Movement gathering since the summer protests.", src: "BBC News, December 2009" }
    ],
    "12-21": [
        { year: 2022, title: "Death Toll Exceeds 500", desc: "Total death toll from the Woman Life Freedom uprising exceeded 500 confirmed killings, with the true number believed to be significantly higher.", src: "Iran Human Rights, 'Woman Life Freedom Annual Report', 2023" },
        { year: 1979, title: "Year's End — Dictatorship Established", desc: "As 1979 ended, Khomeini's theocratic dictatorship was firmly established. The promise of freedom that drove the revolution had been completely betrayed.", src: "Amnesty International, Annual Report 1980" },
        { year: 2017, title: "Economic Protests Begin in Mashhad", desc: "Protests over rising prices and economic mismanagement began in Mashhad and would quickly spread to over 80 cities across Iran.", src: "Reuters, December 2017" }
    ],
    "12-22": [
        { year: 2017, title: "Dey Protests Spread to 80+ Cities", desc: "What began as economic protests in Mashhad spread to over 80 cities within days. Protesters chanted 'Death to the Dictator' and demanded regime change.", src: "Amnesty International, 'Iran: Protest Crackdown', January 2018" },
        { year: 1981, title: "Year-End Executions Continue", desc: "Executions continued through the end of the year with no pause. The regime's killing machine operated without interruption.", src: "Amnesty International, Annual Report 1982" },
        { year: 2010, title: "Ashura Protests — Eight Killed", desc: "At least eight people killed during Ashura Day protests that turned into anti-government demonstrations. Security forces used live ammunition.", src: "Amnesty International, 'Iran: Ashura Killings', 2009" }
    ],
    "12-23": [
        { year: 2017, title: "Protesters Demand End to Foreign Military Spending", desc: "Protesters explicitly demanded the regime stop spending billions on Hezbollah, Hamas, and Syrian intervention while Iranians starved.", src: "Reuters, December 2017" },
        { year: 1982, title: "Another Year of Mass Executions Ends", desc: "1982 ended with the regime having executed thousands more political prisoners. The killing machine showed no signs of stopping.", src: "Amnesty International, Annual Report 1983" },
        { year: 2009, title: "Ashura Day Crackdown Claims More Victims", desc: "Security forces continued arresting and beating Green Movement supporters in the days following the Ashura Day protests.", src: "Human Rights Watch, 'Iran: Ashura Crackdown', 2009" }
    ],
    "12-24": [
        { year: 2017, title: "Dey Protests — Regime Deploys Security Forces", desc: "Regime deployed Revolutionary Guards and Basij militia to suppress the spreading protests. Live ammunition used against demonstrators.", src: "Human Rights Watch, 'Iran: Stop Using Excessive Force', January 2018" },
        { year: 1985, title: "Hezbollah TWA 847 Hijackers Protected by Iran", desc: "Iran provided safe haven for the Hezbollah hijackers of TWA Flight 847, who murdered US Navy diver Robert Stethem during the hijacking.", src: "FBI, 'TWA 847 Investigation'" },
        { year: 2022, title: "Imprisoned Protesters Report Torture", desc: "Detained Woman Life Freedom protesters continued reporting severe torture including beatings, electric shocks, and sexual violence.", src: "Amnesty International, 'Iran: Torture of Detainees', 2022" }
    ],
    "12-25": [
        { year: 2017, title: "Dey Protests — Security Forces Kill Demonstrators", desc: "Security forces killed multiple protesters as demonstrations continued to spread. At least 25 people would be killed during the Dey protests.", src: "Amnesty International, 'Iran: Protest Deaths', January 2018" },
        { year: 1979, title: "Soviet Invasion of Afghanistan — Iran Exploits Crisis", desc: "The Soviet invasion of Afghanistan shifted global attention away from Iran. The regime exploited the geopolitical distraction to consolidate power.", src: "Reuters, December 1979" },
        { year: 2013, title: "Annual Execution Toll Under Rouhani", desc: "The Rouhani government ended its first year having executed hundreds of people, putting the lie to claims of moderation.", src: "Iran Human Rights, Annual Report 2013" }
    ],
    "12-26": [
        { year: 2017, title: "Dey Protests — Regime Threatens Violent Response", desc: "Revolutionary Guard commander warned protesters of a 'decisive response,' signaling the regime's willingness to use deadly force.", src: "Reuters, December 2017" },
        { year: 1986, title: "Montazeri Questions Mass Executions Privately", desc: "Heir-apparent Montazeri privately questioned the regime's mass execution policy. His moral stance would cost him his position but earn him history's respect.", src: "Montazeri Memoirs, published posthumously" },
        { year: 2022, title: "Year-End Human Rights Report Devastating for Iran", desc: "Multiple human rights organizations released year-end reports documenting the Islamic Republic's most deadly year for protesters since 1988.", src: "Human Rights Watch, World Report 2023" }
    ],
    "12-27": [
        { year: 2017, title: "Dey Protests — Over 3,700 Arrested", desc: "Over 3,700 people arrested during the Dey protests. Many subjected to torture. At least 14 died in custody under suspicious circumstances.", src: "Amnesty International, 'Iran: Thousands Arrested', January 2018" },
        { year: 1979, title: "Khomeini's First Year — Thousands Executed", desc: "Khomeini's first year in power saw thousands executed by revolutionary courts, the suppression of all minorities, and the establishment of totalitarian rule.", src: "Amnesty International, Annual Report 1980" },
        { year: 2009, title: "Year of the Green Movement Draws to Close", desc: "2009 — the year of the stolen election and the Green Movement — drew to a close with thousands imprisoned and an opposition crushed but not defeated.", src: "Human Rights Watch, World Report 2010" }
    ],
    "12-28": [
        { year: 2017, title: "Dey Protests Continue Despite Crackdown", desc: "Protests continued despite mass arrests and killings, demonstrating the depth of public anger against the regime.", src: "Reuters, December 2017" },
        { year: 1988, title: "Year of the Massacre Ends", desc: "1988 — the year of the prison massacre that killed thousands — drew to a close. The regime's darkest crime remained a secret for years.", src: "Amnesty International, 'Iran: Blood-Soaked Secrets', 2017" },
        { year: 2014, title: "Annual Execution Record Under Rouhani", desc: "Iran executed at least 753 people in 2014, the highest official total in over a decade. The actual number was believed to be higher.", src: "Amnesty International, 'Death Sentences and Executions 2014'" }
    ],
    "12-29": [
        { year: 2017, title: "Dey Protests — 25 Dead, Thousands Detained", desc: "By year's end, at least 25 people had been killed and thousands arrested in the Dey protests, with many dying under torture in custody.", src: "Amnesty International, 'Iran: Deaths in Custody', 2018" },
        { year: 1979, title: "Year One of the Islamic Republic Ends", desc: "The first year of the Islamic Republic ended with a hostage crisis, mass executions, ethnic wars, and a theocratic dictatorship firmly entrenched.", src: "Amnesty International, Annual Report 1980" },
        { year: 2022, title: "Woman Life Freedom — A Year of Resistance", desc: "Despite the violent crackdown, 2022 ended with the spirit of the Woman Life Freedom movement unbroken. The regime had failed to crush the demand for change.", src: "Human Rights Watch, World Report 2023" }
    ],
    "12-30": [
        { year: 2017, title: "Dey Protests Enter Final Days", desc: "The Dey protests entered their final days as the regime's massive security deployment and mass arrests took their toll.", src: "Reuters, January 2018" },
        { year: 1980, title: "First Full Year of the Islamic Republic", desc: "The first full year of the Islamic Republic saw the American hostage crisis, the start of the Iran-Iraq war, the Cultural Revolution, and thousands of executions.", src: "Amnesty International, Annual Report 1981" },
        { year: 2023, title: "Over 800 Executed in 2023", desc: "Iran executed over 800 people in 2023, the highest number in eight years, continuing the Islamic Republic's reliance on the death penalty as a tool of terror.", src: "Iran Human Rights, Annual Report 2023" }
    ],
    "12-31": [
        { year: 2022, title: "The Blood Ledger Grows — No End in Sight", desc: "As another year ended, the Islamic Republic's record of atrocities grew longer. Over 500 killed in the Woman Life Freedom uprising. Thousands imprisoned.", src: "Iran Human Rights, Annual Report 2023" },
        { year: 1979, title: "New Year Under Theocratic Dictatorship", desc: "Iran entered 1980 under a theocratic dictatorship. The promise of freedom was dead. 47 years of systematic murder, torture, and oppression lay ahead.", src: "Amnesty International, Annual Report 1980" },
        { year: 2023, title: "Narges Mohammadi's Nobel — A Beacon of Hope", desc: "The year ended with Nobel Peace Prize winner Narges Mohammadi still behind bars in Evin, a symbol of both the regime's cruelty and the people's unbreakable spirit.", src: "Nobel Prize Committee, 2023" }
    ]
};
