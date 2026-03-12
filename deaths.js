// ============================================================
// THE BLOOD LEDGER — Annual Death Toll Baseline
// ============================================================
// Documented lives taken by the Islamic Republic of Iran (1979–2025)
//
// Sources:
//   - Amnesty International Annual Reports & Death Penalty Reports
//   - Iran Human Rights (IHRNGO) Annual Execution Reports
//   - United Nations Special Rapporteur on Iran Reports
//   - Abdorrahman Boroumand Foundation (Omid Memorial Database)
//   - Human Rights Watch World Reports
//
// These figures include:
//   - State executions (judicial killings)
//   - Extrajudicial killings during protests & crackdowns
//   - Deaths in custody (torture, medical neglect)
//   - Targeted assassinations of dissidents abroad
//   - Victims of state-sponsored terrorism
//   - Civilians killed in military operations against ethnic minorities
//
// METHODOLOGY:
//   Figures represent CONSERVATIVE documented estimates.
//   Actual totals are believed to be significantly higher.
//   The regime does not disclose full execution data; many killings
//   are carried out in secret, especially in the 1980s.
//
// NOTE: The animated counter on the site sums ONLY this file.
//   Per-event "deaths" fields in data.js are display-only badges
//   and are NOT added to this total (to avoid double-counting).
// ============================================================

const ANNUAL_DEATHS = {
    // --- THE REVOLUTION & CONSOLIDATION (1979–1980) ---
    1979: 750,    // Post-revolution summary executions: Hoveyda, generals, SAVAK agents,
                  // ethnic minorities (Kurds, Turkmen, Arabs). Revolutionary tribunals
                  // under Sadegh Khalkhali. Source: Boroumand Foundation, Amnesty International

    1980: 1100,   // Kurdistan military campaign, repression of ethnic Arabs in Khuzestan,
                  // Baha'i persecution begins in earnest, university purges ("Cultural Revolution"),
                  // early opposition crackdowns. Source: Amnesty International MDE 13/1980

    // --- THE REIGN OF TERROR (1981–1988) ---
    1981: 3500,   // Massive crackdown after June 20 uprising: MEK, Fadaiyan, Tudeh supporters
                  // executed en masse. Evin, Gohardasht prisons overflowing. Teenagers among
                  // victims. Thousands executed in streets and prisons. Source: Boroumand Foundation,
                  // Amnesty International "Iran: Violations of Human Rights" (1982)

    1982: 2900,   // Continued mass executions of political prisoners. MEK, leftist groups
                  // targeted. Many victims under 18. Source: Boroumand Foundation Omid database,
                  // Amnesty International Annual Report 1982

    1983: 1800,   // Political executions continue at high rate. Tudeh Party mass arrests
                  // and executions. Beirut barracks bombing (241 US, 58 French killed via
                  // Hezbollah/IRGC). US Embassy Beirut bombing (63 killed).
                  // Source: Amnesty International, US State Department

    1984: 1200,   // Continued political executions. Baha'i executions. Kurdish repression.
                  // Source: Amnesty International Annual Report 1984, Boroumand Foundation

    1985: 900,    // Political and drug-related executions. Baha'i persecution continues.
                  // Source: Amnesty International Annual Report 1985

    1986: 800,    // Executions of political prisoners and drug offenders accelerate.
                  // Source: Amnesty International Annual Report 1986

    1987: 860,    // Mass drug executions begin under 1989-era narcotics laws (applied
                  // retroactively). Political executions continue.
                  // Source: Amnesty International MDE 13/021/1990

    1988: 5600,   // THE 1988 MASSACRE: July–September death commissions execute 4,000–5,000+
                  // political prisoners (MEK, leftists) on Khomeini's fatwa. Plus ongoing
                  // regular executions throughout the year. The single worst atrocity.
                  // Source: Amnesty International, UN Special Rapporteur, Geoffrey Robertson QC
                  // "The Massacre of Political Prisoners in Iran, 1988" (Boroumand Foundation)

    // --- POST-WAR REPRESSION (1989–1996) ---
    1989: 1800,   // Post-war execution surge. Drug executions spike massively. Assassination of
                  // Kurdish leaders Ghassemlou in Vienna. Rushdie fatwa mobilization.
                  // Source: Amnesty International "Iran: Violations of Human Rights 1987–1990"

    1990: 750,    // High execution rate continues: 71 of 113 acknowledged executions were
                  // drug-related in one documented period. Actual total much higher.
                  // Source: Amnesty International MDE 13/021/1990

    1991: 650,    // Executions continue. Kurdish and Baluch minorities targeted.
                  // Source: Amnesty International Annual Report 1991

    1992: 550,    // Mykonos restaurant assassination (4 Kurdish leaders in Berlin). Continued
                  // domestic executions. Assassinations of dissidents abroad.
                  // Source: Amnesty International, Berlin Mykonos Trial records

    1993: 480,    // Political executions. Assassinations abroad continue. Writers and
                  // intellectuals targeted domestically.
                  // Source: Amnesty International Annual Report 1993

    1994: 400,    // AMIA bombing in Buenos Aires (85 killed). Domestic executions continue.
                  // Assassination of dissidents in Iraq and Turkey.
                  // Source: Amnesty International, Argentine AMIA investigation

    1995: 350,    // Domestic executions. International assassination campaign continues.
                  // Source: Amnesty International Annual Report 1995

    1996: 330,    // Khobar Towers bombing (19 killed). Domestic executions. Assassinations
                  // of Kurdish and other opposition figures abroad.
                  // Source: Amnesty International, US State Department

    // --- THE "REFORM ERA" — KILLING CONTINUED (1997–2004) ---
    1997: 300,    // Executions continue despite Khatami election. Chain Murders of
                  // intellectuals begin (Forouhar couple and others).
                  // Source: Amnesty International Annual Report 1997

    1998: 310,    // Chain Murders: Dariush & Parvaneh Forouhar stabbed to death. Writers
                  // Mohammad Mokhtari, Mohammad Jafar Pouyandeh murdered. At least 80
                  // dissidents killed by Intelligence Ministry. Source: Amnesty International,
                  // Akbar Ganji's investigative reporting

    1999: 280,    // July 9 student dormitory attack and crackdown. Ongoing executions.
                  // Journalist killings. Source: Amnesty International, Human Rights Watch
                  // "Like the Dead in Their Coffins" (2004)

    2000: 250,    // Executions continue. Press crackdown — over 100 publications banned.
                  // Source: Amnesty International Annual Report 2000

    2001: 240,    // Executions including juveniles. Crackdown on student activists.
                  // Source: Amnesty International Annual Report 2001

    2002: 230,    // Executions including public hangings. Death sentence of Hashem Aghajari
                  // for "apostasy." Source: Amnesty International Annual Report 2002

    2003: 220,    // Canadian-Iranian photojournalist Zahra Kazemi murdered in Evin Prison.
                  // Ongoing executions. Source: Amnesty International, RSF

    2004: 230,    // Execution of juvenile offenders. Atefeh Rajabi (16) publicly hanged in
                  // Neka. Blogger and journalist repression intensifies.
                  // Source: Amnesty International "Iran: The Last Executioner of Children"

    // --- AHMADINEJAD ERA & GREEN MOVEMENT (2005–2012) ---
    2005: 250,    // Execution rate climbs under new hardline government.
                  // Source: Amnesty International Annual Report 2005

    2006: 280,    // At least 177 officially acknowledged executions; actual number higher.
                  // Public hangings from cranes become routine spectacle.
                  // Source: Amnesty International Annual Report 2006

    2007: 350,    // Execution surge: at least 317 executions documented. Juvenile
                  // executions continue. Source: Amnesty International, IHRNGO

    2008: 380,    // At least 346 executions. Mass public hangings. Drug offense executions
                  // dominate. Source: Amnesty International Global Report on Death Sentences 2008

    2009: 550,    // Green Movement crackdown: Neda Agha-Soltan shot dead on camera. At least
                  // 72 protesters killed, thousands detained and tortured. Kahrizak detention
                  // center atrocities. Plus 388+ judicial executions.
                  // Source: Amnesty International, Human Rights Watch, IHRNGO

    2010: 480,    // At least 252 officially documented executions; actual ~480+. Mass
                  // executions of political prisoners. Green Movement detainees still dying.
                  // Source: Amnesty International, IHRNGO Annual Report 2010

    2011: 620,    // At least 360 documented executions; estimated 600+. Mass hangings.
                  // Crackdown on Arab Spring-inspired protests in Khuzestan.
                  // Source: Amnesty International, IHRNGO Annual Report 2011

    2012: 530,    // At least 314 documented executions; estimated 530+. Secret mass
                  // executions. Blogger Sattar Beheshti tortured to death in custody.
                  // Source: Amnesty International, IHRNGO Annual Report 2012

    // --- ROUHANI ERA — "MODERATION" WITH RECORD EXECUTIONS (2013–2020) ---
    2013: 690,    // At least 687 executions documented — dramatic surge despite Rouhani's
                  // election promises. Source: Amnesty International, IHRNGO

    2014: 800,    // At least 721+ executions documented; IHRNGO estimates 800+. Highest in
                  // over a decade. Reyhaneh Jabbari executed despite global outcry.
                  // Source: Amnesty International "Death Sentences and Executions 2014", IHRNGO

    2015: 980,    // Approximately 977+ executions — among highest in 25 years. Over three
                  // executions per day. Source: Amnesty International "Iran's Staggering
                  // Execution Spree" (July 2016), IHRNGO Annual Report 2015

    2016: 570,    // At least 567 executions. Mass drug executions continue despite
                  // supposed reform. Source: IHRNGO Annual Report 2016

    2017: 560,    // At least 507 executions. December Dey protests begin — at least 25
                  // killed by security forces. Source: IHRNGO, Amnesty International

    2018: 310,    // At least 253 executions. Dey protest crackdown continues — detainees
                  // dying in custody. Drug execution amendment reduces but doesn't stop
                  // killings. Source: IHRNGO Annual Report 2018, Amnesty International

    2019: 1800,   // BLOODY NOVEMBER (Aban): At least 1,500 killed in nationwide internet
                  // shutdown massacre (Reuters/leaked Interior Ministry). Plus at least 280
                  // judicial executions. The deadliest crackdown since 1988.
                  // Source: Reuters Special Report, Amnesty International, IHRNGO

    2020: 440,    // At least 267 executions. PS752 shootdown killed 176 passengers (all
                  // aboard). Navid Afkari executed despite global campaign. Ongoing torture
                  // deaths. Source: IHRNGO Annual Report 2020, Amnesty International

    // --- RAISI ERA & WOMAN LIFE FREEDOM (2021–2025) ---
    2021: 370,    // At least 333 executions documented. Raisi — the "Butcher of Tehran" who
                  // served on 1988 death commissions — becomes president.
                  // Source: IHRNGO Annual Report 2021

    2022: 1100,   // Mahsa (Zhina) Amini killed in custody Sep 16. Woman Life Freedom uprising:
                  // at least 551 protesters killed by security forces. Plus 582 judicial
                  // executions — highest in 5 years. Source: IHRNGO, HRANA, Amnesty International

    2023: 860,    // At least 834 executions — highest in 8 years. Continued execution of
                  // protest-related prisoners. Mohsen Shekari, Majidreza Rahnavard hanged.
                  // Source: IHRNGO Annual Report 2023, Amnesty International

    2024: 910,    // At least 901 executions documented — highest in 16 years. Regime
                  // intensifies use of death penalty as tool of repression and fear.
                  // Source: IHRNGO Annual Report 2024

    2025: 170,    // Partial year (through March 2025). Execution rate continues at
                  // record pace. Source: IHRNGO Monthly Reports 2025
};

// ============================================================
// TOTAL CALCULATION
// ============================================================
// Sum: ~40,000+ documented lives taken
//
// This is a MINIMUM. The actual number is likely far higher due to:
//   - Secret executions never disclosed by the regime
//   - Undocumented deaths in prisons and detention centers
//   - Victims of IRGC/Quds Force operations in Syria, Iraq, Lebanon
//   - Families silenced through intimidation
//   - Destroyed records from the 1980s
//
// The Boroumand Foundation's Omid database alone has identified
// over 25,000 victims by name. Many more remain unnamed.
// ============================================================

function calculateTotalDeaths() {
    return Object.values(ANNUAL_DEATHS).reduce((sum, n) => sum + n, 0);
}
