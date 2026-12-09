#!/usr/bin/env python3
"""Gera src/content/catalog.json a partir da transcrição literal dos flyers.

Cada componente abaixo foi copiado do texto do PDF (source/extracted-text) e
conferido no preview da página. Nada aqui é SKU, estoque, preço ou
compatibilidade: são famílias e componentes citados no documento de origem.
Qualificadores (Certified, EIAPP compliant...) são citações do flyer e ficam
marcados como "as stated in source" até validação.
Rodar: python3 scripts/build-catalog.py
"""
import json, os, re, sys

FLYER_DATE = "2025-07-14"

FAMILIES = [
    ("heads", "Cylinder heads", "Cabeçotes"),
    ("valves", "Valves & valve train", "Válvulas e trem de válvulas"),
    ("pistons", "Pistons & liners", "Pistões e camisas"),
    ("rings", "Piston rings", "Anéis de pistão"),
    ("rods", "Connecting rods & fasteners", "Bielas e fixadores"),
    ("fuel", "Fuel injection", "Injeção de combustível"),
    ("bearings", "Bearings & bushes", "Bronzinas, mancais e buchas"),
    ("pumps", "Water & oil pumps", "Bombas de água e óleo"),
    ("seals", "Filters & seals", "Filtros e vedações"),
    ("turbo", "Turbocharger components", "Componentes de turbocompressor"),
    ("sensors", "Sensors & instrumentation", "Sensores e instrumentação"),
    ("systems", "Engine systems & ancillaries", "Sistemas e periféricos do motor"),
    ("tools", "Tools", "Ferramentas"),
    ("analyzers", "Engine performance analyzers", "Analisadores de desempenho"),
    ("separators", "Separators", "Separadoras"),
]

# en -> pt
PT = {
    "Cylinder heads": "Cabeçotes",
    "Cylinder head components: valves, seats, guides and rotators": "Componentes de cabeçote: válvulas, sedes, guias e rotadores",
    "Indicator cock": "Válvula indicadora", "Indicator cocks": "Válvulas indicadoras", "Indicator valve": "Válvula indicadora",
    "Safety valve": "Válvula de segurança", "Safety valves": "Válvulas de segurança",
    "Air starting valves": "Válvulas de ar de partida", "Starting air valve": "Válvula de ar de partida",
    "Springs": "Molas", "Rocker arms & yokes": "Balancins e pontes", "Rocker arms": "Balancins",
    "Yoke: inlet and exhaust": "Ponte: admissão e escape",
    "Valve train components: lifters, roller, bushes": "Componentes do trem de válvulas: tuchos, roletes, buchas",
    "Valve train components": "Componentes do trem de válvulas",
    "Valve train: rollers, pins, bushes": "Trem de válvulas: roletes, pinos, buchas",
    "Valve tappet assembly: roller, tappet pin, bronze bush, etc.": "Conjunto de tucho de válvula: rolete, pino, bucha de bronze etc.",
    "Tappet & rollers": "Tuchos e roletes",
    "Rocker arms, brackets, indicator and safety valves": "Balancins, suportes, válvulas indicadoras e de segurança",
    "Piston complete": "Pistão completo", "Piston": "Pistão", "Liner": "Camisa", "Cylinder liners": "Camisas de cilindro",
    "Liner & APR": "Camisa e anel antipolimento", "Gudgeon pin & GP bush": "Pino do pistão e bucha do pino",
    "Gudgeon pin": "Pino do pistão", "Piston pin": "Pino do pistão",
    "Piston rings": "Anéis de pistão", "Anti-polishing rings": "Anéis antipolimento",
    "Connecting rod": "Biela", "Critical fasteners": "Fixadores críticos",
    "Critical fasteners: for pistons, con-rods, etc": "Fixadores críticos: para pistões, bielas etc.",
    "Fuel injection equipment": "Equipamento de injeção de combustível",
    "High pressure pipes": "Tubos de alta pressão", "High pressure pipe": "Tubo de alta pressão",
    "Fuel injection pump": "Bomba injetora", "Fuel injection pumps": "Bombas injetoras",
    "High pr. fuel injection pipe": "Tubo de injeção de alta pressão",
    "Fuel injection valve spares: spring guide, push rod, etc.": "Peças de válvula injetora: guia de mola, haste etc.",
    "Fuel injection pumps / elements": "Bombas injetoras / elementos",
    "Fuel injectors and nozzles": "Injetores e bicos", "Pump element": "Elemento de bomba", "Nozzles": "Bicos",
    "Fuel injector": "Injetor", "Fuel pump train: rollers, pins, bushes": "Acionamento da bomba de combustível: roletes, pinos, buchas",
    "Flexible hoses / fuel transfer pipes": "Mangueiras flexíveis / tubos de transferência de combustível",
    "Fuel feed pump": "Bomba de alimentação de combustível",
    "High pressure pipes & connection pieces": "Tubos de alta pressão e peças de conexão",
    "Fuel tappet assembly: roller, tappet pin etc.": "Conjunto de tucho de combustível: rolete, pino etc.",
    "Bearings (main & C/R)": "Bronzinas (mancal e biela)", "Bushes: GP & camshaft": "Buchas: pino do pistão e comando",
    "Bushes: camshaft, GP, etc": "Buchas: comando, pino do pistão etc.",
    "Bearings & bushes (main, conrod, thrust washer)": "Bronzinas e buchas (mancal, biela, arruela de encosto)",
    "Bearings (main, conrod, thrust washer)": "Bronzinas (mancal, biela, arruela de encosto)",
    "Bushes (GP, camshaft etc)": "Buchas (pino do pistão, comando etc.)",
    "Bearings (main, C/R, thrust)": "Bronzinas (mancal, biela, encosto)",
    "Bearings, thrust washers": "Bronzinas, arruelas de encosto",
    "Water pump": "Bomba de água", "Water pumps": "Bombas de água", "Pre-lube oil pump": "Bomba de pré-lubrificação",
    "Lube oil pump": "Bomba de óleo lubrificante", "Lube oil pump and parts": "Bomba de óleo lubrificante e peças",
    "LO pumps": "Bombas de óleo lubrificante", "Lube oil & cooling water pump": "Bomba de óleo lubrificante e de água de arrefecimento",
    "Centrifugal filters": "Filtros centrífugos", "Centrifugal filter": "Filtro centrífugo", "Filters": "Filtros",
    "Gaskets & sealing sets": "Juntas e jogos de vedação", "Sealing sets": "Jogos de vedação", "Gasket set": "Jogo de juntas",
    "Filter candles, pipe unions and fittings": "Velas de filtro, uniões e conexões de tubo",
    "Gasket and sealing sets": "Juntas e jogos de vedação", "Filters & strainers": "Filtros e ralos",
    "Turbocharger spares": "Peças de turbocompressor", "Waste gate system": "Sistema de waste gate",
    "Turbocharger overhaul kits": "Kits de revisão de turbocompressor", "Turbochargers": "Turbocompressores",
    "Speed sensors: engine & turbocharger": "Sensores de rotação: motor e turbocompressor",
    "Pressure transmitters": "Transmissores de pressão", "Temperature sensors": "Sensores de temperatura",
    "Solenoid valves: start & stop": "Válvulas solenoides: partida e parada", "Oil mist detectors": "Detectores de névoa de óleo",
    "Oil mist detector": "Detector de névoa de óleo", "Pressure switches": "Pressostatos",
    "Temperature & speed sensors": "Sensores de temperatura e rotação",
    "Pressure transmitters, switches and gauges": "Transmissores de pressão, pressostatos e manômetros",
    "Pressure & temperature indicators / sensors / transmitters / gauges": "Indicadores, sensores, transmissores e manômetros de pressão e temperatura",
    "Air coolers": "Resfriadores de ar", "Multiduct": "Multiduto", "Regulating linkages": "Articulações de regulagem",
    "Water jacket": "Camisa d'água", "Camshafts": "Eixos de comando", "Thermostatic elements": "Elementos termostáticos",
    "Thermostatic element": "Elemento termostático", "Gear rim": "Coroa dentada", "Starting air motor": "Motor de partida a ar",
    "Coupling & vibration damper": "Acoplamento e amortecedor de vibração", "Exhaust bellows": "Foles de escape",
    "Steel and flexible bellows": "Foles de aço e flexíveis", "Steel & flexible bellows": "Foles de aço e flexíveis",
    "Bellows": "Foles", "Vibration dampers": "Amortecedores de vibração", "Camshaft / crankshaft": "Eixo de comando / virabrequim",
    "Control linkages": "Articulações de controle", "Rubber bellows": "Foles de borracha",
    "Camshaft unit for cylinder section": "Unidade de comando por seção de cilindro",
    "Air starting motor": "Motor de partida a ar", "Pressure reducing units": "Unidades redutoras de pressão",
    "Shafts & gears": "Eixos e engrenagens", "Compensators / bellows": "Compensadores / foles",
    "Tools": "Ferramentas", "Special tools": "Ferramentas especiais",
    "Engine performance analyzers": "Analisadores de desempenho do motor",
    "Engine performance analyser": "Analisador de desempenho do motor",
}
# qualificadores citados no flyer: en -> pt
QPT = {
    "Bare & complete (Certified)": "Nu e completo (Certified)",
    "EIAPP compliant": "EIAPP compliant", "Certified": "Certified",
    "Standard & undersize (in stock)": "Standard e sob medida (in stock, conforme flyer)",
    "Crude, heavy oil & diesel oil": "Óleo cru, óleo pesado e diesel", "Inconel sleeve": "Luva de Inconel",
    "Iron & Kolmek": "Iron & Kolmek", "Vee: gear/screw type. L: gear": "Em V: engrenagem/fuso. Em linha: engrenagem",
    "With BV certification": "Com certificação BV", "All internals also available": "Todos os internos também disponíveis",
    "With certification": "Com certificação", "US tested": "US tested", "Air, water, lube oil systems": "Sistemas de ar, água e óleo lubrificante",
    "All internals available": "Todos os internos disponíveis", "2500 bar tested": "Testado a 2500 bar",
    "Cooled and uncooled": "Refrigerados e não refrigerados", "EPDM / NBR": "EPDM / NBR",
    "LO, HT/LT water": "Óleo lubrificante, água HT/LT", "Class certified": "Class certified",
    "Elements with WC/C coating": "Elementos com revestimento WC/C",
    "Undersizes available ex-stock": "Sob medidas disponíveis ex-stock (conforme flyer)",
    "For pistons, con-rods, etc (Certified)": "Para pistões, bielas etc. (Certified)",
    "EPDM: water. NBR: oil": "EPDM: água. NBR: óleo", "Complete and repair kits": "Completo e kits de reparo",
}

def c(name, q=None):
    return (name, q)

HEADS = [c("Cylinder heads", "Bare & complete (Certified)")]
CHC = c("Cylinder head components: valves, seats, guides and rotators")
SEALS_M = [c("Sealing sets"), c("Gasket set", "Air, water, lube oil systems"), c("Filter candles, pipe unions and fittings")]
SENS_M = [c("Oil mist detector"), c("Temperature & speed sensors"), c("Pressure transmitters, switches and gauges")]

# line -> { family: [(page, [components])] }
LINES = [
  dict(id="wartsila-w20", brand="Wärtsilä", models=["W20"], file="W20 FLYER.pdf", pages=3, fam={
    "heads": [(1, HEADS)],
    "valves": [(1, [CHC, c("Indicator cock"), c("Safety valve"), c("Air starting valves")]), (2, [c("Springs"), c("Rocker arms & yokes")]), (3, [c("Valve train components: lifters, roller, bushes")])],
    "pistons": [(1, [c("Piston complete", "EIAPP compliant"), c("Liner", "EIAPP compliant")])],
    "rings": [(1, [c("Piston rings"), c("Anti-polishing rings")])],
    "rods": [(3, [c("Connecting rod", "Certified")]), (1, [c("Critical fasteners", "Certified")])],
    "fuel": [(1, [c("Fuel injection equipment")]), (2, [c("High pressure pipes")])],
    "bearings": [(2, [c("Bearings (main & C/R)", "Standard & undersize (in stock)"), c("Bushes: GP & camshaft")])],
    "pumps": [(2, [c("Water pump"), c("Pre-lube oil pump"), c("Lube oil pump")])],
    "seals": [(2, [c("Centrifugal filters")]), (3, [c("Filters"), c("Gaskets & sealing sets")])],
    "turbo": [(3, [c("Turbocharger spares")])],
    "sensors": [(3, [c("Speed sensors: engine & turbocharger"), c("Pressure transmitters"), c("Temperature sensors")])],
    "systems": [(1, [c("Air coolers")]), (2, [c("Multiduct"), c("Regulating linkages"), c("Water jacket"), c("Camshafts", "Crude, heavy oil & diesel oil"), c("Thermostatic elements")]), (3, [c("Gear rim"), c("Starting air motor"), c("Coupling & vibration damper"), c("Exhaust bellows", "Inconel sleeve")])],
    "tools": [(3, [c("Tools"), c("Engine performance analyzers")])],
  }),
  dict(id="wartsila-w26", brand="Wärtsilä", models=["W26"], file="W26 FLYER.pdf", pages=3, flags=["count-omitted"], fam={
    "heads": [(1, HEADS)],
    "valves": [(1, [CHC, c("Yoke: inlet and exhaust"), c("Rocker arms"), c("Indicator cock"), c("Safety valve")]), (3, [c("Valve tappet assembly: roller, tappet pin, bronze bush, etc.")])],
    "pistons": [(1, [c("Piston"), c("Gudgeon pin & GP bush")]), (2, [c("Liner & APR")])],
    "rings": [(1, [c("Piston rings")])],
    "rods": [(2, [c("Connecting rod")]), (1, [c("Critical fasteners", "Certified")])],
    "fuel": [(3, [c("Fuel injection pump"), c("High pr. fuel injection pipe"), c("Fuel injection valve spares: spring guide, push rod, etc.")]), (2, [c("High pressure pipes")])],
    "bearings": [(1, [c("Bearings (main & C/R)", "Standard & undersize (in stock)"), c("Bushes: camshaft, GP, etc")])],
    "pumps": [(2, [c("Water pump")]), (3, [c("Lube oil pump and parts")])],
    "seals": [(2, [c("Centrifugal filters")])],
    "turbo": [(3, [c("Turbocharger spares"), c("Turbocharger overhaul kits")])],
    "sensors": [(3, [c("Speed sensors: engine & turbocharger"), c("Pressure switches")])],
    "systems": [(2, [c("Starting air motor"), c("Thermostatic element"), c("Coupling & vibration damper")]), (3, [c("Steel and flexible bellows")])],
    "tools": [(2, [c("Tools"), c("Engine performance analyzers")])],
  }),
  dict(id="wartsila-w32", brand="Wärtsilä", models=["W32"], file="W32 FLYER.pdf", pages=3, fam={
    "heads": [(1, HEADS)],
    "valves": [(1, [CHC, c("Indicator cock"), c("Safety valve"), c("Air starting valves")]), (2, [c("Springs"), c("Rocker arms & yokes")]), (3, [c("Valve train components: lifters, roller, bushes")])],
    "pistons": [(1, [c("Piston complete", "EIAPP compliant"), c("Liner", "EIAPP compliant")])],
    "rings": [(1, [c("Piston rings"), c("Anti-polishing rings")])],
    "rods": [(3, [c("Connecting rod", "Certified")]), (1, [c("Critical fasteners", "Certified")])],
    "fuel": [(1, [c("Fuel injection equipment")])],
    "bearings": [(2, [c("Bearings (main & C/R)", "Standard & undersize (in stock)"), c("Bushes: GP & camshaft")])],
    "pumps": [(2, [c("Water pump", "Iron & Kolmek"), c("Pre-lube oil pump"), c("Lube oil pump", "Vee: gear/screw type. L: gear")])],
    "seals": [(2, [c("Centrifugal filters")]), (3, [c("Filters"), c("Gaskets & sealing sets")])],
    "turbo": [(3, [c("Turbocharger spares")]), (2, [c("Waste gate system")])],
    "sensors": [(3, [c("Speed sensors: engine & turbocharger"), c("Pressure transmitters"), c("Temperature sensors"), c("Solenoid valves: start & stop"), c("Oil mist detectors")])],
    "systems": [(1, [c("Air coolers")]), (2, [c("Multiduct"), c("Regulating linkages"), c("Water jacket"), c("Camshafts", "Crude, heavy oil & diesel oil"), c("Thermostatic elements")]), (3, [c("Coupling & vibration damper"), c("Exhaust bellows", "Inconel sleeve")])],
    "tools": [(3, [c("Tools"), c("Engine performance analyzers")])],
  }),
  dict(id="mak-m25", brand="MaK", models=["M25"], file="MaK - M25 FLYER.pdf", pages=3, fam={
    "heads": [(1, HEADS)],
    "valves": [(1, [CHC, c("Indicator valve"), c("Springs"), c("Safety valves"), c("Valve train components")])],
    "pistons": [(2, [c("Piston complete", "With certification"), c("Piston pin", "US tested"), c("Liner", "With certification")])],
    "rings": [(2, [c("Piston rings"), c("Anti-polishing rings")])],
    "rods": [(1, [c("Connecting rod", "With BV certification")])],
    "fuel": [(1, [c("Fuel injection pumps / elements"), c("Fuel injectors and nozzles", "All internals also available")]), (3, [c("Fuel feed pump")])],
    "bearings": [(2, [c("Bearings & bushes (main, conrod, thrust washer)")])],
    "pumps": [(3, [c("LO pumps"), c("Water pumps")])],
    "seals": [(1, [c("Centrifugal filter")]), (3, SEALS_M)],
    "turbo": [(3, [c("Turbochargers", "All internals available")])],
    "sensors": [(2, SENS_M)],
    "systems": [(2, [c("Bellows")]), (3, [c("Vibration dampers"), c("Camshaft / crankshaft")])],
    "tools": [(3, [c("Special tools"), c("Engine performance analyser")])],
  }),
  dict(id="mak-m32", brand="MaK", models=["M32"], file="MaK - M32 FLYER.pdf", pages=4, fam={
    "heads": [(1, HEADS)],
    "valves": [(1, [CHC, c("Indicator cocks"), c("Springs"), c("Safety valves")]), (3, [c("Starting air valve"), c("Valve train: rollers, pins, bushes")])],
    "pistons": [(2, [c("Piston complete"), c("Piston pin", "US tested"), c("Liner")])],
    "rings": [(2, [c("Piston rings"), c("Anti-polishing rings")])],
    "rods": [(3, [c("Critical fasteners", "Class certified")])],
    "fuel": [(1, [c("Fuel injection pump", "All internals also available"), c("Fuel injector", "All internals also available"), c("Pump element"), c("Nozzles", "Cooled and uncooled"), c("High pressure pipe", "2500 bar tested")]), (3, [c("Fuel pump train: rollers, pins, bushes"), c("Flexible hoses / fuel transfer pipes")]), (4, [c("Fuel feed pump")])],
    "bearings": [(2, [c("Bearings (main, conrod, thrust washer)"), c("Bushes (GP, camshaft etc)")])],
    "pumps": [(4, [c("LO pumps"), c("Water pumps")])],
    "seals": [(4, SEALS_M)],
    "turbo": [(4, [c("Turbochargers", "All internals available")])],
    "sensors": [(2, SENS_M)],
    "systems": [(3, [c("Control linkages"), c("Rubber bellows", "EPDM / NBR"), c("Bellows", "Inconel sleeve"), c("Thermostatic elements", "LO, HT/LT water")]), (4, [c("Vibration dampers"), c("Camshaft / crankshaft")])],
    "tools": [(3, [c("Special tools")]), (4, [c("Engine performance analyser")])],
  }),
  dict(id="man-23-30", brand="MAN", models=["23/30", "23/30H"], file="MAN 23-30 FLYER.pdf", pages=3, fam={
    "heads": [(1, HEADS)],
    "valves": [(1, [CHC, c("Indicator valve"), c("Safety valves"), c("Valve train components")])],
    "pistons": [(2, [c("Piston complete", "With certification"), c("Piston pin", "US tested"), c("Liner", "With certification")])],
    "rings": [(2, [c("Piston rings"), c("Anti-polishing rings")])],
    "rods": [(1, [c("Connecting rod", "With BV certification")]), (3, [c("Critical fasteners")])],
    "fuel": [(1, [c("Fuel injection pumps / elements"), c("Fuel injectors and nozzles", "All internals also available"), c("High pressure pipe")])],
    "bearings": [(2, [c("Bearings & bushes (main, conrod, thrust washer)")])],
    "pumps": [(3, [c("LO pumps"), c("Water pumps")])],
    "seals": [(3, SEALS_M)],
    "turbo": [(3, [c("Turbochargers", "All internals available")])],
    "sensors": [(2, SENS_M)],
    "systems": [(2, [c("Bellows")]), (3, [c("Starting air motor"), c("Vibration dampers"), c("Camshaft / crankshaft")])],
    "tools": [(3, [c("Engine performance analyser")])],
  }),
  dict(id="man-28-32", brand="MAN", models=["28/32", "28/32H"], file="MAN 28-32 FLYER.pdf", pages=3, flags=["count-omitted", "not-in-institutional-table"], fam={
    "heads": [(1, HEADS)],
    "valves": [(1, [CHC, c("Indicator valve"), c("Safety valves"), c("Valve train components")]), (3, [c("Tappet & rollers")])],
    "pistons": [(2, [c("Piston complete", "With certification"), c("Piston pin", "US tested"), c("Liner", "With certification")])],
    "rings": [(2, [c("Piston rings"), c("Anti-polishing rings")])],
    "rods": [(1, [c("Connecting rod", "With BV certification")]), (3, [c("Critical fasteners")])],
    "fuel": [(1, [c("Fuel injection pumps / elements", "Elements with WC/C coating"), c("Fuel injectors and nozzles", "All internals also available"), c("High pressure pipe")])],
    "bearings": [(2, [c("Bearings & bushes (main, conrod, thrust washer)")])],
    "pumps": [(3, [c("LO pumps")])],
    "seals": [(3, SEALS_M)],
    "turbo": [(3, [c("Turbochargers", "All internals available")])],
    "sensors": [(2, SENS_M)],
    "systems": [(2, [c("Steel & flexible bellows")]), (3, [c("Starting air motor"), c("Vibration dampers"), c("Camshaft / crankshaft")])],
    "tools": [(3, [c("Engine performance analyser")])],
  }),
  dict(id="himsen", brand="Hyundai HiMSEN", models=["21/32", "25/33"], file="HIMSEN - FLYER.pdf", pages=3, fam={
    "heads": [(1, HEADS)],
    "valves": [(1, [CHC, c("Rocker arms, brackets, indicator and safety valves")])],
    "pistons": [(1, [c("Piston", "EIAPP compliant"), c("Gudgeon pin", "US tested"), c("Cylinder liners")])],
    "rings": [(1, [c("Piston rings"), c("Anti-polishing rings")])],
    "rods": [(2, [c("Critical fasteners: for pistons, con-rods, etc", "Certified")])],
    "fuel": [(2, [c("Fuel injection pumps"), c("Fuel injection valve spares: spring guide, push rod, etc."), c("High pressure pipes & connection pieces"), c("Fuel tappet assembly: roller, tappet pin etc.")])],
    "bearings": [(2, [c("Bearings (main, C/R, thrust)", "Undersizes available ex-stock"), c("Bushes: camshaft, GP, etc")])],
    "seals": [(3, [c("Centrifugal filter"), c("Filters"), c("Gaskets & sealing sets")])],
    "sensors": [(3, [c("Pressure & temperature indicators / sensors / transmitters / gauges")])],
    "systems": [(2, [c("Camshaft unit for cylinder section")]), (3, [c("Rubber bellows", "EPDM: water. NBR: oil"), c("Air starting motor", "Complete and repair kits"), c("Thermostatic elements"), c("Pressure reducing units")])],
  }),
  dict(id="yanmar", brand="Yanmar", models=[], file="YANMAR FLYER.pdf", pages=2, fam={
    "heads": [(1, HEADS)],
    "valves": [(1, [CHC, c("Rocker arms, brackets, indicator and safety valves")])],
    "pistons": [(1, [c("Piston", "EIAPP compliant"), c("Gudgeon pin", "US tested"), c("Cylinder liners")])],
    "rings": [(1, [c("Piston rings"), c("Anti-polishing rings")])],
    "fuel": [(2, [c("Fuel injection equipment")])],
    "bearings": [(2, [c("Bearings, thrust washers")])],
    "pumps": [(2, [c("Lube oil & cooling water pump")])],
    "seals": [(2, [c("Centrifugal filters"), c("Filters & strainers"), c("Gasket and sealing sets")])],
    "systems": [(2, [c("Air starting motor", "Complete and repair kits"), c("Shafts & gears"), c("Compensators / bellows")])],
  }),
]

# fotos reais extraídas dos PDFs, conferidas visualmente contra a página.
IMAGES = {
    "himsen-heads": "himsen/p01-xref47.jpeg",
    "himsen-pistons": "himsen/p01-xref20.jpeg",
    "himsen-systems": "himsen/p02-xref80.jpeg",
    "man-23-30-rods": "man-23-30/p01-xref44.jpeg",
    "man-28-32-rods": "man-28-32/p01-xref37.jpeg",
    "mak-m25-heads": "mak-m25/p01-xref35.jpeg",
    "mak-m32-heads": "mak-m32/p01-xref71.jpeg",
    "imes-epm-xp-plus": "imes-epm-xp-plus/p01-xref791.jpeg",
    "imes-epm-xp-plus-vibro": "imes-epm-xp-plus-vibro/p01-xref800.jpeg",
}

IMES_COMMON = [
    ("Measuring range", "Faixa de medição", "0 to 300 bar"),
    ("Accuracy (incl. HTT sensor)", "Exatidão (com sensor HTT)", "±0.5% full scale (static)"),
    ("Sampling resolution", "Resolução de amostragem", "0.1 °CA"),
    ("Max. temperature at measuring cell", "Temperatura máx. na célula", "300 °C (1 minute at 350 °C)"),
    ("Storing capacity", "Armazenamento", "5 engines, 20 measurements each"),
    ("Online measurement", "Medição online", "USB / Ethernet cable"),
    ("Interface", "Interface", "USB 2.0"),
    ("Battery", "Bateria", "4 × NiMH AAA 930 mAh, more than 20 hours"),
    ("Weight incl. sensor and adaptor", "Peso com sensor e adaptador", "1100 g"),
    ("Dimension incl. protection cover", "Dimensões com capa", "210 × 100 × 80 mm"),
    ("2-stroke engines", "Motores 2 tempos", "40 to 950 RPM"),
    ("4-stroke engines", "Motores 4 tempos", "200 to 1800 RPM"),
]
IMES_FEATURES = [
    ("Advanced algorithm for TDC correction", "Algoritmo avançado de correção de PMS (TDC)"),
    ("IPOWER, IMEP and Pcomp calculation", "Cálculo de IPOWER, IMEP e Pcomp"),
    ("Determination of ignition start", "Determinação do início de ignição"),
    ("HTT-06 cylinder pressure sensor", "Sensor de pressão de cilindro HTT-06"),
    ("Advanced trending functions", "Funções avançadas de tendência"),
    ("One visualisation software for all device types", "Um software de visualização para todos os aparelhos"),
    ("Automatic data transfer to IPE software", "Transferência automática de dados para o software IPE"),
]

def L(en, pt):
    return {"en": en, "pt": pt}

def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    fam_label = {f[0]: L(f[1], f[2]) for f in FAMILIES}
    items, lines = [], []
    missing = set()
    for ln in LINES:
        lines.append({
            "id": ln["id"], "brand": ln["brand"], "models": ln["models"], "kind": "engine-components",
            "documented": "flyer", "flags": ln.get("flags", []),
            "source": {"file": ln["file"], "pages": ln["pages"], "date": FLYER_DATE},
        })
        for fam, groups in ln["fam"].items():
            comps, pages = [], []
            for page, cs in groups:
                pages.append(page)
                for name, q in cs:
                    if name not in PT: missing.add(name)
                    if q and q not in QPT: missing.add("Q:" + q)
                    comps.append({
                        "name": L(name, PT.get(name, name)),
                        **({"qualifier": L(q, QPT.get(q, q))} if q else {}),
                        "page": page,
                    })
            iid = f'{ln["id"]}-{fam}'
            it = {
                "id": iid, "lineId": ln["id"], "familyId": fam, "components": comps,
                "source": {"file": ln["file"], "pages": sorted(set(pages)), "date": FLYER_DATE},
                "status": "family-level",
            }
            if iid in IMAGES:
                it["image"] = {"src": f"/assets/products/{iid}.webp", "sourceImage": IMAGES[iid], "origin": "source-pdf"}
            items.append(it)
    if missing:
        sys.exit("Sem tradução: " + ", ".join(sorted(missing)))

    # IMES (fabricante IMES GmbH; fichas de 06/2023)
    for iid, model, file, pn, vibro in [
        ("imes-epm-xp-plus", "EPM-XP plus NG", "EPM-XP PLUS NG.pdf", "IW-1711", False),
        ("imes-epm-xp-plus-vibro", "EPM-XP plus-vibro NG", "EPM XP - PLUS VIBRO NG.pdf", "IW-1716", True),
    ]:
        lines.append({"id": iid, "brand": "IMES", "models": [model], "kind": "diagnostics", "documented": "manufacturer-data-sheet",
                      "flags": [], "source": {"file": file, "pages": 2, "date": "2023-06"}})
        feats = list(IMES_FEATURES)
        if vibro:
            feats.insert(4, ("Vibro-acoustic monitoring", "Monitoramento vibroacústico"))
        else:
            feats.append(("Option: firmware upgrade to EPM-XP plus-vibro incl. vibroacoustic sensor", "Opção: upgrade de firmware para EPM-XP plus-vibro com sensor vibroacústico"))
        pns = [{"pn": pn, "label": L(f"{model.replace(' NG','')} incl. instrument case", f"{model.replace(' NG','')} com maleta")}]
        if not vibro:
            pns.append({"pn": "IW-1713", "label": L("Option: firmware upgrade to plus-vibro incl. vibroacoustic sensor", "Opção: upgrade de firmware para plus-vibro com sensor vibroacústico")})
        pns += [
            {"pn": "IW-8050", "label": L("Option: IMES Performance Evaluation software (IPE)", "Opção: software IMES Performance Evaluation (IPE)")},
            {"pn": "IW-1574", "label": L("Option: pressure pump coupling for Thompson adaptor", "Opção: acoplamento de bomba de pressão para adaptador Thompson")},
            {"pn": "IW-1571", "label": L("Option: thread cleaner for Thompson thread", "Opção: limpador de rosca Thompson")},
        ]
        items.append({
            "id": iid, "lineId": iid, "familyId": "analyzers",
            "title": L(f"Engine analyser {model}", f"Analisador de motor {model}"),
            "summary": L(
                "Combustion pressure and vibro-acoustic measurement on 2 and 4-stroke diesel engines." if vibro else "Combustion pressure measurement on 2 and 4-stroke diesel engines.",
                "Medição de pressão de combustão e vibroacústica em motores diesel 2 e 4 tempos." if vibro else "Medição de pressão de combustão em motores diesel 2 e 4 tempos."),
            "components": [{"name": L(a, b), "page": 1} for a, b in feats],
            "specs": [{"label": L(a, b), "value": v} for a, b, v in IMES_COMMON],
            "manufacturerPartNumbers": pns,
            "manufacturer": "IMES GmbH",
            "image": {"src": f"/assets/products/{iid}.webp", "sourceImage": IMAGES[iid], "origin": "source-pdf"},
            "source": {"file": file, "pages": [1, 2], "date": "2023-06"},
            "status": "verify-current-version",
        })

    catalog = {
        "schemaVersion": 2,
        "generatedFrom": "scripts/build-catalog.py",
        "note": "Editorial catalogue of documented lines and component families. Not stock, SKU, price or verified cross-compatibility.",
        "families": [{"id": f[0], "label": L(f[1], f[2]), "order": i} for i, f in enumerate(FAMILIES)],
        "lines": lines,
        "items": items,
        # escopo só da tabela institucional (MPI Introduction, 25/10/2025, p.2): sem ficha, sem itens
        "scopeOnly": {
            "source": {"file": "MPI INTRODUCTION.pdf", "pages": [2], "date": "2025-10-25"},
            "engines": [
                {"brand": "Wärtsilä", "models": ["VASA 32/LN/DF/V34SG", "W32E"]},
                {"brand": "MAN", "models": ["16/24", "21/31", "27/38"]},
                {"brand": "MaK", "models": ["M20"]},
                {"brand": "Bergen", "models": ["K series", "C series", "B series"]},
                {"brand": "Caterpillar", "models": []},
                {"brand": "Cummins", "models": []},
            ],
            "turbochargers": ["ABB", "KBB", "MAN"],
            "separators": ["Alfa Laval", "Mitsubishi", "GEA Westfalia"],
        },
    }
    # regras de verdade: nenhum item sem fonte; nenhum campo de preço/estoque/prazo
    blob = json.dumps(catalog, ensure_ascii=False)
    for it in items:
        assert it["source"]["file"] and it["source"]["pages"], it["id"]
    for bad in ('"price"', '"stock"', '"leadTime"'):
        assert bad not in blob, bad
    out = os.path.join(root, "src", "content", "catalog.json")
    with open(out, "w") as f:
        json.dump(catalog, f, ensure_ascii=False, indent=1)
    print(f"{len(lines)} lines, {len(items)} items, {sum(len(i['components']) for i in items)} components -> {out}")

if __name__ == "__main__":
    main()
