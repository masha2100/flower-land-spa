<template>
  <header>
    <img src="/flowers.png" alt="Logo" width="80" class="logo">
    <h1>Flower Land</h1>
    <nav>
      <router-link to="/">Головна</router-link> |
      <router-link to="/activities">Напрями діяльності</router-link> |
      <router-link to="/feedback">Зворотній зв’язок</router-link>
    </nav>
  </header>
</template>

<style scoped>
header {
  background-color: rgb(119, 212, 135);
  padding: 20px;
  text-align: center;
}
nav a {
  color: darkgreen;
  margin: 0 10px;
  text-decoration: none;
}
nav a.router-link-active {
  color: blue;
}
</style>
