<template>
  <main>
    <h2>Зворотній зв’язок</h2>

    <form @submit.prevent="submitForm" @reset="resetForm">
      <fieldset>
        <legend>Персональна інформація</legend>

        <label>Ім’я:</label>
        <input type="text" v-model="form.firstname" required />

        <label>Прізвище:</label>
        <input type="text" v-model="form.lastname" required /><br /><br />

        <label>Email:</label><br />
        <input type="email" v-model="form.email" required /><br /><br />

        <label>Вік:</label><br />
        <input type="number" v-model="form.age" min="1" max="120" required /><br /><br />

        <label>Освіта:</label><br />
        <select v-model="form.education" required>
          <option value="">--Оберіть--</option>
          <option value="повна">Повна</option>
          <option value="неповна">Неповна</option>
          <option value="вища">Вища</option>
          <option value="професійна">Професійна</option>
        </select><br /><br />
      </fieldset><br />

      <label>Мета зворотнього зв'язку:</label><br />
      <select v-model="form.purpose" required>
        <option value="">--Оберіть--</option>
        <option value="співпраця">Співпраця</option>
        <option value="скарга">Скарга на якість послуги</option>
        <option value="пропозиція">Пропозиція</option>
        <option value="помилка">Наявність помилки на сайті</option>
      </select><br /><br />

      <label>Детально:</label><br />
      <textarea
        v-model="form.details"
        rows="5"
        cols="50"
        maxlength="500"
        required
        @mouseenter="showTooltip = true"
        @mouseleave="showTooltip = false"
      ></textarea>
      <div v-if="showTooltip" class="tooltip">
        Дякуючи Вам, ми стаємо кращі! Конкретизуйте мету звернення, будь ласка.
      </div>
      <br /><br />

      <input type="checkbox" v-model="form.agree" required /> Згода на обробку даних
      <br /><br />

      <input type="submit" value="Відправити" />
      <input type="reset" value="Відмінити" />
    </form>

    <div v-if="success" class="success">
      ✅ Дякуємо, {{ form.firstname }}! Вашу форму успішно відправлено.
    </div>
  </main>
</template>

<script setup>
import { ref } from "vue";

const form = ref({
  firstname: "",
  lastname: "",
  email: "",
  age: "",
  education: "",
  purpose: "",
  details: "",
  agree: false,
});

const success = ref(false);
const showTooltip = ref(false);

const submitForm = () => {
  success.value = true;
  setTimeout(() => (success.value = false), 4000);
};

const resetForm = () => {
  form.value = {
    firstname: "",
    lastname: "",
    email: "",
    age: "",
    education: "",
    purpose: "",
    details: "",
    agree: false,
  };
};
</script>

<style scoped>
main {
  padding: 20px;
  background-color: rgb(189, 235, 204);
}
fieldset {
  border: 2px solid green;
  padding: 15px;
  gap: 15px;
}
label {
  font-weight: bold;
}
.tooltip {
  position: absolute;
  background: #f9f9f9;
  border: 1px solid green;
  padding: 8px;
  border-radius: 5px;
  font-size: 12px;
  box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.2);
  width: 250px;
}
.success {
  margin-top: 15px;
  color: darkgreen;
  font-weight: bold;
}
</style>
