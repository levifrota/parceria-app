<script setup>
import { usePregnancyStore } from 'src/stores/pregnancy'

const store = usePregnancyStore()
</script>

<template>
  <q-dialog :model-value="store.needsNamesConfirmation" persistent>
    <q-card class="names-dialog">
      <q-card-section>
        <h2 class="text-h5 q-ma-none">Confira os nomes</h2>
        <p class="q-mt-sm q-mb-none">
          Agora o aplicativo guarda o nome da gestante e o da parceria separados. Confirme quem é
          quem para os textos citarem a pessoa certa.
        </p>
      </q-card-section>

      <q-card-section>
        <dl class="names">
          <div>
            <dt>Gestante</dt>
            <dd>{{ store.familyProfile.gestanteName || 'Sem nome' }}</dd>
          </div>
          <div>
            <dt>Parceria</dt>
            <dd>{{ store.familyProfile.partnerName || 'Sem nome' }}</dd>
          </div>
        </dl>
      </q-card-section>

      <q-card-actions align="right" class="q-pa-md">
        <q-btn flat no-caps label="Trocar nomes" @click="store.confirmNames({ swap: true })" />
        <q-btn
          unelevated
          no-caps
          color="primary"
          label="Está correto"
          @click="store.confirmNames()"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<style scoped>
.names-dialog {
  width: min(92vw, 420px);
}

.names {
  display: grid;
  gap: 8px;
  margin: 0;
}

.names > div {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  border-radius: 16px;
  background: var(--pa-tint);
}

.names dt {
  color: var(--pa-muted);
}

.names dd {
  margin: 0;
  font-weight: 700;
}
</style>
