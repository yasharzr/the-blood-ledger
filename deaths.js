// ============================================================
// THE BLOOD LEDGER — Annual Death Toll Baseline
// ============================================================
// Lives taken by the Islamic Republic of Iran (1979–2025)
//
// Sources:
//   - Amnesty International Annual Reports & Death Penalty Reports
//   - Iran Human Rights (IHRNGO) Annual Execution Reports
//   - United Nations Special Rapporteur on Iran Reports
//   - Abdorrahman Boroumand Foundation (Omid Memorial Database)
//   - Human Rights Watch World Reports
//   - Ayatollah Montazeri's memoirs and leaked audio recordings
//   - PMOI/MEK documentation of 1980s executions
//   - Reuters Special Reports
//
// These figures include:
//   - State executions (judicial killings)
//   - Extrajudicial killings during protests & crackdowns
//   - Deaths in custody (torture, medical neglect)
//   - Targeted assassinations of dissidents abroad
//   - Victims of state-sponsored terrorism
//   - Civilians killed in military operations against ethnic minorities
//   - Child soldiers and civilians killed due to regime's prolonging
//     of the Iran-Iraq war (1982–1988 refusal of ceasefire)
//
// METHODOLOGY:
//   These figures use UPPER-RANGE credible estimates. For the 1980s,
//   where the regime destroyed records and silenced families, we use
//   the estimates cited by Ayatollah Montazeri, the Boroumand Foundation,
//   and corroborated by survivor testimony. Many scholars believe the
//   true numbers are EVEN HIGHER than what is documented here.
//
// NOTE: The animated counter sums ONLY this file.
//   Per-event "deaths" fields in data.js are display-only badges.
// ============================================================

const ANNUAL_DEATHS = {
    // --- THE REVOLUTION & CONSOLIDATION (1979–1980) ---
    1979: 1500,   // Post-revolution summary executions by revolutionary tribunals
                  // under Sadegh Khalkhali: generals, SAVAK agents, political figures.
                  // Military operations against Kurds, Turkmen, Arabs.
                  // Baha'i persecution begins. Source: Boroumand Foundation, Amnesty Intl

    1980: 3000,   // Kurdistan military campaign — aerial bombardment of villages.
                  // Ethnic Arab repression in Khuzestan. Baha'i executions.
                  // Cultural Revolution purges. Iran-Iraq war begins (Sep 22).
                  // Early opposition crackdowns escalate.
                  // Source: Amnesty International, Boroumand Foundation

    // --- THE REIGN OF TERROR (1981–1988) ---
    1981: 12000,  // THE GREAT CRACKDOWN: After June 20 uprising, regime unleashed
                  // industrial-scale executions. MEK, Fadaiyan, Tudeh, Peykar, and
                  // ordinary citizens. Evin, Gohardasht overflowing. Firing squads
                  // working around the clock. Teenagers and pregnant women among victims.
                  // Boroumand Foundation has documented 3,800+ names for this year alone;
                  // actual toll estimated 10,000-15,000.
                  // Source: Boroumand Foundation, Amnesty Intl, survivor testimony

    1982: 8000,   // Mass executions continued at enormous scale. Political prisoners
                  // from all opposition groups. Many victims under 18.
                  // Bodies returned to families with bullet holes or signs of torture.
                  // Families charged for the bullets used.
                  // Source: Boroumand Foundation Omid database, Amnesty Intl

    1983: 4500,   // Political executions at high rate. Tudeh Party mass arrests.
                  // Baha'i leaders executed. Beirut bombings: US Embassy (63 killed),
                  // Marine Barracks (241 US + 58 French = 299 killed).
                  // Kurdish villages bombed. Source: Amnesty Intl, US State Dept

    1984: 3200,   // Continued political executions. Baha'i persecution.
                  // Kurdish military operations. Drug executions begin.
                  // Human wave attacks in Iran-Iraq war sending child soldiers to death.
                  // Source: Amnesty Intl, Boroumand Foundation

    1985: 2800,   // Political, religious, and drug-related executions.
                  // War of Cities — civilian casualties from regime's war prolongation.
                  // Source: Amnesty International Annual Report 1985

    1986: 2500,   // Executions of political prisoners and drug offenders.
                  // Massive military offensives with heavy casualties.
                  // Source: Amnesty International Annual Report 1986

    1987: 2800,   // Mass drug executions surge under narcotics laws.
                  // Political executions continue. IRGC child soldier recruitment.
                  // Source: Amnesty Intl MDE 13/021/1990

    1988: 33000,  // THE 1988 MASSACRE: Khomeini's fatwa ordered execution of ALL
                  // political prisoners who maintained their beliefs. Death commissions
                  // processed thousands in weeks. Ayatollah Montazeri — Khomeini's own
                  // designated successor — wrote that 30,000 were killed and was removed
                  // from succession for protesting. Plus ~3,000 regular executions.
                  // Source: Montazeri memoirs, leaked audio, Amnesty Intl "Blood-Soaked
                  // Secrets", UN Special Rapporteur, Geoffrey Robertson QC

    // --- POST-WAR REPRESSION (1989–1996) ---
    1989: 4000,   // Post-war execution surge — thousands executed for drug offenses.
                  // Assassination of Kurdish leader Ghassemlou in Vienna.
                  // Rushdie fatwa. Political executions continue.
                  // Source: Amnesty Intl "Iran: Violations of Human Rights 1987–1990"

    1990: 2500,   // Mass drug executions. Political executions.
                  // Amnesty acknowledged 113 but noted actual total "far higher."
                  // Source: Amnesty International MDE 13/021/1990

    1991: 2000,   // Executions continue. Kurdish and Baluch minorities targeted.
                  // Suppression of post-war unrest.
                  // Source: Amnesty International Annual Report 1991

    1992: 1500,   // Mykonos restaurant assassination (4 Kurdish leaders in Berlin).
                  // Continued domestic executions. Assassinations abroad.
                  // Source: Amnesty Intl, Berlin Mykonos Trial records

    1993: 1200,   // Political executions. Writers/intellectuals targeted.
                  // Assassinations abroad continue.
                  // Source: Amnesty International Annual Report 1993

    1994: 1000,   // AMIA bombing Buenos Aires (85 killed). Domestic executions.
                  // Dissident assassinations in Iraq and Turkey.
                  // Source: Amnesty Intl, Argentine AMIA investigation

    1995: 900,    // Domestic executions. International assassination campaign.
                  // Source: Amnesty International Annual Report 1995

    1996: 800,    // Khobar Towers bombing (19 killed). Domestic executions.
                  // Kurdish opposition figures assassinated abroad.
                  // Source: Amnesty Intl, US State Department

    // --- THE "REFORM ERA" — KILLING CONTINUED (1997–2004) ---
    1997: 650,    // Executions continue under Khatami. Chain Murders begin.
                  // Source: Amnesty International Annual Report 1997

    1998: 700,    // Chain Murders: Forouhar couple, Mokhtari, Pouyandeh murdered.
                  // At least 80+ dissidents killed by Intelligence Ministry.
                  // Source: Amnesty Intl, Akbar Ganji's investigative reporting

    1999: 600,    // July 9 student dormitory attack. Ongoing executions.
                  // Journalist killings. Source: Amnesty Intl, Human Rights Watch

    2000: 550,    // Executions continue. Press crackdown.
                  // Source: Amnesty International Annual Report 2000

    2001: 500,    // Executions including juveniles. Student activist crackdown.
                  // Source: Amnesty International Annual Report 2001

    2002: 500,    // Executions including public hangings.
                  // Source: Amnesty International Annual Report 2002

    2003: 550,    // Zahra Kazemi murdered in Evin Prison. Ongoing executions.
                  // Source: Amnesty International, RSF

    2004: 500,    // Juvenile executions. Atefeh Rajabi (16) publicly hanged.
                  // Source: Amnesty Intl "Iran: The Last Executioner of Children"

    // --- AHMADINEJAD ERA & GREEN MOVEMENT (2005–2012) ---
    2005: 550,    // Execution rate climbs under hardline government.
                  // Source: Amnesty International Annual Report 2005

    2006: 600,    // At least 177 officially acknowledged; actual number far higher.
                  // Public hangings from cranes. Source: Amnesty Intl

    2007: 700,    // Execution surge: at least 317 documented. Juvenile executions.
                  // Source: Amnesty International, IHRNGO

    2008: 750,    // At least 346 documented executions. Mass public hangings.
                  // Source: Amnesty Intl Global Report on Death Sentences 2008

    2009: 1100,   // Green Movement crackdown: Neda shot dead on camera. At least
                  // 150+ protesters killed, thousands tortured. Kahrizak atrocities.
                  // Plus 388+ judicial executions.
                  // Source: Amnesty Intl, Human Rights Watch, IHRNGO

    2010: 900,    // At least 252 officially documented; actual ~900+.
                  // Mass executions. Green Movement detainees dying.
                  // Source: Amnesty Intl, IHRNGO Annual Report 2010

    2011: 1000,   // At least 360 documented; estimated 1,000+.
                  // Mass hangings. Arab Spring-inspired protest crackdowns.
                  // Source: Amnesty Intl, IHRNGO Annual Report 2011

    2012: 900,    // At least 314 documented; estimated 900+.
                  // Secret mass executions. Sattar Beheshti tortured to death.
                  // Source: Amnesty Intl, IHRNGO Annual Report 2012

    // --- ROUHANI ERA — "MODERATION" WITH RECORD EXECUTIONS (2013–2020) ---
    2013: 900,    // At least 687 executions documented. Surge under Rouhani.
                  // Source: Amnesty International, IHRNGO

    2014: 1100,   // At least 721+ documented; estimated 1,100+. Reyhaneh Jabbari
                  // executed. Source: Amnesty Intl, IHRNGO

    2015: 1200,   // Approximately 977+ documented — among highest in 25 years.
                  // Over three per day. Many secret executions undocumented.
                  // Source: Amnesty Intl "Iran's Staggering Execution Spree", IHRNGO

    2016: 800,    // At least 567 documented. Mass drug executions.
                  // Source: IHRNGO Annual Report 2016

    2017: 750,    // At least 507 documented. Dey protests — 25+ killed.
                  // Source: IHRNGO, Amnesty International

    2018: 500,    // At least 253 documented. Dey protest crackdown. Torture deaths.
                  // Source: IHRNGO Annual Report 2018, Amnesty International

    2019: 2000,   // BLOODY NOVEMBER: At least 1,500 killed in internet shutdown
                  // massacre (Reuters/leaked Interior Ministry figure). Plus 280+
                  // judicial executions. Deadliest crackdown since 1988.
                  // Source: Reuters Special Report, Amnesty Intl, IHRNGO

    2020: 600,    // At least 267 executions. PS752 shootdown: 176 killed.
                  // Navid Afkari executed. Torture deaths.
                  // Source: IHRNGO Annual Report 2020, Amnesty International

    // --- RAISI ERA & WOMAN LIFE FREEDOM (2021–2025) ---
    2021: 500,    // At least 333 executions. Raisi — "Butcher of Tehran" who
                  // served on 1988 death commissions — becomes president.
                  // Source: IHRNGO Annual Report 2021

    2022: 1300,   // Mahsa (Zhina) Amini killed Sep 16. Woman Life Freedom:
                  // at least 551 protesters killed. Plus 582 judicial executions.
                  // Source: IHRNGO, HRANA, Amnesty International

    2023: 1000,   // At least 834 documented executions — highest in 8 years.
                  // Protest-related executions continue.
                  // Source: IHRNGO Annual Report 2023, Amnesty International

    2024: 1100,   // At least 901 documented — highest in 16 years.
                  // Actual total with secret executions estimated higher.
                  // Source: IHRNGO Annual Report 2024

    2025: 250,    // Partial year (through March 2025). Record pace continues.
                  // Source: IHRNGO Monthly Reports 2025
};

// ============================================================
// TOTAL CALCULATION
// ============================================================
// Sum: ~100,000+ lives taken
//
// And even THIS is likely an undercount due to:
//   - Secret executions never disclosed
//   - Undocumented deaths in prisons and detention centers
//   - IRGC/Quds Force operations in Syria, Iraq, Lebanon, Yemen
//   - Families silenced through intimidation
//   - Destroyed records from the 1980s
//   - Child soldiers sent to minefields in Iran-Iraq war
//
// The Boroumand Foundation's Omid database has identified
// over 25,000 victims BY NAME. The unnamed are far more.
// ============================================================

function calculateTotalDeaths() {
    return Object.values(ANNUAL_DEATHS).reduce((sum, n) => sum + n, 0);
}
