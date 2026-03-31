<template>
    <div class="wrapper mt-5">
  <div class="container ">
      <div class="col-lg-10 offset-1">
          <img v-if="card" class="mb-4 w-100" :src="require(`@/assets/img/${card.image}`)" :alt="card.image">
          <h2 v-if="card">{{ card.name }}</h2>
          <div v-else>Вернитесь на Home и выберети тур...</div>
          <div v-if="card" class="description">
              {{ card.text }}
          </div>
      </div>
  </div>
</div>
</template>

<script>
export default {
  computed: {
    pageName() {
      return this.$route.name;
    },
    card() {
        return this.$store.getters["getToursById"](this.$route.params.id);
    },
  },
};
</script>