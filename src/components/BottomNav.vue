<script setup>
import { NAV_ITEMS } from 'src/config/navigation'
</script>

<template>
  <nav class="tabbar" aria-label="Principal">
    <router-link
      v-for="item in NAV_ITEMS"
      :key="item.to"
      :to="item.to"
      exact-active-class="is-active"
      class="tabbar__item"
    >
      <span class="tabbar__icon"><q-icon :name="item.icon" size="24px" /></span>
      <span class="tabbar__label">{{ item.label }}</span>
    </router-link>
  </nav>
</template>

<style scoped>
.tabbar {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  height: 64px;
  padding: 4px;
  border-radius: 28px;
  background: var(--pa-surface);
  box-shadow: var(--pa-shadow-lift);
}

.tabbar__item {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 2px;
  min-width: 44px;
  border-radius: 24px;
  color: var(--pa-muted);
  text-decoration: none;
}

.tabbar__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 28px;
  border-radius: 14px;
  transition: background-color 0.2s;
}

.tabbar__label {
  font-size: 0.6875rem;
  line-height: 1.2;
}

.tabbar__item.is-active {
  color: var(--pa-ink);
}

.tabbar__item.is-active .tabbar__icon {
  background: var(--pa-tint);
  color: var(--pa-primary);
}

.tabbar__item.is-active .tabbar__label {
  font-weight: 700;
}
</style>
