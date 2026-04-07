<template>
  <div>
    <app-header class="mb-3" />
    <div class="container">
        <router-view></router-view>
    </div>
  </div>
</template>

<script>
import AppHeader from "./components/AppHeader";

export default {
  components: {
    "app-header": AppHeader,
  },
};
</script>
