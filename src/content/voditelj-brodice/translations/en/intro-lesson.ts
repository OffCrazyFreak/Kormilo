import type { ILesson } from "@/content/types";

const lesson: ILesson = {
	slug: "kako-do-dozvole",
	area: "propisi",
	order: 0,
	title: "How to get your licence",
	summary:
		"A or B, where to apply, what to bring, roughly what it costs and what the oral exam is like.",
	level: "common",
	minutes: 8,
	blocks: [
		{
			type: "text",
			level: "common",
			markdown:
				"To be allowed to operate a boat (brodica) in Croatia, you need a **boat skipper's certificate (uvjerenje o osposobljenosti za voditelja brodice)**. Most people sit category **A** or **B**.\n\n**Category A (from age 15)**. A boat for personal use up to 7 m with an engine up to 15 kW. Navigation areas IIIa to IV, up to 6 NM from the nearest mainland or island shore.\n\n**Category B (from age 16)**. Boats up to 15 m and yachts up to 18 m for personal use or bareboat hire. Navigation areas III to IV, up to 12 NM from the nearest mainland or island shore. You must be 18 to operate a boat with an engine over 15 kW. Category B also covers some commercial use, such as carrying passengers in areas IIIc and IV. Requirements depend on the activity, navigation area and crew.\n\nRead more about the rules in the lesson **Areas of navigation and powers of A, B and C**.",
		},
		{
			type: "table",
			level: "common",
			caption: "A or B: exam, fee, course and validity",
			columns: ["", "Category A", "Category B"],
			rows: [
				["Exam", "1 subject: basics of navigation", "5 subjects"],
				["Exam in Croatian", "23.23 EUR", "58.40 EUR"],
				["Exam in a foreign language", "42.47 EUR", "108.83 EUR"],
				["Course", "not compulsory", "not compulsory"],
				["Validity", "not specified", "not specified"],
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Category C exists, but it requires compulsory training at a maritime school (more in the lesson Areas of navigation and powers of A, B and C). Category D does not exist for boat skippers, and if you are here, you probably need neither of them.\n\n**Do you need a course?** Not for A and B: the only requirements are your age and a passed exam. You can study on your own and apply straight for the exam.\n\nA reform has been announced (a computer-based part of the exam and compulsory practical training for B, expected in 2027), but until it is adopted, what you are reading here applies.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"The supplementary radiotelephony exam (RTF) is a separate exam with a fee of 19.24 EUR, or 34.51 EUR in a foreign language. Radiotelephony is already a subject in the B exam.\n\n*Fees checked 2026-12-28.*\n\nPrivate courses are optional. Schools charge roughly 100 to 350 EUR, depending on the school.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**The procedure in 8 steps**\n\n1. **Choose a category.** Compare the age, vessel and navigation area requirements.\n2. **Choose where to sit the exam:** the Ministry of the Sea, Transport and Infrastructure (Ministarstvo mora, prometa i infrastrukture) in Zagreb (voditelj.brodice@pomorstvo.hr, tel. 01 6169 198 or 01 6169 250) or a harbour master's office (lučka kapetanija) on the coast: Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče or Dubrovnik.\n3. **Send a request for a date** (template below). Dates are not the same in all cities.\n4. **Prepare the documents** (list below).\n5. **Pay the fee** according to the instructions from the office where you sit the exam.\n6. **Study the material:** go through the lessons, questions and mock exam in the app.\n7. **Come to the exam** at the agreed time, with your ID card. The office tells you the place and time in advance.\n8. **Result:** the examining board tells you straight after the exam, and you collect the certificate (in Croatian and English) at the office.",
		},
		{
			type: "example",
			level: "common",
			title: "Email template for applying",
			markdown:
				"**Subject:** Application for the boat skipper exam, category B\n\nHello,\n\nI would like to apply for the boat skipper exam, category B.\n\nPlease let me know the first available dates, the documents required and the payment details for the fee.\n\nKind regards,\nFirst name and surname\nMobile number",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"If you do not speak Croatian, write in English and ask in your message in which language you can sit the exam.",
		},
		{
			type: "remember",
			level: "common",
			title: "Documents they usually ask for",
			items: [
				"Completed application for the exam (the office sends you the form)",
				"Copy of your ID card",
				"If you have already passed a first aid exam and want an exemption, provide written proof. Ask the office if it accepts a copy of your driving licence.",
				"Two photographs, 3 x 3.5 cm",
				"Proof of payment of the fee",
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**What does the exam look like?** The exam is **oral**, in front of a **three-member examining board**. For A you sit one subject (basics of navigation), and for B five: marine navigation; engines; seamanship, regulations and weather; manoeuvring, safety and first aid; radiotelephony. You often get a short task on the chart (course, distance, position) and tie a knot. There is no driving of a boat.\n\nFor each subject you get the grade “passed” or “not passed”, and the exam is passed only when all subjects are passed. There is no official list of questions and no prescribed number: candidates describe anything from six or seven to about thirty questions, and the exam, waiting included, lasts from about fifteen minutes to an hour. Examiners appreciate it when you explain a situation in your own words. If you do not pass, you apply for a new date and, as a rule, pay the fee again. Sitting the exam in a foreign language depends on the office and the date, so arrange it in advance.\n\n*Last checked 2026-11-23.*",
		},
		{ type: "check", level: "common", questionId: "propisi-038" },
		{ type: "check", level: "common", questionId: "propisi-039" },
	],
	cheatSheet: [
		"Read more about the rules in the lesson Areas of navigation and powers of A, B and C.",
		"A course is not compulsory for A and B.",
		"Applying: the Ministry in Zagreb or a harbour master's office.",
		"Documents: application form, ID copy, two photos and proof of payment. To get credit for a previous first aid exam, provide written proof.",
		"Fees: A 23.23 EUR, B 58.40 EUR and the separate supplementary radiotelephony exam 19.24 EUR. In a foreign language: 42.47, 108.83 and 34.51 EUR.",
		"The exam is oral, in front of a three-member board.",
	],
	source: "original",
};

export default lesson;
