(() => {
    "use strict";

    // =====================================
    // CONFIGURAÇÕES E DADOS INICIAIS
    // =====================================

    const SUPABASE_URL = "https://veazltahdruynirhsjxx.supabase.co";
    const SUPABASE_KEY = "sb_publishable_nN6lbRXstsaoH3h7bZZIqg_ivXFuoCn";
    const SUPABASE_TABLE = `${SUPABASE_URL}/rest/v1/fretes`;

    const supabaseHeaders = {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation"
    };

    const STORAGE_KEY = "casasMoreiraBairrosFretes_v3";
    const ADMIN_PASSCODE = "CasasMoreira2026"; // Altere para a senha da administradora

    const initialEntries = [
        { id: "1", name: "Abolição", price: 90.00, status: "disponivel" },
        { id: "2", name: "Acari", price: 90.00, status: "disponivel" },
        { id: "3", name: "Água Santa", price: 90.00, status: "disponivel" },
        { id: "4", name: "Alto da Boa Vista", price: 100.00, status: "disponivel" },
        { id: "5", name: "Anchieta", price: 90.00, status: "disponivel" },
        { id: "6", name: "Andaraí", price: 100.00, status: "disponivel" },
        { id: "7", name: "Anil", price: 90.00, status: "disponivel" },
        { id: "8", name: "Austin", price: 90.00, status: "disponivel" },
        { id: "9", name: "Bancários (Ilha)", price: 100.00, status: "disponivel" },
        { id: "10", name: "Bangu", price: 90.00, status: "disponivel" },
        { id: "11", name: "Barra da Tijuca", price: 130.00, status: "disponivel" },
        { id: "12", name: "Barreira do Vasco", price: 100.00, status: "disponivel" },
        { id: "13", name: "Barros Filho", price: 100.00, status: "disponivel" },
        { id: "14", name: "Benfica", price: 100.00, status: "disponivel" },
        { id: "15", name: "Belford Roxo", price: 90.00, status: "disponivel" },
        { id: "16", name: "Bento Ribeiro", price: 90.00, status: "disponivel" },
        { id: "17", name: "Bonsucesso", price: 90.00, status: "disponivel" },
        { id: "18", name: "Borel", price: 100.00, status: "disponivel" },
        { id: "19", name: "Botafogo", price: 100.00, status: "disponivel" },
        { id: "20", name: "Brás de Pina", price: 90.00, status: "disponivel" },
        { id: "21", name: "Cabuçu (N. Iguaçu)", price: 100.00, status: "disponivel" },
        { id: "22", name: "Cabuçu (Itaboraí)", price: 230.00, status: "disponivel" },
        { id: "23", name: "Cachambi", price: 90.00, status: "disponivel" },
        { id: "24", name: "Cacuia (Nova Iguaçu)", price: 90.00, status: "disponivel" },
        { id: "25", name: "Cacuia (Ilha do Governador)", price: 100.00, status: "disponivel" },
        { id: "26", name: "Caju", price: 100.00, status: "disponivel" },
        { id: "27", name: "Camorim", price: 90.00, status: "disponivel" },
        { id: "28", name: "Campinho", price: 90.00, status: "disponivel" },
        { id: "29", name: "Campo dos Afonsos", price: 90.00, status: "disponivel" },
        { id: "30", name: "Campo Grande", price: 100.00, status: "disponivel" },
        { id: "31", name: "Campos Elíseos", price: 100.00, status: "disponivel" },
        { id: "32", name: "Cascadura", price: 90.00, status: "disponivel" },
        { id: "33", name: "Catete", price: 90.00, status: "disponivel" },
        { id: "34", name: "Catonho", price: 90.00, status: "disponivel" },
        { id: "35", name: "Catumbi", price: 90.00, status: "disponivel" },
        { id: "36", name: "Cavalcante", price: 100.00, status: "disponivel" },
        { id: "37", name: "Caxambi", price: 90.00, status: "disponivel" },
        { id: "38", name: "Centro do Rio", price: 90.00, status: "disponivel" },
        { id: "39", name: "Cerâmica", price: 90.00, status: "disponivel" },
        { id: "40", name: "Chapadão", price: 100.00, status: "disponivel" },
        { id: "41", name: "Chaperó", price: 200.00, status: "disponivel" },
        { id: "42", name: "Cidade de Deus", price: 100.00, status: "disponivel" },
        { id: "43", name: "Cidade Universitária", price: 90.00, status: "disponivel" },
        { id: "44", name: "Cocotá (Ilha)", price: 100.00, status: "disponivel" },
        { id: "45", name: "Coelho da Rocha", price: 90.00, status: "disponivel" },
        { id: "46", name: "Coelho Neto", price: 90.00, status: "disponivel" },
        { id: "47", name: "Colégio", price: 90.00, status: "disponivel" },
        { id: "48", name: "Colônia", price: null, status: "indisponivel" },
        { id: "49", name: "Comendador Soares", price: 90.00, status: "disponivel" },
        { id: "50", name: "Complexo do Alemão", price: 100.00, status: "disponivel" },
        { id: "51", name: "Complexo da Maré", price: 100.00, status: "disponivel" },
        { id: "52", name: "Copacabana", price: 100.00, status: "disponivel" },
        { id: "53", name: "Cordovil", price: 100.00, status: "disponivel" },
        { id: "54", name: "Cosme Velho", price: 90.00, status: "disponivel" },
        { id: "55", name: "Cosmos", price: 100.00, status: "disponivel" },
        { id: "56", name: "Costa Barros", price: 100.00, status: "disponivel" },
        { id: "57", name: "Curicica", price: 100.00, status: "disponivel" },
        { id: "58", name: "Del Castilho", price: 90.00, status: "disponivel" },
        { id: "59", name: "Deodoro", price: 90.00, status: "disponivel" },
        { id: "60", name: "Duque de Caxias", price: 90.00, status: "disponivel" },
        { id: "61", name: "Encantado", price: 90.00, status: "disponivel" },
        { id: "62", name: "Engenheiro Leal", price: 90.00, status: "disponivel" },
        { id: "63", name: "Engenheiro Pedreira", price: 150.00, status: "disponivel" },
        { id: "64", name: "Engenho da Rainha", price: 90.00, status: "disponivel" },
        { id: "65", name: "Engenho de Dentro", price: 90.00, status: "disponivel" },
        { id: "66", name: "Engenho Novo", price: 100.00, status: "disponivel" },
        { id: "67", name: "Estácio", price: 120.00, status: "disponivel" },
        { id: "68", name: "Fazenda Botafogo", price: 100.00, status: "disponivel" },
        { id: "69", name: "Flamengo", price: 100.00, status: "disponivel" },
        { id: "70", name: "Freguesia", price: 100.00, status: "disponivel" },
        { id: "71", name: "Galeão", price: 100.00, status: "disponivel" },
        { id: "72", name: "Gamboa", price: 90.00, status: "disponivel" },
        { id: "73", name: "Gardênia", price: 100.00, status: "disponivel" },
        { id: "74", name: "Gávea", price: 100.00, status: "disponivel" },
        { id: "75", name: "Glória", price: 90.00, status: "disponivel" },
        { id: "76", name: "Grajaú", price: 90.00, status: "disponivel" },
        { id: "77", name: "Gramacho", price: 90.00, status: "disponivel" },
        { id: "78", name: "Guadalupe", price: 90.00, status: "disponivel" },
        { id: "79", name: "Guaratiba", price: 110.00, status: "disponivel" },
        { id: "80", name: "Honório Gurgel", price: 90.00, status: "disponivel" },
        { id: "81", name: "Humaitá", price: 100.00, status: "disponivel" },
        { id: "82", name: "Ilha de Guaratiba", price: 200.00, status: "disponivel" },
        { id: "83", name: "Ilha do Governador", price: 100.00, status: "disponivel" },
        { id: "84", name: "Imbariê", price: 130.00, status: "disponivel" },
        { id: "85", name: "Inhaúma", price: 90.00, status: "disponivel" },
        { id: "86", name: "Ipanema", price: 100.00, status: "disponivel" },
        { id: "87", name: "Inhoaíba", price: 120.00, status: "disponivel" },
        { id: "88", name: "Irajá", price: 90.00, status: "disponivel" },
        { id: "89", name: "Itaguaí (depois do Centro)", price: 200.00, status: "disponivel" },
        { id: "90", name: "Itaguaí (até o Centro)", price: 180.00, status: "disponivel" },
        { id: "91", name: "Itanhangá", price: 130.00, status: "disponivel" },
        { id: "92", name: "Jacaré", price: 120.00, status: "disponivel" },
        { id: "93", name: "Jacarepaguá", price: 100.00, status: "disponivel" },
        { id: "94", name: "Jacarezinho", price: null, status: "indisponivel" },
        { id: "95", name: "Japeri", price: 150.00, status: "disponivel" },
        { id: "96", name: "Jardim América", price: 100.00, status: "disponivel" },
        { id: "97", name: "Jardim Botânico", price: 100.00, status: "disponivel" },
        { id: "98", name: "Jardim Carioca (Ilha)", price: 100.00, status: "disponivel" },
        { id: "99", name: "Jardim Guanabara (Ilha)", price: 100.00, status: "disponivel" },
        { id: "100", name: "Jardim Sulacap", price: 90.00, status: "disponivel" },
        { id: "101", name: "Joá", price: 100.00, status: "disponivel" },
        { id: "102", name: "Lagoa", price: 100.00, status: "disponivel" },
        { id: "103", name: "Laranjeiras", price: 100.00, status: "disponivel" },
        { id: "104", name: "Largo do Machado", price: 100.00, status: "disponivel" },
        { id: "105", name: "Leblon", price: 100.00, status: "disponivel" },
        { id: "106", name: "Leme", price: 100.00, status: "disponivel" },
        { id: "107", name: "Lins de Vasconcelos", price: 100.00, status: "disponivel" },
        { id: "108", name: "Madureira", price: 90.00, status: "disponivel" },
        { id: "109", name: "Magalhães Bastos", price: 90.00, status: "disponivel" },
        { id: "110", name: "Mallet", price: 100.00, status: "disponivel" },
        { id: "111", name: "Mangueira", price: 100.00, status: "disponivel" },
        { id: "112", name: "Mangueira (parte de cima do morro)", price: 150.00, status: "disponivel" },
        { id: "113", name: "Manguinhos", price: 120.00, status: "disponivel" },
        { id: "114", name: "Maracanã", price: 90.00, status: "disponivel" },
        { id: "115", name: "Marechal Hermes", price: 90.00, status: "disponivel" },
        { id: "116", name: "Maré", price: 100.00, status: "disponivel" },
        { id: "117", name: "Maria da Graça", price: 90.00, status: "disponivel" },
        { id: "118", name: "Méier", price: 90.00, status: "disponivel" },
        { id: "119", name: "Mesquita", price: 90.00, status: "disponivel" },
        { id: "120", name: "Muriqui", price: 250.00, status: "disponivel" },
        { id: "121", name: "Muzema", price: 120.00, status: "disponivel" },
        { id: "122", name: "Nilópolis", price: 90.00, status: "disponivel" },
        { id: "123", name: "Niterói (Centro)", price: 100.00, status: "disponivel" },
        { id: "124", name: "Niterói - Itaipu", price: 120.00, status: "disponivel" },
        { id: "125", name: "Nova Campina", price: 130.00, status: "disponivel" },
        { id: "126", name: "Olaria", price: 90.00, status: "disponivel" },
        { id: "127", name: "Oswaldo Cruz", price: 90.00, status: "disponivel" },
        { id: "128", name: "Padre Miguel", price: 90.00, status: "disponivel" },
        { id: "129", name: "Palhada (N. Iguaçu)", price: 100.00, status: "disponivel" },
        { id: "130", name: "Paracambi", price: 150.00, status: "disponivel" },
        { id: "131", name: "Parada de Lucas", price: 90.00, status: "disponivel" },
        { id: "132", name: "Parque Columbia", price: 90.00, status: "disponivel" },
        { id: "133", name: "Pavuna", price: 90.00, status: "disponivel" },
        { id: "134", name: "Paciência", price: 100.00, status: "disponivel" },
        { id: "135", name: "Pechincha", price: 90.00, status: "disponivel" },
        { id: "136", name: "Penha", price: 90.00, status: "disponivel" },
        { id: "137", name: "Penha Circular", price: 90.00, status: "disponivel" },
        { id: "138", name: "Piabetá", price: 150.00, status: "disponivel" },
        { id: "139", name: "Piedade", price: 90.00, status: "disponivel" },
        { id: "140", name: "Pilares", price: 90.00, status: "disponivel" },
        { id: "141", name: "Posse (N. Iguaçu)", price: 100.00, status: "disponivel" },
        { id: "142", name: "Pitangueiras (Ilha)", price: 100.00, status: "disponivel" },
        { id: "143", name: "Portuguesa (Ilha)", price: 100.00, status: "disponivel" },
        { id: "144", name: "Praça Seca", price: 90.00, status: "disponivel" },
        { id: "145", name: "Queimados", price: 120.00, status: "disponivel" },
        { id: "146", name: "Quintino", price: 90.00, status: "disponivel" },
        { id: "147", name: "Ramos", price: 90.00, status: "disponivel" },
        { id: "148", name: "Realengo", price: 90.00, status: "disponivel" },
        { id: "149", name: "Recreio dos Bandeirantes", price: 130.00, status: "disponivel" },
        { id: "150", name: "Riachuelo", price: 90.00, status: "disponivel" },
        { id: "151", name: "Rio Comprido", price: 100.00, status: "disponivel" },
        { id: "152", name: "Rio das Pedras", price: 110.00, status: "disponivel" },
        { id: "153", name: "Rocha (São Gonçalo)", price: 180.00, status: "disponivel" },
        { id: "154", name: "Rocha (RJ)", price: 90.00, status: "disponivel" },
        { id: "155", name: "Rocha Miranda", price: 90.00, status: "disponivel" },
        { id: "156", name: "Rocinha", price: null, status: "indisponivel" },
        { id: "157", name: "Salgueiro (São Gonçalo)", price: 180.00, status: "disponivel" },
        { id: "158", name: "Sampaio", price: 90.00, status: "disponivel" },
        { id: "159", name: "Santa Cruz", price: 130.00, status: "disponivel" },
        { id: "160", name: "Santa Cruz da Serra", price: 150.00, status: "disponivel" },
        { id: "161", name: "Santa Eugênia", price: 90.00, status: "disponivel" },
        { id: "162", name: "Santa Teresa", price: 100.00, status: "disponivel" },
        { id: "163", name: "Santíssimo", price: 90.00, status: "disponivel" },
        { id: "164", name: "São Conrado", price: null, status: "indisponivel" },
        { id: "165", name: "São Cristóvão", price: 90.00, status: "disponivel" },
        { id: "166", name: "São Francisco Xavier", price: 90.00, status: "disponivel" },
        { id: "167", name: "São João de Meriti", price: 90.00, status: "disponivel" },
        { id: "168", name: "Saracuruna", price: 120.00, status: "disponivel" },
        { id: "169", name: "Senador Camará", price: 90.00, status: "disponivel" },
        { id: "170", name: "Senador Vasconcelos", price: 90.00, status: "disponivel" },
        { id: "171", name: "Sepetiba", price: 130.00, status: "disponivel" },
        { id: "172", name: "Tanque", price: 90.00, status: "disponivel" },
        { id: "173", name: "Taquara", price: 90.00, status: "disponivel" },
        { id: "174", name: "Tijuca", price: 100.00, status: "disponivel" },
        { id: "175", name: "Tinguá (Nova Iguaçu)", price: 120.00, status: "disponivel" },
        { id: "176", name: "Tijuquinha", price: 90.00, status: "disponivel" },
        { id: "177", name: "Todos os Santos", price: 90.00, status: "disponivel" },
        { id: "178", name: "Tomás Coelho", price: 90.00, status: "disponivel" },
        { id: "179", name: "Triagem", price: 90.00, status: "disponivel" },
        { id: "180", name: "Tribobó (São Gonçalo)", price: 180.00, status: "disponivel" },
        { id: "181", name: "Turiaçu", price: 90.00, status: "disponivel" },
        { id: "182", name: "Urca", price: 90.00, status: "disponivel" },
        { id: "183", name: "Urucrânia", price: 90.00, status: "disponivel" },
        { id: "184", name: "Usina", price: 90.00, status: "disponivel" },
        { id: "185", name: "Vargem Grande", price: 120.00, status: "disponivel" },
        { id: "186", name: "Vargem Pequena", price: 120.00, status: "disponivel" },
        { id: "187", name: "Vaz Lobo", price: 90.00, status: "disponivel" },
        { id: "188", name: "Vicente de Carvalho", price: 90.00, status: "disponivel" },
        { id: "189", name: "Vidigal", price: 130.00, status: "disponivel" },
        { id: "190", name: "Vigário Geral", price: 90.00, status: "disponivel" },
        { id: "191", name: "Vila da Penha", price: 100.00, status: "disponivel" },
        { id: "192", name: "Vila do João", price: 100.00, status: "disponivel" },
        { id: "193", name: "Vila Isabel", price: 100.00, status: "disponivel" },
        { id: "194", name: "Vila Kennedy", price: 90.00, status: "disponivel" },
        { id: "195", name: "Vila Militar", price: 90.00, status: "disponivel" },
        { id: "196", name: "Vila Valqueire", price: 90.00, status: "disponivel" },
        { id: "197", name: "Nova Iguaçu (Próximo ao Centro)", price: 90.00, status: "disponivel" },
        { id: "198", name: "Vista Alegre", price: 80.00, status: "disponivel" },
        { id: "199", name: "Xerém", price: 200.00, status: "disponivel" },
        { id: "200", name: "Zumbi", price: 150.00, status: "disponivel" },
        { id: "201", name: "Macaé", price: 750.00, status: "disponivel" },
        { id: "202", name: "Rio das Ostras", price: 700.00, status: "disponivel" },
        { id: "203", name: "Búzios", price: 700.00, status: "disponivel" },
        { id: "204", name: "Cabo Frio", price: 600.00, status: "disponivel" },
        { id: "205", name: "Arraial do Cabo", price: 600.00, status: "disponivel" },
        { id: "206", name: "Unamar", price: 600.00, status: "disponivel" },
        { id: "207", name: "São Pedro da Aldeia", price: 580.00, status: "disponivel" },
        { id: "208", name: "Iguaba Grande", price: 580.00, status: "disponivel" },
        { id: "209", name: "Araruama", price: 500.00, status: "disponivel" },
        { id: "210", name: "Saquarema", price: 350.00, status: "disponivel" },
        { id: "211", name: "Sampaio Correia", price: 300.00, status: "disponivel" },
        { id: "212", name: "Maricá", price: 250.00, status: "disponivel" },
        { id: "213", name: "Rio Bonito", price: 250.00, status: "disponivel" },
        { id: "214", name: "Tanguá", price: 250.00, status: "disponivel" },
        { id: "215", name: "Itaboraí", price: 230.00, status: "disponivel" },
        { id: "216", name: "São Gonçalo", price: 180.00, status: "disponivel" },
        { id: "217", name: "Barra Mansa", price: 700.00, status: "disponivel" },
        { id: "218", name: "Volta Redonda", price: 500.00, status: "disponivel" },
        { id: "219", name: "Barra do Piraí", price: 550.00, status: "disponivel" },
        { id: "220", name: "Piraí", price: 450.00, status: "disponivel" },
        { id: "221", name: "Engenheiro Paulo de Frontin", price: 500.00, status: "disponivel" },
        { id: "222", name: "Mendes", price: 450.00, status: "disponivel" },
        { id: "223", name: "Mangaratiba", price: 380.00, status: "disponivel" },
        { id: "224", name: "Praia Grande", price: 350.00, status: "disponivel" },
        { id: "225", name: "Coroa Grande", price: 300.00, status: "disponivel" },
        { id: "226", name: "Itaguaí (Centro)", price: 180.00, status: "disponivel" },
        { id: "227", name: "Itacuruçá", price: 280.00, status: "disponivel" },
        { id: "228", name: "Seropédica", price: 180.00, status: "disponivel" },
        { id: "229", name: "Nova Friburgo", price: 750.00, status: "disponivel" },
        { id: "230", name: "Cachoeiras de Macacu", price: 500.00, status: "disponivel" },
        { id: "231", name: "Teresópolis", price: 380.00, status: "disponivel" },
        { id: "232", name: "Petrópolis", price: 300.00, status: "disponivel" },
        { id: "233", name: "Guapimirim", price: 280.00, status: "disponivel" },
        { id: "234", name: "Magé", price: 180.00, status: "disponivel" },
        { id: "235", name: "Três Rios", price: 900.00, status: "disponivel" }
    ];

    const search = document.getElementById("search");
    const clearSearch = document.getElementById("clearSearch");
    const results = document.getElementById("results");
    const count = document.getElementById("count");

    const formPanel = document.getElementById("formPanel");
    const formTitle = document.getElementById("formTitle");
    const form = document.getElementById("form");
    const district = document.getElementById("district");
    const price = document.getElementById("price");
    const statusSelect = document.getElementById("status");

    const toast = document.getElementById("toast");
    const saveBtn = document.getElementById("saveBtn");
    const toggleForm = document.getElementById("toggleForm");
    const closeForm = document.getElementById("closeForm");
    const cancelBtn = document.getElementById("cancelBtn");

    const adminToggleBtn = document.getElementById("adminToggleBtn");
    const modeLabel = document.getElementById("modeLabel");
    const statusBox = document.querySelector(".status");

    const authModal = document.getElementById("authModal");
    const authForm = document.getElementById("authForm");
    const adminPassword = document.getElementById("adminPassword");
    const authError = document.getElementById("authError");
    const closeAuthModal = document.getElementById("closeAuthModal");
    const cancelAuthBtn = document.getElementById("cancelAuthBtn");

    let editingId = null;
    let isAdmin = false;
    let pendingAction = null;
    let entries = [];
    let isSeedingCloud = false;

    // =====================================
    // FUNÇÕES DE BANCO NA NUVEM (SUPABASE)
    // =====================================

    function normalizeCloudRow(row) {
        return {
            id: String(row.id),
            name: row.name,
            price: row.price === null || row.price === undefined ? null : Number(row.price),
            status: row.status || (row.price === null || row.price === undefined ? "indisponivel" : "disponivel")
        };
    }

    function saveLocalCache() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
        } catch (error) {
            console.warn("Cache local indisponível:", error);
        }
    }

    async function seedInitialEntriesToCloud() {
        if (isSeedingCloud) return entries;
        isSeedingCloud = true;

        try {
            // Verifica novamente direto no banco para evitar duplicar se duas abas abrirem juntas
            const checkRes = await fetch(`${SUPABASE_TABLE}?select=id&limit=1`, {
                headers: supabaseHeaders
            });
            if (checkRes.ok) {
                const existing = await checkRes.json();
                if (Array.isArray(existing) && existing.length > 0) {
                    const fullRes = await fetch(`${SUPABASE_TABLE}?select=*&order=name.asc`, {
                        headers: supabaseHeaders
                    });
                    if (fullRes.ok) {
                        const rows = await fullRes.json();
                        return rows.map(normalizeCloudRow);
                    }
                }
            }

            const payload = initialEntries.map(item => ({
                name: item.name,
                price: item.price === null || item.price === undefined ? null : Number(item.price),
                status: item.status || (item.price === null || item.price === undefined ? "indisponivel" : "disponivel")
            }));

            const seedRes = await fetch(SUPABASE_TABLE, {
                method: "POST",
                headers: supabaseHeaders,
                body: JSON.stringify(payload)
            });

            if (!seedRes.ok) {
                throw new Error(`Falha ao enviar lista inicial (${seedRes.status})`);
            }

            const insertedRows = await seedRes.json();
            return insertedRows
                .map(normalizeCloudRow)
                .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
        } finally {
            isSeedingCloud = false;
        }
    }

    async function loadFromCloud() {
        try {
            const response = await fetch(`${SUPABASE_TABLE}?select=*&order=name.asc`, {
                headers: supabaseHeaders
            });

            if (!response.ok) {
                throw new Error(`Erro HTTP ${response.status}`);
            }

            const rows = await response.json();

            if (Array.isArray(rows) && rows.length === 0) {
                if (count) count.textContent = "Preparando tabela inicial na nuvem...";
                entries = await seedInitialEntriesToCloud();
            } else {
                entries = Array.isArray(rows)
                    ? rows.map(normalizeCloudRow).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
                    : [...initialEntries];
            }

            saveLocalCache();
        } catch (error) {
            console.error("Erro ao carregar dados do Supabase:", error);
            try {
                const saved = localStorage.getItem(STORAGE_KEY);
                entries = saved ? JSON.parse(saved) : [...initialEntries];
            } catch (_) {
                entries = [...initialEntries];
            }
            showToast("Sem conexão com a nuvem no momento. Exibindo cópia local.");
        }
    }

    async function createInCloud(itemData) {
        const response = await fetch(SUPABASE_TABLE, {
            method: "POST",
            headers: supabaseHeaders,
            body: JSON.stringify({
                name: itemData.name,
                price: itemData.price,
                status: itemData.status
            })
        });

        if (!response.ok) {
            throw new Error(`Erro ao salvar no Supabase (${response.status})`);
        }

        const [createdRow] = await response.json();
        return normalizeCloudRow(createdRow);
    }

    async function updateInCloud(id, itemData) {
        const response = await fetch(`${SUPABASE_TABLE}?id=eq.${encodeURIComponent(id)}`, {
            method: "PATCH",
            headers: supabaseHeaders,
            body: JSON.stringify({
                name: itemData.name,
                price: itemData.price,
                status: itemData.status
            })
        });

        if (!response.ok) {
            throw new Error(`Erro ao atualizar no Supabase (${response.status})`);
        }

        const [updatedRow] = await response.json();
        return updatedRow ? normalizeCloudRow(updatedRow) : { id: String(id), ...itemData };
    }

    async function deleteInCloud(id) {
        const response = await fetch(`${SUPABASE_TABLE}?id=eq.${encodeURIComponent(id)}`, {
            method: "DELETE",
            headers: supabaseHeaders
        });

        if (!response.ok) {
            throw new Error(`Erro ao excluir no Supabase (${response.status})`);
        }
    }

    // =====================================
    // CONTROLE DE ACESSO DA ADMINISTRADORA
    // =====================================

    function updateAdminUI() {
        if (toggleForm) {
            toggleForm.classList.toggle("hidden", !isAdmin);
        }

        if (isAdmin) {
            if (adminToggleBtn) adminToggleBtn.textContent = "Sair do admin";
            if (modeLabel) modeLabel.textContent = "Modo administradora";
            if (statusBox) statusBox.classList.add("admin-active");
        } else {
            if (adminToggleBtn) adminToggleBtn.textContent = "Acesso admin";
            if (modeLabel) modeLabel.textContent = "Sistema de consulta";
            if (statusBox) statusBox.classList.remove("admin-active");
            closeFormPanel();
        }

        render();
    }

    function openAuthModal(actionAfterAuth = null) {
        if (!authModal) return;
        pendingAction = actionAfterAuth;
        if (authError) authError.textContent = "";
        if (adminPassword) adminPassword.value = "";
        authModal.classList.remove("hidden");
        if (adminPassword) adminPassword.focus();
    }

    function hideAuthModal() {
        if (!authModal) return;
        pendingAction = null;
        if (authError) authError.textContent = "";
        if (adminPassword) adminPassword.value = "";
        authModal.classList.add("hidden");
    }

    function requireAdmin(action) {
        if (isAdmin) {
            action();
            return;
        }
        openAuthModal(action);
    }

    if (adminToggleBtn) {
        adminToggleBtn.addEventListener("click", () => {
            if (isAdmin) {
                isAdmin = false;
                updateAdminUI();
            } else {
                openAuthModal(null);
            }
        });
    }

    if (authForm) {
        authForm.addEventListener("submit", event => {
            event.preventDefault();
            const typed = adminPassword ? adminPassword.value : "";
            if (typed === ADMIN_PASSCODE) {
                const actionToRun = pendingAction;
                isAdmin = true;
                hideAuthModal();
                updateAdminUI();
                if (typeof actionToRun === "function") {
                    actionToRun();
                }
            } else {
                if (authError) authError.textContent = "Senha incorreta. Tente novamente.";
                if (adminPassword) adminPassword.select();
            }
        });
    }

    if (closeAuthModal) closeAuthModal.addEventListener("click", hideAuthModal);
    if (cancelAuthBtn) cancelAuthBtn.addEventListener("click", hideAuthModal);

    if (authModal) {
        authModal.addEventListener("click", event => {
            if (event.target === authModal) {
                hideAuthModal();
            }
        });
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && authModal && !authModal.classList.contains("hidden")) {
            hideAuthModal();
        }
    });

    // =====================================
    // NORMALIZAR PESQUISA
    // =====================================

    function normalize(value) {
        return String(value || "")
            .toLocaleLowerCase("pt-BR")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    // =====================================
    // FORMATAR VALORES EM REAIS
    // =====================================

    function money(value) {
        return Number(value).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // =====================================
    // MENSAGENS DO SISTEMA
    // =====================================

    function showToast(message) {
        if (toast) {
            toast.textContent = message;
        }
    }

    // =====================================
    // MOSTRAR RESULTADOS DA PESQUISA
    // =====================================

    function render() {
        if (!search || !results || !count) return;

        const term = normalize(search.value);
        results.innerHTML = "";

        if (!term) {
            count.textContent = "Digite para pesquisar";
            return;
        }

        const matches = entries
            .filter(item => normalize(item.name).includes(term))
            .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

        count.textContent = matches.length === 1
            ? "1 bairro encontrado"
            : `${matches.length} bairros encontrados`;

        if (matches.length === 0) {
            const box = document.createElement("div");
            box.className = "empty";

            const symbol = document.createElement("div");
            symbol.className = "empty-symbol";
            symbol.textContent = "⌕";

            const title = document.createElement("strong");
            title.textContent = "Bairro não encontrado";

            const message = document.createElement("p");
            message.textContent = "Tente outro trecho do nome ou verifique a grafia da localidade.";

            box.append(symbol, title, message);
            results.appendChild(box);
            return;
        }

        matches.forEach(item => {
            const card = document.createElement("article");
            card.className = "result";

            const place = document.createElement("div");
            place.className = "place";

            const pin = document.createElement("div");
            pin.className = "pin";
            pin.textContent = "⌖";

            const info = document.createElement("div");

            const name = document.createElement("div");
            name.className = "place-name";
            name.textContent = item.name;

            const label = document.createElement("div");
            label.className = "place-label";
            label.textContent = "Valor do frete";

            info.append(name, label);
            place.append(pin, info);

            const side = document.createElement("div");
            side.className = "result-side";

            const amount = document.createElement("div");
            amount.className = "price";

            if (
                item.status === "indisponivel" ||
                item.price === null ||
                item.price === undefined
            ) {
                amount.textContent = "Não fazemos";
                amount.classList.add("unavailable");
            } else {
                amount.textContent = money(item.price);
            }

            side.append(amount);

            if (isAdmin) {
                const actions = document.createElement("div");
                actions.className = "row-actions";

                const edit = document.createElement("button");
                edit.type = "button";
                edit.className = "mini";
                edit.textContent = "Editar";
                edit.addEventListener("click", () => {
                    requireAdmin(() => startEdit(item));
                });

                const del = document.createElement("button");
                del.type = "button";
                del.className = "mini delete";
                del.textContent = "Excluir";
                del.addEventListener("click", () => {
                    requireAdmin(() => removeItem(item.id));
                });

                actions.append(edit, del);
                side.append(actions);
            }

            card.append(place, side);
            results.appendChild(card);
        });
    }

    // =====================================
    // ABRIR / FECHAR FORMULÁRIO
    // =====================================

    function syncPriceState() {
        if (!statusSelect || !price) return;
        const isUnavailable = statusSelect.value === "indisponivel";
        price.disabled = isUnavailable;
        if (isUnavailable) {
            price.value = "";
        }
    }

    function openCreateForm() {
        if (!formPanel || !form) return;
        editingId = null;
        form.reset();
        if (statusSelect) statusSelect.value = "disponivel";
        syncPriceState();
        if (formTitle) formTitle.textContent = "Adicionar local";
        if (saveBtn) saveBtn.textContent = "Salvar local";
        if (toggleForm) toggleForm.innerHTML = "<span>−</span> Fechar cadastro";
        formPanel.classList.remove("hidden");
        showToast("");
        if (district) district.focus();
        formPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function startEdit(item) {
        if (!formPanel) return;
        editingId = item.id;

        const isUnavailable = item.status === "indisponivel";
        if (district) district.value = item.name;
        if (statusSelect) statusSelect.value = isUnavailable ? "indisponivel" : "disponivel";
        if (price) {
            price.disabled = isUnavailable;
            price.value = !isUnavailable && item.price !== null && item.price !== undefined
                ? item.price
                : "";
        }

        if (formTitle) formTitle.textContent = "Editar local";
        if (saveBtn) saveBtn.textContent = "Salvar alteração";
        if (toggleForm) toggleForm.innerHTML = "<span>＋</span> Adicionar local";

        formPanel.classList.remove("hidden");
        showToast("Editando: " + item.name);

        if (district) district.focus();
        formPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function closeFormPanel() {
        editingId = null;
        if (form) form.reset();
        if (price) price.disabled = false;
        showToast("");
        if (formTitle) formTitle.textContent = "Adicionar local";
        if (saveBtn) saveBtn.textContent = "Salvar local";
        if (toggleForm) toggleForm.innerHTML = "<span>＋</span> Adicionar local";
        if (formPanel) formPanel.classList.add("hidden");
    }

    // =====================================
    // EXCLUIR LOCAL
    // =====================================

    async function removeItem(id) {
        const item = entries.find(entry => String(entry.id) === String(id));
        if (!item) return;

        const confirmation = confirm(`Excluir o cadastro de "${item.name}"?`);
        if (!confirmation) return;

        try {
            showToast("Excluindo...");
            await deleteInCloud(id);

            entries = entries.filter(entry => String(entry.id) !== String(id));
            saveLocalCache();
            render();

            if (String(editingId) === String(id)) {
                closeFormPanel();
            }

            showToast("Cadastro excluído.");
        } catch (error) {
            console.error("Erro ao excluir local:", error);
            showToast("Erro ao excluir na nuvem. Tente novamente.");
        }
    }

    // =====================================
    // PESQUISA E CONTROLES
    // =====================================

    if (search) search.addEventListener("input", render);

    if (clearSearch) {
        clearSearch.addEventListener("click", () => {
            if (search) {
                search.value = "";
                render();
                search.focus();
            }
        });
    }

    if (statusSelect) statusSelect.addEventListener("change", syncPriceState);

    if (toggleForm) {
        toggleForm.addEventListener("click", () => {
            requireAdmin(() => {
                const isHidden = formPanel && formPanel.classList.contains("hidden");
                if (isHidden || editingId !== null) {
                    openCreateForm();
                } else {
                    closeFormPanel();
                }
            });
        });
    }

    if (closeForm) closeForm.addEventListener("click", closeFormPanel);
    if (cancelBtn) cancelBtn.addEventListener("click", closeFormPanel);

    // =====================================
    // CADASTRAR OU ATUALIZAR LOCAL
    // =====================================

    if (form) {
        form.addEventListener("submit", async event => {
            event.preventDefault();

            if (!isAdmin) {
                openAuthModal();
                return;
            }

            const name = district ? district.value.trim().replace(/\s+/g, " ") : "";
            const selectedStatus = statusSelect && statusSelect.value === "indisponivel"
                ? "indisponivel"
                : "disponivel";
            const rawPrice = price ? price.value.trim() : "";
            const numericPrice = rawPrice === "" ? null : Number(rawPrice);

            if (!name) {
                showToast("Informe o nome do bairro ou cidade.");
                return;
            }

            if (selectedStatus === "disponivel") {
                if (rawPrice === "" || !Number.isFinite(numericPrice) || numericPrice < 0) {
                    showToast("Informe um valor de frete válido (0 ou maior).");
                    return;
                }
            }

            const finalPrice = selectedStatus === "indisponivel" ? null : numericPrice;

            const duplicate = entries.find(item =>
                normalize(item.name) === normalize(name) &&
                String(item.id) !== String(editingId)
            );

            if (duplicate) {
                showToast("Esse local já está cadastrado. Edite o cadastro existente.");
                return;
            }

            if (saveBtn) saveBtn.disabled = true;

            try {
                if (editingId !== null) {
                    showToast("Salvando alteração...");
                    const updatedItem = await updateInCloud(editingId, {
                        name,
                        price: finalPrice,
                        status: selectedStatus
                    });

                    entries = entries.map(item =>
                        String(item.id) === String(editingId) ? updatedItem : item
                    );
                    showToast("Cadastro atualizado para todos.");
                } else {
                    showToast("Salvando local...");
                    const createdItem = await createInCloud({
                        name,
                        price: finalPrice,
                        status: selectedStatus
                    });

                    entries.push(createdItem);
                    showToast("Local cadastrado para todos.");
                }

                entries.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
                saveLocalCache();
                if (search) search.value = name;
                render();

                setTimeout(closeFormPanel, 650);
            } catch (error) {
                console.error("Erro ao salvar local:", error);
                showToast("Erro ao salvar na nuvem. Tente novamente.");
            } finally {
                if (saveBtn) saveBtn.disabled = false;
            }
        });
    }

    // =====================================
    // INICIALIZAR SISTEMA
    // =====================================

    (async () => {
        if (count) count.textContent = "Carregando tabela...";
        await loadFromCloud();
        updateAdminUI();
    })();
})();