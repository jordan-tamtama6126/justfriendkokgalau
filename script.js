
const pages = document.querySelectorAll(".page");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const quickReplies = document.getElementById("quickReplies");
const typingIndicator = document.getElementById("typingIndicator");

let currentStory = "";
let currentStep = 0;
let answers = [];

const conversations = {
  crush: [
    {
      other: "Akhir-akhir ini kamu sering kepikiran seseorang, ya?",
      question: "Apa yang paling bikin kamu tertarik sama dia?",
      options: [
        "Cara dia memperlakukan aku",
        "Kepribadiannya",
        "Perhatian yang dia kasih",
        "Aku sendiri belum tahu"
      ]
    },
    {
      other: "Kalau kalian nggak ngobrol beberapa hari, biasanya kamu gimana?",
      question: "Apa yang paling mendekati perasaanmu?",
      options: [
        "Kepikiran terus",
        "Biasa aja, tapi tetap berharap",
        "Pengen mulai chat duluan",
        "Aku mencoba nggak memikirkannya"
      ]
    },
    {
      other: "Misalnya suatu hari dia ternyata nggak punya perasaan yang sama, bagaimana menurutmu?",
      question: "Apa yang paling kamu rasakan?",
      options: [
        "Pasti kecewa",
        "Aku akan mencoba menerima",
        "Aku takut kehilangan kedekatan",
        "Aku belum siap memikirkannya"
      ]
    },
    {
      other: "Terakhir, kamu sebenarnya ingin apa dari hubungan ini?",
      question: "Coba jujur sama dirimu sendiri.",
      options: [
        "Ingin mengenalnya lebih dekat",
        "Ingin tahu apakah dia juga suka",
        "Ingin hubungan yang jelas",
        "Aku cuma ingin menikmati perasaan ini"
      ]
    }
  ],

  unclear: [
    {
      other: "Kalian dekat, sering ngobrol, tapi nggak pernah membicarakan hubungan kalian?",
      question: "Bagian mana yang paling bikin kamu bingung?",
      options: [
        "Sikapnya kadang dekat kadang jauh",
        "Nggak tahu sebenarnya aku siapa buat dia",
        "Takut bertanya soal hubungan",
        "Dia memberi harapan, tapi nggak jelas"
      ]
    },
    {
      other: "Kalau dia tiba-tiba jarang menghubungimu, apa yang kamu rasakan?",
      question: "Apa yang paling menggambarkan dirimu?",
      options: [
        "Aku jadi kepikiran",
        "Aku merasa kehilangan",
        "Aku mencoba biasa saja",
        "Aku juga mulai menjaga jarak"
      ]
    },
    {
      other: "Pernah nggak kamu merasa hubungan ini berjalan karena kamu terus berusaha?",
      question: "Kalau dipikir-pikir, bagaimana?",
      options: [
        "Iya, sering kali aku yang mulai",
        "Kami sama-sama berusaha",
        "Aku nggak yakin",
        "Aku belum pernah memikirkannya"
      ]
    },
    {
      other: "Kalau bisa memilih, apa yang kamu inginkan?",
      question: "Apa yang paling kamu butuhkan sekarang?",
      options: [
        "Kejelasan",
        "Kejujuran",
        "Tetap dekat tanpa tekanan",
        "Berani mengambil jarak"
      ]
    }
  ],

  past: [
    {
      other: "Sudah cukup lama berlalu, tapi ternyata masih ada yang tertinggal, ya?",
      question: "Apa yang paling sering kamu ingat?",
      options: [
        "Orangnya",
        "Kenangan bersama",
        "Perhatian yang dulu ada",
        "Hal-hal yang belum sempat terjadi"
      ]
    },
    {
      other: "Kalau mengingat dia, apa yang paling kamu rasakan?",
      question: "Coba pilih yang paling dekat.",
      options: [
        "Masih ada rasa",
        "Sedih karena semuanya berubah",
        "Penasaran dengan kehidupannya sekarang",
        "Aku nggak tahu"
      ]
    },
    {
      other: "Kalau suatu hari dia kembali menghubungimu, apa yang akan kamu lakukan?",
      question: "Apa yang mungkin kamu pilih?",
      options: [
        "Aku ingin mencoba dekat lagi",
        "Aku ingin bicara, tapi tetap hati-hati",
        "Aku lebih memilih menjaga jarak",
        "Aku belum tahu"
      ]
    },
    {
      other: "Menurutmu, apa yang sebenarnya belum selesai?",
      question: "Pilih yang paling menggambarkan keadaanmu.",
      options: [
        "Perasaanku sendiri",
        "Ada hal yang belum sempat disampaikan",
        "Aku masih berharap",
        "Aku belum bisa menjelaskan"
      ]
    }
  ],

  friend: [
    {
      other: "Awalnya cuma teman, tapi sekarang rasanya mulai berbeda?",
      question: "Apa yang berubah dari perasaanmu?",
      options: [
        "Aku mulai cemburu",
        "Aku ingin lebih dekat",
        "Aku mulai memikirkan dia",
        "Aku nyaman, tapi bingung"
      ]
    },
    {
      other: "Kalau dia cerita tentang orang yang dia suka, bagaimana reaksimu?",
      question: "Apa yang biasanya kamu rasakan?",
      options: [
        "Ada rasa nggak nyaman",
        "Aku tetap mendukungnya",
        "Aku mencoba menyembunyikan perasaan",
        "Aku belum tahu"
      ]
    },
    {
      other: "Kamu takut nggak kalau perasaan ini mengubah pertemanan kalian?",
      question: "Apa yang paling kamu khawatirkan?",
      options: [
        "Takut kehilangan teman",
        "Takut dia menjauh",
        "Takut perasaanku nggak terbalas",
        "Aku nggak terlalu khawatir"
      ]
    },
    {
      other: "Kalau boleh jujur, apa yang sebenarnya kamu inginkan?",
      question: "Apa yang paling mendekati keinginanmu?",
      options: [
        "Tetap berteman",
        "Mengenalnya lebih dalam",
        "Memberi tahu perasaanku",
        "Memahami perasaanku dulu"
      ]
    }
  ],

  confused: [
    {
      other: "Kadang kita sendiri juga nggak tahu apa yang sedang kita cari.",
      question: "Kapan perasaan ini paling sering muncul?",
      options: [
        "Saat sedang sendirian",
        "Saat melihat dia",
        "Saat dia memberi perhatian",
        "Saat mengingat masa lalu"
      ]
    },
    {
      other: "Kalau dia nggak memberi perhatian, apa yang kamu rasakan?",
      question: "Mana yang paling mendekati?",
      options: [
        "Aku merasa kehilangan",
        "Aku biasa saja",
        "Aku jadi penasaran",
        "Aku merasa kurang dihargai"
      ]
    },
    {
      other: "Menurutmu, apa yang paling kamu cari dari seseorang?",
      question: "Apa yang paling penting buatmu?",
      options: [
        "Perhatian",
        "Rasa aman dan nyaman",
        "Kedekatan emosional",
        "Saling memahami"
      ]
    },
    {
      other: "Kalau untuk sekarang, apa yang paling ingin kamu pahami?",
      question: "Pilih satu yang paling penting.",
      options: [
        "Apakah aku benar-benar suka?",
        "Apakah aku cuma kesepian?",
        "Kenapa aku sulit melepaskan?",
        "Apa yang sebenarnya aku butuhkan?"
      ]
    }
  ]
};

function showPage(pageId) {
  pages.forEach(page => page.classList.remove("active"));

  const target = document.getElementById(pageId);

  if (target) {
    target.classList.add("active");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goHome() {
  showPage("homePage");
}

function showInfo() {
  alert(
    "Just Friend menggunakan percakapan simulasi. " +
    "Tokoh dalam percakapan bukan orang yang kamu pikirkan dan tidak mengetahui perasaannya."
  );
}

function startChat(story) {
  currentStory = story;
  currentStep = 0;
  answers = [];

  chatMessages.innerHTML = '<div class="date-divider">Hari ini</div>';

  showPage("chatPage");

  setTimeout(() => {
    addMessage(
      "Halo! Kita ngobrol santai aja, ya. Nggak ada jawaban yang salah di sini.",
      "other"
    );

    setTimeout(() => {
      nextConversation();
    }, 700);
  }, 300);
}

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `message ${sender}`;

  const content = document.createElement("div");
  content.textContent = text;

  const time = document.createElement("span");
  time.className = "message-time";
  time.textContent = "sekarang";

  message.appendChild(content);
  message.appendChild(time);

  chatMessages.appendChild(message);

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  typingIndicator.classList.remove("hidden");
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTyping() {
  typingIndicator.classList.add("hidden");
}

function nextConversation() {
  const story = conversations[currentStory];

  if (currentStep >= story.length) {
    finishConversation();
    return;
  }

  const step = story[currentStep];

  showTyping();

  setTimeout(() => {
    hideTyping();

    addMessage(step.other, "other");

    setTimeout(() => {
      addMessage(step.question, "other");
      renderQuickReplies(step.options);
    }, 500);
  }, 850);
}

function renderQuickReplies(options) {
  quickReplies.innerHTML = "";

  options.forEach(option => {
    const button = document.createElement("button");

    button.textContent = option;

    button.addEventListener("click", () => {
      sendAnswer(option);
    });

    quickReplies.appendChild(button);
  });
}

chatForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const value = messageInput.value.trim();

  if (!value) return;

  sendAnswer(value);
});

function sendAnswer(answer) {
  if (!answer || currentStep >= conversations[currentStory].length) {
    return;
  }

  answers.push(answer);

  addMessage(answer, "user");

  messageInput.value = "";
  quickReplies.innerHTML = "";

  currentStep++;

  setTimeout(() => {
    nextConversation();
  }, 500);
}

function finishConversation() {
  showTyping();

  setTimeout(() => {
    hideTyping();

    addMessage(
      "Makasih sudah cerita. Sekarang, yuk kita lihat pola yang mungkin muncul dari jawabanmu.",
      "other"
    );

    quickReplies.innerHTML = "";

    const button = document.createElement("button");
    button.textContent = "Lihat hasil ceritaku →";
    button.addEventListener("click", generateAnalysis);

    quickReplies.appendChild(button);
  }, 900);
}

function generateAnalysis() {
  const allAnswers = answers.join(" ").toLowerCase();

  const containsAny = words =>
    words.some(word => allAnswers.includes(word));

  let title = "Sedang memahami perasaan";
  let description = "";
  let evidence = "";
  let question = "";

  if (
    currentStory === "past" ||
    containsAny(["masa lalu", "kenangan", "melepaskan", "berlalu"])
  ) {
    title = "Masih ada cerita yang tertinggal";

    description =
      "Jawabanmu menunjukkan bahwa masa lalu masih punya tempat dalam pikiranmu. " +
      "Bisa jadi kamu masih memiliki perasaan, tetapi bisa juga ada kenangan, " +
      "kebiasaan, atau hal yang belum sempat kamu selesaikan.";

    evidence =
      "Kamu beberapa kali menyinggung kenangan, perubahan, dan hal yang belum selesai. " +
      "Ini bisa menjadi petunjuk bahwa pengalaman tersebut masih berarti buatmu.";

    question =
      "Kalau kamu tidak bisa kembali ke masa itu, hal apa yang sebenarnya paling ingin kamu dapatkan sekarang?";
  }

  else if (
    currentStory === "unclear" ||
    containsAny(["kejelasan", "harapan", "takut bertanya"])
  ) {
    title = "Kamu sedang mencari kejelasan";

    description =
      "Dari jawabanmu, ketidakpastian tampaknya menjadi salah satu hal yang paling mengganggu. " +
      "Kamu mungkin ingin menjaga kedekatan, tetapi juga ingin memahami posisi hubungan ini.";

    evidence =
      "Jawabanmu menunjukkan perhatian pada sikap yang berubah, usaha dalam hubungan, dan keinginan untuk mendapatkan kejelasan.";

    question =
      "Apakah kamu merasa nyaman dengan keadaan sekarang, atau sebenarnya bertahan karena takut kehilangan kedekatan?";
  }

  else if (
    currentStory === "friend" ||
    containsAny(["cemburu", "pertemanan", "lebih dekat"])
  ) {
    title = "Kedekatan mulai terasa berbeda";

    description =
      "Ada kemungkinan perasaanmu terhadap seseorang mulai berubah. " +
      "Namun, rasa nyaman, takut kehilangan teman, dan ketertarikan bisa muncul bersamaan.";

    evidence =
      "Kamu menyinggung perubahan sikap, keinginan untuk lebih dekat, dan kekhawatiran terhadap pertemanan.";

    question =
      "Kalau tidak ada rasa takut kehilangan pertemanan, apakah kamu tetap ingin mengenalnya lebih dekat?";
  }

  else if (
    currentStory === "confused"
  ) {
    title = "Kamu sedang mencari tahu apa yang kamu butuhkan";

    description =
      "Kamu belum sepenuhnya yakin dengan perasaanmu. Itu bukan sesuatu yang salah. " +
      "Mungkin ada beberapa kebutuhan emosional yang sedang bercampur.";

    evidence =
      "Jawabanmu memperlihatkan bahwa perhatian, kenyamanan, kedekatan, dan keadaan saat sendirian ikut memengaruhi perasaanmu.";

    question =
      "Jika untuk sementara tidak ada orang yang perlu kamu pikirkan, hal apa yang bisa membuatmu merasa cukup dan nyaman dengan dirimu sendiri?";
  }

  else {
    title = "Ada ketertarikan yang ingin kamu pahami";

    description =
      "Jawabanmu menunjukkan bahwa seseorang sedang memiliki tempat khusus dalam pikiranmu. " +
      "Kamu mungkin tertarik mengenalnya lebih dekat, tetapi masih mencari tahu apa yang sebenarnya kamu harapkan.";

    evidence =
      "Kamu membicarakan ketertarikan, perhatian, dan keinginan untuk memahami hubungan lebih jauh.";

    question =
      "Apakah kamu menyukai dirinya sebagai pribadi, atau lebih banyak menyukai perasaan yang muncul ketika dia memberikan perhatian?";
  }

  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultDescription").textContent = description;
  document.getElementById("resultEvidence").textContent = evidence;
  document.getElementById("resultQuestion").textContent = question;

  showPage("resultPage");
}

function restartChat() {
  showPage("storyPage");
}

messageInput.addEventListener("focus", () => {
  setTimeout(() => {
    messageInput.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }, 300);
});
