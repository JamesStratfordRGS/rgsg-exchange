/* =====================================================================
   THE RGSG EXCHANGE: CATALOGUE
   This is the only file you need to edit to add an activity.

   To add one:
   1. Put the activity's .html file in activities/economics/ or activities/business/
   2. Copy one line in the ACTIVITIES list below, paste it underneath, and change:
        subject  "economics" or "business"
        theme    1, 2, 3 or 4
        section  the spec section it belongs to, e.g. "4.3"
        title    what students will see
        type     a short label, e.g. "Diagram", "12-mark answer", "Card sort"
        desc     one sentence saying what students do
        file     the path to the file
   3. Save and upload. The theme page, subject page and home page counts all update.

   REVISION RESOURCES (tools that cover the whole course, e.g. the fruit machine)
   go in the REVISION list at the bottom instead. They appear on
   economics-revision.html or business-revision.html.
   ===================================================================== */

window.EXCHANGE = {

  // ---------- FEEDBACK FORM ----------
  // Paste your Microsoft Form link between the quotes, e.g. "https://forms.office.com/r/abc123".
  // While it is empty, the "Suggest an activity" links stay hidden.
  feedback: "",

  subjects: {
    economics: {
      name: "Economics",
      qual: "Edexcel A Level Economics A",
      code: "9EC0",
      themes: [
        { n: 1, title: "Introduction to markets and market failure", sections: [
          ["1.1", "Nature of economics"],
          ["1.2", "How markets work"],
          ["1.3", "Market failure"],
          ["1.4", "Government intervention"] ] },
        { n: 2, title: "The UK economy: performance and policies", sections: [
          ["2.1", "Measures of economic performance"],
          ["2.2", "Aggregate demand (AD)"],
          ["2.3", "Aggregate supply (AS)"],
          ["2.4", "National income"],
          ["2.5", "Economic growth"],
          ["2.6", "Macroeconomic objectives and policies"] ] },
        { n: 3, title: "Business behaviour and the labour market", sections: [
          ["3.1", "Business growth"],
          ["3.2", "Business objectives"],
          ["3.3", "Revenues, costs and profits"],
          ["3.4", "Market structures"],
          ["3.5", "Labour market"],
          ["3.6", "Government intervention"] ] },
        { n: 4, title: "A global perspective", sections: [
          ["4.1", "International economics"],
          ["4.2", "Poverty and inequality"],
          ["4.3", "Emerging and developing economies"],
          ["4.4", "The financial sector"],
          ["4.5", "Role of the state in the macroeconomy"] ] }
      ]
    },
    business: {
      name: "Business",
      qual: "Edexcel A Level Business",
      code: "9BS0",
      themes: [
        { n: 1, title: "Marketing and people", sections: [
          ["1.1", "Meeting customer needs"],
          ["1.2", "The market"],
          ["1.3", "Marketing mix and strategy"],
          ["1.4", "Managing people"],
          ["1.5", "Entrepreneurs and leaders"] ] },
        { n: 2, title: "Managing business activities", sections: [
          ["2.1", "Raising finance"],
          ["2.2", "Financial planning"],
          ["2.3", "Managing finance"],
          ["2.4", "Resource management"],
          ["2.5", "External influences"] ] },
        { n: 3, title: "Business decisions and strategy", sections: [
          ["3.1", "Business objectives and strategy"],
          ["3.2", "Business growth"],
          ["3.3", "Decision-making techniques"],
          ["3.4", "Influences on business decisions"],
          ["3.5", "Assessing competitiveness"],
          ["3.6", "Managing change"] ] },
        { n: 4, title: "Global business", sections: [
          ["4.1", "Globalisation"],
          ["4.2", "Global markets and business expansion"],
          ["4.3", "Global marketing"],
          ["4.4", "Global industries and companies (multinational corporations)"] ] }
      ]
    }
  },

  activities: [
    // ---------- ECONOMICS ----------
        { subject: "economics", theme: 1, section: "1.1", title: "The PPF", type: "Diagram",
      desc: "Plot a PPF, work out opportunity cost, shift and pivot the frontier, and practise the classic exam questions.",
      file: "activities/economics/PPF%20revision%20walkthrough.html" },
     { subject: "economics", theme: 1, section: "1.2", title: "Demand: from a class survey to shifting the line", type: "Diagram",
  desc: "Plot a class survey on sixth-form café doughnuts as a demand curve, then work out what shifts it and why.",
  file: "activities/business/demand-class-survey.html" },
{ subject: "economics", theme: 1, section: "1.2", title: "Supply: from a class survey to shifting the line", type: "Diagram",
  desc: "Plot a class survey on baking brownies for the Christmas fair as a supply curve, then work out what shifts it.",
  file: "activities/business/supply-class-survey.html" },
    { subject: "economics", theme: 1, section: "1.2", title: "Shifting the Curves", type: "Diagram",
      desc: "Read real chocolate headlines, decide which curve shifts and which way, then show it on the diagram.",
      file: "activities/economics/shifting-the-curves.html" },
    { subject: "economics", theme: 1, section: "1.3", title: "Negative Externalities", type: "Diagram",
      desc: "Spot production and consumption externalities, build and read the diagrams, then build a 12-mark answer.",
      file: "activities/economics/negative-externalities.html" },
    { subject: "economics", theme: 1, section: "1.2", title: "The Village Bakery", type: "Story",
      desc: "Match the three functions of price, then watch a village bakery move from one equilibrium to the next.",
      file: "activities/economics/price-mechanism-bakery.html" },
    { subject: "economics", theme: 1, section: "1.2", title: "Consumer and Producer Surplus", type: "Diagram",
      desc: "Build the surplus triangles buyer by buyer and firm by firm, then predict what happens when the curves shift.",
      file: "activities/economics/consumer-producer-surplus.html" },
    { subject: "economics", theme: 1, section: "1.4", title: "The Pollution Permit Game", type: "Simulation",
      desc: "Decide whether each car factory cuts pollution or trades permits, then see where production goes five years later.",
      file: "activities/economics/pollution-permits-simulation.html" },
    { subject: "economics", theme: 1, section: "1.4", title: "Indirect Taxes: Who Really Pays?", type: "Simulation",
      desc: "Direct vs indirect, why governments tax, how to draw a tax, and how PED and PES decide who bears it.",
      file: "activities/economics/indirect-tax-incidence.html" },
     
    { subject: "economics", theme: 2, section: "2.1", title: "Who's out of work?", type: "Diagram",
      desc: "Five people, five stories. Name each type of unemployment, pick the right diagram and show it.",
      file: "activities/economics/whos-out-of-work.html" },
    { subject: "economics", theme: 2, section: "2.4", title: "Circular Flow Builder", type: "Simulation",
      desc: "Build the circular flow of income step by step, then change injections and withdrawals and watch national income move.",
      file: "activities/economics/circular-flow-builder.html" },
    { subject: "economics", theme: 2, section: "2.6", title: "Fiscal Policy Card Sort", type: "Card sort",
      desc: "Sort government revenue and spending into groups, then rank them by size against the real figures.",
      file: "activities/economics/fiscal-policy-card-sort.html" },
    { subject: "economics", theme: 2, section: "2.6", title: "Fiscal Policy Essay Builder", type: "25-mark essay",
      desc: "Pick your best analysis and evaluation points, then build a 25-mark essay on using fiscal policy to fight a recession.",
      file: "activities/economics/fiscal-policy-essay-builder.html" },
    { subject: "economics", theme: 2, section: "2.6", title: "Automatic Stabilisers", type: "Diagram",
      desc: "See how progressive tax and benefits cushion a recession on their own, then test it against EU and US evidence.",
      file: "activities/economics/automatic-stabilisers.html" },
    { subject: "economics", theme: 2, section: "2.6", title: "Be the MPC", type: "Simulation",
      desc: "Chair the Monetary Policy Committee for four years: set Bank Rate as headlines hit and keep inflation near 2%.",
      file: "activities/economics/be-the-mpc.html" },
     
    { subject: "economics", theme: 3, section: "3.2", title: "Who Wants What?", type: "Diagram",
      desc: "Build the costs and revenues diagram line by line, then match seven firms and stakeholders to their objectives.",
      file: "activities/economics/who-wants-what.html" },
    { subject: "economics", theme: 3, section: "3.4", title: "Third-degree price discrimination", type: "Diagram",
      desc: "Use a cinema to learn the three conditions, then build the price discrimination diagram.",
      file: "activities/economics/third-degree-price-discrimination.html" },
    { subject: "economics", theme: 3, section: "3.4", title: "Interdependence in Oligopoly", type: "Simulation",
      desc: "Discover the kinked demand curve by changing prices, then play one-shot and repeated price wars against a rival.",
      file: "activities/economics/oligopoly-interdependence.html" },
    { subject: "economics", theme: 3, section: "3.6", title: "Regulating Mergers", type: "Card sort",
      desc: "Sort the ways government intervenes, meet the CMA, then test merger rules against real UK cases and exam questions.",
      file: "activities/economics/regulating-mergers.html" },
    { subject: "economics", theme: 3, section: "3.5", title: "Monopsony and the Minimum Wage", type: "Simulation",
      desc: "Hire as a small café, then as the only employer in town, and see why a minimum wage can raise both pay and jobs.",
      file: "activities/economics/monopsony-minimum-wage.html" },

    { subject: "economics", theme: 4, section: "4.1", title: "International competitiveness", type: "Gap fill",
      desc: "Fill the gaps on the price, non-price and institutional factors that make a country's exports competitive.",
      file: "activities/economics/international-competitiveness-gap-fill.html" },
    { subject: "economics", theme: 4, section: "4.1", title: "Tariffs: Who Really Wins?", type: "Simulation",
      desc: "Build the trade diagram, add a tariff, then test it on steel, supercars, food and the US trade war.",
      file: "activities/economics/tariff-simulator.html" },
    { subject: "economics", theme: 4, section: "4.3", title: "The Harrod–Domar model", type: "Simulation",
      desc: "Run the model for Singapore, Brazil and Malawi from 1965, then compare it with what really happened.",
      file: "activities/economics/harrod-domar-model.html" },
    { subject: "economics", theme: 4, section: "4.3", title: "Building a 12-mark answer: Ethiopia and coffee", type: "12-mark answer",
      desc: "Build a full-marks answer on primary product dependency sentence by sentence, then transfer it to Côte d'Ivoire and cocoa.",
      file: "activities/economics/ethiopia-coffee-12-mark.html" },
    { subject: "economics", theme: 4, section: "4.3", title: "Building a 12-mark answer: Malawi and the savings gap", type: "12-mark answer",
      desc: "Build a 12-mark answer with a macro and a micro chain of reasoning, then add the evaluation.",
      file: "activities/economics/malawi-savings-gap-12-mark.html" },
    { subject: "economics", theme: 4, section: "4.3", title: "Malawi: from Level 2 to Level 3", type: "Improve an answer",
      desc: "Fix weak sentences paragraph by paragraph to lift a savings gap answer up to Level 3.",
      file: "activities/economics/malawi-level-2-to-level-3.html" },
    { subject: "economics", theme: 4, section: "4.5", title: "Automatic Stabilisers", type: "Diagram",
      desc: "See how progressive tax and benefits cushion a recession on their own, then test it against EU and US evidence.",
      file: "activities/economics/automatic-stabilisers.html" },

    // ---------- BUSINESS ----------
    { subject: "business", theme: 1, section: "1.1", title: "Coffee Chain Market Maps", type: "Market map",
      desc: "Map seven UK coffee chains three times on different axes, then compare what each map shows and hides.",
      file: "activities/business/coffee-chain-market-maps.html" },
    { subject: "business", theme: 1, section: "1.1", title: "Why are they winning?", type: "Case studies",
      desc: "Eight high streets, eight pairs of rivals. Work out why one is winning, name it and build the chain of reasoning.",
      file: "activities/business/why-are-they-winning.html" },
    { subject: "business", theme: 1, section: "1.2", title: "Demand: from a class survey to shifting the line", type: "Diagram",
      desc: "Plot a class survey on sixth-form café doughnuts as a demand curve, then work out what shifts it and why.",
      file: "activities/business/demand-class-survey.html" },
    { subject: "business", theme: 1, section: "1.2", title: "Supply: from a class survey to shifting the line", type: "Diagram",
      desc: "Plot a class survey on baking brownies for the Christmas fair as a supply curve, then work out what shifts it.",
      file: "activities/business/supply-class-survey.html" },

    { subject: "business", theme: 4, section: "4.4", title: "Samsung in Vietnam", type: "12-mark answer",
      desc: "Label the article, choose your impacts and build a 12-mark answer on what Samsung means for Vietnam.",
      file: "activities/business/samsung-in-vietnam.html" },
    { subject: "business", theme: 4, section: "4.4", title: "Stakeholder Conflicts in MNCs", type: "Card sort",
      desc: "Work through real MNC cases, such as Starbucks and UK tax, and decide which stakeholders gain and which lose.",
      file: "activities/business/stakeholder-conflicts-mncs.html" },
    { subject: "business", theme: 4, section: "4.4", title: "Factory Wage Simulator", type: "Simulation",
      desc: "Set the pay and conditions in a supplier factory, run it year by year and see how every stakeholder reacts.",
      file: "activities/business/factory-wage-simulator.html" },
    { subject: "business", theme: 4, section: "4.4", title: "Who Else Pays the Price?", type: "Chain builder",
      desc: "Build the chain from an MNC's environmental decision, such as VW's emissions cheat, to the people who end up paying for it.",
      file: "activities/business/who-else-pays-the-price.html" }
  ],

  // ---------- REVISION RESOURCES (whole-course tools) ----------
  // Same as an activity, but with no theme or section.
  revision: [
    { subject: "economics", title: "Revision Fruit Machine", type: "Definitions and diagrams",
      desc: "Pick your themes, pull the lever, then define every term and draw every diagram that lands. 504 definitions and 120 diagrams.",
      file: "activities/economics/economics-fruit-machine.html" },
    { subject: "economics", title: "Diagram Bank", type: "Diagrams",
      desc: "83 key diagrams across all four themes. Sketch each one first, then reveal it step by step and check it.",
      file: "activities/economics/economics-diagram-bank.html" },
    { subject: "business", title: "Revision Fruit Machine", type: "Definitions and diagrams",
      desc: "Pick your themes, pull the lever, then define every term and tackle every diagram task that lands.",
      file: "activities/business/business-fruit-machine.html" }
  ]
};
