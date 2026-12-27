import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "svjetla-znakovi-001",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Kolikšen lok obzorja osvetljuje jamborna luč?",
		options: [
			{
				id: "a",
				text: "112,5 stopinje",
				correct: false,
			},
			{
				id: "b",
				text: "135 stopinj",
				correct: false,
			},
			{
				id: "c",
				text: "225 stopinj",
				correct: true,
			},
			{
				id: "d",
				text: "360 stopinj",
				correct: false,
			},
		],
		explanation:
			"Jamborna luč je bela in sveti v loku 225 stopinj od premca do 22,5 stopinje za prečnico na obeh straneh. Pokriva enak lok kot obe bočni luči skupaj.",
		ruleRef: "COLREG, pravilo 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-002",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Kakšne barve je bočna luč na desni strani plovila?",
		options: [
			{
				id: "a",
				text: "Zelene",
				correct: true,
			},
			{
				id: "b",
				text: "Rdeče",
				correct: false,
			},
			{
				id: "c",
				text: "Bele",
				correct: false,
			},
			{
				id: "d",
				text: "Rumene",
				correct: false,
			},
		],
		explanation:
			"Na desni je zelena, na levi rdeča. Vsaka bočna luč sveti v loku 112,5 stopinje od premca do malo za prečnico.",
		ruleRef: "COLREG, pravilo 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-003",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Kolikšen lok obzorja osvetljuje krmna luč?",
		options: [
			{
				id: "a",
				text: "112,5 stopinje",
				correct: false,
			},
			{
				id: "b",
				text: "135 stopinj",
				correct: true,
			},
			{
				id: "c",
				text: "180 stopinj",
				correct: false,
			},
			{
				id: "d",
				text: "225 stopinj",
				correct: false,
			},
		],
		explanation:
			"Krmna luč je bela in sveti nazaj v loku 135 stopinj. Skupaj z jamborno (225) pokrije cel krog 360 stopinj.",
		ruleRef: "COLREG, pravilo 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-004",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "true-false",
		prompt: "Navigacijske luči prižigamo samo ponoči, podnevi pa nikoli.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: false,
			},
			{
				id: "f",
				text: "Napačno",
				correct: true,
			},
		],
		explanation:
			"Luči gorijo od sončnega zahoda do vzhoda, pa tudi podnevi ob zmanjšani vidljivosti, na primer v megli ali močnem dežju.",
		ruleRef: "COLREG, pravilo 20",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-005",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Kakšna je luč za vleko?",
		options: [
			{
				id: "a",
				text: "Rumena, 135 stopinj, nad krmno lučjo",
				correct: true,
			},
			{
				id: "b",
				text: "Bela, 225 stopinj, na jamboru",
				correct: false,
			},
			{
				id: "c",
				text: "Rumena krožna, na vrhu jambora",
				correct: false,
			},
			{
				id: "d",
				text: "Rdeča, 135 stopinj, pod krmno lučjo",
				correct: false,
			},
		],
		explanation:
			"Luč za vleko sveti v enakem loku kot krmna luč. Je rumena in stoji naravnost nad krmno. Od zadaj tako takoj vidiš, da plovilo nekaj vleče.",
		ruleRef: "COLREG, pravilo 21",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-006",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"Ponoči pred sabo vidiš rdečo in zeleno luč drugo ob drugi, nad njima pa belo. Kaj to pomeni?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-12-50m",
				view: "bow",
			},
		},
		options: [
			{
				id: "a",
				text: "Plovilo pluje naravnost proti tebi",
				correct: true,
			},
			{
				id: "b",
				text: "Plovilo obrača krmo proti tebi in se oddaljuje",
				correct: false,
			},
			{
				id: "c",
				text: "Plovilo je zasidrano",
				correct: false,
			},
			{
				id: "d",
				text: "Plovilo pluje z leve na desno",
				correct: false,
			},
		],
		explanation:
			"Obe bočni luči vidiš hkrati samo, ko plovilo gledaš naravnost v premec. Bela nad njima je jamborna luč motornega plovila, ki ti torej pluje naproti.",
		ruleRef: "COLREG, pravilo 14",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-007",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"Pred sabo vidiš samo zeleno luč in belo jamborno luč nad njo. Kako pluje to plovilo?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-12-50m",
				view: "starboard",
			},
		},
		options: [
			{
				id: "a",
				text: "Pluje naravnost proti tebi",
				correct: false,
			},
			{
				id: "b",
				text: "Vidiš njegov desni bok in pluje s tvoje leve proti desni",
				correct: true,
			},
			{
				id: "c",
				text: "Vidiš njegov levi bok in pluje s tvoje desne proti levi",
				correct: false,
			},
			{
				id: "d",
				text: "Oddaljuje se s krmo obrnjeno proti tebi",
				correct: false,
			},
		],
		explanation:
			"Zelena luč je na desnem boku, zato vidiš desno stran plovila. Ko gledaš njegov desni bok, je premec obrnjen proti tvoji desni, zato pluje z leve na desno.",
		ruleRef: "COLREG, pravilo 21",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-008",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "B",
		type: "single",
		prompt:
			"Kolikšen je najmanjši predpisani domet jamborne luči na ladji, dolgi najmanj 50 m?",
		options: [
			{
				id: "a",
				text: "2 navtični milji",
				correct: false,
			},
			{
				id: "b",
				text: "3 navtične milje",
				correct: false,
			},
			{
				id: "c",
				text: "6 navtičnih milj",
				correct: true,
			},
			{
				id: "d",
				text: "12 navtičnih milj",
				correct: false,
			},
		],
		explanation:
			"Pri ladji, dolgi 50 m ali več, mora biti jamborna luč vidna na 6 milj, bočni, krmna in krožne pa na 3 milje. Na manjših plovilih imajo luči manjše domete.",
		ruleRef: "COLREG, pravilo 22",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-009",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Katero poenostavljeno kombinacijo luči sme imeti motorni čoln, krajši od 7 m, z največjo hitrostjo do 7 vozlov?",
		options: [
			{
				id: "a",
				text: "Belo krožno luč, po možnosti tudi bočni",
				correct: true,
			},
			{
				id: "b",
				text: "Jamborno, bočni in krmno luč",
				correct: false,
			},
			{
				id: "c",
				text: "Samo bočni luči",
				correct: false,
			},
			{
				id: "d",
				text: "Luči ne potrebuje",
				correct: false,
			},
		],
		explanation:
			"Motorni čoln, krajši od 7 m, z največjo hitrostjo do 7 vozlov lahko kaže belo krožno luč. Če je mogoče, mora kazati tudi bočni luči.",
		ruleRef: "NN 52/2025, čl. 26",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-010",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Motorni čoln dolžine 10 m pluje ponoči. Kaj lahko uporablja namesto jamborne in krmne luči?",
		options: [
			{
				id: "a",
				text: "Eno belo krožno luč poleg bočnih luči",
				correct: true,
			},
			{
				id: "b",
				text: "Dve beli krožni luči v navpičnici",
				correct: false,
			},
			{
				id: "c",
				text: "Samo rdečo in zeleno bočno luč",
				correct: false,
			},
			{
				id: "d",
				text: "Rumeno krožno luč",
				correct: false,
			},
		],
		explanation:
			"Motorno plovilo, krajše od 12 m, lahko zamenja jamborno in krmno luč z eno belo krožno. Bočne luči morajo še vedno goreti.",
		ruleRef: "NN 52/2025, čl. 26",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-011",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Katere luči mora najmanj imeti 30 m dolgo motorno plovilo med plovbo?",
		options: [
			{
				id: "a",
				text: "Jamborno, bočni in krmno luč",
				correct: true,
			},
			{
				id: "b",
				text: "Dve jamborni, bočni in krmno luč",
				correct: false,
			},
			{
				id: "c",
				text: "Samo belo krožno luč",
				correct: false,
			},
			{
				id: "d",
				text: "Bočni luči in rumeno luč za vleko",
				correct: false,
			},
		],
		explanation:
			"30 m dolgo motorno plovilo mora imeti jamborno luč, obe bočni luči in krmno luč. Dovoljena je še druga jamborna luč.",
		ruleRef: "NN 52/2025, čl. 26",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-012",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Ladja, dolga 50 m ali več, ima dve jamborni luči. Kako sta postavljeni?",
		options: [
			{
				id: "a",
				text: "Sprednja je nižje, zadnja višje",
				correct: true,
			},
			{
				id: "b",
				text: "Sprednja je višje, zadnja nižje",
				correct: false,
			},
			{
				id: "c",
				text: "Obe sta na enaki višini, druga ob drugi",
				correct: false,
			},
			{
				id: "d",
				text: "Ena je na premcu, druga na krmi pod krovom",
				correct: false,
			},
		],
		explanation:
			"Zadnja jamborna luč je višje od sprednje. Ko sta naravnost druga nad drugo, ti ladja pluje naravnost naproti. Ko se razmakneta, vidiš, v katero smer zavija.",
		ruleRef: "NN 52/2025, čl. 26",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-013",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt: "Plovilo gledaš naravnost od zadaj. Katere luči vidiš?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-12-50m",
				view: "stern",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Samo belo krmno luč",
				correct: true,
			},
			{
				id: "b",
				text: "Krmno luč in obe bočni",
				correct: false,
			},
			{
				id: "c",
				text: "Jamborno in krmno luč",
				correct: false,
			},
			{
				id: "d",
				text: "Rdečo in zeleno luč",
				correct: false,
			},
		],
		explanation:
			"Bočni in jamborna luč ne svetijo nazaj. Od zadaj vidiš samo krmno luč. Če plovilo vleče, nad njo gori še rumena luč.",
		ruleRef: "COLREG, pravilo 21",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-014",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "true-false",
		prompt:
			"Čoln, krajši od 7 m, ki lahko pluje z 20 vozli, lahko ponoči kaže samo eno belo krožno luč.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: false,
			},
			{
				id: "f",
				text: "Napačno",
				correct: true,
			},
		],
		explanation:
			"Motorni čoln, krajši od 7 m, z največjo hitrostjo do 7 vozlov lahko kaže belo krožno luč. Če je mogoče, mora kazati tudi bočni luči. Čoln, ki zmore 20 vozlov, mora kazati tudi bočni luči.",
		ruleRef: "NN 52/2025, čl. 26",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-015",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "multi",
		prompt:
			"Motorna ladja dolžine 80 m ti pluje naravnost naproti. Katere njene luči vidiš? (Označi vse pravilne odgovore.)",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-over-50m",
				view: "bow",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Dve beli jamborni luči naravnost drugo nad drugo",
				correct: true,
			},
			{
				id: "b",
				text: "Rdečo bočno luč",
				correct: true,
			},
			{
				id: "c",
				text: "Zeleno bočno luč",
				correct: true,
			},
			{
				id: "d",
				text: "Belo krmno luč",
				correct: false,
			},
		],
		explanation:
			"Od spredaj vidiš obe jamborni luči v isti navpičnici in obe bočni. Krmna luč sveti samo nazaj.",
		ruleRef: "COLREG, pravili 21 in 23",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-016",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "B",
		type: "single",
		prompt:
			"Katero dodatno luč kaže plovilo na zračni blazini, ko ne izpodriva vode?",
		options: [
			{
				id: "a",
				text: "Rumeno bliskajočo krožno luč",
				correct: true,
			},
			{
				id: "b",
				text: "Modro bliskajočo krožno luč",
				correct: false,
			},
			{
				id: "c",
				text: "Dve rdeči krožni luči",
				correct: false,
			},
			{
				id: "d",
				text: "Zeleno krožno luč na premcu",
				correct: false,
			},
		],
		explanation:
			"Poleg navadnih luči motornega plovila lebdilnik prižge tudi rumeno bliskajočo krožno luč. Kadar plovilo ne izpodriva vode, jo predpisuje pravilo 23(b).",
		ruleRef: "COLREG, pravilo 23",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-017",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Jadrnica dolžine 12 m ponoči pluje samo na jadra. Katere luči kaže?",
		options: [
			{
				id: "a",
				text: "Bočni luči in krmno luč ali namesto njih tribarvno svetilko na vrhu jambora",
				correct: true,
			},
			{
				id: "b",
				text: "Jamborno, bočni in krmno luč",
				correct: false,
			},
			{
				id: "c",
				text: "Samo belo krožno luč",
				correct: false,
			},
			{
				id: "d",
				text: "Rdečo krožno luč nad belo krožno",
				correct: false,
			},
		],
		explanation:
			"Jadrnica pod jadri nima bele jamborne luči. Jadrnica, krajša od 20 m, lahko združi bočni luči in krmno v eno tribarvno svetilko na vrhu jambora.",
		ruleRef: "COLREG, pravilo 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-018",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Pod katero dolžino sme jadrnica uporabljati tribarvno svetilko na vrhu jambora?",
		options: [
			{
				id: "a",
				text: "Krajša od 7 m",
				correct: false,
			},
			{
				id: "b",
				text: "Krajša od 12 m",
				correct: false,
			},
			{
				id: "c",
				text: "Krajša od 20 m",
				correct: true,
			},
			{
				id: "d",
				text: "Krajša od 50 m",
				correct: false,
			},
		],
		explanation:
			"Tribarvna svetilka je dovoljena jadrnicam, krajšim od 20 m. Ko gori, jadrnica ne sme prižgati drugih bočnih luči ali krmne.",
		ruleRef: "COLREG, pravilo 25",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-019",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "true-false",
		prompt:
			"Jadrnica, ki jo poganja motor, se šteje za motorno plovilo tudi z dvignjenimi jadri.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: true,
			},
			{
				id: "f",
				text: "Napačno",
				correct: false,
			},
		],
		explanation:
			"Ko plovilo poganja motor, je motorno tudi z dvignjenimi jadri. Ponoči kaže luči motornega plovila, podnevi pa stožec s konico navzdol.",
		ruleRef: "COLREG, pravili 3 in 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-020",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Kaj mora imeti 4 m dolg čoln na vesla, če ponoči pluje in ne kaže luči jadrnice?",
		options: [
			{
				id: "a",
				text: "Pripravljeno svetilko z belo lučjo, ki jo pravočasno prižge",
				correct: true,
			},
			{
				id: "b",
				text: "Tribarvno svetilko na vrhu jambora",
				correct: false,
			},
			{
				id: "c",
				text: "Dve rdeči krožni luči",
				correct: false,
			},
			{
				id: "d",
				text: "Ničesar, pravila ne veljajo za čolne na vesla",
				correct: false,
			},
		],
		explanation:
			"Čoln na vesla ima lahko luči jadrnice. Če jih nima, mora imeti pripravljeno belo svetilko in jo pravočasno prižgati, da prepreči trčenje.",
		ruleRef: "COLREG, pravilo 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-021",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Na jadrnici vidiš rdečo in zeleno bočno luč ter belo luč na sprednji strani jambora. Kaj to pomeni?",
		options: [
			{
				id: "a",
				text: "Jadrnica pluje na motor in zanjo veljajo pravila za motorno plovilo",
				correct: true,
			},
			{
				id: "b",
				text: "Jadrnica je zasidrana",
				correct: false,
			},
			{
				id: "c",
				text: "Jadrnica pluje samo na jadra",
				correct: false,
			},
			{
				id: "d",
				text: "Jadrnica ne more manevrirati",
				correct: false,
			},
		],
		explanation:
			"Belo jamborno luč ima samo motorno plovilo. Če jo jadrnica prižge, pluje na motor in zanjo veljajo pravila za motorna plovila.",
		ruleRef: "COLREG, pravili 23 in 25",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-022",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Katero luč kaže zasidrani čoln dolžine 20 m?",
		options: [
			{
				id: "a",
				text: "Eno belo krožno luč na premčnem delu",
				correct: true,
			},
			{
				id: "b",
				text: "Bočni luči in krmno luč",
				correct: false,
			},
			{
				id: "c",
				text: "Dve rdeči krožni luči",
				correct: false,
			},
			{
				id: "d",
				text: "Jamborno in krmno luč",
				correct: false,
			},
		],
		explanation:
			"Zasidrano plovilo, krajše od 50 m, kaže eno belo krožno luč tam, kjer je najbolje vidna. Bočne ugasnejo, ker plovilo ne pluje.",
		ruleRef: "COLREG, pravilo 30",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-023",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Vidiš dve rdeči krožni luči drugo nad drugo. Kaj sporoča plovilo?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "not-under-command",
				view: "beam",
			},
		},
		options: [
			{
				id: "a",
				text: "Ne more manevrirati",
				correct: true,
			},
			{
				id: "b",
				text: "Omejeno je z ugrezom",
				correct: false,
			},
			{
				id: "c",
				text: "Lovi ribe",
				correct: false,
			},
			{
				id: "d",
				text: "Je pilotsko plovilo na delu",
				correct: false,
			},
		],
		explanation:
			"Dve rdeči krožni luči pomenita, da se plovilo ne more umakniti (na primer zaradi okvare krmila ali motorja). Umakniti se mu moraš ti.",
		ruleRef: "COLREG, pravilo 27",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-024",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Kaj pomenijo tri krožne luči v navpičnici: rdeča, bela, rdeča?",
		options: [
			{
				id: "a",
				text: "Plovilo z omejeno sposobnostjo manevriranja",
				correct: true,
			},
			{
				id: "b",
				text: "Plovilo, ki odstranjuje mine",
				correct: false,
			},
			{
				id: "c",
				text: "Nasedlo plovilo",
				correct: false,
			},
			{
				id: "d",
				text: "Vlačilec z dolgo vleko",
				correct: false,
			},
		],
		explanation:
			"Rdečo, belo in rdečo luč kaže plovilo, ki zaradi dela težko zavije, na primer plavajoči bager, ladja za polaganje kablov ali ladja, ki oskrbuje drugo ladjo med plovbo.",
		ruleRef: "COLREG, pravilo 27",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-025",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Katere luči kaže plovilo, ki lovi z vlečno mrežo?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "trawler",
				view: "beam",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Zeleno krožno luč nad belo krožno",
				correct: true,
			},
			{
				id: "b",
				text: "Rdečo krožno luč nad belo krožno",
				correct: false,
			},
			{
				id: "c",
				text: "Belo krožno luč nad rdečo krožno",
				correct: false,
			},
			{
				id: "d",
				text: "Dve zeleni krožni luči",
				correct: false,
			},
		],
		explanation:
			"Plovilo z vlečno mrežo kaže zeleno luč nad belo. Ko se premika skozi vodo, prižge še bočni luči in krmno.",
		ruleRef: "NN 52/25, 29. člen, 2. odstavek (COLREG, pravilo 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-026",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Vidiš rdečo krožno luč nad belo krožno. Katero plovilo je to?",
		options: [
			{
				id: "a",
				text: "Ribiško plovilo, ki lovi drugače kot z vlečno mrežo",
				correct: true,
			},
			{
				id: "b",
				text: "Pilotsko plovilo na delu",
				correct: false,
			},
			{
				id: "c",
				text: "Plovilo z vlečno mrežo",
				correct: false,
			},
			{
				id: "d",
				text: "Zasidrana ladja, daljša od 50 m",
				correct: false,
			},
		],
		explanation:
			"Rdečo luč nad belo kaže plovilo, ki lovi drugače kot z vlečno mrežo, na primer s stoječimi mrežami ali parangali. Pilotsko plovilo ima obraten vrstni red: belo nad rdečo.",
		ruleRef: "NN 52/25, 29. člen, 3. odstavek (COLREG, pravilo 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-027",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Katere luči kaže pilotsko plovilo med delom?",
		options: [
			{
				id: "a",
				text: "Belo krožno nad rdečo krožno",
				correct: true,
			},
			{
				id: "b",
				text: "Rdečo krožno nad belo krožno",
				correct: false,
			},
			{
				id: "c",
				text: "Zeleno krožno nad belo krožno",
				correct: false,
			},
			{
				id: "d",
				text: "Tri bele krožne v navpičnici",
				correct: false,
			},
		],
		explanation:
			"Pilotsko plovilo kaže belo zgoraj in rdečo spodaj. Med plovbo doda bočni in krmno luč, na sidru pa še luč zasidranega plovila.",
		ruleRef: "COLREG, pravilo 29",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-028",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Kaj pomenijo tri rdeče krožne luči v navpičnici?",
		options: [
			{
				id: "a",
				text: "Plovilo, omejeno z ugrezom",
				correct: true,
			},
			{
				id: "b",
				text: "Nasedlo plovilo",
				correct: false,
			},
			{
				id: "c",
				text: "Plovilo, ki ne more manevrirati",
				correct: false,
			},
			{
				id: "d",
				text: "Plovilo, ki odstranjuje mine",
				correct: false,
			},
		],
		explanation:
			"Tri rdeče luči kaže velika ladja, ki se mora zaradi ugreza držati ozke plovne poti. Ne smeš ji ovirati prehoda.",
		ruleRef: "COLREG, pravilo 28",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-029",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Vlačilec vleče vleko, daljšo od 200 m. Koliko jambornih luči kaže v navpičnici?",
		options: [
			{
				id: "a",
				text: "Eno",
				correct: false,
			},
			{
				id: "b",
				text: "Dve",
				correct: false,
			},
			{
				id: "c",
				text: "Tri",
				correct: true,
			},
			{
				id: "d",
				text: "Štiri",
				correct: false,
			},
		],
		explanation:
			"Vlačilec ima dve jamborni luči v navpičnici, tri pa, če je vleka daljša od 200 m (od krme vlačilca do krme zadnjega vlečenega objekta). Poleg tega kaže bočni, krmno in rumeno luč za vleko.",
		ruleRef: "COLREG, pravilo 24",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-030",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Katere luči kaže nasedla ladja, dolga 40 m?",
		options: [
			{
				id: "a",
				text: "Belo krožno luč zasidrane ladje in dve rdeči krožni luči v navpičnici",
				correct: true,
			},
			{
				id: "b",
				text: "Samo dve rdeči krožni luči v navpičnici",
				correct: false,
			},
			{
				id: "c",
				text: "Tri rdeče krožne luči v navpičnici",
				correct: false,
			},
			{
				id: "d",
				text: "Bočni, krmno in dve rdeči krožni luči",
				correct: false,
			},
		],
		explanation:
			"Nasedla ladja ne pluje in se ne more umakniti. Zato kaže luč zasidrane ladje in dve rdeči krožni luči kot plovilo, ki ne more manevrirati. Nasedlemu plovilu, krajšemu od 12 m, ni treba imeti dveh dodatnih rdečih krožnih luči ali treh krogel.",
		ruleRef: "NN 52/2025, čl. 33",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-031",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Ladja kaže tri zelene krožne luči (eno na vrhu jambora in dve ob straneh). Kako blizu smeš priti?",
		options: [
			{
				id: "a",
				text: "Najmanj 1000 m stran",
				correct: true,
			},
			{
				id: "b",
				text: "Najmanj 100 m stran",
				correct: false,
			},
			{
				id: "c",
				text: "Najmanj 50 m stran",
				correct: false,
			},
			{
				id: "d",
				text: "Lahko priploveš do boka, če jo vprašaš po VHF",
				correct: false,
			},
		],
		explanation:
			"Tri zelene luči kaže ladja, ki odstranjuje mine. Približevanje na manj kot 1000 m je nevarno.",
		ruleRef: "COLREG, pravilo 27",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-032",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Podnevi vidiš ladjo z eno črno kroglo na premčnem delu. Kaj to pomeni?",
		media: {
			visual: "day-shapes",
			props: {
				state: "anchored",
			},
		},
		options: [
			{
				id: "a",
				text: "Ladja je zasidrana",
				correct: true,
			},
			{
				id: "b",
				text: "Ladja je nasedla",
				correct: false,
			},
			{
				id: "c",
				text: "Ladja ne more manevrirati",
				correct: false,
			},
			{
				id: "d",
				text: "Ladja lovi ribe",
				correct: false,
			},
		],
		explanation:
			"Ena krogla ima podnevi enak pomen kot bela krožna luč zasidrane ladje ponoči.",
		ruleRef: "COLREG, pravilo 30",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-033",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt: "Kaj pomenijo tri črne krogle v navpičnici?",
		media: {
			visual: "day-shapes",
			props: {
				state: "aground",
			},
		},
		options: [
			{
				id: "a",
				text: "Ladja je nasedla",
				correct: true,
			},
			{
				id: "b",
				text: "Ladja je zasidrana",
				correct: false,
			},
			{
				id: "c",
				text: "Ladja je omejena z ugrezom",
				correct: false,
			},
			{
				id: "d",
				text: "Ladja ne more manevrirati",
				correct: false,
			},
		],
		explanation:
			"Ena krogla pomeni sidro, dve krogli nesposobnost manevriranja, tri krogle v navpičnici pa nasedlo plovilo. Nasedlemu plovilu, krajšemu od 12 m, ni treba imeti dveh dodatnih rdečih krožnih luči ali treh krogel.",
		ruleRef: "NN 52/2025, čl. 33",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-034",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt: "Kateri dnevni znak kaže jadrnica, ki pluje na jadra in motor?",
		media: {
			visual: "day-shapes",
			props: {
				state: "motor-sailing",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Črn stožec s konico navzdol",
				correct: true,
			},
			{
				id: "b",
				text: "Črn stožec s konico navzgor",
				correct: false,
			},
			{
				id: "c",
				text: "Črno kroglo",
				correct: false,
			},
			{
				id: "d",
				text: "Črn valj",
				correct: false,
			},
		],
		explanation:
			"Stožec s konico navzdol drugim pove, da ta jadrnica pluje na motor in zanjo veljajo pravila motornih plovil.",
		ruleRef: "COLREG, pravilo 25",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-035",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Kaj pomenita dva črna stožca, staknjena s konicama, drug nad drugim?",
		options: [
			{
				id: "a",
				text: "Plovilo je zaposleno z ribolovom",
				correct: true,
			},
			{
				id: "b",
				text: "Plovilo vleče vleko, daljšo od 200 m",
				correct: false,
			},
			{
				id: "c",
				text: "Plovilo je omejeno z ugrezom",
				correct: false,
			},
			{
				id: "d",
				text: "Plovilo je zasidrano",
				correct: false,
			},
		],
		explanation:
			"Stožca, staknjena s konicama (v obliki peščene ure), sta znak za ribolov.",
		ruleRef: "NN 52/25, 29. člen, 2. in 3. odstavek (COLREG, pravilo 26)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-036",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt: "Kateri dnevni znak kaže ladja, omejena z ugrezom?",
		options: [
			{
				id: "a",
				text: "Črn valj",
				correct: true,
			},
			{
				id: "b",
				text: "Tri črne krogle",
				correct: false,
			},
			{
				id: "c",
				text: "Kroglo, dvojni stožec in kroglo",
				correct: false,
			},
			{
				id: "d",
				text: "Stožec s konico navzgor",
				correct: false,
			},
		],
		explanation:
			"Valj (cilinder) podnevi nadomešča tri rdeče luči ladje, omejene z ugrezom.",
		ruleRef: "COLREG, pravilo 28",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-037",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Kaj pomenijo krogla, dvojni stožec, staknjen z osnovama, in krogla v navpičnici?",
		media: {
			visual: "day-shapes",
			props: {
				state: "restricted-manoeuvrability",
			},
		},
		options: [
			{
				id: "a",
				text: "Plovilo z omejeno sposobnostjo manevriranja",
				correct: true,
			},
			{
				id: "b",
				text: "Nasedlo plovilo",
				correct: false,
			},
			{
				id: "c",
				text: "Plovilo, ki odstranjuje mine",
				correct: false,
			},
			{
				id: "d",
				text: "Vlečeni objekt",
				correct: false,
			},
		],
		explanation:
			"Razporeditev krogla, romb, krogla ustreza nočnim lučem rdeča, bela, rdeča. Krogla ustreza rdeči luči, romb beli.",
		ruleRef: "COLREG, pravilo 27",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-038",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "true-false",
		prompt: "Dnevni znaki so črni in izobešeni tam, kjer so najbolje vidni.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: true,
			},
			{
				id: "f",
				text: "Napačno",
				correct: false,
			},
		],
		explanation:
			"Vsi dnevni znaki (krogla, stožec, valj, dvojni stožec) so črni. Črno podnevi najbolje vidiš na ozadju neba in morja.",
		ruleRef: "COLREG, Priloga I",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-039",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Plovilo, ki ga vidiš, da en kratek zvočni signal. Kaj ti sporoča?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "short",
			},
		},
		options: [
			{
				id: "a",
				text: "Spreminjam kurz v desno",
				correct: true,
			},
			{
				id: "b",
				text: "Spreminjam kurz v levo",
				correct: false,
			},
			{
				id: "c",
				text: "Uporabljam vzvratni pogon",
				correct: false,
			},
			{
				id: "d",
				text: "Ne razumem tvoje namere",
				correct: false,
			},
		],
		explanation:
			"En kratek pomeni zavijanje desno, dva kratka zavijanje levo in trije kratki vzvratni pogon.",
		ruleRef: "COLREG, pravilo 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-040",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Kaj pomenijo trije kratki zvočni signali?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "short-short-short",
			},
		},
		options: [
			{
				id: "a",
				text: "Uporabljam vzvratni pogon",
				correct: true,
			},
			{
				id: "b",
				text: "Spreminjam kurz v levo",
				correct: false,
			},
			{
				id: "c",
				text: "Stojim na mestu",
				correct: false,
			},
			{
				id: "d",
				text: "Prosim za pomoč",
				correct: false,
			},
		],
		explanation:
			"Trije kratki signali pomenijo vzvratni pogon: plovilo upočasnjuje ali se premika nazaj.",
		ruleRef: "COLREG, pravilo 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-041",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Kaj pomeni pet ali več kratkih in hitrih zvočnih signalov?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "five-short",
			},
		},
		options: [
			{
				id: "a",
				text: "Ne razumem tvoje namere ali dvomim, da ukrepaš dovolj, za preprečitev trčenja",
				correct: true,
			},
			{
				id: "b",
				text: "Strinjam se, da me prehitiš",
				correct: false,
			},
			{
				id: "c",
				text: "Sem na sidru",
				correct: false,
			},
			{
				id: "d",
				text: "Spreminjam kurz v levo",
				correct: false,
			},
		],
		explanation:
			"Pet kratkih signalov je znak dvoma in opozorilo. Da jih plovilo, ki ne ve, kaj drugo plovilo namerava, ali meni, da se ne umika dovolj.",
		ruleRef: "COLREG, pravilo 34",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-042",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"V ozkem kanalu plovilo za tabo da dva dolga in dva kratka signala. Kaj želi?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "long-long-short-short",
			},
		},
		options: [
			{
				id: "a",
				text: "Prehiteti te želi po tvoji levi strani",
				correct: true,
			},
			{
				id: "b",
				text: "Prehiteti te želi po tvoji desni strani",
				correct: false,
			},
			{
				id: "c",
				text: "Strinja se, da ga prehitiš",
				correct: false,
			},
			{
				id: "d",
				text: "Ima okvaro in potrebuje pomoč",
				correct: false,
			},
		],
		explanation:
			"Dva dolga in en kratek pomenijo prehitevanje po tvoji desni strani, dva dolga in dva kratka pa po tvoji levi. Število kratkih signalov ustreza signalom za zavijanje: en desno, dva levo.",
		ruleRef: "COLREG, pravilo 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-043",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Kako plovilo, ki ga prehitevaš v ozkem kanalu, sporoči soglasje?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "long-short-long-short",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Dolg, kratek, dolg, kratek",
				correct: true,
			},
			{
				id: "b",
				text: "En dolg",
				correct: false,
			},
			{
				id: "c",
				text: "Pet kratkih",
				correct: false,
			},
			{
				id: "d",
				text: "Dva kratka",
				correct: false,
			},
		],
		explanation:
			"Soglasje je dolg, kratek, dolg, kratek. Če plovilo ne odgovori ali da pet kratkih, ga ne prehiti.",
		ruleRef: "COLREG, pravilo 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-044",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Kako dolgo približno traja dolg zvočni signal?",
		options: [
			{
				id: "a",
				text: "1 sekundo",
				correct: false,
			},
			{
				id: "b",
				text: "2 do 3 sekunde",
				correct: false,
			},
			{
				id: "c",
				text: "4 do 6 sekund",
				correct: true,
			},
			{
				id: "d",
				text: "10 sekund",
				correct: false,
			},
		],
		explanation:
			"Kratek signal traja približno 1 sekundo, dolg pa 4 do 6 sekund.",
		ruleRef: "COLREG, pravilo 32",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-045",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"Približuješ se ovinku kanala ali rtu, za katerim ne vidiš. Kateri signal daš?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "long",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "En dolg, plovilo na drugi strani pa odgovori z enim dolgim",
				correct: true,
			},
			{
				id: "b",
				text: "Pet kratkih",
				correct: false,
			},
			{
				id: "c",
				text: "En kratek",
				correct: false,
			},
			{
				id: "d",
				text: "Nobenega, signale dajemo samo, kadar se plovila vidijo",
				correct: false,
			},
		],
		explanation:
			"Z enim dolgim signalom plovila za ovinkom opozoriš, da prihajaš. Kdor ga sliši na drugi strani, prav tako odgovori z enim dolgim.",
		ruleRef: "COLREG, pravilo 34",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-046",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt:
			"Kateri signal v megli daje motorno plovilo, ki se premika skozi vodo?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "fog-power-making-way",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "En dolg v presledkih največ 2 minut",
				correct: true,
			},
			{
				id: "b",
				text: "Dva dolga vsako minuto",
				correct: false,
			},
			{
				id: "c",
				text: "En dolg in dva kratka vsakih 5 minut",
				correct: false,
			},
			{
				id: "d",
				text: "Zvon 5 sekund vsako minuto",
				correct: false,
			},
		],
		explanation:
			"Motorno plovilo, ki se premika skozi vodo, da en dolg signal v presledkih, ki niso daljši od 2 minut.",
		ruleRef: "COLREG, pravilo 35",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-047",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt: "V megli slišiš dva dolga signala. Kdo ju daje?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "fog-power-stopped",
			},
		},
		options: [
			{
				id: "a",
				text: "Motorno plovilo, ki je na poti, vendar se ne premika skozi vodo",
				correct: true,
			},
			{
				id: "b",
				text: "Zasidrano plovilo",
				correct: false,
			},
			{
				id: "c",
				text: "Jadrnica",
				correct: false,
			},
			{
				id: "d",
				text: "Motorno plovilo, ki se premika skozi vodo",
				correct: false,
			},
		],
		explanation:
			"Dva dolga signala da motorno plovilo, ki je na poti (ni zasidrano ali privezano), a stoji na mestu, na primer z ugasnjenim motorjem.",
		ruleRef: "COLREG, pravilo 35",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-048",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt: "Kako se v megli oglaša zasidrano plovilo?",
		options: [
			{
				id: "a",
				text: "S hitrim zvonjenjem približno 5 sekund, vsaj enkrat na minuto",
				correct: true,
			},
			{
				id: "b",
				text: "Z enim dolgim signalom vsaki 2 minuti",
				correct: false,
			},
			{
				id: "c",
				text: "S petimi kratkimi signali vsakih 30 sekund",
				correct: false,
			},
			{
				id: "d",
				text: "Sploh se ne oglaša, zasidrano plovilo nikogar ne ovira",
				correct: false,
			},
		],
		explanation:
			"Zasidrano plovilo na premcu zvoni približno 5 sekund v presledkih, ki niso daljši od 1 minute. Ladja dolžine 100 m ali več takoj nato udari še po gongu na krmi.",
		ruleRef: "COLREG, pravilo 35",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-049",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt: "Kako v megli razlikuješ nasedlo plovilo od zasidranega?",
		options: [
			{
				id: "a",
				text: "Pred hitrim zvonjenjem in po njem da tri ločene udarce z zvonom",
				correct: true,
			},
			{
				id: "b",
				text: "Zvoni dvakrat dlje",
				correct: false,
			},
			{
				id: "c",
				text: "Namesto zvona da s sireno pet kratkih signalov",
				correct: false,
			},
			{
				id: "d",
				text: "Ni razlike, obe plovili dajeta enak signal",
				correct: false,
			},
		],
		explanation:
			"Nasedlo plovilo zvoni tako kot zasidrano, vendar pred zvonjenjem in po njem da tri jasne, ločene udarce z zvonom.",
		ruleRef: "COLREG, pravilo 35",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-050",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "multi",
		prompt:
			"Kdo v megli da en dolg in dva kratka signala? (Označi vse pravilne odgovore.)",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "fog-long-short-short",
			},
		},
		options: [
			{
				id: "a",
				text: "Jadrnica na poti",
				correct: true,
			},
			{
				id: "b",
				text: "Plovilo, zaposleno z ribolovom",
				correct: true,
			},
			{
				id: "c",
				text: "Motorna jahta, ki se premika skozi vodo",
				correct: false,
			},
			{
				id: "d",
				text: "Plovilo, ki ne more manevrirati",
				correct: true,
			},
		],
		explanation:
			"En dolg in dva kratka signala dajejo plovila, ki se težje umikajo: jadrnica, ribiško plovilo, vlačilec, plovilo, ki ne more manevrirati, plovilo z omejeno sposobnostjo manevriranja in plovilo, omejeno z ugrezom. Navadna motorna jahta da samo en dolg signal.",
		ruleRef: "COLREG, pravilo 35",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-051",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "B",
		type: "single",
		prompt: "Kaj pravila zahtevajo od plovila, krajšega od 12 m, v megli?",
		options: [
			{
				id: "a",
				text: "Predpisani signali niso obvezni, vendar mora dati drug učinkovit zvočni signal v presledkih največ 2 minut",
				correct: true,
			},
			{
				id: "b",
				text: "Nobenega zvočnega signala mu ni treba dajati",
				correct: false,
			},
			{
				id: "c",
				text: "Imeti mora zvon in gong",
				correct: false,
			},
			{
				id: "d",
				text: "V megli sme pluti samo s spremstvom",
				correct: false,
			},
		],
		explanation:
			"Majhna plovila pogosto nimajo močne sirene ali zvona. Zato lahko uporabijo drug pripomoček, denimo piščalko ali trobljo, vendar se morajo oglašati vsaj vsaki 2 minuti.",
		ruleRef: "COLREG, pravilo 35",
		difficulty: 3,
		source: "original",
	},
];

export default translation;
