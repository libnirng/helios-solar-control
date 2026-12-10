(() => {
  'use strict';

  const KEY = 'mywebworld-language';
  const LOCALES = ['pt-BR', 'pt-PT', 'en', 'es', 'zh-CN', 'fr', 'de', 'it', 'mt'];
  const LANGUAGE_NAMES = {
    'pt-BR': 'Português (Brasil)', 'pt-PT': 'Português (Portugal)', en: 'English',
    es: 'Español', 'zh-CN': '简体中文', fr: 'Français', de: 'Deutsch', it: 'Italiano', mt: 'Malti'
  };

  const rows = {};
  const add = (source, ...values) => {
    const translated = {
      'pt-BR': source,
      'pt-PT': values[0] ?? source,
      en: values[1] ?? source,
      es: values[2] ?? source,
      'zh-CN': values[3] ?? source,
      fr: values[4] ?? source,
      de: values[5] ?? source,
      it: values[6] ?? source,
      mt: values[7] ?? source,
    };
    rows[source] = Object.fromEntries(LOCALES.map(locale => [locale, translated[locale] ?? source]));
  };

  const addAll = (entries) => entries.forEach(([source, ...values]) => add(source, ...values));
  addAll([
    ['Início', 'Início', 'Home', 'Inicio', '首页', 'Accueil', 'Startseite', 'Home', 'Bidu'],
    ['Empreendimentos', 'Empreendimentos', 'Properties', 'Proyectos', '项目', 'Projets', 'Projekte', 'Progetti', 'Proġetti'],
    ['Como funciona', 'Como funciona', 'How it works', 'Cómo funciona', '工作原理', 'Comment ça marche', 'So funktioniert es', 'Come funziona', 'Kif jaħdem'],
    ['Simulador', 'Simulador', 'Simulator', 'Simulador', '模拟器', 'Simulateur', 'Simulator', 'Simulatore', 'Simulatur'],
    ['Benefícios', 'Benefícios', 'Benefits', 'Beneficios', '优势', 'Bénéfices', 'Vorteile', 'Vantaggi', 'Benefiċċji'],
    ['Resultados', 'Resultados', 'Results', 'Resultados', '结果', 'Résultats', 'Ergebnisse', 'Risultati', 'Riżultati'],
    ['Projetos', 'Projetos', 'Projects', 'Proyectos', '项目', 'Projets', 'Projekte', 'Progetti', 'Proġetti'],
    ['Contato', 'Contato', 'Contact', 'Contacto', '联系', 'Contact', 'Kontakt', 'Contatti', 'Kuntatt'],
    ['Simular agora', 'Simular agora', 'Simulate now', 'Simular ahora', '立即模拟', 'Simuler maintenant', 'Jetzt simulieren', 'Simula ora', 'Simula issa'],
    ['ENERGIA INTELIGENTE', 'ENERGIA INTELIGENTE', 'SMART ENERGY', 'ENERGÍA INTELIGENTE', '智能能源', 'ÉNERGIE INTELLIGENTE', 'INTELLIGENTE ENERGIE', 'ENERGIA INTELLIGENTE', 'ENERĠIJA INTELLIĠENTI'],
    ['Simule hoje.', 'Simule hoje.', 'Simulate today.', 'Simula hoy.', '今天开始模拟。', 'Simulez aujourd’hui.', 'Simulieren Sie heute.', 'Simula oggi.', 'Simula llum.'],
    ['Economize', 'Economize', 'Save', 'Ahorra', '节省', 'Économisez', 'Sparen', 'Risparmia', 'Iffranka'],
    ['amanhã.', 'amanhã.', 'tomorrow.', 'mañana.', '明天。', 'demain.', 'morgen.', 'domani.', 'għada.'],
    ['Descubra como a energia solar pode transformar sua casa e planeje seu sistema em uma experiência 3D interativa.', 'Descubra como a energia solar pode transformar a sua casa e planeie o seu sistema numa experiência 3D interativa.', 'Discover how solar energy can transform your home and plan your system in an interactive 3D experience.', 'Descubre cómo la energía solar puede transformar tu hogar y planifica tu sistema en una experiencia 3D interactiva.', '了解太阳能如何改变您的家，并通过互动 3D 体验规划系统。', 'Découvrez comment l’énergie solaire peut transformer votre maison et planifiez votre système dans une expérience 3D interactive.', 'Entdecken Sie, wie Solarenergie Ihr Zuhause verändern kann, und planen Sie Ihr System in einer interaktiven 3D-Erfahrung.', 'Scopri come l’energia solare può trasformare la tua casa e pianifica il tuo impianto in un’esperienza 3D interattiva.', 'Skopri kif l-enerġija solari tista’ tbiddel id-dar tiegħek u ppjana s-sistema tiegħek f’esperjenza 3D interattiva.'],
    ['Personalizar meu sistema', 'Personalizar o meu sistema', 'Customize my system', 'Personalizar mi sistema', '自定义我的系统', 'Personnaliser mon système', 'Mein System anpassen', 'Personalizza il mio sistema', 'Ippersonalizza s-sistema tiegħi'],
    ['Como funciona', 'Como funciona', 'How it works', 'Cómo funciona', '工作原理', 'Comment ça marche', 'So funktioniert es', 'Come funziona', 'Kif jaħdem'],
    ['Residência solar', 'Residência solar', 'Solar residence', 'Residencia solar', '太阳能住宅', 'Résidence solaire', 'Solarhaus', 'Residenza solare', 'Residenza solari'],
    ['MAQUETE INTERATIVA', 'MAQUETE INTERATIVA', 'INTERACTIVE MODEL', 'MAQUETA INTERACTIVA', '互动模型', 'MAQUETTE INTERACTIVE', 'INTERAKTIVES MODELL', 'MODELLO INTERATTIVO', 'MUDELL INTERATTIV'],
    ['Modelo 3D', 'Modelo 3D', '3D model', 'Modelo 3D', '3D 模型', 'Modèle 3D', '3D-Modell', 'Modello 3D', 'Mudell 3D'],
    ['Tour guiado', 'Visita guiada', 'Guided tour', 'Visita guiada', '导览', 'Visite guidée', 'Geführte Tour', 'Visita guidata', 'Żjara ggwidata'],
    ['Prévia', 'Pré-visualização', 'Preview', 'Vista previa', '预览', 'Aperçu', 'Vorschau', 'Anteprima', 'Previżjoni'],
    ['Arraste para girar', 'Arraste para rodar', 'Drag to rotate', 'Arrastra para girar', '拖动旋转', 'Faites glisser pour faire pivoter', 'Zum Drehen ziehen', 'Trascina per ruotare', 'Tkaxkar biex iddawwar'],
    ['Prévia do empreendimento', 'Pré-visualização do empreendimento', 'Property preview', 'Vista previa del proyecto', '项目预览', 'Aperçu du projet', 'Projektvorschau', 'Anteprima del progetto', 'Previżjoni tal-proġett'],
    ['Fluxo de energia', 'Fluxo de energia', 'Energy flow', 'Flujo de energía', '能量流', 'Flux d’énergie', 'Energiefluss', 'Flusso di energia', 'Fluss tal-enerġija'],
    ['Configurações', 'Configurações', 'Settings', 'Configuración', '设置', 'Paramètres', 'Einstellungen', 'Impostazioni', 'Settings'],
    ['Vista', 'Vista', 'View', 'Vista', '视图', 'Vue', 'Ansicht', 'Vista', 'Veduta'],
    ['Arquitetônica', 'Arquitetónica', 'Architectural', 'Arquitectónica', '建筑视图', 'Architecturale', 'Architektur', 'Architettonica', 'Arkitettura'],
    ['Superior', 'Superior', 'Top', 'Superior', '顶部', 'Supérieure', 'Oben', 'Superiore', 'Fuq'],
    ['Instalação solar', 'Instalação solar', 'Solar installation', 'Instalación solar', '太阳能安装', 'Installation solaire', 'Solaranlage', 'Impianto solare', 'Installazzjoni solari'],
    ['Potencial solar', 'Potencial solar', 'Solar potential', 'Potencial solar', '太阳能潜力', 'Potentiel solaire', 'Solarpotenzial', 'Potenziale solare', 'Potenzjal solari'],
    ['Ano completo', 'Ano completo', 'Full year', 'Año completo', '全年', 'Année complète', 'Ganzes Jahr', 'Anno completo', 'Sena sħiħa'],
    ['Hora selecionada', 'Hora selecionada', 'Selected hour', 'Hora seleccionada', '所选小时', 'Heure sélectionnée', 'Ausgewählte Stunde', 'Ora selezionata', 'Siegħa magħżula'],
    ['Calculando potencial de irradiação…', 'A calcular o potencial de irradiação…', 'Calculating irradiance potential…', 'Calculando el potencial de irradiación…', '正在计算辐照潜力…', 'Calcul du potentiel d’irradiation…', 'Einstrahlungspotenzial wird berechnet…', 'Calcolo del potenziale di irraggiamento…', 'Qed jiġi kkalkulat il-potenzjal tal-irradjazzjoni…'],
    ['Equipamentos', 'Equipamentos', 'Equipment', 'Equipos', '设备', 'Équipements', 'Ausrüstung', 'Apparecchiature', 'Tagħmir'],
    ['Sair do tour', 'Sair da visita', 'Exit tour', 'Salir de la visita', '退出导览', 'Quitter la visite', 'Tour verlassen', 'Esci dal tour', 'Oħroġ miż-żjara'],
    ['Voltar', 'Voltar', 'Back', 'Atrás', '返回', 'Retour', 'Zurück', 'Indietro', 'Lura'],
    ['Avançar', 'Avançar', 'Next', 'Siguiente', '下一步', 'Suivant', 'Weiter', 'Avanti', 'Li jmiss'],
    ['Concluir tour', 'Concluir visita', 'Finish tour', 'Finalizar visita', '完成导览', 'Terminer la visite', 'Tour beenden', 'Concludi tour', 'Spiċċa ż-żjara'],
    ['Consumo mensal', 'Consumo mensal', 'Monthly consumption', 'Consumo mensual', '月度用电量', 'Consommation mensuelle', 'Monatlicher Verbrauch', 'Consumo mensile', 'Konsum ta’ kull xahar'],
    ['Painéis solares', 'Painéis solares', 'Solar panels', 'Paneles solares', '太阳能板', 'Panneaux solaires', 'Solarmodule', 'Pannelli solari', 'Pannelli solari'],
    ['painéis', 'painéis', 'panels', 'paneles', '块面板', 'panneaux', 'Module', 'pannelli', 'pannelli'],
    ['Tipo de sistema', 'Tipo de sistema', 'System type', 'Tipo de sistema', '系统类型', 'Type de système', 'Systemtyp', 'Tipo di sistema', 'Tip ta’ sistema'],
    ['Híbrido', 'Híbrido', 'Hybrid', 'Híbrido', '混合', 'Hybride', 'Hybrid', 'Ibrido', 'Ibridu'],
    ['Bateria', 'Bateria', 'Battery', 'Batería', '电池', 'Batterie', 'Batterie', 'Batteria', 'Batterija'],
    ['Incluída no sistema isolado', 'Incluída no sistema isolado', 'Included in the off-grid system', 'Incluida en el sistema aislado', '包含在离网系统中', 'Incluse dans le système autonome', 'Im Inselnetzsystem enthalten', 'Inclusa nel sistema isolato', 'Inkluża fis-sistema iżolat'],
    ['Armazenamento opcional', 'Armazenamento opcional', 'Optional storage', 'Almacenamiento opcional', '可选储能', 'Stockage optionnel', 'Optionale Speicherung', 'Accumulo opzionale', 'Ħażna fakultattiva'],
    ['Ajustes da simulação', 'Ajustes da simulação', 'Simulation settings', 'Ajustes de la simulación', '模拟设置', 'Réglages de la simulation', 'Simulationseinstellungen', 'Impostazioni della simulazione', 'Settings tas-simulazzjoni'],
    ['Abrir', 'Abrir', 'Open', 'Abrir', '打开', 'Ouvrir', 'Öffnen', 'Apri', 'Iftaħ'],
    ['Recolher', 'Recolher', 'Collapse', 'Contraer', '收起', 'Réduire', 'Einklappen', 'Comprimi', 'Agħlaq'],
    ['Cidade', 'Cidade', 'City', 'Ciudad', '城市', 'Ville', 'Stadt', 'Città', 'Belt'],
    ['Tarifa de energia (R$/kWh)', 'Tarifa de energia (R$/kWh)', 'Energy tariff (R$/kWh)', 'Tarifa de energía (R$/kWh)', '能源费率（R$/kWh）', 'Tarif de l’énergie (R$/kWh)', 'Energietarif (R$/kWh)', 'Tariffa energetica (R$/kWh)', 'Tariffa tal-enerġija (R$/kWh)'],
    ['Investimento total (R$)', 'Investimento total (R$)', 'Total investment (R$)', 'Inversión total (R$)', '总投资（R$）', 'Investissement total (R$)', 'Gesamtinvestition (R$)', 'Investimento totale (R$)', 'Investiment totali (R$)'],
    ['Recarga veicular (kWh/mês)', 'Carregamento do veículo (kWh/mês)', 'Vehicle charging (kWh/month)', 'Recarga del vehículo (kWh/mes)', '车辆充电（kWh/月）', 'Recharge du véhicule (kWh/mois)', 'Fahrzeugladung (kWh/Monat)', 'Ricarica del veicolo (kWh/mese)', 'Iċċarġjar tal-vettura (kWh/xahar)'],
    ['Perfil de consumo residencial', 'Perfil de consumo residencial', 'Residential consumption profile', 'Perfil de consumo residencial', '住宅用电曲线', 'Profil de consommation résidentielle', 'Haushaltsverbrauchsprofil', 'Profilo di consumo residenziale', 'Profil tal-konsum residenzjali'],
    ['Restaurar perfil padrão', 'Restaurar perfil predefinido', 'Restore default profile', 'Restaurar perfil predeterminado', '恢复默认曲线', 'Restaurer le profil par défaut', 'Standardprofil wiederherstellen', 'Ripristina profilo predefinito', 'Irrispristina l-profil default'],
    ['Meta de autossuficiência (%)', 'Meta de autossuficiência (%)', 'Self-sufficiency target (%)', 'Objetivo de autosuficiencia (%)', '自给率目标（%）', 'Objectif d’autonomie (%)', 'Ziel für Autarkie (%)', 'Obiettivo di autosufficienza (%)', 'Mira ta’ awtosuffiċjenza (%)'],
    ['Dimensionar automaticamente', 'Dimensionar automaticamente', 'Size automatically', 'Dimensionar automáticamente', '自动配置规模', 'Dimensionner automatiquement', 'Automatisch dimensionieren', 'Dimensiona automaticamente', 'Iddimensiona awtomatikament'],
    ['Inversor', 'Inversor', 'Inverter', 'Inversor', '逆变器', 'Onduleur', 'Wechselrichter', 'Inverter', 'Invertitur'],
    ['Simular sistema', 'Simular sistema', 'Simulate system', 'Simular sistema', '模拟系统', 'Simuler le système', 'System simulieren', 'Simula sistema', 'Simula s-sistema'],
    ['Calculando…', 'A calcular…', 'Calculating…', 'Calculando…', '正在计算…', 'Calcul…', 'Berechnung läuft…', 'Calcolo…', 'Qed jiġi kkalkulat…'],
    ['Sem energia solar', 'Sem energia solar', 'Without solar', 'Sin energía solar', '无太阳能', 'Sans énergie solaire', 'Ohne Solarenergie', 'Senza energia solare', 'Mingħajr enerġija solari'],
    ['Com energia solar', 'Com energia solar', 'With solar', 'Con energía solar', '使用太阳能', 'Avec énergie solaire', 'Mit Solarenergie', 'Con energia solare', 'B’enerġija solari'],
    ['Geração estimada', 'Geração estimada', 'Estimated generation', 'Generación estimada', '预计发电量', 'Production estimée', 'Geschätzte Erzeugung', 'Generazione stimata', 'Ġenerazzjoni stmata'],
    ['Economia estimada', 'Poupança estimada', 'Estimated savings', 'Ahorro estimado', '预计节省', 'Économies estimées', 'Geschätzte Einsparung', 'Risparmio stimato', 'Iffrankar stmat'],
    ['Informe a tarifa', 'Indique a tarifa', 'Enter the tariff', 'Indica la tarifa', '输入费率', 'Saisissez le tarif', 'Tarif eingeben', 'Inserisci la tariffa', 'Daħħal it-tariffa'],
    ['Preparando motor Helios…', 'A preparar o motor Helios…', 'Preparing Helios engine…', 'Preparando el motor Helios…', '正在准备 Helios 引擎…', 'Préparation du moteur Helios…', 'Helios-Engine wird vorbereitet…', 'Preparazione del motore Helios…', 'Qed jitħejja l-magna Helios…'],
    ['Motor Helios indisponível.', 'Motor Helios indisponível.', 'Helios engine unavailable.', 'Motor Helios no disponible.', 'Helios 引擎不可用。', 'Moteur Helios indisponible.', 'Helios-Engine nicht verfügbar.', 'Motore Helios non disponibile.', 'Il-magna Helios mhix disponibbli.'],
    ['Média mensal · clima sintético', 'Média mensal · clima sintético', 'Monthly average · synthetic climate', 'Media mensual · clima sintético', '月平均 · 合成气候', 'Moyenne mensuelle · climat synthétique', 'Monatsmittel · synthetisches Klima', 'Media mensile · clima sintetico', 'Medja ta’ kull xahar · klima sintetika'],
    ['Atualizando estimativas…', 'A atualizar estimativas…', 'Updating estimates…', 'Actualizando estimaciones…', '正在更新估算…', 'Mise à jour des estimations…', 'Schätzungen werden aktualisiert…', 'Aggiornamento delle stime…', 'Qed jiġu aġġornati l-istimi…'],
    ['COMO FUNCIONA', 'COMO FUNCIONA', 'HOW IT WORKS', 'CÓMO FUNCIONA', '工作原理', 'COMMENT ÇA MARCHE', 'SO FUNKTIONIERT ES', 'COME FUNZIONA', 'KIF JAĦDEM'],
    ['Do consumo ao projeto solar.', 'Do consumo ao projeto solar.', 'From consumption to solar design.', 'Del consumo al proyecto solar.', '从用电到太阳能方案。', 'De la consommation au projet solaire.', 'Vom Verbrauch zum Solarprojekt.', 'Dai consumi al progetto solare.', 'Mill-konsum għall-proġett solari.'],
    ['Configure o cenário', 'Configure o cenário', 'Configure the scenario', 'Configura el escenario', '配置场景', 'Configurez le scénario', 'Szenario konfigurieren', 'Configura lo scenario', 'Ikkonfigura x-xenarju'],
    ['Escolha o empreendimento, ajuste o consumo e defina o sistema.', 'Escolha o empreendimento, ajuste o consumo e defina o sistema.', 'Choose the property, adjust consumption, and define the system.', 'Elige el proyecto, ajusta el consumo y define el sistema.', '选择项目、调整用电量并定义系统。', 'Choisissez le projet, ajustez la consommation et définissez le système.', 'Objekt wählen, Verbrauch anpassen und System festlegen.', 'Scegli il progetto, regola i consumi e definisci il sistema.', 'Agħżel il-proġett, aġġusta l-konsum u ddefinixxi s-sistema.'],
    ['Explore a maquete', 'Explore a maquete', 'Explore the model', 'Explora la maqueta', '探索模型', 'Explorez la maquette', 'Modell erkunden', 'Esplora il modello', 'Esplora l-mudell'],
    ['Alterne as vistas e acompanhe a produção ao mudar o horário.', 'Alterne as vistas e acompanhe a produção ao mudar o horário.', 'Switch views and follow production as you change the time.', 'Cambia las vistas y sigue la producción al cambiar la hora.', '切换视图并观察时间变化时的发电量。', 'Changez de vue et suivez la production en modifiant l’heure.', 'Ansichten wechseln und Erzeugung über die Tageszeit verfolgen.', 'Cambia vista e segui la produzione modificando l’orario.', 'Ibdel il-veduti u segwi l-produzzjoni meta tbiddel il-ħin.'],
    ['Compare os resultados', 'Compare os resultados', 'Compare the results', 'Compara los resultados', '比较结果', 'Comparez les résultats', 'Ergebnisse vergleichen', 'Confronta i risultati', 'Qabbel ir-riżultati'],
    ['Revise a energia da rede, a geração e as premissas da estimativa financeira.', 'Reveja a energia da rede, a geração e as premissas da estimativa financeira.', 'Review grid energy, generation, and the assumptions behind the financial estimate.', 'Revisa la energía de la red, la generación y las premisas de la estimación financiera.', '查看电网用电、发电量和财务估算前提。', 'Examinez l’énergie du réseau, la production et les hypothèses de l’estimation financière.', 'Netzenergie, Erzeugung und Annahmen der Finanzschätzung prüfen.', 'Rivedi l’energia di rete, la generazione e le ipotesi della stima finanziaria.', 'Irrevedi l-enerġija tal-grilja, il-ġenerazzjoni u l-premessi tal-istima finanzjarja.'],
    ['BENEFÍCIOS', 'BENEFÍCIOS', 'BENEFITS', 'BENEFICIOS', '优势', 'BÉNÉFICES', 'VORTEILE', 'VANTAGGI', 'BENEFIĊĊJI'],
    ['Decisões que você pode comparar.', 'Decisões que pode comparar.', 'Decisions you can compare.', 'Decisiones que puedes comparar.', '可比较的决策。', 'Des décisions à comparer.', 'Entscheidungen zum Vergleichen.', 'Decisioni da confrontare.', 'Deċiżjonijiet li tista’ tqabbel.'],
    ['Onde instalar', 'Onde instalar', 'Where to install', 'Dónde instalar', '安装位置', 'Où installer', 'Wo installieren', 'Dove installare', 'Fejn tinstalla'],
    ['Quanto usar no local', 'Quanto usar no local', 'How much to use on site', 'Cuánto usar en el lugar', '现场用电量', 'Quelle quantité utiliser sur place', 'Wie viel vor Ort nutzen', 'Quanto usare sul posto', 'Kemm tuża fuq il-post'],
    ['Quando revisar o investimento', 'Quando rever o investimento', 'When to review the investment', 'Cuándo revisar la inversión', '何时复核投资', 'Quand revoir l’investissement', 'Wann die Investition prüfen', 'Quando rivedere l’investimento', 'Meta tirrevedi l-investiment'],
    ['Observe coberturas, áreas úteis e obstáculos antes de escolher o arranjo.', 'Observe coberturas, áreas úteis e obstáculos antes de escolher o arranjo.', 'Review roofs, usable areas, and obstacles before choosing the layout.', 'Observa cubiertas, áreas útiles y obstáculos antes de elegir el diseño.', '选择布局前查看屋顶、可用区域和障碍物。', 'Observez les toitures, les surfaces utiles et les obstacles avant de choisir la disposition.', 'Dächer, nutzbare Flächen und Hindernisse vor der Anordnung prüfen.', 'Osserva coperture, aree utili e ostacoli prima di scegliere la disposizione.', 'Osserva s-soqfa, l-oqsma utli u l-ostakli qabel tagħżel l-arranġament.'],
    ['Compare o autoconsumo, a importação da rede e os excedentes da instalação.', 'Compare o autoconsumo, a importação da rede e os excedentes da instalação.', 'Compare self-consumption, grid imports, and system surplus.', 'Compara el autoconsumo, la importación de la red y los excedentes.', '比较自发自用、电网输入和系统余电。', 'Comparez l’autoconsommation, les importations du réseau et les surplus.', 'Eigenverbrauch, Netzbezug und Überschüsse vergleichen.', 'Confronta autoconsumo, importazione dalla rete ed eccedenze.', 'Qabbel l-awtokonsum, l-importazzjoni mill-grilja u l-eċċess.'],
    ['Teste tarifas e custos diferentes para entender o que altera a projeção.', 'Teste tarifas e custos diferentes para entender o que altera a projeção.', 'Test different tariffs and costs to understand what changes the projection.', 'Prueba tarifas y costes distintos para entender qué cambia la proyección.', '测试不同费率和成本，了解哪些因素会改变预测。', 'Testez différents tarifs et coûts pour comprendre ce qui modifie la projection.', 'Verschiedene Tarife und Kosten testen, um Änderungen der Prognose zu verstehen.', 'Prova tariffe e costi diversi per capire cosa modifica la proiezione.', 'Ittestja tariffi u spejjeż differenti biex tifhem x’jibdel il-projezzjoni.'],
    ['POTENCIAL SOLAR', 'POTENCIAL SOLAR', 'SOLAR POTENTIAL', 'POTENCIAL SOLAR', '太阳能潜力', 'POTENTIEL SOLAIRE', 'SOLARPOTENZIAL', 'POTENZIALE SOLARE', 'POTENZJAL SOLARI'],
    ['Veja o que muda com energia solar.', 'Veja o que muda com energia solar.', 'See what changes with solar energy.', 'Descubre qué cambia con la energía solar.', '看看太阳能带来的变化。', 'Découvrez ce qui change avec l’énergie solaire.', 'Sehen Sie, was sich mit Solarenergie verändert.', 'Scopri cosa cambia con l’energia solare.', 'Ara x’jinbidel bl-enerġija solari.'],
    ['Compare a geração e a energia usada no imóvel ao longo do ano.', 'Compare a geração e a energia utilizada no imóvel ao longo do ano.', 'Compare generation and energy used on the property throughout the year.', 'Compara la generación y la energía usada en el inmueble durante el año.', '比较全年发电量和房屋用电量。', 'Comparez la production et l’énergie utilisée sur le site au cours de l’année.', 'Erzeugung und Verbrauch am Objekt über das Jahr vergleichen.', 'Confronta la generazione e l’energia usata nell’immobile durante l’anno.', 'Qabbel il-ġenerazzjoni u l-enerġija użata fil-proprjetà matul is-sena.'],
    ['kWh de geração anual', 'kWh de geração anual', 'kWh of annual generation', 'kWh de generación anual', '年度发电量 kWh', 'kWh de production annuelle', 'kWh Jahreserzeugung', 'kWh di generazione annuale', 'kWh ta’ ġenerazzjoni annwali'],
    ['kWh/ano supridos pelo sistema', 'kWh/ano fornecidos pelo sistema', 'kWh/year supplied by the system', 'kWh/año suministrados por el sistema', '系统提供的 kWh/年', 'kWh/an fournis par le système', 'Vom System gelieferte kWh/Jahr', 'kWh/anno forniti dal sistema', 'kWh/sena fornuti mis-sistema'],
    ['Retorno simples com tarifa e investimento', 'Retorno simples com tarifa e investimento', 'Simple payback with tariff and investment', 'Retorno simple con tarifa e inversión', '按费率和投资计算的简单回收期', 'Retour simple avec tarif et investissement', 'Einfache Amortisation mit Tarif und Investition', 'Ritorno semplice con tariffa e investimento', 'Ritorn sempliċi bit-tariffa u l-investiment'],
    ['METODOLOGIA E FONTES', 'METODOLOGIA E FONTES', 'METHODOLOGY AND SOURCES', 'METODOLOGÍA Y FUENTES', '方法与来源', 'MÉTHODOLOGIE ET SOURCES', 'METHODIK UND QUELLEN', 'METODOLOGIA E FONTI', 'METODOLOĠIJA U SORSI'],
    ['O que entra na estimativa.', 'O que entra na estimativa.', 'What goes into the estimate.', 'Qué incluye la estimación.', '估算包含的内容。', 'Ce qui entre dans l’estimation.', 'Was in die Schätzung einfließt.', 'Cosa include la stima.', 'X’jidħol fl-istima.'],
    ['Unidades e fontes oficiais', 'Unidades e fontes oficiais', 'Units and official sources', 'Unidades y fuentes oficiales', '单位和官方来源', 'Unités et sources officielles', 'Einheiten und offizielle Quellen', 'Unità e fonti ufficiali', 'Unitajiet u sorsi uffiċjali'],
    ['Relatório da simulação', 'Relatório da simulação', 'Simulation report', 'Informe de la simulación', '模拟报告', 'Rapport de simulation', 'Simulationsbericht', 'Report della simulazione', 'Rapport tas-simulazzjoni'],
    ['Leve as premissas e os resultados do cenário para uma avaliação profissional.', 'Leve as premissas e os resultados do cenário para uma avaliação profissional.', 'Take the scenario assumptions and results to a professional assessment.', 'Lleva las premisas y resultados del escenario a una evaluación profesional.', '将场景前提和结果交给专业人士评估。', 'Apportez les hypothèses et résultats du scénario à un professionnel.', 'Szenarioannahmen und Ergebnisse zur professionellen Bewertung mitnehmen.', 'Porta le ipotesi e i risultati dello scenario a una valutazione professionale.', 'Ħu l-premessi u r-riżultati tax-xenarju għal valutazzjoni professjonali.'],
    ['Baixar relatório em PDF', 'Descarregar relatório em PDF', 'Download PDF report', 'Descargar informe en PDF', '下载 PDF 报告', 'Télécharger le rapport PDF', 'PDF-Bericht herunterladen', 'Scarica il report PDF', 'Niżżel ir-rapport PDF'],
    ['Perguntas frequentes', 'Perguntas frequentes', 'Frequently asked questions', 'Preguntas frecuentes', '常见问题', 'Questions fréquentes', 'Häufig gestellte Fragen', 'Domande frequenti', 'Mistoqsijiet frekwenti'],
    ['Posso usar meu consumo real?', 'Posso usar o meu consumo real?', 'Can I use my actual consumption?', '¿Puedo usar mi consumo real?', '可以使用实际用电量吗？', 'Puis-je utiliser ma consommation réelle ?', 'Kann ich meinen tatsächlichen Verbrauch verwenden?', 'Posso usare il mio consumo reale?', 'Nista’ nuża l-konsum reali tiegħi?'],
    ['O simulador funciona sem WebGL?', 'O simulador funciona sem WebGL?', 'Does the simulator work without WebGL?', '¿Funciona el simulador sin WebGL?', '模拟器没有 WebGL 也能运行吗？', 'Le simulateur fonctionne-t-il sans WebGL ?', 'Funktioniert der Simulator ohne WebGL?', 'Il simulatore funziona senza WebGL?', 'Is-simulatur jaħdem mingħajr WebGL?'],
    ['Privacidade e dados locais', 'Privacidade e dados locais', 'Privacy and local data', 'Privacidad y datos locales', '隐私与本地数据', 'Confidentialité et données locales', 'Datenschutz und lokale Daten', 'Privacy e dati locali', 'Privatezza u dejta lokali'],
    ['Licenças', 'Licenças', 'Licenses', 'Licencias', '许可证', 'Licences', 'Lizenzen', 'Licenze', 'Liċenzji'],
    ['Política de privacidade', 'Política de privacidade', 'Privacy policy', 'Política de privacidad', '隐私政策', 'Politique de confidentialité', 'Datenschutzerklärung', 'Informativa sulla privacy', 'Politika tal-privatezza']
  ]);

  addAll([
    ['EMPREENDIMENTO', 'EMPREENDIMENTO', 'PROPERTY', 'PROYECTO', '项目', 'PROJET', 'OBJEKT', 'PROGETTO', 'PROĠETT'],
    ['EMPREENDIMENTOS', 'EMPREENDIMENTOS', 'PROPERTIES', 'PROYECTOS', '项目', 'PROJETS', 'PROJEKTE', 'PROGETTI', 'PROĠETTI'],
    ['Residência', 'Residência', 'Residence', 'Residencia', '住宅', 'Résidence', 'Wohnhaus', 'Residenza', 'Residenza'],
    ['Condomínio residencial', 'Condomínio residencial', 'Residential condominium', 'Condominio residencial', '住宅公寓', 'Copropriété résidentielle', 'Wohnanlage', 'Condominio residenziale', 'Kondominju residenzjali'],
    ['Supermercado', 'Supermercado', 'Supermarket', 'Supermercado', '超市', 'Supermarché', 'Supermarkt', 'Supermercato', 'Supermarket'],
    ['Galpão industrial', 'Galpão industrial', 'Industrial warehouse', 'Nave industrial', '工业厂房', 'Bâtiment industriel', 'Industriehalle', 'Capannone industriale', 'Maħżen industrijali'],
    ['Prédio comercial', 'Prédio comercial', 'Commercial building', 'Edificio comercial', '商业楼宇', 'Bâtiment commercial', 'Gewerbegebäude', 'Edificio commerciale', 'Bini kummerċjali'],
    ['Shopping center', 'Shopping center', 'Shopping center', 'Centro comercial', '购物中心', 'Centre commercial', 'Einkaufszentrum', 'Centro commerciale', 'Ċentru kummerċjali'],
    ['Propriedade rural', 'Propriedade rural', 'Rural property', 'Propiedad rural', '农村物业', 'Propriété rurale', 'Landwirtschaftliches Anwesen', 'Proprietà rurale', 'Proprjetà rurali'],
    ['Usina solar', 'Usina solar', 'Solar plant', 'Planta solar', '太阳能电站', 'Centrale solaire', 'Solarpark', 'Impianto solare', 'Impjant solari'],
    ['Configuração demonstrativa', 'Configuração demonstrativa', 'Demonstration setup', 'Configuración demostrativa', '演示配置', 'Configuration de démonstration', 'Demonstrationskonfiguration', 'Configurazione dimostrativa', 'Konfigurazzjoni dimostrattiva'],
    ['Cenário demonstrativo do tour', 'Cenário demonstrativo da visita', 'Tour demonstration scenario', 'Escenario demostrativo de la visita', '导览演示场景', 'Scénario de démonstration de la visite', 'Demonstrationsszenario der Tour', 'Scenario dimostrativo del tour', 'Xenarju ta’ dimostrazzjoni taż-żjara'],
    ['Seu sistema solar', 'O seu sistema solar', 'Your solar system', 'Tu sistema solar', '您的太阳能系统', 'Votre système solaire', 'Ihr Solarsystem', 'Il tuo impianto solare', 'Is-sistema solari tiegħek'],
    ['Painéis solares', 'Painéis solares', 'Solar panels', 'Paneles solares', '太阳能板', 'Panneaux solaires', 'Solarmodule', 'Pannelli solari', 'Pannelli solari'],
    ['Remover painel', 'Remover painel', 'Remove panel', 'Quitar panel', '移除面板', 'Retirer un panneau', 'Modul entfernen', 'Rimuovi pannello', 'Neħħi pannell'],
    ['Adicionar painel', 'Adicionar painel', 'Add panel', 'Añadir panel', '添加面板', 'Ajouter un panneau', 'Modul hinzufügen', 'Aggiungi pannello', 'Żid pannell'],
    ['Tipo de sistema', 'Tipo de sistema', 'System type', 'Tipo de sistema', '系统类型', 'Type de système', 'Systemtyp', 'Tipo di sistema', 'Tip ta’ sistema'],
    ['On-grid', 'Ligado à rede', 'On-grid', 'Conectado a la red', '并网', 'Raccordé au réseau', 'Netzgekoppelt', 'Connesso alla rete', 'On-grid'],
    ['Off-grid', 'Isolado', 'Off-grid', 'Aislado', '离网', 'Autonome', 'Inselnetz', 'A isola', 'Off-grid'],
    ['Incluída no sistema isolado', 'Incluída no sistema isolado', 'Included in the off-grid system', 'Incluida en el sistema aislado', '包含在离网系统中', 'Incluse dans le système autonome', 'Im Inselnetzsystem enthalten', 'Inclusa nel sistema isolato', 'Inkluża fis-sistema iżolat'],
    ['Ajustes da simulação', 'Ajustes da simulação', 'Simulation settings', 'Ajustes de la simulación', '模拟设置', 'Réglages de la simulation', 'Simulationseinstellungen', 'Impostazioni della simulazione', 'Settings tas-simulazzjoni'],
    ['A maquete comporta 12 módulos. O dimensionamento de um telhado real exige avaliação própria.', 'A maquete comporta 12 módulos. O dimensionamento de um telhado real exige uma avaliação própria.', 'The model holds 12 panels. Sizing a real roof requires a dedicated assessment.', 'La maqueta admite 12 paneles. Dimensionar un tejado real requiere una evaluación específica.', '模型可容纳 12 块面板。真实屋顶的配置需要专门评估。', 'La maquette accueille 12 panneaux. Le dimensionnement d’un toit réel nécessite une évaluation dédiée.', 'Das Modell fasst 12 Module. Die Dimensionierung eines echten Dachs erfordert eine eigene Bewertung.', 'Il modello contiene 12 pannelli. Il dimensionamento di un tetto reale richiede una valutazione dedicata.', 'Il-mudell fih 12-il pannell. Id-daqs ta’ saqaf reali jeħtieġ valutazzjoni apposta.'],
    ['Cidade', 'Cidade', 'City', 'Ciudad', '城市', 'Ville', 'Stadt', 'Città', 'Belt'],
    ['Informe o valor da fatura', 'Indique o valor da fatura', 'Enter the bill amount', 'Indica el importe de la factura', '输入账单金额', 'Saisissez le montant de la facture', 'Rechnungsbetrag eingeben', 'Inserisci l’importo della bolletta', 'Daħħal l-ammont tal-kont'],
    ['Informe o custo instalado', 'Indique o custo instalado', 'Enter the installed cost', 'Indica el coste instalado', '输入安装成本', 'Saisissez le coût installé', 'Installationskosten eingeben', 'Inserisci il costo installato', 'Daħħal l-ispiża tal-installazzjoni'],
    ['Perfil de consumo residencial', 'Perfil de consumo residencial', 'Residential consumption profile', 'Perfil de consumo residencial', '住宅用电曲线', 'Profil de consommation résidentielle', 'Haushaltsverbrauchsprofil', 'Profilo di consumo residenziale', 'Profil tal-konsum residenzjali'],
    ['Ajuste os pesos de cada uso. O consumo mensal informado permanece o mesmo.', 'Ajuste os pesos de cada utilização. O consumo mensal indicado mantém-se igual.', 'Adjust the weight of each use. The entered monthly consumption stays the same.', 'Ajusta el peso de cada uso. El consumo mensual indicado se mantiene igual.', '调整各项用途的权重。输入的月度用电量保持不变。', 'Ajustez le poids de chaque usage. La consommation mensuelle saisie reste la même.', 'Gewichtung jeder Nutzung anpassen. Der eingegebene Monatsverbrauch bleibt gleich.', 'Regola il peso di ogni uso. Il consumo mensile inserito resta invariato.', 'Aġġusta l-piż ta’ kull użu. Il-konsum ta’ kull xahar jibqa’ l-istess.'],
    ['Restaurar perfil padrão', 'Restaurar perfil predefinido', 'Restore default profile', 'Restaurar perfil predeterminado', '恢复默认曲线', 'Restaurer le profil par défaut', 'Standardprofil wiederherstellen', 'Ripristina profilo predefinito', 'Irrispristina l-profil default'],
    ['Meta de autossuficiência (%)', 'Meta de autossuficiência (%)', 'Self-sufficiency target (%)', 'Objetivo de autosuficiencia (%)', '自给率目标（%）', 'Objectif d’autonomie (%)', 'Ziel für Autarkie (%)', 'Obiettivo di autosufficienza (%)', 'Mira ta’ awtosuffiċjenza (%)'],
    ['Dimensionar automaticamente', 'Dimensionar automaticamente', 'Size automatically', 'Dimensionar automáticamente', '自动配置规模', 'Dimensionner automatiquement', 'Automatisch dimensionieren', 'Dimensiona automaticamente', 'Iddimensiona awtomatikament'],
    ['Preparando motor Helios…', 'A preparar o motor Helios…', 'Preparing Helios engine…', 'Preparando el motor Helios…', '正在准备 Helios 引擎…', 'Préparation du moteur Helios…', 'Helios-Engine wird vorbereitet…', 'Preparazione del motore Helios…', 'Qed jitħejja l-magna Helios…'],
    ['Motor Helios indisponível.', 'Motor Helios indisponível.', 'Helios engine unavailable.', 'Motor Helios no disponible.', 'Helios 引擎不可用。', 'Moteur Helios indisponible.', 'Helios-Engine nicht verfügbar.', 'Motore Helios non disponibile.', 'Il-magna Helios mhix disponibbli.'],
    ['Soluções solares para cada tipo de empreendimento', 'Soluções solares para cada tipo de empreendimento', 'Solar solutions for every type of property', 'Soluciones solares para cada tipo de proyecto', '适用于各种项目的太阳能方案', 'Des solutions solaires pour chaque type de projet', 'Solarlösungen für jede Art von Objekt', 'Soluzioni solari per ogni tipo di progetto', 'Soluzzjonijiet solari għal kull tip ta’ proġett'],
    ['Abra a maquete correspondente ao seu projeto e explore a simulação.', 'Abra a maquete correspondente ao seu projeto e explore a simulação.', 'Open the model for your project and explore the simulation.', 'Abre la maqueta correspondiente a tu proyecto y explora la simulación.', '打开与项目对应的模型并探索模拟。', 'Ouvrez la maquette correspondant à votre projet et explorez la simulation.', 'Öffnen Sie das Modell Ihres Projekts und erkunden Sie die Simulation.', 'Apri il modello del tuo progetto ed esplora la simulazione.', 'Iftaħ il-mudell tal-proġett tiegħek u esplora s-simulazzjoni.'],
    ['Explorar simulação', 'Explorar simulação', 'Explore simulation', 'Explorar simulación', '探索模拟', 'Explorer la simulation', 'Simulation erkunden', 'Esplora la simulazione', 'Esplora s-simulazzjoni'],
    ['Local da simulação', 'Local da simulação', 'Simulation location', 'Ubicación de la simulación', '模拟地点', 'Lieu de simulation', 'Simulationsort', 'Luogo della simulazione', 'Post tas-simulazzjoni'],
    ['Localização do projeto', 'Localização do projeto', 'Project location', 'Ubicación del proyecto', '项目位置', 'Emplacement du projet', 'Projektstandort', 'Posizione del progetto', 'Post tal-proġett'],
    ['Dia de referência da maquete', 'Dia de referência da maquete', 'Model reference day', 'Día de referencia de la maqueta', '模型参考日期', 'Jour de référence de la maquette', 'Referenztag des Modells', 'Giorno di riferimento del modello', 'Jum ta’ referenza tal-mudell'],
    ['Telhado de 24° voltado ao norte', 'Telhado de 24° voltado a norte', '24° roof facing north', 'Tejado de 24° orientado al norte', '朝北 24° 屋顶', 'Toit à 24° orienté au nord', '24°-Dach nach Norden ausgerichtet', 'Tetto a 24° rivolto a nord', 'Saqaf ta’ 24° iħares lejn it-tramuntana'],
    ['Simulação horária em WebAssembly', 'Simulação horária em WebAssembly', 'Hourly simulation in WebAssembly', 'Simulación horaria en WebAssembly', 'WebAssembly 小时模拟', 'Simulation horaire en WebAssembly', 'Stündliche Simulation in WebAssembly', 'Simulazione oraria in WebAssembly', 'Simulazzjoni fis-siegħa f’WebAssembly'],
    ['Potência instalada', 'Potência instalada', 'Installed capacity', 'Potencia instalada', '装机容量', 'Puissance installée', 'Installierte Leistung', 'Potenza installata', 'Kapaċità installata'],
    ['Capacidade do inversor', 'Capacidade do inversor', 'Inverter capacity', 'Capacidad del inversor', '逆变器容量', 'Capacité de l’onduleur', 'Wechselrichterleistung', 'Capacità dell’inverter', 'Kapaċità tal-invertitur'],
    ['Importação da rede', 'Importação da rede', 'Grid imports', 'Importación de la red', '电网输入', 'Importation du réseau', 'Netzbezug', 'Importazione dalla rete', 'Importazzjoni mill-grilja'],
    ['Exportação à rede', 'Exportação para a rede', 'Grid exports', 'Exportación a la red', '电网输出', 'Exportation vers le réseau', 'Netzeinspeisung', 'Esportazione verso la rete', 'Esportazzjoni lejn il-grilja'],
    ['Quer uma experiência como esta para sua empresa?', 'Quer uma experiência como esta para a sua empresa?', 'Want an experience like this for your company?', '¿Quieres una experiencia así para tu empresa?', '想为您的企业打造这样的体验吗？', 'Vous voulez une expérience comme celle-ci pour votre entreprise ?', 'Möchten Sie eine solche Erfahrung für Ihr Unternehmen?', 'Vuoi un’esperienza come questa per la tua azienda?', 'Trid esperjenza bħal din għall-kumpanija tiegħek?'],
    ['Desenvolvimento web 3D', 'Desenvolvimento web 3D', '3D web development', 'Desarrollo web 3D', '3D 网页开发', 'Développement web 3D', '3D-Webentwicklung', 'Sviluppo web 3D', 'Żvilupp web 3D'],
    ['Simulação interativa', 'Simulação interativa', 'Interactive simulation', 'Simulación interactiva', '互动模拟', 'Simulation interactive', 'Interaktive Simulation', 'Simulazione interattiva', 'Simulazzjoni interattiva'],
    ['Configuradores de produtos', 'Configuradores de produtos', 'Product configurators', 'Configuradores de productos', '产品配置器', 'Configurateurs de produits', 'Produktkonfiguratoren', 'Configuratori di prodotti', 'Konfiguraturi tal-prodotti'],
    ['Visualização arquitetônica', 'Visualização arquitetónica', 'Architectural visualization', 'Visualización arquitectónica', '建筑可视化', 'Visualisation architecturale', 'Architekturvisualisierung', 'Visualizzazione architettonica', 'Viżwalizzazzjoni arkitettonika'],
    ['Experiências digitais personalizadas', 'Experiências digitais personalizadas', 'Custom digital experiences', 'Experiencias digitales personalizadas', '定制数字体验', 'Expériences numériques personnalisées', 'Individuelle digitale Erlebnisse', 'Esperienze digitali personalizzate', 'Esperjenzi diġitali personalizzati'],
    ['Curvas de geração e consumo', 'Curvas de geração e consumo', 'Generation and consumption curves', 'Curvas de generación y consumo', '发电与用电曲线', 'Courbes de production et de consommation', 'Erzeugungs- und Verbrauchskurven', 'Curve di generazione e consumo', 'Kurvi tal-ġenerazzjoni u l-konsum'],
    ['As curvas diárias usam 21 de março no horário local indicado. Os valores horários aparecem em intervalos de uma hora.', 'As curvas diárias usam 21 de março na hora local indicada. Os valores horários aparecem em intervalos de uma hora.', 'Daily curves use March 21 in the indicated local time. Hourly values appear at one-hour intervals.', 'Las curvas diarias usan el 21 de marzo en la hora local indicada. Los valores horarios aparecen en intervalos de una hora.', '每日曲线使用 3 月 21 日的指定当地时间。小时值以一小时为间隔显示。', 'Les courbes quotidiennes utilisent le 21 mars à l’heure locale indiquée. Les valeurs horaires apparaissent à intervalles d’une heure.', 'Die Tageskurven verwenden den 21. März in der angegebenen Ortszeit. Stundenwerte erscheinen in einstündigen Intervallen.', 'Le curve giornaliere usano il 21 marzo nell’ora locale indicata. I valori orari appaiono a intervalli di un’ora.', 'Il-kurvi ta’ kuljum jużaw il-21 ta’ Marzu fil-ħin lokali indikat. Il-valuri fis-siegħa jidhru f’intervalli ta’ siegħa.'],
    ['Geração e consumo mensal', 'Geração e consumo mensal', 'Monthly generation and consumption', 'Generación y consumo mensual', '月度发电与用电', 'Production et consommation mensuelles', 'Monatliche Erzeugung und Verbrauch', 'Generazione e consumo mensili', 'Ġenerazzjoni u konsum ta’ kull xahar'],
    ['Produção e demanda em 21 de março', 'Produção e procura em 21 de março', 'Production and demand on March 21', 'Producción y demanda el 21 de marzo', '3 月 21 日的发电与需求', 'Production et demande le 21 mars', 'Erzeugung und Bedarf am 21. März', 'Produzione e domanda il 21 marzo', 'Produzzjoni u domanda fil-21 ta’ Marzu'],
    ['Importação e exportação mensal', 'Importação e exportação mensal', 'Monthly imports and exports', 'Importación y exportación mensual', '月度输入与输出', 'Importations et exportations mensuelles', 'Monatlicher Netzbezug und Einspeisung', 'Importazione ed esportazione mensili', 'Importazzjoni u esportazzjoni ta’ kull xahar'],
    ['Energia da rede com e sem solar', 'Energia da rede com e sem solar', 'Grid energy with and without solar', 'Energía de la red con y sin solar', '有无太阳能时的电网用电', 'Énergie du réseau avec et sans solaire', 'Netzenergie mit und ohne Solarenergie', 'Energia di rete con e senza solare', 'Enerġija mill-grilja b’solari u mingħajrha'],
    ['Geração', 'Geração', 'Generation', 'Generación', '发电量', 'Production', 'Erzeugung', 'Generazione', 'Ġenerazzjoni'],
    ['Consumo', 'Consumo', 'Consumption', 'Consumo', '用电量', 'Consommation', 'Verbrauch', 'Consumo', 'Konsum'],
    ['Produção', 'Produção', 'Production', 'Producción', '产量', 'Production', 'Produktion', 'Produzione', 'Produzzjoni'],
    ['Demanda', 'Procura', 'Demand', 'Demanda', '需求', 'Demande', 'Bedarf', 'Domanda', 'Domanda'],
    ['Importação', 'Importação', 'Imports', 'Importación', '输入', 'Importations', 'Netzbezug', 'Importazioni', 'Importazzjoni'],
    ['Exportação', 'Exportação', 'Exports', 'Exportación', '输出', 'Exportations', 'Einspeisung', 'Esportazioni', 'Esportazzjoni'],
    ['Sem solar', 'Sem solar', 'Without solar', 'Sin solar', '无太阳能', 'Sans solaire', 'Ohne Solarenergie', 'Senza solare', 'Mingħajr solari'],
    ['Com solar', 'Com solar', 'With solar', 'Con solar', '使用太阳能', 'Avec solaire', 'Mit Solarenergie', 'Con solare', 'B’solari'],
    ['Ver dados de geração e consumo mensal', 'Ver dados de geração e consumo mensal', 'View monthly generation and consumption data', 'Ver datos de generación y consumo mensual', '查看月度发电与用电数据', 'Voir les données mensuelles de production et de consommation', 'Monatliche Erzeugungs- und Verbrauchsdaten anzeigen', 'Visualizza i dati mensili di generazione e consumo', 'Ara d-dejta tal-ġenerazzjoni u l-konsum ta’ kull xahar'],
    ['Ver dados de produção e demanda em 21 de março', 'Ver dados de produção e procura em 21 de março', 'View production and demand data on March 21', 'Ver datos de producción y demanda del 21 de marzo', '查看 3 月 21 日的发电与需求数据', 'Voir les données de production et de demande du 21 mars', 'Erzeugungs- und Bedarfsdaten vom 21. März anzeigen', 'Visualizza i dati di produzione e domanda del 21 marzo', 'Ara d-dejta tal-produzzjoni u d-domanda fil-21 ta’ Marzu'],
    ['Ver dados de importação e exportação mensal', 'Ver dados de importação e exportação mensal', 'View monthly import and export data', 'Ver datos de importación y exportación mensual', '查看月度输入与输出数据', 'Voir les données mensuelles d’importation et d’exportation', 'Monatliche Bezugs- und Einspeisedaten anzeigen', 'Visualizza i dati mensili di importazione ed esportazione', 'Ara d-dejta tal-importazzjoni u l-esportazzjoni ta’ kull xahar'],
    ['Ver dados de energia da rede com e sem solar', 'Ver dados de energia da rede com e sem solar', 'View grid energy data with and without solar', 'Ver datos de energía de la red con y sin solar', '查看有无太阳能时的电网数据', 'Voir les données du réseau avec et sans solaire', 'Netzenergiedaten mit und ohne Solarenergie anzeigen', 'Visualizza i dati di rete con e senza solare', 'Ara d-dejta tal-enerġija mill-grilja b’solari u mingħajrha'],
    ['Período', 'Período', 'Period', 'Periodo', '期间', 'Période', 'Zeitraum', 'Periodo', 'Perjodu'],
    ['Carga útil', 'Carga útil', 'Usable charge', 'Carga útil', '可用电量', 'Charge utile', 'Nutzladung', 'Carica utile', 'Tagħbija utli'],
    ['Da energia dos módulos à geração líquida', 'Da energia dos módulos à geração líquida', 'From module energy to net generation', 'De la energía de los módulos a la generación neta', '从组件能量到净发电量', 'De l’énergie des modules à la production nette', 'Von Modulenergie zur Nettoerzeugung', 'Dall’energia dei moduli alla generazione netta', 'Mill-enerġija tal-pannelli għall-ġenerazzjoni netta'],
    ['Energia de referência CC após temperatura e incidência. Os descontos percentuais são aplicados em sequência.', 'Energia de referência CC após temperatura e incidência. Os descontos percentuais são aplicados em sequência.', 'DC reference energy after temperature and irradiance. Percentage losses are applied sequentially.', 'Energía de referencia CC tras temperatura e irradiación. Las pérdidas porcentuales se aplican en secuencia.', '考虑温度和辐照后的直流参考能量。百分比损耗按顺序应用。', 'Énergie de référence CC après température et irradiation. Les pertes en pourcentage sont appliquées successivement.', 'DC-Referenzenergie nach Temperatur und Einstrahlung. Prozentuale Verluste werden nacheinander angewendet.', 'Energia di riferimento CC dopo temperatura e irraggiamento. Le perdite percentuali sono applicate in sequenza.', 'Enerġija ta’ referenza DC wara t-temperatura u l-irradjazzjoni. It-telf perċentwali jiġi applikat f’sekwenza.'],
    ['Energia de referência CC', 'Energia de referência CC', 'DC reference energy', 'Energía de referencia CC', '直流参考能量', 'Énergie de référence CC', 'DC-Referenzenergie', 'Energia di riferimento CC', 'Enerġija ta’ referenza DC'],
    ['Geração líquida CA', 'Geração líquida CA', 'Net AC generation', 'Generación neta CA', '交流净发电量', 'Production nette CA', 'Netto-AC-Erzeugung', 'Generazione netta CA', 'Ġenerazzjoni netta AC'],
    ['Sombreamento direto', 'Sombreamento direto', 'Direct shading', 'Sombreado directo', '直接阴影', 'Ombrage direct', 'Direkte Verschattung', 'Ombreggiamento diretto', 'Dell dirett'],
    ['Sujeira', 'Sujidade', 'Soiling', 'Suciedad', '积尘', 'Salissure', 'Verschmutzung', 'Sporco', 'Ħmieġ'],
    ['Cabos CC e CA', 'Cabos CC e CA', 'DC and AC cables', 'Cables CC y CA', '直流和交流电缆', 'Câbles CC et CA', 'DC- und AC-Kabel', 'Cavi CC e CA', 'Kejbils DC u AC'],
    ['Descasamento', 'Desfasamento', 'Mismatch', 'Desajuste', '失配', 'Désadaptation', 'Mismatch', 'Disadattamento', 'Nuqqas ta’ tqabbil'],
    ['Indisponibilidade', 'Indisponibilidade', 'Downtime', 'Indisponibilidad', '不可用', 'Indisponibilité', 'Ausfallzeit', 'Indisponibilità', 'Perjodi mhux disponibbli'],
    ['Degradação acumulada', 'Degradação acumulada', 'Accumulated degradation', 'Degradación acumulada', '累计衰减', 'Dégradation cumulée', 'Kumulierte Degradation', 'Degrado cumulato', 'Degradazzjoni akkumulata'],
    ['Conversão do inversor', 'Conversão do inversor', 'Inverter conversion', 'Conversión del inversor', '逆变器转换', 'Conversion de l’onduleur', 'Wechselrichterumwandlung', 'Conversione dell’inverter', 'Konverżjoni tal-invertitur'],
    ['Limitação AC', 'Limitação AC', 'AC clipping', 'Limitación CA', '交流限幅', 'Limitation CA', 'AC-Begrenzung', 'Limitazione AC', 'Limitazzjoni AC'],
    ['As sombras representam perda estimada de irradiância direta. Strings, diodos de bypass e descasamento induzido por sombra exigem modelagem elétrica adicional.', 'As sombras representam perda estimada de irradiância direta. Strings, díodos de bypass e desfasamento induzido por sombra exigem modelação elétrica adicional.', 'Shadows represent estimated direct irradiance loss. Strings, bypass diodes, and shade-induced mismatch require additional electrical modeling.', 'Las sombras representan una pérdida estimada de irradiación directa. Strings, diodos bypass y desajustes por sombra requieren modelado eléctrico adicional.', '阴影表示估算的直接辐照损失。组串、旁路二极管和阴影引起的失配需要额外的电气建模。', 'Les ombres représentent une perte estimée d’irradiation directe. Les strings, diodes bypass et désadaptations dues aux ombres nécessitent une modélisation électrique supplémentaire.', 'Schatten stehen für geschätzte direkte Einstrahlungsverluste. Strings, Bypass-Dioden und schattenbedingtes Mismatch erfordern zusätzliche elektrische Modellierung.', 'Le ombre rappresentano una perdita stimata di irraggiamento diretto. Stringhe, diodi bypass e disadattamento da ombra richiedono ulteriore modellazione elettrica.', 'Id-dell jirrappreżenta telf stmat tal-irradjazzjoni diretta. Strings, dijodi bypass u nuqqas ta’ tqabbil ikkawżat mid-dell jeħtieġu mudellar elettriku addizzjonali.'],
    ['Salvar projeto', 'Guardar projeto', 'Save project', 'Guardar proyecto', '保存项目', 'Enregistrer le projet', 'Projekt speichern', 'Salva progetto', 'Issejvja l-proġett'],
    ['Exportar JSON', 'Exportar JSON', 'Export JSON', 'Exportar JSON', '导出 JSON', 'Exporter JSON', 'JSON exportieren', 'Esporta JSON', 'Esporta JSON'],
    ['Importar JSON', 'Importar JSON', 'Import JSON', 'Importar JSON', '导入 JSON', 'Importer JSON', 'JSON importieren', 'Importa JSON', 'Importa JSON'],
    ['Copiar link do cenário', 'Copiar ligação do cenário', 'Copy scenario link', 'Copiar enlace del escenario', '复制场景链接', 'Copier le lien du scénario', 'Szenario-Link kopieren', 'Copia link dello scenario', 'Ikkopja l-link tax-xenarju'],
    ['Conversar com a WebDim3D sobre configuradores, simuladores e experiências web 3D para seu negócio.', 'Fale com a WebDim3D sobre configuradores, simuladores e experiências web 3D para o seu negócio.', 'Talk to WebDim3D about configurators, simulators, and 3D web experiences for your business.', 'Habla con WebDim3D sobre configuradores, simuladores y experiencias web 3D para tu negocio.', '与 WebDim3D 讨论适合您业务的配置器、模拟器和 3D 网页体验。', 'Échangez avec WebDim3D sur des configurateurs, simulateurs et expériences web 3D pour votre activité.', 'Sprechen Sie mit WebDim3D über Konfiguratoren, Simulatoren und 3D-Web-Erlebnisse für Ihr Unternehmen.', 'Parla con WebDim3D di configuratori, simulatori ed esperienze web 3D per la tua attività.', 'Kellem ma’ WebDim3D dwar konfiguraturi, simulaturi u esperjenzi web 3D għan-negozju tiegħek.'],
    ['Solicitar proposta', 'Solicitar proposta', 'Request a proposal', 'Solicitar propuesta', '申请方案', 'Demander une proposition', 'Angebot anfordern', 'Richiedi una proposta', 'Itlob proposta'],
    ['Prévia do orçamento', 'Pré-visualização do orçamento', 'Estimate preview', 'Vista previa del presupuesto', '报价预览', 'Aperçu du devis', 'Angebotsvorschau', 'Anteprima del preventivo', 'Previżjoni tal-istima'],
    ['Canal comercial em configuração.', 'Canal comercial em configuração.', 'Commercial channel being configured.', 'Canal comercial en configuración.', '商业渠道正在配置中。', 'Canal commercial en cours de configuration.', 'Vertriebskanal wird eingerichtet.', 'Canale commerciale in configurazione.', 'Il-kanal kummerċjali qed jiġi kkonfigurat.'],
    ['Os resultados são estimativas preliminares e não substituem um projeto fotovoltaico, análise estrutural, avaliação elétrica ou orçamento profissional.', 'Os resultados são estimativas preliminares e não substituem um projeto fotovoltaico, análise estrutural, avaliação elétrica ou orçamento profissional.', 'Results are preliminary estimates and do not replace a photovoltaic design, structural analysis, electrical assessment, or professional quote.', 'Los resultados son estimaciones preliminares y no sustituyen un proyecto fotovoltaico, análisis estructural, evaluación eléctrica o presupuesto profesional.', '结果为初步估算，不能替代光伏设计、结构分析、电气评估或专业报价。', 'Les résultats sont des estimations préliminaires et ne remplacent pas une étude photovoltaïque, une analyse structurelle, une évaluation électrique ou un devis professionnel.', 'Die Ergebnisse sind vorläufige Schätzungen und ersetzen keine Photovoltaikplanung, statische Analyse, elektrische Prüfung oder ein professionelles Angebot.', 'I risultati sono stime preliminari e non sostituiscono un progetto fotovoltaico, un’analisi strutturale, una valutazione elettrica o un preventivo professionale.', 'Ir-riżultati huma stimi preliminari u ma jissostitwux disinn fotovoltajku, analiżi strutturali, valutazzjoni elettrika jew kwotazzjoni professjonali.'],
    ['Clima e período', 'Clima e período', 'Climate and period', 'Clima y período', '气候与周期', 'Climat et période', 'Klima und Zeitraum', 'Clima e periodo', 'Klima u perjodu'],
    ['Ano sintético de 8.760 horas · calendário de referência 2023 em UTC.', 'Ano sintético de 8.760 horas · calendário de referência 2023 em UTC.', 'Synthetic year of 8,760 hours · 2023 reference calendar in UTC.', 'Año sintético de 8.760 horas · calendario de referencia 2023 en UTC.', '8760 小时合成年度 · UTC 的 2023 年参考日历。', 'Année synthétique de 8 760 heures · calendrier de référence 2023 en UTC.', 'Synthetisches Jahr mit 8.760 Stunden · Referenzkalender 2023 in UTC.', 'Anno sintetico di 8.760 ore · calendario di riferimento 2023 in UTC.', 'Sena sintetika ta’ 8,760 siegħa · kalendarju ta’ referenza 2023 f’UTC.'],
    ['Consumo', 'Consumo', 'Consumption', 'Consumo', '用电量', 'Consommation', 'Verbrauch', 'Consumo', 'Konsum'],
    ['Perdas', 'Perdas', 'Losses', 'Pérdidas', '损耗', 'Pertes', 'Verluste', 'Perdite', 'Telf'],
    ['Sombreamento', 'Sombreamento', 'Shading', 'Sombreado', '阴影', 'Ombrage', 'Verschattung', 'Ombreggiamento', 'Dell'],
    ['Maquete', 'Maquete', 'Model', 'Maqueta', '模型', 'Maquette', 'Modell', 'Modello', 'Mudell'],
    ['Premissas financeiras', 'Premissas financeiras', 'Financial assumptions', 'Premisas financieras', '财务前提', 'Hypothèses financières', 'Finanzielle Annahmen', 'Ipotesi finanziarie', 'Premessi finanzjarji'],
    ['Cálculo', 'Cálculo', 'Calculation', 'Cálculo', '计算', 'Calcul', 'Berechnung', 'Calcolo', 'Kalkolu'],
    ['Irradiação é energia solar por área. kWp DC mede a potência nominal dos módulos e kW AC, a capacidade do inversor. Geração, autoconsumo, importação e exportação são energias em kWh. Economia e retorno dependem das premissas financeiras.', 'A irradiação é energia solar por área. kWp DC mede a potência nominal dos módulos e kW AC, a capacidade do inversor. Geração, autoconsumo, importação e exportação são energias em kWh. A poupança e o retorno dependem das premissas financeiras.', 'Irradiance is solar energy per area. DC kWp measures nominal module power and AC kW measures inverter capacity. Generation, self-consumption, imports, and exports are measured in kWh. Savings and payback depend on the financial assumptions.', 'La irradiación es energía solar por área. Los kWp CC miden la potencia nominal de los módulos y los kW CA, la capacidad del inversor. La generación, el autoconsumo, las importaciones y las exportaciones se miden en kWh. El ahorro y el retorno dependen de las premisas financieras.', '辐照度是单位面积的太阳能。直流 kWp 表示组件额定功率，交流 kW 表示逆变器容量。发电量、自发自用、电网输入和输出均以 kWh 计。节省和回收期取决于财务前提。', 'L’irradiation est l’énergie solaire par surface. Le kWp CC mesure la puissance nominale des modules et le kW CA la capacité de l’onduleur. La production, l’autoconsommation, les importations et exportations sont mesurées en kWh. Les économies et le retour dépendent des hypothèses financières.', 'Einstrahlung ist Solarenergie pro Fläche. DC-kWp misst die Nennleistung der Module, AC-kW die Wechselrichterleistung. Erzeugung, Eigenverbrauch, Netzbezug und Einspeisung werden in kWh gemessen. Einsparung und Amortisation hängen von den finanziellen Annahmen ab.', 'L’irraggiamento è energia solare per area. I kWp CC misurano la potenza nominale dei moduli e i kW CA la capacità dell’inverter. Generazione, autoconsumo, importazioni ed esportazioni sono misurate in kWh. Risparmio e ritorno dipendono dalle ipotesi finanziarie.', 'L-irradjazzjoni hija enerġija solari għal kull żona. kWp DC ikejjel il-qawwa nominali tal-pannelli u kW AC il-kapaċità tal-invertitur. Il-ġenerazzjoni, l-awtokonsum, l-importazzjoni u l-esportazzjoni jitkejlu f’kWh. L-iffrankar u r-ritorn jiddependu fuq il-premessi finanzjarji.'],
    ['A regulação da geração distribuída define condições para conexão e compensação. O simulador trabalha com as tarifas e o valor de excedente informados no cenário.', 'A regulamentação da geração distribuída define condições para ligação e compensação. O simulador trabalha com as tarifas e o valor de excedente indicados no cenário.', 'Distributed generation regulation defines connection and compensation conditions. The simulator uses the tariffs and surplus value entered in the scenario.', 'La regulación de la generación distribuida define las condiciones de conexión y compensación. El simulador utiliza las tarifas y el valor del excedente indicados en el escenario.', '分布式发电法规规定并网和补偿条件。模拟器使用场景中输入的费率和余电价值。', 'La réglementation de la production distribuée définit les conditions de raccordement et de compensation. Le simulateur utilise les tarifs et la valeur du surplus indiqués dans le scénario.', 'Die Regelung der dezentralen Erzeugung legt Bedingungen für Anschluss und Vergütung fest. Der Simulator verwendet die im Szenario eingegebenen Tarife und Überschusswerte.', 'La normativa della generazione distribuita definisce le condizioni di connessione e compensazione. Il simulatore usa le tariffe e il valore dell’eccedenza indicati nello scenario.', 'Ir-regolamentazzjoni tal-ġenerazzjoni distribwita tiddefinixxi l-kundizzjonijiet għall-konnessjoni u l-kumpens. Is-simulatur juża t-tariffi u l-valur tal-eċċess imdaħħla fix-xenarju.'],
    ['Geração distribuída na ANEEL', 'Geração distribuída na ANEEL', 'Distributed generation at ANEEL', 'Generación distribuida en ANEEL', 'ANEEL 分布式发电', 'Production distribuée auprès de l’ANEEL', 'Dezentrale Erzeugung bei ANEEL', 'Generazione distribuita presso ANEEL', 'Ġenerazzjoni distribwita fl-ANEEL'],
    ['Posso usar meu consumo real?', 'Posso usar o meu consumo real?', 'Can I use my actual consumption?', '¿Puedo usar mi consumo real?', '可以使用实际用电量吗？', 'Puis-je utiliser ma consommation réelle ?', 'Kann ich meinen tatsächlichen Verbrauch verwenden?', 'Posso usare il mio consumo reale?', 'Nista’ nuża l-konsum reali tiegħi?'],
    ['Informe o total mensal. Nos empreendimentos comerciais, também é possível importar séries mensais ou horárias e usar um perfil semanal.', 'Indique o total mensal. Nos empreendimentos comerciais, também é possível importar séries mensais ou horárias e usar um perfil semanal.', 'Enter the monthly total. For commercial properties, you can also import monthly or hourly series and use a weekly profile.', 'Indica el total mensual. En proyectos comerciales también puedes importar series mensuales u horarias y usar un perfil semanal.', '输入月度总量。对于商业项目，还可以导入月度或小时序列并使用每周曲线。', 'Saisissez le total mensuel. Pour les projets commerciaux, vous pouvez aussi importer des séries mensuelles ou horaires et utiliser un profil hebdomadaire.', 'Geben Sie den Monatsgesamtwert ein. Bei Gewerbeobjekten können Sie auch Monats- oder Stundenreihen importieren und ein Wochenprofil verwenden.', 'Inserisci il totale mensile. Per i progetti commerciali puoi anche importare serie mensili o orarie e usare un profilo settimanale.', 'Daħħal it-total ta’ kull xahar. Għal proġetti kummerċjali tista’ wkoll timporta serje ta’ kull xahar jew fis-siegħa u tuża profil ta’ kull ġimgħa.'],
    ['O mapa solar dá a geração dos painéis?', 'O mapa solar mostra a geração dos painéis?', 'Does the solar map show panel generation?', '¿El mapa solar muestra la generación de los paneles?', '太阳能地图显示面板发电量吗？', 'La carte solaire indique-t-elle la production des panneaux ?', 'Zeigt die Solarkarte die Modulerzeugung?', 'La mappa solare mostra la generazione dei pannelli?', 'Il-mappa solari turi l-ġenerazzjoni tal-pannelli?'],
    ['O mapa indica a irradiação por área. A geração em kWh depende dos equipamentos, das perdas e dos módulos instalados.', 'O mapa indica a irradiação por área. A geração em kWh depende dos equipamentos, das perdas e dos módulos instalados.', 'The map shows irradiance by area. Generation in kWh depends on the equipment, losses, and installed panels.', 'El mapa muestra la irradiación por área. La generación en kWh depende de los equipos, las pérdidas y los paneles instalados.', '地图显示各区域辐照度。kWh 发电量取决于设备、损耗和已安装的面板。', 'La carte indique l’irradiation par zone. La production en kWh dépend des équipements, des pertes et des panneaux installés.', 'Die Karte zeigt die Einstrahlung je Fläche. Die Erzeugung in kWh hängt von Ausrüstung, Verlusten und installierten Modulen ab.', 'La mappa mostra l’irraggiamento per area. La generazione in kWh dipende dalle apparecchiature, dalle perdite e dai pannelli installati.', 'Il-mappa turi l-irradjazzjoni skont iż-żona. Il-ġenerazzjoni f’kWh tiddependi mit-tagħmir, it-telf u l-pannelli installati.'],
    ['Uma imagem da maquete substitui a cena 3D. Os cálculos, os projetos locais e a exportação em PDF continuam disponíveis.', 'Uma imagem da maquete substitui a cena 3D. Os cálculos, os projetos locais e a exportação em PDF continuam disponíveis.', 'A model image replaces the 3D scene. Calculations, local projects, and PDF export remain available.', 'Una imagen de la maqueta sustituye la escena 3D. Los cálculos, proyectos locales y exportación a PDF siguen disponibles.', '模型图片会替代 3D 场景。计算、本地项目和 PDF 导出仍然可用。', 'Une image de la maquette remplace la scène 3D. Les calculs, projets locaux et export PDF restent disponibles.', 'Ein Modellbild ersetzt die 3D-Szene. Berechnungen, lokale Projekte und PDF-Export bleiben verfügbar.', 'Un’immagine del modello sostituisce la scena 3D. Calcoli, progetti locali ed esportazione PDF restano disponibili.', 'Immaġni tal-mudell tissostitwixxi x-xena 3D. Il-kalkoli, il-proġetti lokali u l-esportazzjoni PDF jibqgħu disponibbli.'],
    ['O link compartilhado leva meus arquivos?', 'A ligação partilhada leva os meus ficheiros?', 'Does the shared link include my files?', '¿El enlace compartido incluye mis archivos?', '共享链接会包含我的文件吗？', 'Le lien partagé contient-il mes fichiers ?', 'Enthält der geteilte Link meine Dateien?', 'Il link condiviso include i miei file?', 'Il-link maqsum jieħu l-fajls tiegħi?'],
    ['O endereço contém a configuração e as referências a séries, sem os arquivos completos. Use o pacote JSON para transferir as séries necessárias ao cálculo.', 'O endereço contém a configuração e as referências a séries, sem os ficheiros completos. Use o pacote JSON para transferir as séries necessárias ao cálculo.', 'The address contains the configuration and series references, not the complete files. Use the JSON package to transfer the series needed for calculation.', 'La dirección contiene la configuración y referencias a series, no los archivos completos. Usa el paquete JSON para transferir las series necesarias para el cálculo.', '地址包含配置和序列引用，不包含完整文件。使用 JSON 包传输计算所需的序列。', 'L’adresse contient la configuration et les références aux séries, sans les fichiers complets. Utilisez le paquet JSON pour transférer les séries nécessaires au calcul.', 'Die Adresse enthält die Konfiguration und Reihenreferenzen, nicht die vollständigen Dateien. Verwenden Sie das JSON-Paket, um die benötigten Reihen zu übertragen.', 'L’indirizzo contiene la configurazione e i riferimenti alle serie, non i file completi. Usa il pacchetto JSON per trasferire le serie necessarie al calcolo.', 'L-indirizz fih il-konfigurazzjoni u r-referenzi tas-serje, mhux il-fajls kompluti. Uża l-pakkett JSON biex tittrasferixxi s-serje meħtieġa għall-kalkolu.']
  ]);

  const terms = {
    'pt-PT': { 'módulos': 'módulos', 'painéis': 'painéis', 'mês': 'mês', 'ano': 'ano', 'agora': 'agora', 'Local da simulação': 'Local da simulação' },
    en: { 'módulos': 'panels', 'painéis': 'panels', 'mês': 'month', 'ano': 'year', 'agora': 'now', 'sem energia solar': 'without solar', 'com energia solar': 'with solar' },
    es: { 'módulos': 'paneles', 'painéis': 'paneles', 'mês': 'mes', 'ano': 'año', 'agora': 'ahora' },
    'zh-CN': { 'módulos': '块面板', 'painéis': '面板', 'mês': '月', 'ano': '年', 'agora': '现在' },
    fr: { 'módulos': 'panneaux', 'painéis': 'panneaux', 'mês': 'mois', 'ano': 'an', 'agora': 'maintenant' },
    de: { 'módulos': 'Module', 'painéis': 'Module', 'mês': 'Monat', 'ano': 'Jahr', 'agora': 'jetzt' },
    it: { 'módulos': 'pannelli', 'painéis': 'pannelli', 'mês': 'mese', 'ano': 'anno', 'agora': 'ora' },
    mt: { 'módulos': 'pannelli', 'painéis': 'pannelli', 'mês': 'xahar', 'ano': 'sena', 'agora': 'issa' }
  };

  const originalText = new WeakMap();
  const expectedText = new WeakMap();
  const originalAttrs = new WeakMap();
  const expectedAttrs = new WeakMap();
  let locale = 'pt-BR';
  let applying = false;

  function normalize(value) {
    const raw = String(value || '').replace('_', '-').toLowerCase();
    if (raw.startsWith('pt-pt')) return 'pt-PT';
    if (raw.startsWith('pt')) return 'pt-BR';
    if (raw.startsWith('zh')) return 'zh-CN';
    const short = raw.split('-')[0];
    return LOCALES.find(item => item.toLowerCase() === raw || item.split('-')[0].toLowerCase() === short) || null;
  }

  function detect() {
    try {
      const saved = normalize(localStorage.getItem(KEY));
      if (saved) return saved;
    } catch {}
    return normalize(navigator.language) || 'pt-BR';
  }

  function translated(source) {
    const clean = String(source || '').replace(/\s+/g, ' ').trim();
    if (!clean || locale === 'pt-BR') return clean;
    if (rows[clean]?.[locale]) return rows[clean][locale];
    let result = clean;
    const replacements = Object.entries(rows)
      .filter(([key]) => key.length > 3 && result.includes(key))
      .sort((a, b) => b[0].length - a[0].length);
    for (const [key, values] of replacements) result = result.split(key).join(values[locale] || key);
    for (const [key, value] of Object.entries(terms[locale] || {}).sort((a, b) => b[0].length - a[0].length)) result = result.split(key).join(value);
    return result;
  }

  function preserve(source, value) {
    const leading = String(source).match(/^\s*/)?.[0] || '';
    const trailing = String(source).match(/\s*$/)?.[0] || '';
    return leading + value + trailing;
  }

  function translateText(node) {
    if (!node?.nodeValue || node.parentElement?.closest('script,style,noscript,[data-portfolio-language],.mww-portfolio-language')) return;
    const current = node.nodeValue;
    if (expectedText.get(node) === current) {
      expectedText.delete(node);
      return;
    }
    const source = originalText.has(node) ? originalText.get(node) : current;
    originalText.set(node, source);
    const next = preserve(source, translated(source));
    if (next !== current) {
      expectedText.set(node, next);
      node.nodeValue = next;
    }
  }

  function translateAttr(element, attr) {
    if (!element.hasAttribute(attr) || element.matches('[data-portfolio-language],.mww-portfolio-language')) return;
    const current = element.getAttribute(attr) || '';
    const expected = expectedAttrs.get(element)?.[attr];
    if (expected === current) {
      const map = expectedAttrs.get(element); delete map[attr];
      return;
    }
    let sources = originalAttrs.get(element);
    if (!sources) { sources = {}; originalAttrs.set(element, sources); }
    if (!(attr in sources)) sources[attr] = current;
    const next = translated(sources[attr]);
    if (next !== current) {
      const map = expectedAttrs.get(element) || {}; map[attr] = next; expectedAttrs.set(element, map);
      element.setAttribute(attr, next);
    }
  }

  function walk(root = document.body) {
    if (!root || applying) return;
    applying = true;
    try {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      if (root.nodeType === Node.TEXT_NODE) translateText(root);
      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeType === Node.TEXT_NODE) translateText(node);
        else ['aria-label', 'aria-description', 'placeholder', 'title', 'alt'].forEach(attr => translateAttr(node, attr));
      }
    } finally { applying = false; }
  }

  function updateSelector() {
    document.querySelectorAll('[data-mww-language], #brasa-language, #language-selector, #mww-language-select, .language-picker select, .language-switcher select').forEach(select => {
      if (select.value !== locale) select.value = locale;
    });
  }

  function apply(next, persist = true) {
    const normalized = normalize(next);
    if (!normalized) return;
    locale = normalized;
    document.documentElement.lang = locale;
    if (persist) try { localStorage.setItem(KEY, locale); } catch {}
    updateSelector();
    walk();
    document.dispatchEvent(new CustomEvent('helios:language-changed', { detail: { locale } }));
  }

  function createSelectorIfNeeded() {
    if (document.querySelector('[data-mww-language], #brasa-language, #language-selector, #mww-language-select, .language-picker select, .language-switcher select')) return;
    const wrapper = document.createElement('label');
    wrapper.className = 'mww-portfolio-language';
    wrapper.setAttribute('aria-label', 'Language / Idioma');
    const icon = document.createElement('span');
    icon.className = 'mww-portfolio-language-icon';
    icon.textContent = '◎';
    icon.setAttribute('aria-hidden', 'true');
    const select = document.createElement('select');
    select.setAttribute('data-mww-language', '');
    select.setAttribute('aria-label', 'Language / Idioma');
    for (const item of LOCALES) select.add(new Option(LANGUAGE_NAMES[item], item));
    select.addEventListener('change', event => apply(event.currentTarget.value));
    wrapper.append(icon, select);
    document.body.append(wrapper);
  }

  function init() {
    locale = detect();
    createSelectorIfNeeded();
    apply(locale, false);
    const observer = new MutationObserver(mutations => {
      if (applying) return;
      for (const mutation of mutations) {
        if (mutation.type === 'characterData') translateText(mutation.target);
        if (mutation.type === 'attributes') translateAttr(mutation.target, mutation.attributeName);
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE) translateText(node);
          else if (node.nodeType === Node.ELEMENT_NODE) walk(node);
        });
      }
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'aria-description', 'placeholder', 'title', 'alt'] });
    window.addEventListener('message', event => {
      if (event.data?.type === 'mww:set-language') apply(event.data.locale);
    });
    window.addEventListener('storage', event => {
      if (event.key === KEY && event.newValue) apply(event.newValue, false);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
