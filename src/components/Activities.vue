<template>
  <main>
    <h2 style="text-align:center;">Напрями діяльності</h2>

    <table border="1">
      <caption>Напрями діяльності</caption>
      <thead>
        <tr>
          <th>№</th>
          <th>Напрям</th>
          <th>Фото</th>
          <th>Коротке повідомлення</th>
          <th class="connection">Зв'язок з держ. органами</th>
        </tr>
      </thead>

      <tbody>
        <tr class="direction-info" v-for="(item, index) in activities" :key="index">
          <td>{{ item.id }}</td>
          <td>{{ item.name }}</td>
          <td>
            <div class="flip-card" @click="openModal(item.warning)">
              <div class="flip-card-inner">
                <div class="flip-card-front">
                  <img :src="item.image" :alt="item.name" width="80" height="80" />
                </div>
                <div class="flip-card-back">{{ item.law }}</div>
              </div>
            </div>
          </td>
          <td>{{ item.desc }}</td>
          <td>{{ item.gov }}</td>
        </tr>
      </tbody>

      <tfoot>
        <tr>
          <td colspan="5" style="text-align:center;">
            Таблиця створена для демонстрації напрямів діяльності
          </td>
        </tr>
      </tfoot>
    </table>

    <!-- Модальне вікно -->
    <div v-if="showModal" class="modal" @click.self="closeModal">
      <div class="modal-content">
        <p>{{ modalText }}</p>
        <button @click="closeModal">Я розумію</button>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from "vue";

const showModal = ref(false);
const modalText = ref("");

const openModal = (text) => {
  modalText.value = text;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

// Дані таблиці
const activities = [
  {
    id: 1,
    name: "Вирощування квітів",
    image: "/flowers1.jpg",
    law: "Ст. 12, Ст. 25 Закону про рослини, СанПіН 2020",
    desc: "Декоративні та рідкісні рослини, МінАПК",
    gov: "МінАПК",
    warning: "Для участі потрібна сертифікація вирощувача.",
  },
  {
    id: 2,
    name: "Експорт рослин",
    image: "/export.jpg",
    law: "Ст. 3 Закону про експорт рослин",
    desc: "Постачання за кордон",
    gov: "Мінекономіки",
    warning: "Необхідна ліцензія на експорт.",
  },
  {
    id: 3,
    name: "Наукові дослідження",
    image: "/science.jpg",
    law: "Ст. 7, 14 Закон про наукові дослідження",
    desc: "Селекція нових сортів",
    gov: "НАН України",
    warning: "Дослідження проводяться за спеціальним дозволом.",
  },
  {
    id: 4,
    name: "Організація майстер-класів",
    image: "/master.jpg",
    law: "Ст. 21, 22 Закон про ландшафтний дизайн",
    desc: "Практичне навчання та курси",
    gov: "МОН",
    warning: "Увага! Для участі діють певні правила та обмеження.",
  },
];
</script>

<style scoped>
main {
  padding: 20px;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  border: 1px solid #444;
  text-align: center;
  padding: 8px;
}
.flip-card {
  width: 80px;
  height: 80px;
  perspective: 1000px;
  margin: auto;
  cursor: pointer;
}
.flip-card-inner {
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}
.flip-card:hover .flip-card-inner {
  transform: rotateY(180deg);
}
.flip-card-front, .flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  border-radius: 5px;
}
.flip-card-front img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.flip-card-back {
  background-color: #ffefef;
  transform: rotateY(180deg);
}
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-content {
  background: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}
button {
  margin-top: 10px;
}
</style>
