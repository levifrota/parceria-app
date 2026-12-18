<script setup>
import { computed } from 'vue'
import { useQuasar } from 'quasar'
import { usePregnancyStore } from 'src/stores/pregnancy'
import { NAV_ITEMS } from 'src/config/navigation'
import BottomNav from 'src/components/BottomNav.vue'
import NamesConfirmDialog from 'src/components/NamesConfirmDialog.vue'

const $q = useQuasar()
const store = usePregnancyStore()

const isMobile = computed(() => $q.screen.lt.md)
const greeting = computed(() => (store.isProfileComplete ? `Olá, ${store.greetingMessage}!` : ''))
</script>

<template>
  <q-layout view="hHh LpR fFf">
    <q-drawer v-if="!isMobile" :model-value="true" :width="264" persistent>
      <div class="brand">
        <div class="brand__name pa-display">Parceria ao Lado</div>
        <div v-if="greeting" class="pa-muted">{{ greeting }}</div>
      </div>

      <q-list class="q-px-sm" role="navigation" aria-label="Principal">
        <q-item
          v-for="item in NAV_ITEMS"
          :key="item.to"
          clickable
          :to="item.to"
          :exact="item.exact"
          active-class="nav-active"
        >
          <q-item-section avatar><q-icon :name="item.icon" /></q-item-section>
          <q-item-section>{{ item.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer v-if="isMobile" class="footer">
      <BottomNav />
    </q-footer>

    <NamesConfirmDialog />
  </q-layout>
</template>

<style>
.q-layout {
  padding-top: env(safe-area-inset-top);
}

.footer {
  padding: 0 12px calc(8px + env(safe-area-inset-bottom));
  background: transparent;
}

.brand {
  padding: 28px 24px 16px;
}

.brand__name {
  font-size: 1.5rem;
  line-height: 1.2;
}

.nav-active {
  background: var(--pa-tint);
  color: var(--pa-primary);
  font-weight: 700;
}
</style>
