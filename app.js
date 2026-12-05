
const welcomeScreen = document.getElementById("welcomeScreen");
const mapScreen = document.getElementById("mapScreen");
const storyScreen = document.getElementById("storyScreen");

const startButton = document.getElementById("startButton");
const backButton = document.getElementById("backButton");
const storyBackButton = document.getElementById("storyBackButton");
const collectionScreen = document.getElementById("collectionScreen");
const openCollectionButton = document.getElementById("openCollectionButton");
const collectionBackButton = document.getElementById("collectionBackButton");

let playerXP = Number(localStorage.getItem("playerXP")) || 0;

let completedMissions =
    Number(localStorage.getItem("completedMissions")) || 0;

let currentQuestion = 0;
let answeredQuestions = [];
let currentMission = 0;


const missionStories = [
    {
        subtitle: "BİRİNCİ DESTAN",
        title: "BOĞAÇ HAN",
        description: "Bir yiğidin adını kazandığı destan...",
        content: `
            <p>Oğuzların yaşadığı eski zamanlarda Dirse Han'ın bir çocuğu yoktu. Bu durum onu üzüyordu. Eşi, ona bir şölen düzenlemesini ve ihtiyaç sahiplerini sevindirmesini önerdi.</p>

            <p>Zaman geçti ve Dirse Han'ın bir oğlu dünyaya geldi. Yıllar sonra Bayındır Han'ın düzenlediği bir şölende genç delikanlı, azgın bir boğayla karşı karşıya geldi. Cesaretini göstererek boğayı alt etmeyi başardı.</p>

            <p>Bu yiğitliği gören Dede Korkut, ona Boğaç adını verdi. Çünkü Oğuz geleneğinde ad kazanmak, gösterilen yiğlikle anlam kazanıyordu.</p>
        `,
        note: "✧ Düşün: Bir insanın kimliği yalnızca doğuştan gelen özellikleriyle mi, yoksa yaptıklarıyla mı şekillenir?"
    },
    {
        subtitle: "İKİNCİ DESTAN",
        title: "BOĞAÇ HAN",
        description: "Olayların ardındaki anlamı keşfet...",
        content: `
            <p>Boğaç Han'ın hikâyesinde aile bağları, güven ve toplumsal ilişkiler önemli bir yer tutar.</p>
            <p>Dirse Han'ın çevresindeki kişilerin sözlerine inanması, baba ile oğul arasındaki ilişkiyi değiştirir.</p>
            <p>Boğaç Han'ın annesinin çabası ve oğlunun babasını kurtarması, aile bağlarının önemini ortaya koyar.</p>
        `,
        note: "✧ Düşün: İnsanlar başkalarının sözlerine inanmadan önce neden olayları araştırmalıdır?"
    },
    {
        subtitle: "ÜÇÜNCÜ DESTAN",
        title: "DELİ DUMRUL",
        description: "Bir yiğidin yaşamın değerini öğrendiği destan...",
        content: `
            <p>Oğuz ilinde Deli Dumrul adında yiğit bir kişi yaşardı. Kuru bir çayın üzerine köprü yaptırmış, köprüden geçenlerden ve geçmeyenlerden para almaya başlamıştı. Gücünü herkese göstermek istiyordu.</p>

            <p>Bir gün köprüsünün yakınında bir yiğidin öldüğünü öğrendi. Ölümün nedenini araştırınca Azrail'in adını duydu. Öfkeyle Azrail'i karşısına çıkarmak istedi. Ancak Azrail ile karşılaşınca kendi gücünün sınırlı olduğunu anladı.</p>

            <p>Canının bağışlanması için anne ve babasından yardım istedi. İkisi de canlarını vermeyi kabul etmedi. Bunun üzerine eşi, Deli Dumrul'un yaşaması için kendi canını vermeye razı oldu. Bu büyük bağlılık karşısında Deli Dumrul'un düşünceleri değişti.</p>
        `,
        note: "✧ Düşün: Bir insanın yaşamın değerini anlaması için kendi gücünün sınırlarıyla karşılaşması gerekir mi?"
    }

    ,
    {
        subtitle: "DÖRDÜNCÜ DESTAN",
        title: "BAMSI BEYREK",
        description: "Yıllara meydan okuyan bir sadakat hikâyesi...",
        content: `
            <p>Bay Büre Bey'in oğlu Bamsı Beyrek, yiğitliğiyle tanınan bir Oğuz delikanlısıydı. Bir gün Banı Çiçek ile karşılaştı. İkisi de birbirlerinin cesaretini ve yeteneklerini sınadı. Zamanla birbirlerine bağlandılar.</p>

            <p>Ancak Beyrek, düşmanları tarafından tutsak edildi ve uzun yıllar yurdundan uzak kaldı. Ondan haber alınamayınca öldüğü düşünüldü. Banı Çiçek ise Beyrek'e olan bağlılığını koruyarak onu bekledi.</p>

            <p>Yıllar sonra esaretten kurtulan Beyrek yurduna döndü. Çevresinde yaşanan değişiklikleri öğrenmek için kimliğini hemen açıklamadı. Gerçekleri öğrendikten sonra kendisini tanıttı ve Banı Çiçek'e kavuştu.</p>
        `,
        note: "✧ Düşün: Sadakat, zor zamanlarda verilen kararlarla mı anlaşılır?"
    }

];



// BİRİNCİ GÖREVİN SORULARI

const questions = [
    {
        question: "Dirse Han'ı üzen temel durum neydi?",
        answers: [
            "Bir çocuğunun olmaması",
            "Savaşta yenilmesi",
            "Oğuz diyarından ayrılması",
            "Atını kaybetmesi"
        ],
        correct: 0,
        explanation: "Dirse Han'ın çocuğunun olmaması onu üzüyordu."
    },
    {
        question: "Boğaç Han, adını hangi davranışı sonucunda kazandı?",
        answers: [
            "Bir şölen düzenleyerek",
            "Azgın boğayı alt ederek",
            "Bir savaşı yöneterek",
            "Bir at yarışı kazanarak"
        ],
        correct: 1,
        explanation: "Dede Korkut, boğayı alt eden yiğide Boğaç adını verdi."
    },
    {
        question: "Hikâyede ad kazanma geleneği bize öncelikle neyi gösterir?",
        answers: [
            "İsimlerin rastgele verildiğini",
            "Yalnızca soylu kişilerin değerli olduğunu",
            "Yiğitlik ve başarıların toplumsal kimlik kazandırdığını",
            "İnsanların yalnızca fiziksel güçle değerlendirildiğini"
        ],
        correct: 2,
        explanation: "Hikâyede ad kazanmak, kişinin gösterdiği yiğitlikle ilişkilendirilir."
    }
];


// İKİNCİ GÖREVİN SORULARI

const secondQuestions = [
    {
        question: "Dirse Han'ın eşinin, Boğaç Han'ı kurtarmak için verdiği mücadele hikâyede hangi düşünceyi daha güçlü biçimde yansıtır?",
        answers: [
            "Aile içindeki bağlılığın, toplumsal baskılardan daha güçlü olabileceğini",
            "Bireyin toplumdaki konumunu yalnızca ailesinin belirlediğini",
            "Aile üyeleri arasındaki anlaşmazlıkların ancak güç kullanılarak çözülebileceğini",
            "Bir kişinin değerinin, başkaları tarafından tanınmasına bağlı olduğunu"
        ],
        correct: 0,
        explanation: "Anne, oğlunu korumak için harekete geçerek aile bağlarının ve bağlılığın önemini gösterir."
    },
    {
        question: "Dirse Han'ın oğluna karşı düşmanca davranmasında çevresindeki kişilerin etkisi, hikâyede hangi soruna dikkat çeker?",
        answers: [
            "Toplumsal düzenin yalnızca yöneticilerin kararlarıyla korunabileceğine",
            "Yanlış bilginin ve yönlendirmenin insanlar arasındaki güveni zedeleyebileceğine",
            "Bir kişinin çevresindekilere güvenmesinin her durumda doğru olduğuna",
            "Toplum içinde saygınlık kazanmanın aile ilişkilerinden bağımsız olduğuna"
        ],
        correct: 1,
        explanation: "Dirse Han, çevresinden aldığı yanlış yönlendirmeler sonucunda oğluna karşı tutumunu değiştirir. Hikâye, sorgulanmayan bilginin sonuçlarını gösterir."
    },
    {
        question: "Boğaç Han'ın kendisine yapılan haksızlığa rağmen babasını kurtarması, karakterinin hangi yönünü ön plana çıkarır?",
        answers: [
            "Toplumsal saygınlığını korumak için mücadele etmesini",
            "Geçmişte yaşanan olayları tamamen önemsiz görmesini",
            "Aile bağlarını koruma ve bağışlama yönündeki tutumunu",
            "Gücünü çevresindekilere kabul ettirme isteğini"
        ],
        correct: 2,
        explanation: "Boğaç Han'ın davranışı, intikam yerine aile bağlarını ve bağışlamayı öne çıkarır."
    }
];


// ÜÇÜNCÜ GÖREVİN SORULARI

const thirdQuestions = [
    {
        question: "Deli Dumrul'un kuru çayın üzerine köprü yaptırıp geçenlerden para alması, başlangıçta hangi özelliğini gösterir?",
        answers: [
            "Toplumun ihtiyaçlarını karşılamaya yönelik sorumluluk duygusunu",
            "Gücünü ve ününü başkalarına kanıtlama isteğini",
            "Ticaret yoluyla Oğuzların refahını artırma amacını",
            "Doğal kaynakları korumaya yönelik duyarlılığını"
        ],
        correct: 1,
        explanation: "Deli Dumrul, köprüsü ve aldığı geçiş ücretleriyle gücünü ve ününü göstermeye çalışır."
    },
    {
        question: "Azrail ile karşılaşması Deli Dumrul'un düşüncelerinde nasıl bir değişime yol açar?",
        answers: [
            "Gücünün her sorunu çözebileceğine daha fazla inanır.",
            "Ölümün yalnızca güçsüz insanların başına geldiğini düşünür.",
            "İnsanın yaşamı üzerinde mutlak bir güce sahip olmadığını fark eder.",
            "Toplumdan uzaklaşarak yalnız yaşamaya karar verir."
        ],
        correct: 2,
        explanation: "Azrail ile karşılaşması, Deli Dumrul'un kendi gücünün sınırlarını ve insan yaşamının geçiciliğini fark etmesini sağlar."
    },
    {
        question: "Deli Dumrul'un anne ve babası yardım etmeyi reddederken eşinin kendi canını vermeyi kabul etmesi hangi karşıtlığı ortaya koyar?",
        answers: [
            "Toplumsal statü ile ekonomik güç arasındaki farkı",
            "Korku ile cesaretin her zaman aynı sonuçları doğurduğunu",
            "Bireysel çıkar ile toplumsal sorumluluğun birbirinden ayrılamayacağını",
            "Fedakârlık ve bağlılığın insan ilişkilerindeki önemini"
        ],
        correct: 3,
        explanation: "Eşinin fedakârlığı, sevgi ve bağlılığın güçlü bir örneğidir."
    }
];

const fourthQuestions = [
    {
        question: "Bamsı Beyrek'in uzun süre yurdundan uzak kalması, hikâyede en çok hangi temanın gelişmesini sağlar?",
        answers: [
            "Güç ve iktidar mücadelesi",
            "Sadakat ve sabır",
            "Ekonomik çıkar çatışması",
            "Toplumsal sınıflar arasındaki rekabet"
        ],
        correct: 1,
        explanation: "Beyrek'in esareti ve Banı Çiçek'in onu beklemesi, sadakat ve sabır temalarını öne çıkarır."
    },
    {
        question: "Beyrek'in yurda döndüğünde kimliğini hemen açıklamaması nasıl yorumlanabilir?",
        answers: [
            "Geçmişteki bütün bağlarını koparmak istemesi",
            "Kendisini toplumdan üstün görmesi",
            "Değişen koşulları ve çevresindeki insanları anlamaya çalışması",
            "Banı Çiçek'i unuttuğunu göstermek istemesi"
        ],
        correct: 2,
        explanation: "Beyrek'in kimliğini gizlemesi, çevresindeki gelişmeleri anlamasına ve gerçekleri öğrenmesine imkân verir."
    },
    {
        question: "Banı Çiçek'in Beyrek'i beklemeyi sürdürmesi hangi değeri temsil eder?",
        answers: [
            "Sadakat ve bağlılık",
            "Maddi kazanç beklentisi",
            "Toplumsal güç arzusu",
            "Bağımsızlık isteği"
        ],
        correct: 0,
        explanation: "Banı Çiçek'in tutumu, sevgiye ve verdiği söze bağlılığı temsil eder."
    }
];


const finalQuestions = [
    {
        question: "Boğaç Han'ın kendisine yapılan haksızlığa rağmen babasını kurtarması, aşağıdaki yargılardan hangisini destekler?",
        answers: [
            "Kişisel başarıların aile ilişkilerinden daha önemli olduğunu",
            "Aile sorumluluğunun kişisel kırgınlıklara rağmen sürdürülebileceğini",
            "Toplumsal saygınlığın yalnızca güç kullanılarak kazanıldığını",
            "Geçmişte yaşanan anlaşmazlıkların her zaman unutulduğunu"
        ],
        correct: 1,
        explanation: "Boğaç Han'ın davranışı, yaşadığı haksızlığa rağmen aile sorumluluğunu yerine getirmesini gösterir."
    },
    {
        question: "Dirse Han, çevresinden duyduklarını araştırmadan kabul etmek yerine farklı kaynaklardan doğrulasaydı hikâyenin hangi yönü değişebilirdi?",
        answers: [
            "Boğaç Han'ın ad kazanma geleneği ortadan kalkabilirdi.",
            "Oğuz toplumundaki bütün anlaşmazlıklar sona erebilirdi.",
            "Yanlış yönlendirme sonucunda baba ile oğul arasında yaşanan çatışma önlenebilirdi.",
            "Dede Korkut'un hikâyedeki rolü tamamen değişebilirdi."
        ],
        correct: 2,
        explanation: "Bilgiyi sorgulamak ve doğrulamak, yanlış yönlendirmenin yol açtığı çatışmanın önüne geçebilirdi."
    },
    {
        question: "Deli Dumrul'un başlangıçtaki davranışları ile Azrail'le karşılaştıktan sonraki tutumu arasındaki fark neyi gösterir?",
        answers: [
            "İnsanın yaşadığı deneyimlerin düşüncelerini değiştirebileceğini",
            "Toplumsal gücün her durumda insanı koruyabileceğini",
            "İnsanın korkularını yalnızca başkalarına aktarabileceğini",
            "Gücün zamanla bütün sorunları ortadan kaldıracağını"
        ],
        correct: 0,
        explanation: "Deli Dumrul, yaşadığı karşılaşma sonucunda kendi gücünün sınırlarını fark eder ve düşüncelerini yeniden değerlendirir."
    },
    {
        question: "Deli Dumrul'un anne ve babasıyla eşinin farklı tepkileri birlikte değerlendirildiğinde hangi sonuca ulaşılabilir?",
        answers: [
            "Akrabalık bağı her zaman aynı davranış biçimini doğurur.",
            "İnsanların davranışları yalnızca toplumsal konumlarıyla açıklanabilir.",
            "Fedakârlık yalnızca zorunluluk durumlarında ortaya çıkar.",
            "İnsan ilişkilerinde bağlılık, zor zamanlarda farklı davranışlarla ortaya çıkabilir."
        ],
        correct: 3,
        explanation: "Hikâyede kişilerin ölüm karşısındaki farklı tutumları, bağlılık ve fedakârlık kavramlarını düşündürür."
    },
    {
        question: "Bamsı Beyrek'in yurduna döndüğünde çevresindeki değişimleri gözlemlemesi, hangi davranış biçiminin önemini ortaya koyar?",
        answers: [
            "Karar vermeden önce koşulları değerlendirmeyi",
            "Geçmişteki bütün ilişkileri reddetmeyi",
            "Toplumsal konumu kişisel ilişkilerin önünde tutmayı",
            "Karşılaştığı sorunlardan uzaklaşmayı"
        ],
        correct: 0,
        explanation: "Beyrek, kimliğini açıklamadan önce çevresinde yaşanan değişiklikleri anlamaya çalışır."
    },
    {
        question: "Banı Çiçek'in Beyrek'e bağlılığı ile Boğaç Han'ın babasını kurtarması birlikte düşünüldüğünde hangi ortak özellik öne çıkar?",
        answers: [
            "Kişisel çıkarların ilişkilerde belirleyici olması",
            "İnsan ilişkilerinde verilen bağların ve sorumlulukların önem taşıması",
            "Toplumsal konumun bütün kararları belirlemesi",
            "Güçlü kişilerin her durumda haklı kabul edilmesi"
        ],
        correct: 1,
        explanation: "İki hikâyede de insan ilişkilerinin bağlılık ve sorumluluk üzerinden şekillendiği görülür."
    },
    {
        question: "Üç hikâyedeki kahramanların karşılaştıkları sorunlar farklı olsa da bu sorunlar hangi ortak düşünceyi destekler?",
        answers: [
            "Başarıya ulaşmak için başkalarının desteğine ihtiyaç yoktur.",
            "İnsanın değeri yalnızca fiziksel gücüyle belirlenir.",
            "Kişinin karakteri, zor durumlarda verdiği kararlarla daha belirgin hâle gelir.",
            "Toplumsal kurallar bireysel kararların önüne her zaman geçer."
        ],
        correct: 2,
        explanation: "Kahramanların karşılaştıkları zorluklar, onların değerlerini ve karakter özelliklerini ortaya çıkarır."
    },
    {
        question: "Dede Korkut hikâyelerinde kahramanların davranışları birlikte değerlendirildiğinde yiğitlik kavramı nasıl ele alınmalıdır?",
        answers: [
            "Yalnızca fiziksel mücadelede başarı kazanmak olarak",
            "Toplumda yüksek bir konuma sahip olmak olarak",
            "Başkalarından bağımsız hareket edebilmek olarak",
            "Cesaretin yanında sorumluluk ve karakter özelliklerini de içeren bir değer olarak"
        ],
        correct: 3,
        explanation: "Hikâyelerde yiğitlik yalnızca güçle değil, kişinin davranışları ve sorumluluklarıyla da ilişkilendirilir."
    }
];


// AKTİF SORU GRUBU

let activeQuestions = questions;

let finalQuestionIndex = 0;
let finalScore = 0;
let finalAnswered = false;


// BİLGE DEDE'NİN SÜRPRİZ SANDIĞI

const cultureCards = [
    {
        title: "Kopuzun Sesi",
        text: "Kopuz, Türk kültüründe önemli bir yere sahip olan telli bir çalgıdır. Dede Korkut anlatılarında da kopuzla karşılaşırız.",
        symbol: "🎵"
    },
    {
        title: "Dede Korkut Kimdir?",
        text: "Dede Korkut, anlatılarda bilge ve yol gösterici bir kişidir. Önemli olaylarda öğüt verir, ad koyar ve topluma rehberlik eder.",
        symbol: "📜"
    },
    {
        title: "Oğuzların Dünyası",
        text: "Dede Korkut hikâyeleri, Oğuz Türklerinin yaşayışını, değerlerini ve toplumsal ilişkilerini yansıtır.",
        symbol: "🐎"
    },
    {
        title: "Ad Kazanmak",
        text: "Boğaç Han hikâyesinde ad kazanmak, yiğitlik ve başarıyla ilişkilendirilir. İsim, kişinin toplum içindeki yerini de simgeler.",
        symbol: "🏹"
    },
    {
        title: "Sözlü Gelenek",
        text: "Dede Korkut anlatıları uzun süre sözlü gelenek içinde aktarılmış, kuşaktan kuşağa ulaşmıştır.",
        symbol: "🔥"
    },

    {
        title: "Bir Kültür Hazinesi",
        text: "Dede Korkut anlatıları yalnızca maceraları değil; aile, dayanışma, cesaret ve toplumsal değerleri de ele alır.",
        symbol: "🌿"
    },
    {
        title: "Bilge Dede'nin Varisi",
        text: "Üç destanın bilgeliğini bir araya getirerek final sınavında en az altı doğru cevap verenlere verilen özel ödül.",
        symbol: "👑"
    }
];


let usedCultureCards = JSON.parse(
    localStorage.getItem("dedeKorkutCards") || "[]"
);


function saveCultureCards() {
    localStorage.setItem(
        "dedeKorkutCards",
        JSON.stringify(usedCultureCards)
    );
}


function getPlayerTitle() {
    const count = usedCultureCards.length;

    if (count >= 6) {
        return "Bilge Alp";
    } else if (count >= 3) {
        return "Alp";
    } else if (count >= 1) {
        return "Alp Adayı";
    } else {
        return "Oğuz Yoldaşı";
    }
}


function showPromotion(title) {
    const messages = {
        "Alp Adayı":
            "Hey yiğit! İlk izini sürdün, ilk sırrı çözdün. Adın artık Alp Adayı diye anıla!",

        "Alp":
            "Yiğit olan meydandan kaçmaz, bilgiyi arayan yoldan şaşmaz! Oğuz ilinde adın Alp diye çağrıla!",

        "Bilge Alp":
            "Atın yorulmuş, yolun uzamış olsa da aklın seni yarı yolda komamış. Oğuz'un bilgeliği sana yoldaş olsun! Bundan böyle adın Bilge Alp diye anıla!"
    };

    const message = messages[title];

    if (message) {
        document.getElementById("promotionMessage").textContent = message;
        document.getElementById("promotionTitle").textContent = title;

        document.getElementById("promotionModal").classList.remove("hidden");
    }
}


const promotionCloseButton =
    document.getElementById("promotionCloseButton");

const promotionModal =
    document.getElementById("promotionModal");

promotionCloseButton.addEventListener("click", function () {
    promotionModal.classList.add("hidden");
});


// KOLEKSİYON

function renderCollection() {
    const grid = document.getElementById("collectionGrid");
    const count = document.getElementById("collectionCount");

    grid.innerHTML = "";

    count.textContent =
        usedCultureCards.length + " / " + cultureCards.length + " KART";

    const progress = Math.round(
        (usedCultureCards.length / cultureCards.length) * 100
    );

    document.getElementById("collectionProgressBar").style.width =
        progress + "%";

    document.getElementById("collectionProgressText").textContent =
        progress + "% TAMAMLANDI";

    cultureCards.forEach(function (card) {
        const discovered = usedCultureCards.includes(card.title);

        const cardElement = document.createElement("article");
        cardElement.className = "collection-card";

        if (discovered) {
            cardElement.innerHTML = `
                <div class="collection-symbol">${card.symbol}</div>
                <h3>${card.title}</h3>
                <p>${card.text}</p>
                <span class="collection-status">KEŞFEDİLDİ ✓</span>
            `;
        } else {
            cardElement.innerHTML = `
                <div class="collection-symbol">🔒</div>
                <h3>Gizemli Kart</h3>
                <p>Bu bilgiyi henüz keşfetmedin.</p>
                <span class="collection-status">KİLİTLİ</span>
            `;
        }

        cardElement.addEventListener("click", function () {
            if (!discovered) {
                alert("Bu kart henüz keşfedilmedi! Bilge Dede'nin izini takip et. 🔒");
                return;
            }

            document.getElementById("modalCardContent").innerHTML = `
                <div class="modal-symbol">${card.symbol}</div>
                <h2>${card.title}</h2>
                <p>${card.text}</p>
                <span class="collection-status">KEŞFEDİLDİ ✓</span>
            `;

            document.getElementById("cardModal").classList.remove("hidden");
        });

        grid.appendChild(cardElement);
    });
}


// KOLEKSİYON EKRANI DÜĞMELERİ

const collectionOpenBtnFix = document.getElementById("openCollectionButton");
const collectionBackBtnFix = document.getElementById("collectionBackButton");

if (collectionOpenBtnFix) {
    collectionOpenBtnFix.addEventListener("click", function () {
        mapScreen.classList.add("hidden");
        collectionScreen.classList.remove("hidden");
        renderCollection();
    });
}

if (collectionBackBtnFix) {
    collectionBackBtnFix.addEventListener("click", function () {
        collectionScreen.classList.add("hidden");
        mapScreen.classList.remove("hidden");
    });
}


// KÜLTÜR KARTI GÖSTERME

 function showCultureCard(){
    const availableCards = cultureCards.filter(
        card => !usedCultureCards.includes(card.title)
    );

    if (availableCards.length === 0) return;

    const randomIndex = Math.floor(Math.random() * availableCards.length);
    const selectedCard = availableCards[randomIndex];

    usedCultureCards.push(selectedCard.title);

    saveCultureCards();
    renderCollection();

    let cardContainer = document.getElementById("cultureCard");

    if (!cardContainer) {
        cardContainer = document.createElement("div");
        cardContainer.id = "cultureCard";
        cardContainer.className = "culture-card";

        document.getElementById("feedback").after(cardContainer);
    }

    cardContainer.innerHTML = `
        <div class="culture-symbol">${selectedCard.symbol}</div>
        <div class="culture-label">BİLGE DEDE'NİN SÜRPRİZ SANDIĞI</div>
        <h3>${selectedCard.title}</h3>
        <p>${selectedCard.text}</p>
    `;

    cardContainer.classList.remove("hidden");
}


// KART MODALI

const closeCardModal = document.getElementById("closeCardModal");
const cardModal = document.getElementById("cardModal");

if (closeCardModal && cardModal) {
    closeCardModal.addEventListener("click", function () {
        cardModal.classList.add("hidden");
    });

    cardModal.addEventListener("click", function (event) {
        if (event.target === cardModal) {
            cardModal.classList.add("hidden");
        }
    });
}


// ANA EKRAN DÜĞMELERİ

startButton.addEventListener("click", function () {
    welcomeScreen.classList.add("hidden");
    mapScreen.classList.remove("hidden");
});

backButton.addEventListener("click", function () {
    mapScreen.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");
});

storyBackButton.addEventListener("click", function () {
    storyScreen.classList.add("hidden");
    mapScreen.classList.remove("hidden");
});


// OYUNCU BİLGİLERİ

function updatePlayer() {
    document.getElementById("xp").textContent = playerXP + " XP";

    const playerLevel = Math.floor(playerXP / 300) + 1;

    document.getElementById("level").textContent = playerLevel;

    const newTitle = getPlayerTitle();
    const titleElement = document.getElementById("playerTitle");

    const oldTitle = localStorage.getItem("playerTitle");

    titleElement.textContent = newTitle;

    if (oldTitle && oldTitle !== newTitle) {
        showPromotion(newTitle);
    }

    localStorage.setItem("playerTitle", newTitle);
}


// GÖREV AÇMA


function openMission(index) {
   
if (index === 0) {
    activeQuestions = questions;
} else if (index === 1) {
    activeQuestions = secondQuestions;
} else if (index === 2) {
    activeQuestions = thirdQuestions;
} else if (index === 3) {
    activeQuestions = fourthQuestions;
} else {
    alert("Bu destanın hazırlıkları devam ediyor!");
    return;
}


    currentMission = index;

    const story = missionStories[index];

    document.getElementById("storySubtitle").textContent = story.subtitle;
    document.getElementById("storyTitle").textContent = story.title;
    document.getElementById("storyDescription").textContent = story.description;
    document.getElementById("storyContent").innerHTML = story.content;
    document.getElementById("storyNote").textContent = story.note;

    mapScreen.classList.add("hidden");
    storyScreen.classList.remove("hidden");

    resetQuiz();
}

// GÖREV DÜĞMELERİ

document.querySelectorAll(".mission-button").forEach(function (button) {
    button.addEventListener("click", function () {
        const index = Number(button.dataset.index);

        if (index <= completedMissions && index < 4) {
            openMission(index);
        }
    });
});


// SINAVI SIFIRLAMA

function resetQuiz() {
    currentQuestion = 0;
    answeredQuestions = [];

    document.getElementById("quizCard").classList.remove("hidden");
    document.getElementById("storyComplete").classList.add("hidden");

    const cardContainer = document.getElementById("cultureCard");

    if (cardContainer) {
        cardContainer.classList.add("hidden");
    }

    showQuestion();
}


// SORUYU EKRANA GETİRME

// FİNAL SINAVINI AÇMA

document.getElementById("openFinalExamButton").addEventListener("click", function () {
    finalQuestionIndex = 0;
    finalScore = 0;
    finalAnswered = false;

    mapScreen.classList.add("hidden");
    document.getElementById("finalExamScreen").classList.remove("hidden");

    document.getElementById("finalExamQuizCard").classList.remove("hidden");
    document.getElementById("finalExamComplete").classList.add("hidden");

    showFinalQuestion();
});

// FİNAL SINAVINDAN HARİTAYA DÖN

document.getElementById("finalExamBackButton").addEventListener("click", function () {
    document.getElementById("finalExamScreen").classList.add("hidden");
    mapScreen.classList.remove("hidden");
});


// SONUÇ EKRANINDAN HARİTAYA DÖN

document.getElementById("finalExamReturnButton").addEventListener("click", function () {
    document.getElementById("finalExamScreen").classList.add("hidden");
    mapScreen.classList.remove("hidden");
});

// FİNAL SINAVI EKRANI

function showFinalQuestion() {
    const question = finalQuestions[finalQuestionIndex];

    document.getElementById("finalQuestionNumber").textContent =
        `Soru ${finalQuestionIndex + 1} / ${finalQuestions.length}`;

    document.getElementById("finalQuestionText").textContent =
        question.question;

    document.getElementById("finalFeedback").textContent = "";

    const nextButton = document.getElementById("finalNextQuestionButton");
    nextButton.classList.add("hidden");

    const options = document.getElementById("finalAnswerOptions");
    options.innerHTML = "";

    finalAnswered = false;

    question.answers.forEach(function (answer, index) {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = answer;

        button.addEventListener("click", function () {
            checkFinalAnswer(index);
        });

        options.appendChild(button);
    });
}


// FİNAL CEVAP KONTROLÜ

function checkFinalAnswer(selected) {
    if (finalAnswered) return;

    const question = finalQuestions[finalQuestionIndex];
    const feedback = document.getElementById("finalFeedback");
    const buttons = document.querySelectorAll("#finalAnswerOptions .answer-option");

    finalAnswered = true;

    if (selected === question.correct) {
        finalScore++;

        feedback.textContent =
            "✓ Doğru cevap! " + question.explanation;
    } else {
        feedback.textContent =
            "Bu kez olmadı! Doğru cevap: " +
            question.answers[question.correct] +
            ". " + question.explanation;
    }

    buttons.forEach(button => button.disabled = true);

    const nextButton = document.getElementById("finalNextQuestionButton");

    nextButton.textContent =
        finalQuestionIndex === finalQuestions.length - 1
            ? "SONUCU GÖR 🏆"
            : "SONRAKİ SORU →";

    nextButton.classList.remove("hidden");
}

// FİNAL SINAVI SONRAKİ SORU

document.getElementById("finalNextQuestionButton").addEventListener("click", function () {
    if (finalQuestionIndex < finalQuestions.length - 1) {
        finalQuestionIndex++;
        showFinalQuestion();
    } else {
        finishFinalExam();
    }
});


// FİNAL SINAVI SONUÇ EKRANI

 function finishFinalExam(){
    document.getElementById("finalExamQuizCard").classList.add("hidden");
    document.getElementById("finalExamComplete").classList.remove("hidden");

    document.getElementById("finalExamScore").textContent =
        `8 soruda ${finalScore} doğru cevap!`;

let title = "";
let message = "";

if (finalScore === 8) {
    title = "👑 BİLGE DEDE'NİN VARİSİ";
    message = "Dört destanın bütün sırlarını çözdün! Bilgeliğin Oğuz diyarında yankılanıyor.";
} else if (finalScore >= 6) {
    title = "📜 DESTANLARIN BİLGESİ";
    message = "Oğuzların hikâyelerine oldukça hâkimsin. Bilgeliğe çok yaklaştın!";
} else if (finalScore >= 4) {
    title = "⚔️ OĞUZLARIN YİĞİDİ";
    message = "Önemli bir yol katettin. Öğrendiklerini geliştirmeye devam et!";
} else {
    title = "🐎 YOLCU";
    message = "Her destan yeni bir şey öğretir. Yolculuğun henüz bitmedi!";
}

document.getElementById("finalExamScore").textContent =
    `8 soruda ${finalScore} doğru cevap!`;

document.getElementById("finalExamMessage").textContent =
    title + " | " + message;

// ÖZEL FİNAL ÖDÜLÜ

const rewardTitle = "Bilge Dede'nin Varisi";

if (
    finalScore >= 6 &&
    !usedCultureCards.includes(rewardTitle)
) {
    usedCultureCards.push(rewardTitle);

    saveCultureCards();
    renderCollection();
}

}



// FİNAL SINAVI ÖDÜLÜ

if (finalScore >= 6 && localStorage.getItem("finalExamReward") !== "earned") {
    usedCultureCards.push({
        title: "Bilge Dede'nin Varisi",
        description: "Dört destanın bilgeliğini başarıyla tamamlayanlara verilen özel unvan."
    });

    localStorage.setItem("finalExamReward", "earned");
    saveCultureCards();
    renderCollection();
}

function showQuestion() {
    const question = activeQuestions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `Soru ${currentQuestion + 1} / ${activeQuestions.length}`;

    document.getElementById("questionText").textContent =
        question.question;

    document.getElementById("feedback").textContent = "";

    document.getElementById("nextQuestionButton").classList.add("hidden");

    const cardContainer = document.getElementById("cultureCard");

    if (cardContainer) {
        cardContainer.classList.add("hidden");
    }

    const options = document.getElementById("answerOptions");
    options.innerHTML = "";

    question.answers.forEach(function (answer, index) {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = answer;

        button.addEventListener("click", function () {
            checkAnswer(index);
        });

        options.appendChild(button);
    });
}


// CEVAP KONTROLÜ

function checkAnswer(selected) {
    const question = activeQuestions[currentQuestion];
    const feedback = document.getElementById("feedback");

    const buttons = document.querySelectorAll(".answer-option");

    if (selected === question.correct) {

        if (!answeredQuestions[currentQuestion]) {
            playerXP += 20;
            answeredQuestions[currentQuestion] = true;

            localStorage.setItem("playerXP", playerXP);

            updatePlayer();
            showCultureCard();
        }

        feedback.textContent = "✓ Doğru cevap! " + question.explanation;

        buttons.forEach(button => button.disabled = true);

        const nextButton = document.getElementById("nextQuestionButton");

        nextButton.textContent =
            currentQuestion === activeQuestions.length - 1
                ? "GÖREVİ TAMAMLA"
                : "SONRAKİ SORU →";

        nextButton.classList.remove("hidden");

    } else {
        feedback.textContent =
            "Bilge Dede henüz ikna olmadı. Hikâyenin izlerini yeniden takip et. Her cevap, seni hakikate bir adım daha yaklaştırır!";
    }
}


// SONRAKİ SORU DÜĞMESİ

document.getElementById("nextQuestionButton").addEventListener("click", function () {

    if (currentQuestion < activeQuestions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        finishMission();
    }

});


// GÖREV HARİTASINI GÜNCELLEME

function updateMissionMap() {
    for (let i = 0; i < 4; i++) {
        const mission = document.querySelector(`[data-mission="${i}"]`);
        const button = mission.querySelector(".mission-button");
        const status = mission.querySelector(".mission-status");

        button.dataset.index = i;

        if (i < completedMissions) {
            mission.classList.remove("locked", "available");
            mission.classList.add("completed");

            status.textContent = "TAMAMLANDI";
            button.textContent = "TAMAMLANDI";
            button.disabled = false;

        } else if (i === completedMissions) {
            mission.classList.remove("locked", "completed");
            mission.classList.add("available");

            status.textContent = "AÇIK";
            button.textContent = "BAŞLA";
            button.disabled = false;

        } else {
            mission.classList.remove("available", "completed");
            mission.classList.add("locked");

            status.textContent = "KİLİTLİ";
            button.textContent = "KİLİTLİ";
            button.disabled = true;
        }
    }

    const finalButton = document.getElementById("openFinalExamButton");

    finalButton.disabled = completedMissions < 4;

    finalButton.textContent = completedMissions < 4
        ? "🔒 FİNAL SINAVI (ÖNCE 4 GÖREVİ TAMAMLA)"
        : "🏆 BİLGE DEDE'NİN FİNAL SINAVI";

}


// GÖREVİ TAMAMLAMA

function finishMission() {
    if (completedMissions <= currentMission) {
        playerXP += 40;
        completedMissions = currentMission + 1;

        localStorage.setItem("completedMissions", completedMissions);
        localStorage.setItem("playerXP", playerXP);

        updatePlayer();
        updateMissionMap();
    }

    document.getElementById("quizCard").classList.add("hidden");
    document.getElementById("storyComplete").classList.remove("hidden");
}


// HİKÂYE TAMAMLANDI EKRANI

document.getElementById("finishStoryButton").addEventListener("click", function () {
    storyScreen.classList.add("hidden");
    mapScreen.classList.remove("hidden");
});


// OYUN BAŞLANGIÇ AYARLARI

updatePlayer();
renderCollection();
updateMissionMap();

collectionScreen.classList.add("hidden");
storyScreen.classList.add("hidden");
mapScreen.classList.add("hidden");
welcomeScreen.classList.remove("hidden");
