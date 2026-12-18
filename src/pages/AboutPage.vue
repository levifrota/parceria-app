<template>
  <q-page class="pa-page">
    <div class="bar">
      <q-btn flat round icon="arrow_back" aria-label="Voltar" @click="$router.back()" />
    </div>

    <div>
      <!-- Hero Section -->
      <div class="text-center q-py-lg flex column items-center">
        <q-avatar size="96px" class="q-mb-md justify-center" color="secondary">
          <q-icon name="handshake" size="56px" color="primary" />
        </q-avatar>
        <h1 class="pa-display q-ma-none" style="font-size: 2rem">Parceria ao Lado</h1>
        <p class="text-subtitle1 pa-muted q-mt-sm">
          Tecnologia educacional para o cuidado no ciclo gravídico-puerperal
        </p>
      </div>

      <!-- Sobre -->
      <q-card class="q-mb-md">
        <q-card-section>
          <h2 class="text-h5 q-mt-none q-mb-sm">O que é o Parceria ao Lado?</h2>
          <p class="text-body1">
            O <strong>Parceria ao Lado</strong> é uma tecnologia educacional construída a partir de
            evidências científicas que identificaram lacunas na preparação de parcerias para o
            parto. Revisões de escopo apontaram pouca diversidade cultural, social e de gênero nas
            tecnologias existentes, além de participação masculina limitada no desenvolvimento
            dessas soluções. O aplicativo nasce para ampliar esse cuidado, valorizando a pluralidade
            e incluindo qualquer pessoa que exerça relação de parentalidade com a pessoa gestante.
          </p>
          <p class="text-body1 q-mt-sm">
            O nome <strong>Parceria ao Lado</strong> remete ao termo latino <em>obstare</em> (“ficar
            ao lado”), origem da palavra obstetra. Estar ao lado significa participar ativamente
            durante toda a gestação, com ênfase no trabalho de parto e parto, em alinhamento com o
            princípio da universalidade do SUS.
          </p>
        </q-card-section>
      </q-card>

      <!-- Funcionalidades -->
      <q-card class="q-mb-md">
        <q-card-section>
          <h2 class="text-h5 q-mt-none q-mb-md">Conteúdos educacionais</h2>
          <q-list>
            <q-item v-for="feature in features" :key="feature.title" class="q-pa-sm">
              <q-item-section avatar>
                <q-icon :name="feature.icon" color="primary" />
              </q-item-section>
              <q-item-section>
                <q-item-label class="text-weight-medium">{{ feature.title }}</q-item-label>
                <q-item-label caption>{{ feature.description }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>
      </q-card>

      <!-- Tecnologias -->
      <q-card class="q-mb-md">
        <q-card-section>
          <h2 class="text-h5 q-mt-none q-mb-md">Tecnologias</h2>
          <div class="row q-gutter-sm">
            <q-chip v-for="tech in technologies" :key="tech.name" :icon="tech.icon">
              {{ tech.name }}
            </q-chip>
          </div>
        </q-card-section>
      </q-card>

      <!-- Versão e Contato -->
      <q-card class="q-mb-md">
        <q-card-section>
          <h2 class="text-h5 q-mt-none q-mb-md">Informações</h2>
          <q-list>
            <q-item>
              <q-item-section avatar>
                <q-icon name="tag" class="pa-muted" />
              </q-item-section>
              <q-item-section>
                <q-item-label caption>Versão</q-item-label>
                <q-item-label>1.0.0</q-item-label>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section avatar>
                <q-icon name="school" class="pa-muted" />
              </q-item-section>
              <q-item-section>
                <q-item-label caption>Pesquisadora</q-item-label>
                <q-item-label
                  >Enfermeira Obstetra Glória Cibele Bezerra Siqueira Frota</q-item-label
                >
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section avatar>
                <q-icon name="person" class="pa-muted" />
              </q-item-section>
              <q-item-section>
                <q-item-label caption>Desenvolvedor</q-item-label>
                <q-item-label>Levi Frota</q-item-label>
              </q-item-section>
            </q-item>
            <q-item clickable @click="openGitHub">
              <q-item-section avatar>
                <q-icon name="open_in_new" class="pa-muted" />
              </q-item-section>
              <q-item-section>
                <q-item-label caption>Repositório</q-item-label>
                <q-item-label class="text-primary">github.com/levifrota/parceria-app</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>
      </q-card>

      <!-- Footer -->
      <div class="text-center pa-muted q-py-md">
        <p class="text-caption">Feito com Quasar Framework</p>
        <p class="text-caption">© {{ currentYear }} Parceria App. Todos os direitos reservados.</p>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { openURL } from 'quasar'

const currentYear = new Date().getFullYear()

const features = ref([
  {
    icon: 'gavel',
    title: 'Direitos do Acompanhante',
    description: 'Informações sobre os direitos da parceria durante o trabalho de parto e parto.',
  },
  {
    icon: 'pregnant_woman',
    title: 'Trabalho de Parto e Parto',
    description: 'Orientações práticas para apoiar a pessoa gestante em cada etapa.',
  },
  {
    icon: 'accessibility_new',
    title: 'Posições Verticalizadas e Alívio da Dor',
    description: 'Incentivo a posições verticalizadas e métodos não farmacológicos de conforto.',
  },
  {
    icon: 'fact_check',
    title: 'Cesárea, Violência Obstétrica e Cuidados com o Bebê',
    description:
      'Conteúdos sobre motivos reais de cesariana, violência obstétrica e cuidados neonatais.',
  },
])

const technologies = ref([
  { name: 'Vue 3', color: 'green-7', icon: 'code' },
  { name: 'Quasar', color: 'blue-8', icon: 'phone_android' },
  { name: 'JavaScript', color: 'yellow-9', icon: 'javascript' },
  { name: 'Capacitor', color: 'purple-7', icon: 'devices' },
])

function openGitHub() {
  openURL('https://github.com/levifrota/parceria-app')
}
</script>

<style scoped>
.bar {
  display: flex;
}
</style>
