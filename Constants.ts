import { GuideData, Language } from './Types';

export const INITIAL_GUIDE_DATA: GuideData = {
  propertyName: "Villa Bella Vista",
  hostName: "Marco",
  hostImage: "https://picsum.photos/seed/host/200/200",
  location: "Roma, Italy",
  address: "Via Roma, 123, 00100 Roma RM, Italy",
  coordinates: { lat: 41.9028, lng: 12.4964 },
  contacts: {
    phone: "+39 012 345 6789",
    whatsapp: "+39 012 345 6789",
    email: "info@villabellavista.it"
  },
  wifi: {
    name: "Villa_Bella_Vista_Guest",
    password: "WelcomeToVilla"
  },
  sections: [
    {
      id: "checkin",
      category: "checkin",
      icon: "key",
      title: {
        IT: "Check-in / Check-out",
        EN: "Check-in / Check-out",
        DE: "Check-in / Check-out",
        FR: "Check-in / Check-out",
        ES: "Check-in / Check-out"
      },
      description: {
        IT: "Il check-in è disponibile dalle ore 15:00 in poi. Le chiavi si trovano nella cassetta di sicurezza accanto al portone d’ingresso; il codice verrà inviato il giorno dell’arrivo. Al momento della partenza, si prega di riporre le chiavi nella cassetta e chiuderla correttamente. ||| Il check-out deve essere effettuato entro le ore 10:00. Prima di lasciare la villa, assicurarsi di spegnere luci, elettrodomestici e chiudere bene porte e finestre. Riporre le chiavi nella cassetta di sicurezza e verificare di non aver dimenticato effetti personali.",
        EN: "Check-in is available from 3:00 PM onwards. The keys are located in the safety box next to the entrance door; the code will be sent on the day of arrival. Upon departure, please return the keys to the box and close it properly. ||| Check-out must be done by 10:00 AM. Before leaving the villa, please ensure to turn off lights, appliances, and securely close doors and windows. Place the keys in the safety box and verify you haven't forgotten any personal belongings.",
        DE: "Der Check-in ist ab 15:00 Uhr möglich. Die Schlüssel befinden sich im Schlüsseltresor neben der Eingangstür; der Code wird am Anreisetag gesendet. Bitte legen Sie die Schlüssel bei der Abreise in den Tresor zurück und schließen Sie ihn ordnungsgemäß. ||| Der Check-out muss bis 10:00 Uhr erfolgen. Bevor Sie die Villa verlassen, stellen Sie bitte sicher, dass Lichter und Geräte ausgeschaltet sind und Fenster und Türen gut verschlossen sind. Legen Sie die Schlüssel in den Tresor und vergewissern Sie sich, dass Sie keine persönlichen Gegenstände vergessen haben.",
        FR: "L'enregistrement est possible à partir de 15h00. Les clés se trouvent dans le coffre à clés à côté de la porte d'entrée ; le code sera envoyé le jour de l'arrivée. Au moment du départ, veuillez remettre les clés dans le coffre et le fermer correctement. ||| Le départ doit être effectué avant 10h00. Avant de quitter la villa, assurez-vous d'éteindre les lumières, les appareils électroménagers et de bien fermer les portes et fenêtres. Remettez les clés dans le coffre à clés et vérifiez de ne rien avoir oublié.",
        ES: "El check-in está disponible a partir de las 15:00 horas. Las llaves se encuentran en la caja de seguridad junto a la puerta de entrada; el código se enviará el día de la llegada. Al momento de la salida, por favor devuelva las llaves a la caja y ciérrela correctamente. ||| El check-out debe realizarse antes de las 10:00 horas. Antes de salir de la villa, asegúrese de apagar luces, electrodomésticos y cerrar bien puertas y ventanas. Guarde las llaves en la caja de seguridad y verifique no haber olvidado objetos personales."
      }
    },
    {
      id: "wifi",
      category: "wifi",
      icon: "wifi",
      title: {
        IT: "Connessione WiFi",
        EN: "WiFi Connection",
        DE: "WLAN-Verbindung",
        FR: "Connexion WiFi",
        ES: "Conexión WiFi"
      },
      description: {
        IT: "Dettagli WiFi",
        EN: "WiFi Details",
        DE: "WLAN-Details",
        FR: "Détails WiFi",
        ES: "Detalles WiFi"
      }
    },
    {
      id: "video_guides",
      category: "house",
      icon: "video",
      title: {
        IT: "Video Guide",
        EN: "Video Tutorials",
        DE: "Video-Anleitungen",
        FR: "Guides Vidéo",
        ES: "Guías en Video"
      },
      description: {
        IT: "Guida Macchina Caffè ITA | https://drive.google.com/file/d/1QEl2VjhwS-b6l0Ktvei_UPNRc566hEXQ/view?usp=sharing",
        EN: "Coffee Machine Guide ENG | https://drive.google.com/file/d/1B8IjADYQM_NOxg85HYa_mtXqkyyaHrwo/view?usp=sharing",
        DE: "Kaffeemaschinen-Ratgeber DE | https://drive.google.com/file/d/11hpGBuTYBAEBMoAtgux0AvjqClbApeQw/view?usp=sharing",
        FR: "Guide des machines à café FRA | https://drive.google.com/file/d/19R7T023h8-sxHpZ-CpaezJY2izJZMYyZ/view?usp=sharing",
        ES: "Guía de máquinas de café ES | https://drive.google.com/file/d/193Mc8CdOJ1jPRA_9IfhYE5W4VjHoyiDn/view?usp=sharing"
      }
    },
    {
      id: "rules",
      category: "rules",
      icon: "clipboard-list",
      title: {
        IT: "Regole della Casa",
        EN: "House Rules",
        DE: "Hausregeln",
        FR: "Règlement Intérieur",
        ES: "Reglas de la Casa"
      },
      description: {
        IT: "NON FUMARE: Si prega di non fumare o svapare in casa.\nNO OSPITI: È tassativamente vietato introdurre persone di cui non sia stato registrato il documento d'identità e senza il consenso della struttura.\nNO ANIMALI: Vietato l'ingresso agli animali domestici.\nNO FESTE O EVENTI: Non sono ammesse feste o eventi. L'uso di droghe e il consumo eccessivo di alcol sono vietati.\nDANNI O GUASTI: Si prega di segnalare immediatamente all'host eventuali danni o malfunzionamenti in modo da poter riparare o sostituire l'oggetto danneggiato.\nSILENZIO NOTTURNO: Si prega di rispettare il silenzio nelle ore notturne (22:00 – 8:00).\nRISPARMIO ENERGETICO: Spegnere luci, aria condizionata ed elettrodomestici quando si esce.\nRIFIUTI: Smaltire i rifiuti correttamente.",
        EN: "NO SMOKING: Please do not smoke or vape inside the house.\nNO GUESTS: It is strictly forbidden to bring in unregistered guests without host consent. ID registration is mandatory.\nNO PETS: Pets are not allowed.\nNO PARTIES OR EVENTS: Parties or events are not allowed. Drug use and excessive alcohol consumption are prohibited.\nDAMAGES OR FAULTS: Please report any damage or malfunctions to the host immediately.\nNIGHT SILENCE: Please respect silence during night hours (22:00 – 8:00).\nECO-FRIENDLY: Turn off lights, air conditioning, and appliances when leaving.\nWASTE DISPOSAL: Please dispose of waste correctly.",
        DE: "RAUCHVERBOT: Bitte nicht im Haus rauchen oder dampfen.\nKEINE GÄSTE: Es ist strengstens verboten, nicht registrierte Personen ohne Zustimmung des Gastgebers mitzubringen.\nKEINE HAUSTIERE: Haustiere sind nicht gestattet.\nKEINE PARTYS: Partys oder Veranstaltungen sind nicht erlaubt. Drogenkonsum und übermäßiger Alkoholkonsum sind verboten.\nSCHÄDEN ODER DEFEKTE: Bitte melden Sie Schäden oder Störungen sofort dem Gastgeber.\nNACHTRUHE: Bitte respektieren Sie die Ruhezeiten in der Nacht (22:00 – 8:00 Uhr).\nUMWELTFREUNDLICH: Bitte schalten Sie Licht und Klimaanlage beim Verlassen aus.\nMÜLLTRENNUNG: Bitte entsorgen Sie den Müll ordnungsgemäß.",
        FR: "NE PAS FUMER : Veuillez ne pas fumer ou vapoter dans la maison.\nPAS D'INVITÉS : Il est strictement interdit de faire entrer des personnes non enregistrées sans le consentement de l'hôte.\nPAS D'ANIMAUX : Les animaux domestiques ne sont pas admis.\nPAS DE FÊTES : Les fêtes ou événements ne sont pas autorisés. L'usage de drogues et l'alcool excessif sont interdits.\nDOMMAGES : Veuillez signaler immédiatement tout dommage ou dysfonctionnement à l'hôte.\nSILENCE NOCTURNE : Veuillez respecter le silence pendant les heures nocturnes (22:00 – 8:00).\nÉCO-RESPONSABLE : Éteignez les lumières et la climatisation en sortant.\nDÉCHETS : Triez les déchets correctement.",
        ES: "NO FUMAR: Por favor, no fume ni vapee en la casa.\nNO INVITADOS: Está terminantemente prohibido introducir personas no registradas sin el consentimiento del anfitrión.\nNO MASCOTAS: No se admiten mascotas.\nNO FIESTAS: No se permiten fiestas o eventos. El uso de drogas y el consumo excesivo de alcohol están prohibidos.\nDAÑOS O AVERÍAS: Por favor, informe inmediatamente al anfitrión sobre cualquier daño.\nSILENCIO NOCTURNO: Por favor, respete el silencio en las horas nocturnas (22:00 – 8:00).\nECOLÓGICO: Apague luces y aire acondicionado al salir.\nRESIDUOS: Deseche los residuos correctamente."
      }
    },
    {
      id: "waste",
      category: "house",
      icon: "trash",
      title: {
        IT: "Rifiuti",
        EN: "Waste Disposal",
        DE: "Müllentsorgung",
        FR: "Déchets",
        ES: "Residuos"
      },
      description: {
        IT: "I bidoni della spazzatura si trovano vicino all'ingresso della struttura.\n\n• Punto 1 (Via Roma)\nMaps: https://maps.google.com\n\n• PLASTICA E METALLI (Giallo)\n• CARTA E CARTONE (Blu)\n• VETRO (Verde)\n• ORGANICO (Marrone)\n• INDIFFERENZIATA (Grigio)",
        EN: "The trash bins are located near the property entrance:\n\n• Point 1 (Via Roma)\nMaps: https://maps.google.com\n\n• PLASTIC AND METALS (Yellow)\n• PAPER AND CARDBOARD (Blue)\n• GLASS (Green)\n• ORGANIC (Brown)\n• GENERAL WASTE (Gray)",
        DE: "Die Mülltonnen befinden sich in der Nähe des Eingangs:\n\n• Punkt 1 (Via Roma)\nMaps: https://maps.google.com\n\n• KUNSTSTOFF UND METALLE (Gelb)\n• PAPIER UND PAPPE (Blau)\n• GLAS (Grün)\n• BIOABFALL (Braun)\n• RESTMÜLL (Grau)",
        FR: "Les poubelles se trouvent près de l'entrée de la propriété :\n\n• Point 1 (Via Roma)\nMaps: https://maps.google.com\n\n• PLASTIQUE ET MÉTAUX (Jaune)\n• PAPIER ET CARTON (Bleu)\n• VERRE (Vert)\n• ORGANIQUE (Marron)\n• DÉCHETS MÉNAGERS (Gris)",
        ES: "Los contenedores de basura se encuentran cerca de la entrada de la propiedad:\n\n• Punto 1 (Via Roma)\nMaps: https://maps.google.com\n\n• PLÁSTICO Y METALES (Amarillo)\n• PAPEL Y CARTÓN (Azul)\n• VIDRIO (Verde)\n• ORGÁNICO (Marrón)\n• RESIDUOS GENERALES (Gris)"
      }
    },
    {
      id: "supermarkets",
      category: "local",
      icon: "shopping-cart",
      title: {
        IT: "Supermercati",
        EN: "Supermarkets",
        DE: "Supermärkte",
        FR: "Supermarchés",
        ES: "Supermercados"
      },
      description: {
        IT: "• Supermercato Centrale\nMaps: https://maps.google.com\n\n• Mercato Locale\nMaps: https://maps.google.com",
        EN: "• Central Supermarket\nMaps: https://maps.google.com\n\n• Local Market\nMaps: https://maps.google.com",
        DE: "• Zentraler Supermarkt\nMaps: https://maps.google.com\n\n• Lokaler Markt\nMaps: https://maps.google.com",
        FR: "• Supermarché Central\nMaps: https://maps.google.com\n\n• Marché Local\nMaps: https://maps.google.com",
        ES: "• Supermercado Central\nMaps: https://maps.google.com\n\n• Mercado Local\nMaps: https://maps.google.com"
      }
    },
    {
      id: "attractions",
      category: "local",
      icon: "camera",
      title: {
        IT: "Attrazioni Locali",
        EN: "Local Attractions",
        DE: "Sehenswürdigkeiten",
        FR: "Attractions Locales",
        ES: "Atracciones Locales"
      },
      description: {
        IT: "Ecco alcune attrazioni imperdibili a Roma:\n\n• Colosseo: L'anfiteatro più famoso del mondo.\nMaps: https://maps.google.com\n\n• Fontana di Trevi: Esprimi un desiderio lanciando una moneta.\nMaps: https://maps.google.com\n\n• Pantheon: Un capolavoro dell'architettura romana.\nMaps: https://maps.google.com",
        EN: "Here are some must-see attractions in Rome:\n\n• Colosseum: The world's most famous amphitheater.\nMaps: https://maps.google.com\n\n• Trevi Fountain: Make a wish by tossing a coin.\nMaps: https://maps.google.com\n\n• Pantheon: A masterpiece of Roman architecture.\nMaps: https://maps.google.com",
        DE: "Hier sind einige Sehenswürdigkeiten in Rom:\n\n• Kolosseum: Das berühmteste Amphitheater der Welt.\nMaps: https://maps.google.com\n\n• Trevi-Brunnen: Wünschen Sie sich etwas, indem Sie eine Münze werfen.\nMaps: https://maps.google.com\n\n• Pantheon: Ein Meisterwerk der römischen Architektur.\nMaps: https://maps.google.com",
        FR: "Voici quelques attractions incontournables à Rome :\n\n• Colisée : L'amphithéâtre le plus célèbre du monde.\nMaps: https://maps.google.com\n\n• Fontaine de Trevi : Faites un vœu en lançant une pièce.\nMaps: https://maps.google.com\n\n• Panthéon : Un chef-d'œuvre de l'architecture romaine.\nMaps: https://maps.google.com",
        ES: "Aquí hay algunas atracciones imperdibles en Roma:\n\n• Coliseo: El anfiteatro más famoso del mundo.\nMaps: https://maps.google.com\n\n• Fontana di Trevi: Pide un deseo lanzando una moneda.\nMaps: https://maps.google.com\n\n• Panteón: Una obra maestra de la arquitectura romana.\nMaps: https://maps.google.com"
      }
    },
    {
      id: "beaches",
      category: "local",
      icon: "beach",
      title: {
        IT: "Spiagge e Relax",
        EN: "Beaches & Relax",
        DE: "Strände & Entspannung",
        FR: "Plages & Détente",
        ES: "Playas y Relax"
      },
      description: {
        IT: "Ecco alcune zone di relax consigliate:\n\n• Parco di Villa Borghese: Un'oasi verde nel cuore della città.\nMaps: https://maps.google.com\n\n• Lungomare di Ostia: La spiaggia di Roma, raggiungibile facilmente.\nMaps: https://maps.google.com",
        EN: "Here are some recommended relaxation areas:\n\n• Villa Borghese Park: A green oasis in the heart of the city.\nMaps: https://maps.google.com\n\n• Ostia Waterfront: Rome's beach, easily accessible.\nMaps: https://maps.google.com",
        DE: "Hier sind einige empfohlene Entspannungsbereiche:\n\n• Villa Borghese Park: Eine grüne Oase im Herzen der Stadt.\nMaps: https://maps.google.com\n\n• Ostia Waterfront: Roms Strand, leicht erreichbar.\nMaps: https://maps.google.com",
        FR: "Voici quelques zones de détente recommandées :\n\n• Parc de la Villa Borghèse : Une oasis de verdure au cœur de la ville.\nMaps: https://maps.google.com\n\n• Front de mer d'Ostie : La plage de Rome, facilement accessible.\nMaps: https://maps.google.com",
        ES: "Aquí hay algunas zonas de relajación recomendadas:\n\n• Parque de Villa Borghese: Un oasis verde en el corazón de la ciudad.\nMaps: https://maps.google.com\n\n• Paseo marítimo de Ostia: La playa de Roma, de fácil acceso.\nMaps: https://maps.google.com"
      }
    },
    {
      id: "eat",
      category: "local",
      icon: "utensils",
      title: {
        IT: "Dove Mangiare",
        EN: "Where to Eat",
        DE: "Essen & Trinken",
        FR: "Où Manger",
        ES: "Dónde Comer"
      },
      description: {
        IT: "I nostri ristoranti preferiti:\n\n• Trattoria da Marco: Cucina tipica e atmosfera familiare.\nMaps: https://maps.google.com\n\n• Pizzeria Bella Napoli: La vera pizza napoletana.\nMaps: https://maps.google.com",
        EN: "Our favorite dining spots:\n\n• Trattoria da Marco: Typical cuisine and family atmosphere.\nMaps: https://maps.google.com\n\n• Pizzeria Bella Napoli: Authentic Neapolitan pizza.\nMaps: https://maps.google.com",
        DE: "Unsere Lieblingsrestaurants:\n\n• Trattoria da Marco: Typische Küche und familiäre Atmosphäre.\nMaps: https://maps.google.com\n\n• Pizzeria Bella Napoli: Echte neapolitanische Pizza.\nMaps: https://maps.google.com",
        FR: "Nos restaurants préférés :\n\n• Trattoria da Marco : Cuisine typique et ambiance familiale.\nMaps: https://maps.google.com\n\n• Pizzeria Bella Napoli : La vraie pizza napolitaine.\nMaps: https://maps.google.com",
        ES: "Nuestros restaurantes favoritos:\n\n• Trattoria da Marco: Cocina típica y ambiente familiar.\nMaps: https://maps.google.com\n\n• Pizzeria Bella Napoli: Auténtica pizza napolitana.\nMaps: https://maps.google.com"
      }
    },
    {
      id: "pharmacies",
      category: "local",
      icon: "pharmacy",
      title: {
        IT: "Servizi Utili",
        EN: "Useful Services",
        DE: "Nützliche Dienste",
        FR: "Services Utiles",
        ES: "Servicios Útiles"
      },
      description: {
        IT: "• Farmacia Centrale\nTel: +39 012 345 6789\nMaps: https://maps.google.com\n\n• Bancomat più vicino\nMaps: https://maps.google.com",
        EN: "• Central Pharmacy\nTel: +39 012 345 6789\nMaps: https://maps.google.com\n\n• Nearest ATM\nMaps: https://maps.google.com",
        DE: "• Zentrale Apotheke\nTel: +39 012 345 6789\nMaps: https://maps.google.com\n\n• Nächster Geldautomat\nMaps: https://maps.google.com",
        FR: "• Pharmacie Centrale\nTel: +39 012 345 6789\nMaps: https://maps.google.com\n\n• Distributeur le plus proche\nMaps: https://maps.google.com",
        ES: "• Farmacia Central\nTel: +39 012 345 6789\nMaps: https://maps.google.com\n\n• Cajero más cercano\nMaps: https://maps.google.com"
      }
    },
    {
      id: "laundry",
      category: "local",
      icon: "washing-machine",
      title: {
        IT: "Lavanderia self-service",
        EN: "Self-service laundry",
        DE: "Selbstbedienungswäscherei",
        FR: "Laverie en libre-service",
        ES: "Lavandería autoservicio"
      },
      description: {
        IT: "• BLUWASH\nMaps: https://maps.app.goo.gl/GiP8TLpDZEqPkVxw7\n\n• LAUNDRY\nMaps: https://maps.app.goo.gl/VmxsKwdCGvfaTHFP8",
        EN: "• BLUWASH\nMaps: https://maps.app.goo.gl/GiP8TLpDZEqPkVxw7\n\n• LAUNDRY\nMaps: https://maps.app.goo.gl/VmxsKwdCGvfaTHFP8",
        DE: "• BLUWASH\nMaps: https://maps.app.goo.gl/GiP8TLpDZEqPkVxw7\n\n• LAUNDRY\nMaps: https://maps.app.goo.gl/VmxsKwdCGvfaTHFP8",
        FR: "• BLUWASH\nMaps: https://maps.app.goo.gl/GiP8TLpDZEqPkVxw7\n\n• LAUNDRY\nMaps: https://maps.app.goo.gl/VmxsKwdCGvfaTHFP8",
        ES: "• BLUWASH\nMaps: https://maps.app.goo.gl/GiP8TLpDZEqPkVxw7\n\n• LAUNDRY\nMaps: https://maps.app.goo.gl/VmxsKwdCGvfaTHFP8"
      }
    },
    {
      id: "hospital",
      category: "local",
      icon: "siren",
      title: {
        IT: "Emergenze Sanitarie",
        EN: "Health Emergencies",
        DE: "Gesundheitsnotfälle",
        FR: "Urgences Sanitaires",
        ES: "Emergencias Sanitarias"
      },
      description: {
        IT: "In caso di emergenza:\n\n• Ospedale Generale: Via della Salute, 1\nMaps: https://maps.google.com\n\n• Numero Unico Emergenze: 112",
        EN: "In case of emergency:\n\n• General Hospital: Via della Salute, 1\nMaps: https://maps.google.com\n\n• Emergency Number: 112",
        DE: "Im Notfall:\n\n• Allgemeines Krankenhaus: Via della Salute, 1\nMaps: https://maps.google.com\n\n• Notrufnummer: 112",
        FR: "En cas d'urgence :\n\n• Hôpital Général : Via della Salute, 1\nMaps: https://maps.google.com\n\n• Numéro d'urgence : 112",
        ES: "En caso de emergencia:\n\n• Hospital General: Via della Salute, 1\nMaps: https://maps.google.com\n\n• Número de Emergencia: 112"
      }
    },
    {
      id: "parking",
      category: "local",
      icon: "parking",
      title: {
        IT: "Parcheggio",
        EN: "Parking",
        DE: "Parken",
        FR: "Parking",
        ES: "Aparcamiento"
      },
      description: {
        IT: "Parcheggio Convenzionato|||\n+39 012 345 6789|||\nhttps://example.com/parking|||\nhttps://maps.google.com",
        EN: "Partner Parking|||\n+39 012 345 6789|||\nhttps://example.com/parking|||\nhttps://maps.google.com",
        DE: "Partner-Parkplatz|||\n+39 012 345 6789|||\nhttps://example.com/parking|||\nhttps://maps.google.com",
        FR: "Parking Partenaire|||\n+39 012 345 6789|||\nhttps://example.com/parking|||\nhttps://maps.google.com",
        ES: "Aparcamiento Asociado|||\n+39 012 345 6789|||\nhttps://example.com/parking|||\nhttps://maps.google.com"
      }
    },
    {
      id: "bus",
      category: "local",
      icon: "bus",
      title: {
        IT: "Trasporti Pubblici",
        EN: "Public Transport",
        DE: "Öffentliche Verkehrsmittel",
        FR: "Transports Publics",
        ES: "Transporte Público"
      },
      description: {
        IT: "Dall'Aeroporto alla Villa\nBus: Linea Express\nhttps://maps.google.com|||Dalla Stazione Centrale alla Villa\nBus: Linea 100\nhttps://maps.google.com",
        EN: "From Airport to Villa\nBus: Express Line\nhttps://maps.google.com|||From Central Station to Villa\nBus: Line 100\nhttps://maps.google.com",
        DE: "Vom Flughafen zur Villa\nBus: Express-Linie\nhttps://maps.google.com|||Vom Hauptbahnhof zur Villa\nBus: Linie 100\nhttps://maps.google.com",
        FR: "De l'Aéroport à la Villa\nBus : Ligne Express\nhttps://maps.google.com|||De la Gare Centrale à la Villa\nBus : Ligne 100\nhttps://maps.google.com",
        ES: "Del Aeropuerto a la Villa\nAutobús: Línea Express\nhttps://maps.google.com|||De la Estación Central a la Villa\nAutobús: Línea 100\nhttps://maps.google.com"
      }
    },
    {
      id: "transport_tickets",
      category: "local",
      icon: "ticket",
      title: {
        IT: "Biglietti & Trasporti",
        EN: "Tickets & Transport",
        DE: "Tickets & Verkehrsmittel",
        FR: "Billets & Transports",
        ES: "Billetes y Transporte"
      },
      description: {
        IT: "BUS (AMTAB):\n• Dove acquistare: Tabaccai (insegna \"T\") o app MUVT.\n• Costo: ~1,00€ (corsa singola).\n• Convalida: Appena saliti a bordo.\n\nTRENI (Trenitalia / FAL / Ferrotramviaria):\n• Dove acquistare: Macchinette in stazione o online (sito/app Trenitalia).\n• Convalida: Alle macchinette verdi in stazione PRIMA di salire (se cartaceo).",
        EN: "BUS (AMTAB):\n• Where to buy: Tobacconists (\"T\" sign) or MUVT app.\n• Cost: ~€1.00 (single ride).\n• Validation: Immediately upon boarding.\n\nTRAINS (Trenitalia / FAL / Ferrotramviaria):\n• Where to buy: Station machines or online (Trenitalia app/site).\n• Validation: At green machines in the station BEFORE boarding (if paper ticket).",
        DE: "BUS (AMTAB):\n• Wo kaufen: Tabakläden (Zeichen \"T\") oder MUVT-App.\n• Kosten: ~1,00€ (Einzelfahrt).\n• Entwertung: Sofort nach dem Einsteigen.\n\nZÜGE (Trenitalia / FAL / Ferrotramviaria):\n• Wo kaufen: Automaten am Bahnhof oder online (Trenitalia App/Website).\n• Entwertung: An den grünen Automaten im Bahnhof VOR dem Einsteigen (bei Papiertickets).",
        FR: "BUS (AMTAB) :\n• Où acheter : Tabacs (enseigne \"T\") ou application MUVT.\n• Coût : ~1,00€ (trajet simple).\n• Validation : Immédiatement à la montée.\n\nTRAINS (Trenitalia / FAL / Ferrotramviaria) :\n• Où acheter : Distributeurs en gare ou en ligne (appli/site Trenitalia).\n• Validation : Aux machines vertes en gare AVANT de monter (si billet papier).",
        ES: "AUTOBÚS (AMTAB):\n• Dónde comprar: Estancos (letrero \"T\") o app MUVT.\n• Coste: ~1,00€ (viaje sencillo).\n• Validación: Inmediatamente al subir.\n\nTRENES (Trenitalia / FAL / Ferrotramviaria):\n• Dónde comprar: Máquinas en la estación o en línea (app/sitio Trenitalia).\n• Validación: En las máquinas verdes de la estación ANTES de subir (si es billete de papel)."
      }
    },
    {
      id: "taxi",
      category: "local",
      icon: "taxi",
      title: {
        IT: "Taxi",
        EN: "Taxi",
        DE: "Taxi",
        FR: "Taxi",
        ES: "Taxi"
      },
      description: {
        IT: "Chiama un taxi",
        EN: "Call a taxi",
        DE: "Taxi rufen",
        FR: "Appeler un taxi",
        ES: "Llamar a un taxi"
      }
    },
    {
      id: "emergency",
      category: "local",
      icon: "siren",
      title: {
        IT: "Emergenza",
        EN: "Emergency",
        DE: "Notfall",
        FR: "Urgence",
        ES: "Emergencia"
      },
      description: {
        IT: "Numeri di emergenza",
        EN: "Emergency numbers",
        DE: "Notrufnummern",
        FR: "Numéros d'urgence",
        ES: "Números de emergencia"
      }
    }
  ]
};