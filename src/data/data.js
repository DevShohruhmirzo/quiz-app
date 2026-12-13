export const quizzes = [
  {
    title: "HTML",
    color: "#FFF1E9",
    icon: "/assets/icon-html.svg",
    questions: [
      {
        question: "HTML nima uchun ishlatiladi?",
        options: [
          "Veb-sahifa yaratish uchun",
          "Ma’lumotlar bazasini boshqarish uchun",
          "Server dasturlarini yozish uchun",
          "Operatsion tizim yaratish uchun",
        ],
        answer: "Veb-sahifa yaratish uchun",
      },
      {
        question: "HTML hujjati qaysi teg bilan boshlanadi?",
        options: ["<head>", "<title>", "<!DOCTYPE html>", "<html>"],
        answer: "<!DOCTYPE html>",
      },
      {
        question: "HTML hujjatining qaysi qismi brauzerda ko‘rinadi?",
        options: ["<head>", "<body>", "<meta>", "<script>"],
        answer: "<body>",
      },
      {
        question: "HTML da eng katta sarlavha tegi qaysi?",
        options: ["<h1>", "<h6>", "<title>", "<header>"],
        answer: "<h1>",
      },
      {
        question: "Veb-sahifada paragraf yaratish uchun qaysi teg ishlatiladi?",
        options: ["<div>", "<p>", "<span>", "<text>"],
        answer: "<p>",
      },
      {
        question: "Rasm joylash uchun qaysi HTML tegi ishlatiladi?",
        options: ["<image>", "<img>", "<picture>", "<src>"],
        answer: "<img>",
      },
      {
        question: "<a> tegi nimaga xizmat qiladi?",
        options: [
          "Matnni qalin qilish uchun",
          "Rasm qo‘shish uchun",
          "Havola yaratish uchun",
          "Sahifani bo‘lish uchun",
        ],
        answer: "Havola yaratish uchun",
      },
      {
        question: "HTML da jadval yaratish uchun qaysi teg ishlatiladi?",
        options: ["<table>", "<tr>", "<td>", "<thead>"],
        answer: "<table>",
      },
      {
        question: "Qaysi teg tartibsiz ro‘yxatni yaratish uchun ishlatiladi?",
        options: ["<ol>", "<ul>", "<li>", "<dl>"],
        answer: "<ul>",
      },
      {
        question: "HTML formalarida input maydon yaratish uchun qaysi teg ishlatiladi?",
        options: ["<form>", "<button>", "<input>", "<label>"],
        answer: "<input>",
      },
      {
        question: "<button> tegi nima uchun ishlatiladi?",
        options: [
          "Rasm qo‘shish uchun",
          "Tugma yaratish uchun",
          "Sarlavha qo‘shish uchun",
          "Jadval yaratish uchun",
        ],
        answer: "Tugma yaratish uchun",
      },
      {
        question: "<meta> tegi qaysi qismda joylashadi?",
        options: ["<body>", "<footer>", "<head>", "<section>"],
        answer: "<head>",
      },
      {
        question: "<title> tegi qayerda ishlatiladi?",
        options: [
          "Sahifaning sarlavhasi uchun",
          "Sahifaning matnini o‘zgartirish uchun",
          "Rasmni nomlash uchun",
          "Tugmani ishlatish uchun",
        ],
        answer: "Sahifaning sarlavhasi uchun",
      },
      {
        question: "<div> va <span> ning asosiy farqi nima?",
        options: [
          "<div> blok elementi, <span> inline elementi",
          "<div> inline elementi, <span> blok elementi",
          "<div> jadval yaratadi, <span> esa rasm joylashtiradi",
          "Ikkalasi ham bir xil",
        ],
        answer: "<div> blok elementi, <span> inline elementi",
      },
      {
        question: "HTML sahifasiga CSS qo‘shishning nechta usuli bor?",
        options: ["1", "2", "3", "4"],
        answer: "3",
      },
      {
        question: "HTML da qaysi teg JavaScript kodini yozish uchun ishlatiladi?",
        options: ["<style>", "<script>", "<js>", "<code>"],
        answer: "<script>",
      },
      {
        question: "<iframe> qanday vazifani bajaradi?",
        options: [
          "Rasm joylashtiradi",
          "Boshqa veb-sahifani joylashtiradi",
          "Matn formatini o‘zgartiradi",
          "Video qo‘shadi",
        ],
        answer: "Boshqa veb-sahifani joylashtiradi",
      },
      {
        question: "HTML5 dagi <audio> tegi nima uchun ishlatiladi?",
        options: [
          "Video ko‘rsatish uchun",
          "Musiqa qo‘shish uchun",
          "Matn formatini o‘zgartirish uchun",
          "Foydalanuvchi ma’lumotlarini saqlash uchun",
        ],
        answer: "Musiqa qo‘shish uchun",
      },
      {
        question: "HTML da qanday fayllar turini bog‘lash uchun <link> tegi ishlatiladi?",
        options: ["CSS", "JavaScript", "HTML", "SQL"],
        answer: "CSS",
      },
      {
        question: "HTML da rasm manbasi qaysi atribut orqali belgilanadi?",
        options: ["alt", "href", "src", "img"],
        answer: "src",
      },
    ],
  },

  {
    title: "CSS",
    color: "#E0F2F1",
    icon: "/assets/icon-css.svg",
    questions: [
      {
        question: "CSS nima uchun ishlatiladi?",
        options: [
          "Ma'lumotlar bazasini boshqarish uchun",
          "Veb-sahifalarning tashqi ko'rinishini boshqarish uchun",
          "JavaScript kodini yozish uchun",
          "Server sozlamalarini o'zgartirish uchun",
        ],
        answer: "Veb-sahifalarning tashqi ko'rinishini boshqarish uchun",
      },
      {
        question: "CSSda qaysi xususiyat matn rangini o‘zgartirish uchun ishlatiladi?",
        options: ["font-size", "background-color", "color", "text-align"],
        answer: "color",
      },
      {
        question: "CSS da qaysi xususiyat matnni markazga joylashtirish uchun ishlatiladi?",
        options: ["align", "text-align", "center", "position"],
        answer: "text-align",
      },
      {
        question: "CSS da `margin` nima uchun ishlatiladi?",
        options: [
          "Ichki bo‘shliq yaratish uchun",
          "Tashqi bo‘shliq yaratish uchun",
          "Element o‘lchamini aniqlash uchun",
          "Matn rangini o‘zgartirish uchun",
        ],
        answer: "Tashqi bo‘shliq yaratish uchun",
      },
      {
        question: "CSS da `padding` nima uchun ishlatiladi?",
        options: [
          "Matn rangini o‘zgartirish uchun",
          "Element hajmini oshirish uchun",
          "Element ichidagi bo‘sh joyni belgilash uchun",
          "Matnni o‘ngga siljitish uchun",
        ],
        answer: "Element ichidagi bo‘sh joyni belgilash uchun",
      },
    ],
  },

  {
    title: "JavaScript",
    color: "#EBF0FF",
    icon: "/assets/icon-javascript.svg",
    questions: [
      {
        question: "JavaScript-da 'Hello World' xabarini ogohlantirish oynasida chiqarishning to‘g‘ri sintaksisi qaysi?",
        options: [
          "alertBox('Hello World');",
          "msg('Hello World');",
          "alert('Hello World');",
          "msgBox('Hello World');",
        ],
        answer: "alert('Hello World');",
      },
      {
        question: "JavaScript-da qaysi operator qat'iy tenglikni bildiradi?",
        options: ["==", "=", "===", "!="],
        answer: "===",
      },
    ],
  },
];
