<template>
  <div class="wrapper mt-5">
    <div class="container">
      <div class="grid d-flex justify-content-between flex-wrap">
        <card-tour-component
          v-for="tour in tours"
          :key="tour.id"
          :card="tour"
          @onNavigate="navigate"
        />
      </div>
    </div>
  </div>
</template>

<script>
import CardTourComponent from "@/components/CardTourComponent.vue";
import { navigate } from "@/mixins/navigate";

export default {
  components: { CardTourComponent },
  computed: {
    tours() {
      return this.$store.getters["getTours"];
    },
  },
  data() {
    return {
      name: "tour",
    };
  },
  mixins: [navigate],
};
</script>