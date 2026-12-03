/* =========================================================
   Fornalle | Traduções do site (inglês e espanhol)
   ---------------------------------------------------------
   Como funciona:
   - A chave é o próprio texto em português, do jeito que está no HTML.
     Assim o HTML continua legível e o português não precisa de dicionário.
   - Cada linha da lista é [português, inglês, espanhol].
   - Textos que seguem um padrão (meses do calendário, validade, "Ampliar foto: ...")
     são traduzidos por REGRAS, para não repetir dezenas de linhas quase iguais.
   - Nomes próprios (São Paulo, Fornalle, Penne...) ficam de fora: sem tradução,
     o texto original é mantido.
   ========================================================= */
(function () {
  const LISTA = [
    // ---------- Topo e menu ----------
    ['Pular para o conteúdo', 'Skip to content', 'Saltar al contenido'],
    ['Pães, biscoitos e massas', 'Bread, biscuits and pasta', 'Panes, galletas y pastas'],
    ['Produtos', 'Products', 'Productos'],
    ['Marca própria', 'Private label', 'Marca propia'],
    ['Como produzimos', 'How we make it', 'Cómo producimos'],
    ['Simulador', 'Order simulator', 'Simulador'],
    ['Para quem', 'Who we serve', 'Para quién'],
    ['Pedir orçamento', 'Request a quote', 'Pedir cotización'],
    ['Fornalle, voltar ao início', 'Fornalle, back to top', 'Fornalle, volver al inicio'],
    ['Menu principal', 'Main menu', 'Menú principal'],
    ['Idioma do site', 'Site language', 'Idioma del sitio'],

    // ---------- Abertura ----------
    ['Do grão', 'From grain', 'Del grano'],
    ['à gôndola,', 'to shelf,', 'a la góndola,'],
    ['sem atalhos.', 'no shortcuts.', 'sin atajos.'],
    ['Fabricamos pães, biscoitos e massas secas para redes de supermercado, atacadistas, food service e distribuidores na América Latina. Com a nossa marca ou com a sua.',
     'We make bread, biscuits and dry pasta for supermarket chains, wholesalers, food service and distributors across Latin America. Under our brand or yours.',
     'Fabricamos panes, galletas y pastas secas para cadenas de supermercados, mayoristas, food service y distribuidores en América Latina. Con nuestra marca o con la suya.'],
    ['Ver produtos', 'See products', 'Ver productos'],
    ['Cada lote testado • no nosso laboratório •', 'Every batch tested • in our own lab •', 'Cada lote probado • en nuestro laboratorio •'],
    ['Cada lote testado no nosso laboratório antes de sair da fábrica.', 'Every batch is tested in our own lab before it leaves the factory.', 'Cada lote se prueba en nuestro laboratorio antes de salir de la fábrica.'],
    ['Farinha caindo sobre croissants recém-saídos do forno, em fundo escuro', 'Flour falling over freshly baked croissants on a dark background', 'Harina cayendo sobre croissants recién horneados, en fondo oscuro'],

    // ---------- Produtos ----------
    ['Três linhas para abastecer a sua gôndola', 'Three lines to stock your shelves', 'Tres líneas para abastecer su góndola'],
    ['Itens de alto giro, com embalagem pensada para o ponto de venda e para o transporte.', 'Fast-moving items, with packaging designed for the store and for transport.', 'Productos de alta rotación, con empaque pensado para el punto de venta y el transporte.'],
    ['Panificados', 'Bakery', 'Panificados'],
    ['Macios por mais tempo na prateleira.', 'Soft for longer on the shelf.', 'Suaves por más tiempo en el estante.'],
    ['Pão de forma tradicional', 'White sandwich bread', 'Pan de molde tradicional'],
    ['Pão de forma integral', 'Whole wheat sandwich bread', 'Pan de molde integral'],
    ['Bisnaguinha', 'Mini soft rolls', 'Pancitos dulces'],
    ['Pão de hambúrguer', 'Burger buns', 'Pan de hamburguesa'],
    ['Pão de cachorro-quente', 'Hot dog buns', 'Pan de pancho'],
    ['Biscoitos', 'Biscuits', 'Galletas'],
    ['Crocantes do primeiro ao último do pacote.', 'Crunchy from the first to the last in the pack.', 'Crocantes de la primera a la última del paquete.'],
    ['Cream cracker', 'Cream crackers', 'Galletas cream cracker'],
    ['Água e sal', 'Water crackers', 'Galletas de agua'],
    ['Amanteigados', 'Butter cookies', 'Galletas de manteca'],
    ['Recheados', 'Sandwich cookies', 'Galletas rellenas'],
    ['Massas secas', 'Dry pasta', 'Pastas secas'],
    ['Ponto certo de cozimento, em formatos de uso diário.', 'Cooks just right, in everyday shapes.', 'Punto justo de cocción, en formatos de uso diario.'],
    ['Espaguete', 'Spaghetti', 'Espagueti'],
    ['Parafuso', 'Fusilli', 'Tirabuzón'],
    ['Massa para lasanha', 'Lasagna sheets', 'Pasta para lasaña'],
    ['Pão de forma fatiado sobre uma tábua de madeira', 'Sliced sandwich bread on a wooden board', 'Pan de molde rebanado sobre una tabla de madera'],
    ['Biscoitos com gotas de chocolate em uma cesta forrada com papel', 'Chocolate chip cookies in a paper-lined basket', 'Galletas con chispas de chocolate en una cesta forrada con papel'],
    ['Espaguete seco em um pote de vidro, ao lado de ninhos de massa', 'Dry spaghetti in a glass jar next to pasta nests', 'Espagueti seco en un frasco de vidrio, junto a nidos de pasta'],

    // ---------- Catálogo ----------
    ['Catálogo e fichas técnicas', 'Catalog and spec sheets', 'Catálogo y fichas técnicas'],
    ['Filtre os itens pelo seu canal de venda e baixe a ficha técnica de cada um.', 'Filter the items by your sales channel and download each spec sheet.', 'Filtre los productos por su canal de venta y descargue la ficha técnica de cada uno.'],
    ['Filtros do catálogo', 'Catalog filters', 'Filtros del catálogo'],
    ['Canal', 'Channel', 'Canal'],
    ['Todos', 'All', 'Todos'],
    ['Varejo', 'Retail', 'Minorista'],
    ['Atacado', 'Wholesale', 'Mayorista'],
    ['Exportação', 'Export', 'Exportación'],
    ['Embalagem', 'Packaging', 'Empaque'],
    ['Todas', 'All', 'Todas'],
    ['Pacote para varejo', 'Retail pack', 'Paquete minorista'],
    ['Embalagem food service', 'Food service pack', 'Empaque food service'],
    ['Validade', 'Shelf life', 'Vida útil'],
    ['Até 15 dias', 'Up to 15 days', 'Hasta 15 días'],
    ['Até 12 meses', 'Up to 12 months', 'Hasta 12 meses'],
    ['Mais de 12 meses', 'Over 12 months', 'Más de 12 meses'],
    ['1 item', '1 item', '1 producto'],
    ['{n} itens', '{n} items', '{n} productos'],
    ['Limpar filtros', 'Clear filters', 'Limpiar filtros'],
    ['Ficha técnica (PDF)', 'Spec sheet (PDF)', 'Ficha técnica (PDF)'],
    ['Pacote 6 un. (300 g) | Caixa food service 48 un.', 'Pack of 6 (300 g) | Food service box of 48', 'Paquete de 6 u. (300 g) | Caja food service de 48 u.'],
    ['400 g (multipack 4 x 100 g)', '400 g (multipack 4 x 100 g)', '400 g (multipack 4 x 100 g)'],
    ['500 g | Fardo food service 5 kg', '500 g | Food service bale 5 kg', '500 g | Fardo food service 5 kg'],
    ['Nenhum item combina com esses filtros. Escolha outro canal ou outra validade.', 'No item matches these filters. Choose another channel or shelf life.', 'Ningún producto coincide con estos filtros. Elija otro canal u otra vida útil.'],
    ['Fichas técnicas fictícias, criadas para este portfólio.', 'Fictitious spec sheets, created for this portfolio.', 'Fichas técnicas ficticias, creadas para este portafolio.'],

    // ---------- Marca própria ----------
    ['Com a nossa marca ou com a sua', 'Under our brand or yours', 'Con nuestra marca o con la suya'],
    ['Duas formas de trabalhar com a Fornalle. Você escolhe a que faz mais sentido para o seu negócio.', 'Two ways to work with Fornalle. Pick the one that fits your business.', 'Dos formas de trabajar con Fornalle. Usted elige la que tenga más sentido para su negocio.'],
    ['Marca Fornalle', 'Fornalle brand', 'Marca Fornalle'],
    ['Produtos prontos, com a nossa marca, para colocar na gôndola ou usar na cozinha.', 'Ready products under our brand, for your shelves or your kitchen.', 'Productos listos, con nuestra marca, para la góndola o la cocina.'],
    ['Portfólio completo pronto para pedido', 'Full range ready to order', 'Portafolio completo listo para pedir'],
    ['Para supermercados, atacados e restaurantes', 'For supermarkets, wholesalers and restaurants', 'Para supermercados, mayoristas y restaurantes'],
    ['Reposição com logística própria', 'Restocking with our own logistics', 'Reposición con logística propia'],
    ['Pedir orçamento da marca Fornalle', 'Request a Fornalle brand quote', 'Pedir cotización de la marca Fornalle'],
    ['Fabricamos com a receita, a embalagem e a marca de quem compra.', 'We make it with the buyer’s recipe, packaging and brand.', 'Fabricamos con la receta, el empaque y la marca de quien compra.'],
    ['Receita desenvolvida junto com o seu time', 'Recipe developed with your team', 'Receta desarrollada junto con su equipo'],
    ['Embalagem com a sua identidade', 'Packaging with your identity', 'Empaque con su identidad'],
    ['Pedido mínimo e prazos combinados com o comercial', 'Minimum order and lead times agreed with sales', 'Pedido mínimo y plazos acordados con el área comercial'],
    ['Pedir orçamento de marca própria', 'Request a private label quote', 'Pedir cotización de marca propia'],

    // ---------- Como produzimos ----------
    ['O caminho do grão até a sua gôndola, sem pular etapas.', 'The path from grain to your shelf, with no skipped steps.', 'El camino del grano hasta su góndola, sin saltar etapas.'],
    ['Farinha selecionada', 'Selected flour', 'Harina seleccionada'],
    ['Receitas com poucos ingredientes e farinha de fornecedores homologados.', 'Short ingredient lists and flour from approved suppliers.', 'Recetas con pocos ingredientes y harina de proveedores homologados.'],
    ['Laboratório de qualidade próprio', 'In-house quality lab', 'Laboratorio de calidad propio'],
    ['Cada lote é testado antes de sair da fábrica.', 'Every batch is tested before it leaves the factory.', 'Cada lote se prueba antes de salir de la fábrica.'],
    ['Embalagens que aguentam a viagem', 'Packaging built for the trip', 'Empaques que aguantan el viaje'],
    ['Pensadas para durar na gôndola e chegar inteiras ao cliente.', 'Designed to last on the shelf and arrive intact.', 'Pensados para durar en la góndola y llegar enteros al cliente.'],
    ['Logística própria', 'Own logistics', 'Logística propia'],
    ['Frota e parceiros de frete para entregar no prazo combinado.', 'Our fleet and freight partners deliver on the agreed date.', 'Flota propia y socios de flete para entregar en el plazo acordado.'],
    ['Plantação de trigo ao pôr do sol', 'Wheat field at sunset', 'Campo de trigo al atardecer'],
    ['Técnica analisando amostras ao microscópio em um laboratório', 'Lab technician examining samples under a microscope', 'Técnica analizando muestras al microscopio en un laboratorio'],
    ['Pessoa entregando uma caixa de papelão lacrada', 'Person handing over a sealed cardboard box', 'Persona entregando una caja de cartón sellada'],
    ['Caminhão de carga em uma estrada entre montanhas', 'Cargo truck on a mountain road', 'Camión de carga en una ruta entre montañas'],
    ['Farinha', 'Flour', 'Harina'],
    ['Qualidade', 'Quality', 'Calidad'],
    ['Entrega', 'Delivery', 'Entrega'],

    // ---------- Qualidade ----------
    ['Qualidade que dá para conferir', 'Quality you can check', 'Calidad que se puede comprobar'],
    ['As certificações da fábrica e a receita que seguimos para cada lote sair seguro.', 'The factory’s certifications and the recipe we follow so every batch leaves safe.', 'Las certificaciones de la fábrica y la receta que seguimos para que cada lote salga seguro.'],
    ['BOAS PRÁTICAS • FABRICAÇÃO •', 'GOOD PRACTICES • MANUFACTURING •', 'BUENAS PRÁCTICAS • FABRICACIÓN •'],
    ['BPF', 'GMP', 'BPM'],
    ['Boas Práticas de Fabricação', 'Good Manufacturing Practices', 'Buenas Prácticas de Manufactura'],
    ['Higiene, controle de pragas e rastreabilidade em todas as linhas.', 'Hygiene, pest control and traceability on every line.', 'Higiene, control de plagas y trazabilidad en todas las líneas.'],
    ['Selo fictício', 'Fictitious seal', 'Sello ficticio'],
    ['ISO 22000 • SEGURANÇA DE ALIMENTOS •', 'ISO 22000 • FOOD SAFETY •', 'ISO 22000 • INOCUIDAD ALIMENTARIA •'],
    ['Gestão de segurança de alimentos, do recebimento do trigo à expedição.', 'Food safety management, from wheat intake to shipping.', 'Gestión de inocuidad alimentaria, desde la recepción del trigo hasta el despacho.'],
    ['CERTIFICADO HALAL • EXPORTAÇÃO •', 'HALAL CERTIFIED • EXPORT •', 'CERTIFICADO HALAL • EXPORTACIÓN •'],
    ['Massas e biscoitos aptos para mercados que exigem a certificação.', 'Pasta and biscuits fit for markets that require it.', 'Pastas y galletas aptas para mercados que exigen la certificación.'],
    ['Receita de segurança da Fornalle', 'Fornalle’s recipe for safety', 'Receta de seguridad de Fornalle'],
    ['Rende: lotes seguros, todos os dias.', 'Serves: safe batches, every day.', 'Rinde: lotes seguros, todos los días.'],
    ['Ingredientes', 'Ingredients', 'Ingredientes'],
    ['laboratório próprio, funcionando 24 horas', 'in-house lab, open 24 hours', 'laboratorio propio, funcionando 24 horas'],
    ['análises por lote, no mínimo', 'tests per batch, at least', 'análisis por lote, como mínimo'],
    ['da farinha com laudo do moinho', 'of flour with a mill certificate', 'de la harina con informe del molino'],
    ['detector de metais em cada linha de embalagem', 'metal detector on each packing line', 'detector de metales en cada línea de empaque'],
    ['código de lote impresso em cada pacote', 'batch code printed on every pack', 'código de lote impreso en cada paquete'],
    ['Modo de preparo', 'Method', 'Preparación'],
    ['Receba o trigo e confira o laudo antes de descarregar.', 'Receive the wheat and check the certificate before unloading.', 'Reciba el trigo y verifique el informe antes de descargar.'],
    ['Misture, asse ou seque seguindo os pontos críticos de controle (APPCC).', 'Mix, bake or dry following the critical control points (HACCP).', 'Mezcle, hornee o seque siguiendo los puntos críticos de control (HACCP).'],
    ['Retire amostras na saída do forno e leve ao laboratório.', 'Take samples as they leave the oven and bring them to the lab.', 'Tome muestras a la salida del horno y llévelas al laboratorio.'],
    ['Embale, passe pelo detector de metais e imprima o lote.', 'Pack, run through the metal detector and print the batch code.', 'Empaque, pase por el detector de metales e imprima el lote.'],
    ['Libere a carga só com o laudo aprovado e guarde uma amostra até o fim da validade.', 'Release the load only with an approved report, and keep a sample until the end of its shelf life.', 'Libere la carga solo con el informe aprobado y guarde una muestra hasta el fin de la vida útil.'],
    ['Certificações e números fictícios, criados para este portfólio.', 'Fictitious certifications and figures, created for this portfolio.', 'Certificaciones y cifras ficticias, creadas para este portafolio.'],

    // ---------- Rastreie o seu lote ----------
    ['Rastreie o seu lote', 'Track your batch', 'Rastree su lote'],
    ['Digite o código impresso na embalagem e veja o caminho do produto, do trigo até a expedição.', 'Type the code printed on the pack and follow the product’s path, from wheat to shipping.', 'Escriba el código impreso en el empaque y vea el recorrido del producto, del trigo al despacho.'],
    ['Código do lote', 'Batch code', 'Código del lote'],
    ['Rastrear lote', 'Track batch', 'Rastrear lote'],
    ['Formato: FN, data de produção (AAMMDD) e linha (A pães, B biscoitos, C massas). Teste com:', 'Format: FN, production date (YYMMDD) and line (A bread, B biscuits, C pasta). Try:', 'Formato: FN, fecha de producción (AAMMDD) y línea (A panes, B galletas, C pastas). Pruebe con:'],
    ['Aprovado', 'Approved', 'Aprobado'],
    ['Laudo de qualidade (fictício)', 'Quality report (fictitious)', 'Informe de calidad (ficticio)'],
    ['Análise', 'Test', 'Análisis'],
    ['Resultado', 'Result', 'Resultado'],
    ['Padrão', 'Standard', 'Estándar'],
    ['Rastreio de demonstração: os lotes e os laudos são gerados a partir do código e não existem de verdade.', 'Demo tracking: batches and reports are generated from the code and are not real.', 'Rastreo de demostración: los lotes y los informes se generan a partir del código y no existen de verdad.'],
    ['Use o formato FN-AAMMDD-L, por exemplo FN-261128-A.', 'Use the format FN-YYMMDD-L, for example FN-261128-A.', 'Use el formato FN-AAMMDD-L, por ejemplo FN-261128-A.'],
    ['Essa data não existe. Confira o dia e o mês do código.', 'That date does not exist. Check the day and month in the code.', 'Esa fecha no existe. Revise el día y el mes del código.'],
    ['Esse lote ainda não foi produzido. Confira a data do código.', 'That batch has not been produced yet. Check the date in the code.', 'Ese lote todavía no se produjo. Revise la fecha del código.'],
    ['O rastreio online mostra lotes dos últimos 2 anos.', 'Online tracking shows batches from the last 2 years.', 'El rastreo en línea muestra lotes de los últimos 2 años.'],
    ['Linha de {linha}, produzido em {data}.', 'Produced on {data} on the {linha} line.', 'Línea de {linha}, producido el {data}.'],
    ['Trigo recebido', 'Wheat received', 'Trigo recibido'],
    ['Farinha do moinho parceiro chega com laudo e é conferida antes de descarregar.', 'Flour from the partner mill arrives with a certificate and is checked before unloading.', 'La harina del molino socio llega con informe y se revisa antes de descargar.'],
    ['Mistura e fermentação', 'Mixing and proofing', 'Mezcla y fermentación'],
    ['Massa descansa 90 minutos em câmara climatizada.', 'Dough rests 90 minutes in a climate-controlled room.', 'La masa reposa 90 minutos en cámara climatizada.'],
    ['Forno', 'Oven', 'Horno'],
    ['Assado por 28 minutos a 210 °C e resfriado antes de fatiar.', 'Baked 28 minutes at 210 °C and cooled before slicing.', 'Horneado 28 minutos a 210 °C y enfriado antes de rebanar.'],
    ['Mistura e laminação', 'Mixing and sheeting', 'Mezcla y laminado'],
    ['Massa laminada em camadas finas e cortada em formato.', 'Dough sheeted into thin layers and cut to shape.', 'Masa laminada en capas finas y cortada en forma.'],
    ['Forno túnel', 'Tunnel oven', 'Horno túnel'],
    ['Assado por 6 minutos a 240 °C e resfriado em esteira.', 'Baked 6 minutes at 240 °C and cooled on a conveyor.', 'Horneado 6 minutos a 240 °C y enfriado en cinta.'],
    ['Mistura e extrusão', 'Mixing and extrusion', 'Mezcla y extrusión'],
    ['Sêmola e água misturadas a vácuo e moldadas na trefila.', 'Semolina and water vacuum-mixed and shaped through the die.', 'Sémola y agua mezcladas al vacío y moldeadas en la trefila.'],
    ['Secagem', 'Drying', 'Secado'],
    ['Secagem lenta por 6 horas a 75 °C.', 'Slow drying for 6 hours at 75 °C.', 'Secado lento por 6 horas a 75 °C.'],
    ['Laboratório', 'Lab', 'Laboratorio'],
    ['Amostras retiradas na saída da linha e analisadas.', 'Samples taken at the end of the line and tested.', 'Muestras tomadas a la salida de la línea y analizadas.'],
    ['Detector de metais, código do lote impresso e paletização.', 'Metal detector, batch code printed and palletizing.', 'Detector de metales, código de lote impreso y paletizado.'],
    ['Expedição', 'Shipping', 'Despacho'],
    ['Saiu para: {destino}.', 'Shipped to: {destino}.', 'Salió hacia: {destino}.'],
    ['CD Campinas (SP)', 'Campinas DC (SP)', 'CD Campinas (SP)'],
    ['CD Guarulhos (SP)', 'Guarulhos DC (SP)', 'CD Guarulhos (SP)'],
    ['Cliente em Curitiba (PR)', 'Customer in Curitiba (PR)', 'Cliente en Curitiba (PR)'],
    ['Cliente em Belo Horizonte (MG)', 'Customer in Belo Horizonte (MG)', 'Cliente en Belo Horizonte (MG)'],
    ['Porto de Santos, exportação', 'Port of Santos, export', 'Puerto de Santos, exportación'],
    ['Umidade', 'Moisture', 'Humedad'],
    ['Peso médio', 'Average weight', 'Peso promedio'],
    ['Bolores e leveduras', 'Yeasts and molds', 'Mohos y levaduras'],
    ['Ausente', 'Absent', 'Ausente'],
    ['Atividade de água', 'Water activity', 'Actividad de agua'],
    ['Biscoitos quebrados', 'Broken biscuits', 'Galletas rotas'],
    ['Tempo de cozimento', 'Cooking time', 'Tiempo de cocción'],
    ['Fragmentos de metal', 'Metal fragments', 'Fragmentos de metal'],
    ['até 38%', 'max. 38%', 'hasta 38%'],
    ['até 4%', 'max. 4%', 'hasta 4%'],
    ['até 3%', 'max. 3%', 'hasta 3%'],
    ['até 13%', 'max. 13%', 'hasta 13%'],
    ['até 0,40', 'max. 0.40', 'hasta 0,40'],
    ['5,2 a 5,9', '5.2 to 5.9', '5,2 a 5,9'],
    ['8 a 10 min', '8 to 10 min', '8 a 10 min'],

    // ---------- Números ----------
    ['A Fornalle em números', 'Fornalle in numbers', 'Fornalle en números'],
    ['Uma indústria do interior de São Paulo que cresceu atendendo quem revende.', 'A manufacturer from inland São Paulo that grew by serving resellers.', 'Una industria del interior de São Paulo que creció atendiendo a quien revende.'],
    ['ano em que começamos', 'year we started', 'año en que empezamos'],
    ['pessoas em 8 áreas', 'people in 8 departments', 'personas en 8 áreas'],
    ['canais de venda', 'sales channels', 'canales de venta'],
    ['exportação para a América Latina', 'exported to Latin America', 'exportación a América Latina'],
    ['Como se dividem as nossas vendas', 'How our sales break down', 'Cómo se dividen nuestras ventas'],
    ['Supermercados', 'Supermarkets', 'Supermercados'],
    ['Atacadistas', 'Wholesalers', 'Mayoristas'],
    ['Ver o painel completo de vendas e logística', 'See the full sales and logistics dashboard', 'Ver el panel completo de ventas y logística'],

    // ---------- Calendário ----------
    ['Calendário de vendas', 'Sales calendar', 'Calendario de ventas'],
    ['Quando cada produto sai mais, para você planejar compras e promoções com antecedência.', 'When each product sells most, so you can plan purchases and promotions ahead.', 'Cuándo se vende más cada producto, para planificar compras y promociones con anticipación.'],
    ['Nível de vendas de cada produto ao longo do ano', 'Sales level of each product through the year', 'Nivel de ventas de cada producto a lo largo del año'],
    ['Pão de forma', 'Sandwich bread', 'Pan de molde'],
    ['Panetone (fim de ano)', 'Panettone (holidays)', 'Pan dulce (fin de año)'],
    ['Vendas normais', 'Normal sales', 'Ventas normales'],
    ['Em alta', 'High', 'En alza'],
    ['Pico', 'Peak', 'Pico'],
    ['Fora de linha', 'Off season', 'Fuera de línea'],
    ['Mês atual', 'Current month', 'Mes actual'],
    ['Fevereiro e março', 'February and March', 'Febrero y marzo'],
    ['Volta às aulas', 'Back to school', 'Vuelta a clases'],
    ['Bisnaguinha, pão de forma e recheados para a lancheira.', 'Mini rolls, sandwich bread and sandwich cookies for lunchboxes.', 'Pancitos, pan de molde y galletas rellenas para la lonchera.'],
    ['Junho a agosto', 'June to August', 'Junio a agosto'],
    ['Inverno e festas juninas', 'Winter and June festivals', 'Invierno y fiestas de junio'],
    ['Massas, lasanha e pão de cachorro-quente para as quermesses.', 'Pasta, lasagna and hot dog buns for the fairs.', 'Pastas, lasaña y pan de pancho para las kermeses.'],
    ['Dezembro a março', 'December to March', 'Diciembre a marzo'],
    ['Verão e churrasco', 'Summer and barbecue', 'Verano y asado'],
    ['Pão de hambúrguer e de cachorro-quente para o fim de semana.', 'Burger and hot dog buns for the weekend.', 'Pan de hamburguesa y de pancho para el fin de semana.'],
    ['Novembro e dezembro', 'November and December', 'Noviembre y diciembre'],
    ['Fim de ano', 'Holidays', 'Fin de año'],
    ['Panetone, amanteigados e massa para lasanha da ceia.', 'Panettone, butter cookies and lasagna sheets for holiday dinners.', 'Pan dulce, galletas de manteca y pasta para lasaña de la cena.'],
    ['Sazonalidade ilustrativa, baseada em dados fictícios.', 'Illustrative seasonality, based on fictitious data.', 'Estacionalidad ilustrativa, basada en datos ficticios.'],

    // ---------- Mapa ----------
    ['Onde a Fornalle chega', 'Where Fornalle delivers', 'Dónde llega Fornalle'],
    ['Saímos da fábrica no interior de São Paulo para 11 estados do Brasil e 6 países da América Latina.', 'From our factory in inland São Paulo to 11 Brazilian states and 6 Latin American countries.', 'Salimos de la fábrica en el interior de São Paulo hacia 11 estados de Brasil y 6 países de América Latina.'],
    ['estados atendidos', 'states served', 'estados atendidos'],
    ['países na exportação', 'export countries', 'países de exportación'],
    ['pontos de entrega', 'delivery points', 'puntos de entrega'],
    ['No Brasil', 'In Brazil', 'En Brasil'],
    ['Na América Latina', 'In Latin America', 'En América Latina'],
    ['Uruguai', 'Uruguay', 'Uruguay'],
    ['(Montevidéu)', '(Montevideo)', '(Montevideo)'],
    ['Paraguai', 'Paraguay', 'Paraguay'],
    ['(Assunção)', '(Asunción)', '(Asunción)'],
    ['Bolívia', 'Bolivia', 'Bolivia'],
    ['Peru', 'Peru', 'Perú'],
    ['Regiões e números fictícios. Passe o mouse ou o foco nos nomes para destacar no mapa.', 'Fictitious regions and figures. Hover or focus a name to highlight it on the map.', 'Regiones y cifras ficticias. Pase el mouse o el foco por los nombres para destacarlos en el mapa.'],
    ['No celular, toque em um nome ou no mapa.', 'On a phone, tap a name or the map.', 'En el celular, toca un nombre o el mapa.'],
    ['Mapa da América do Sul com rotas saindo da fábrica da Fornalle, no interior de São Paulo, para os estados e países listados ao lado.', 'Map of South America with routes from the Fornalle factory in inland São Paulo to the states and countries listed alongside.', 'Mapa de América del Sur con rutas desde la fábrica de Fornalle, en el interior de São Paulo, hacia los estados y países listados al lado.'],

    // ---------- Porto ----------
    ['Do Porto de Santos para a América Latina', 'From the Port of Santos to Latin America', 'Del Puerto de Santos a América Latina'],
    ['Acompanhe um embarque de exportação, da reserva no navio até a chegada em Buenos Aires.', 'Follow an export shipment, from the vessel booking to arrival in Buenos Aires.', 'Siga un embarque de exportación, desde la reserva en el buque hasta la llegada a Buenos Aires.'],
    ['PORTO DE SANTOS', 'PORT OF SANTOS', 'PUERTO DE SANTOS'],
    ['Booking confirmado', 'Booking confirmed', 'Booking confirmado'],
    ['Espaço reservado no navio com o armador.', 'Space booked on the vessel with the carrier.', 'Espacio reservado en el buque con la naviera.'],
    ['Contêiner estufado na fábrica', 'Container stuffed at the factory', 'Contenedor consolidado en la fábrica'],
    ['Carregado com 10 paletes de massas e lacrado.', 'Loaded with 10 pallets of pasta and sealed.', 'Cargado con 10 pallets de pastas y precintado.'],
    ['Gate in no Porto de Santos', 'Gate in at the Port of Santos', 'Gate in en el Puerto de Santos'],
    ['DU-E registrada e carga liberada para o terminal.', 'Export declaration (DU-E) filed and cargo cleared to the terminal.', 'DU-E registrada y carga liberada para la terminal.'],
    ['Embarcado', 'Loaded on board', 'Embarcado'],
    ['Contêiner a bordo do navio Mar do Sul.', 'Container on board the vessel Mar do Sul.', 'Contenedor a bordo del buque Mar do Sul.'],
    ['Em trânsito', 'In transit', 'En tránsito'],
    ['Santos até Buenos Aires, cerca de 4 dias de mar.', 'Santos to Buenos Aires, about 4 days at sea.', 'Santos a Buenos Aires, cerca de 4 días de navegación.'],
    ['Chegada em Buenos Aires', 'Arrival in Buenos Aires', 'Llegada a Buenos Aires'],
    ['Desembaraço no destino com o certificado de origem do Mercosul.', 'Customs clearance at destination with the Mercosur certificate of origin.', 'Despacho en destino con el certificado de origen del Mercosur.'],
    ['Documentos do embarque', 'Shipping documents', 'Documentos del embarque'],
    ['Fatura comercial', 'Commercial invoice', 'Factura comercial'],
    ['DU-E (Declaração Única de Exportação)', 'DU-E (Brazilian export declaration)', 'DU-E (Declaración Única de Exportación)'],
    ['Conhecimento de embarque (BL)', 'Bill of lading (BL)', 'Conocimiento de embarque (BL)'],
    ['Certificado de origem Mercosul', 'Mercosur certificate of origin', 'Certificado de origen Mercosur'],
    ['Ver o embarque de novo', 'Replay the shipment', 'Ver el embarque de nuevo'],
    ['Embarque ilustrativo, com navio e dados fictícios.', 'Illustrative shipment, with a fictitious vessel and data.', 'Embarque ilustrativo, con buque y datos ficticios.'],

    // ---------- Para quem ----------
    ['Para quem fabricamos', 'Who we make it for', 'Para quién fabricamos'],
    ['Atendemos quem compra em volume e precisa de regularidade.', 'We serve buyers who order in volume and need consistency.', 'Atendemos a quien compra en volumen y necesita regularidad.'],
    ['Giro na gôndola e entrega sem falhas.', 'Shelf turnover and reliable delivery.', 'Rotación en góndola y entregas sin fallas.'],
    ['Volume, preço e paletização padronizada.', 'Volume, price and standard palletizing.', 'Volumen, precio y paletizado estandarizado.'],
    ['Restaurantes, padarias e cozinhas industriais que compram em escala.', 'Restaurants, bakeries and industrial kitchens that buy at scale.', 'Restaurantes, panaderías y cocinas industriales que compran a escala.'],
    ['Distribuidores fora do Brasil', 'Distributors outside Brazil', 'Distribuidores fuera de Brasil'],
    ['Exportação para a América Latina, com documentação em dia.', 'Export to Latin America, with paperwork in order.', 'Exportación a América Latina, con la documentación al día.'],
    ['Corredor de supermercado com prateleiras abastecidas', 'Supermarket aisle with stocked shelves', 'Pasillo de supermercado con estantes abastecidos'],
    ['Centro de distribuição com caixas em paletes', 'Distribution center with boxes on pallets', 'Centro de distribución con cajas en pallets'],
    ['Chef cozinhando em uma cozinha profissional', 'Chef cooking in a professional kitchen', 'Chef cocinando en una cocina profesional'],
    ['Navio de contêineres atracado em um porto', 'Container ship docked at a port', 'Buque portacontenedores atracado en un puerto'],

    // ---------- Simulador ----------
    ['Simule o seu pedido', 'Simulate your order', 'Simule su pedido'],
    ['Escolha o produto, o volume por mês e o destino. A conta de caixas, paletes e contêiner sai na hora.', 'Choose the product, monthly volume and destination. Boxes, pallets and containers are calculated instantly.', 'Elija el producto, el volumen mensual y el destino. El cálculo de cajas, pallets y contenedor sale al instante.'],
    ['Produto', 'Product', 'Producto'],
    ['Volume por mês', 'Monthly volume', 'Volumen mensual'],
    ['Volume por mês, em quilos', 'Monthly volume, in kilograms', 'Volumen mensual, en kilos'],
    ['kg por mês', 'kg per month', 'kg por mes'],
    ['Destino', 'Destination', 'Destino'],
    ['Grande São Paulo', 'Greater São Paulo', 'Gran São Paulo'],
    ['Sul e Sudeste', 'South and Southeast', 'Sur y Sudeste'],
    ['Centro-Oeste e Nordeste', 'Center-West and Northeast', 'Centro-Oeste y Nordeste'],
    ['Exportação via Santos', 'Export via Santos', 'Exportación vía Santos'],
    ['Seu pedido estimado', 'Your estimated order', 'Su pedido estimado'],
    ['{kg} kg por mês de {produto}', '{kg} kg per month of {produto}', '{kg} kg por mes de {produto}'],
    ['caixas ou fardos', 'boxes or bales', 'cajas o fardos'],
    ['paletes PBR', 'PBR pallets', 'pallets PBR'],
    ['peso bruto', 'gross weight', 'peso bruto'],
    ['prazo estimado', 'estimated lead time', 'plazo estimado'],
    ['{min} a {max} dias úteis', '{min} to {max} business days', '{min} a {max} días hábiles'],
    ['{min} a {max} dias corridos', '{min} to {max} calendar days', '{min} a {max} días corridos'],
    ['Contêiner de 20 pés', '20-foot container', 'Contenedor de 20 pies'],
    ['{p} de 10 posições', '{p} of 10 slots', '{p} de 10 posiciones'],
    ['{c} contêineres', '{c} containers', '{c} contenedores'],
    ['+ {n} contêineres', '+ {n} containers', '+ {n} contenedores'],
    // v8: frota de contêineres e legenda do embarque
    ['todos cheios', 'all full', 'todos llenos'],
    ['{n} cheios e o último com {p} de 10 posições', '{n} full and the last one with {p} of 10 slots', '{n} llenos y el último con {p} de 10 posiciones'],
    ['Contêiner {i} de {c}: {p} de 10 posições', 'Container {i} of {c}: {p} of 10 slots', 'Contenedor {i} de {c}: {p} de 10 posiciones'],
    ['Escolha um contêiner para ver as posições', 'Pick a container to see its slots', 'Elige un contenedor para ver sus posiciones'],
    ['Contêineres do pedido', 'Containers in this order', 'Contenedores del pedido'],
    ['Etapa {n} de 6', 'Step {n} of 6', 'Etapa {n} de 6'],
    ['Pães frescos têm validade de até 15 dias e não entram na exportação. Para exportar, escolha biscoitos ou massas secas.', 'Fresh bread lasts up to 15 days and is not exported. To export, choose biscuits or dry pasta.', 'Los panes frescos duran hasta 15 días y no se exportan. Para exportar, elija galletas o pastas secas.'],
    ['Levar para o pedido de orçamento', 'Use in a quote request', 'Llevar al pedido de cotización'],
    ['Estimativa de demonstração, com dados fictícios. Contêiner de 20 pés com 10 posições de palete, sem empilhar.', 'Demo estimate with fictitious data. 20-foot container with 10 pallet slots, no stacking.', 'Estimación de demostración, con datos ficticios. Contenedor de 20 pies con 10 posiciones de pallet, sin apilar.'],
    ['Simulação: {kg} kg por mês de {produto}, destino {destino} ({p} paletes).', 'Simulation: {kg} kg per month of {produto}, destination {destino} ({p} pallets).', 'Simulación: {kg} kg por mes de {produto}, destino {destino} ({p} pallets).'],

    // ---------- Orçamento ----------
    ['Peça um orçamento', 'Request a quote', 'Pida una cotización'],
    ['Conte o que você precisa. O time comercial responde em até um dia útil.', 'Tell us what you need. Our sales team replies within one business day.', 'Cuéntenos qué necesita. El equipo comercial responde en hasta un día hábil.'],
    ['Nome', 'Name', 'Nombre'],
    ['Empresa', 'Company', 'Empresa'],
    ['E-mail', 'Email', 'Correo electrónico'],
    ['Telefone', 'Phone', 'Teléfono'],
    ['(opcional)', '(optional)', '(opcional)'],
    ['Tipo de cliente', 'Customer type', 'Tipo de cliente'],
    ['Supermercado', 'Supermarket', 'Supermercado'],
    ['Atacadista', 'Wholesaler', 'Mayorista'],
    ['Restaurante', 'Restaurant', 'Restaurante'],
    ['Produtos de interesse', 'Products of interest', 'Productos de interés'],
    ['Produtos', 'Products', 'Productos'],
    ['Quantidade por mês', 'Quantity per month', 'Cantidad por mes'],
    ['Escolha uma faixa', 'Choose a range', 'Elija un rango'],
    ['Até 500 kg', 'Up to 500 kg', 'Hasta 500 kg'],
    ['De 500 kg a 2 toneladas', '500 kg to 2 tonnes', 'De 500 kg a 2 toneladas'],
    ['De 2 a 10 toneladas', '2 to 10 tonnes', 'De 2 a 10 toneladas'],
    ['Acima de 10 toneladas', 'Over 10 tonnes', 'Más de 10 toneladas'],
    ['Mensagem', 'Message', 'Mensaje'],
    ['Ex.: 2 paletes de pão de forma por semana para 12 lojas', 'E.g. 2 pallets of sandwich bread a week for 12 stores', 'Ej.: 2 pallets de pan de molde por semana para 12 tiendas'],
    ['Enviar pedido de orçamento', 'Send quote request', 'Enviar pedido de cotización'],
    ['Informe o seu nome.', 'Enter your name.', 'Ingrese su nombre.'],
    ['Informe o nome da empresa.', 'Enter the company name.', 'Ingrese el nombre de la empresa.'],
    ['Informe um e-mail válido, como nome@empresa.com.br.', 'Enter a valid email, such as name@company.com.', 'Ingrese un correo válido, como nombre@empresa.com.'],
    ['Escolha o tipo de cliente.', 'Choose the customer type.', 'Elija el tipo de cliente.'],
    ['Escolha pelo menos um produto.', 'Choose at least one product.', 'Elija al menos un producto.'],
    ['Escolha a quantidade aproximada por mês.', 'Choose the approximate monthly quantity.', 'Elija la cantidad aproximada por mes.'],
    ['Pedido de orçamento recebido', 'Quote request received', 'Pedido de cotización recibido'],
    ['Obrigado, {nome}. O time comercial responde em até um dia útil no e-mail {email}.', 'Thank you, {nome}. Our sales team will reply within one business day at {email}.', 'Gracias, {nome}. El equipo comercial responde en hasta un día hábil al correo {email}.'],
    ['Este é um site de portfólio: o pedido não foi enviado nem guardado.', 'This is a portfolio site: the request was not sent or stored.', 'Este es un sitio de portafolio: el pedido no se envió ni se guardó.'],
    ['Fazer outro pedido', 'Make another request', 'Hacer otro pedido'],
    ['Fale direto com o comercial', 'Talk to sales directly', 'Hable directo con el área comercial'],
    ['Horário', 'Hours', 'Horario'],
    ['Segunda a sexta, das 8h às 18h', 'Monday to Friday, 8 am to 6 pm', 'Lunes a viernes, de 8 a 18 h'],

    // ---------- Rodapé e extras ----------
    ['Fornalle é uma empresa fictícia, criada para portfólio.', 'Fornalle is a fictitious company, created for a portfolio.', 'Fornalle es una empresa ficticia, creada para un portafolio.'],
    ['Desenvolvido por Jéssica Fuentes ·', 'Developed by Jéssica Fuentes ·', 'Desarrollado por Jéssica Fuentes ·'],
    ['Desenvolvido por Jéssica Fuentes', 'Developed by Jéssica Fuentes', 'Desarrollado por Jéssica Fuentes'],
    ['Fotos: Unsplash. Mapa: IBGE e Natural Earth.', 'Photos: Unsplash. Map: IBGE and Natural Earth.', 'Fotos: Unsplash. Mapa: IBGE y Natural Earth.'],
    ['Painel de dados', 'Data dashboard', 'Panel de datos'],
    ['Como este site foi feito', 'How this site was made', 'Cómo se hizo este sitio'],
    ['Fale no WhatsApp', 'Chat on WhatsApp', 'Escríbanos por WhatsApp'],
    ['Fale com o comercial no WhatsApp (abre em nova aba)', 'Chat with sales on WhatsApp (opens in a new tab)', 'Hable con el área comercial por WhatsApp (abre en una pestaña nueva)'],
    ['Fechar', 'Close', 'Cerrar'],
    ['Menu', 'Menu', 'Menú'],
    ['Penne', 'Penne', 'Penne'],
    [', voltar ao início', ', back to top', ', volver al inicio'],
    ['Contato rápido', 'Quick contact', 'Contacto rápido'],
    ['Olá! Gostaria de um orçamento da Fornalle.', 'Hello! I would like a quote from Fornalle.', '¡Hola! Me gustaría una cotización de Fornalle.'],
    ['Calendário de vendas, role para os lados', 'Sales calendar, scroll sideways', 'Calendario de ventas, desplácese hacia los lados'],
    ['Esse lote ainda está na fábrica. O rastreio fica disponível a partir de amanhã.', 'That batch is still at the factory. Tracking is available from tomorrow.', 'Ese lote todavía está en la fábrica. El rastreo estará disponible a partir de mañana.'],
    ['Foto ampliada', 'Enlarged photo', 'Foto ampliada'],

    // ---------- Título da página e descrição para buscadores ----------
    ['Fornalle | Pães, biscoitos e massas para supermercados e food service',
     'Fornalle | Bread, biscuits and pasta for supermarkets and food service',
     'Fornalle | Panes, galletas y pastas para supermercados y food service'],
    ['A Fornalle fabrica pães, biscoitos e massas secas para redes de supermercado, atacadistas, food service e exportação. Marca Fornalle ou marca própria. Peça um orçamento.',
     'Fornalle makes bread, biscuits and dry pasta for supermarket chains, wholesalers, food service and export. Fornalle brand or private label. Request a quote.',
     'Fornalle fabrica panes, galletas y pastas secas para cadenas de supermercados, mayoristas, food service y exportación. Marca Fornalle o marca propia. Pida una cotización.']
  ];

  // Monta { en: { 'texto pt': 'texto en' }, es: { ... } }
  const dic = { en: {}, es: {} };
  LISTA.forEach(([pt, en, es]) => { dic.en[pt] = en; dic.es[pt] = es; });

  // Meses (nome completo, usado nas descrições do calendário para leitores de tela)
  const MESES = {
    pt: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
  };
  const ABREV = {
    pt: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
  };
  const NIVEIS = [['Vendas normais', 'Normal sales', 'Ventas normales'], ['Vendas em alta', 'High sales', 'Ventas en alza'],
                  ['Pico de vendas', 'Peak sales', 'Pico de ventas'], ['Fora de linha', 'Off season', 'Fuera de línea']];
  ['en', 'es'].forEach((l, k) => {
    MESES.pt.forEach((m, i) => {
      dic[l][m] = MESES[l][i];
      dic[l][ABREV.pt[i]] = ABREV[l][i];
      NIVEIS.forEach((n) => { dic[l][m + ': ' + n[0]] = MESES[l][i] + ': ' + n[k + 1]; });
    });
  });

  // Regras para textos que seguem um padrão: [expressão regular, função(idioma, partes) => texto]
  const UNIDADE = { dias: ['days', 'días'], meses: ['months', 'meses'] };
  const REGRAS = [
    // "Validade 12 dias" -> "Shelf life 12 days"
    [/^Validade (\d+) (dias|meses)$/, (l, m) => (l === 'en' ? 'Shelf life ' : 'Vida útil ') + m[1] + ' ' + UNIDADE[m[2]][l === 'en' ? 0 : 1]],
    // "de Pão de forma tradicional" (texto escondido do link do PDF) -> "for White sandwich bread"
    [/^de (.+)$/, (l, m) => dic[l][m[1]] ? (l === 'en' ? 'for ' : 'de ') + dic[l][m[1]] : null],
    // "Ampliar foto: descrição" -> "Enlarge photo: description"
    [/^Ampliar foto: (.+)$/, (l, m) => (l === 'en' ? 'Enlarge photo: ' : 'Ampliar foto: ') + (dic[l][m[1]] || m[1])]
  ];

  // Função usada pelo site: devolve o texto traduzido ou null se não houver tradução
  window.traduzirTexto = function (texto, idioma) {
    if (dic[idioma][texto] !== undefined) return dic[idioma][texto];
    for (const [re, fn] of REGRAS) {
      const m = texto.match(re);
      if (m) { const r = fn(idioma, m); if (r) return r; }
    }
    return null;
  };
})();
