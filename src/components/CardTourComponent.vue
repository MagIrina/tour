<template>
  <a @click="onEmmit(card.id)">
    <div class="item-wrapper d-flex flex-column mb-4">
      <img :src="require(`@/assets/img/${card.image}`)" :alt="card.image" />
      <h3 class="">{{ card.name }}</h3>
      <div
        class="description"
        v-html="$options.filters.truncate400(card.text)"
      ></div>
    </div>
  </a>
</template>

<script>
export default {
  props: {
    card: {
      type: Object,
      required: true,
    },
  },
  methods: {
    onEmmit(id) {
      this.$emit("onNavigate", id);
    },
  },
};
</script>