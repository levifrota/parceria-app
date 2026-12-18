# Parceria ao Lado (parceria-app)

[Português](#português) | [English](#english)

## Português

Aplicativo móvel de tecnologia educacional para o cuidado no ciclo gravídico-puerperal, voltado a parcerias e acompanhantes de pessoas gestantes. O nome remete ao termo latino _obstare_ ("ficar ao lado"), origem da palavra obstetra.

O app nasce de evidências científicas que apontaram lacunas na preparação de parcerias para o parto, e busca incluir qualquer pessoa que exerça parentalidade com a pessoa gestante, em alinhamento com o princípio da universalidade do SUS.

### Funcionalidades

- **Conteúdos educacionais**: direitos do acompanhante, trabalho de parto e parto, posições verticalizadas e alívio da dor, cesárea, violência obstétrica e cuidados com o bebê.
- **Parto e pós-parto**: orientações práticas para cada etapa, com textos, áudio e vídeo.
- **Cronômetro de contrações**: registro e histórico de contrações.
- **Perfil da família**: nomes, número e sexo dos bebês, tratamento preferido, tema de cores e modo claro/escuro; os textos são personalizados com esses dados.
- **Funcionamento local**: dados persistidos em SQLite no dispositivo (veja [DATABASE.md](DATABASE.md)).

### Tecnologias

Vue 3, Quasar (Vite), Pinia, Vue Router, Capacitor (Android), SQLite (`@capacitor-community/sqlite` / `sql.js`), Firebase (veja [FIREBASE_RULES.md](FIREBASE_RULES.md)) e Vitest.

### Créditos

- Pesquisadora: Enfermeira Obstetra Glória Cibele Bezerra Siqueira Frota
- Desenvolvedor: Levi Frota

## English

Educational technology mobile app for care during pregnancy, childbirth and the postpartum period, aimed at the partners and companions of pregnant people. The name refers to the Latin term _obstare_ ("to stand beside"), the origin of the word obstetrician.

The app grew out of scientific evidence pointing to gaps in preparing partners for childbirth. It aims to include anyone in a parenting relationship with the pregnant person, in line with the universality principle of Brazil's public health system (SUS).

### Features

- **Educational content**: companion's rights, labor and childbirth, upright positions and pain relief, cesarean section, obstetric violence and newborn care.
- **Labor and postpartum**: practical guidance for each stage, with text, audio and video.
- **Contraction timer**: contraction logging and history.
- **Family profile**: names, number and sex of the babies, preferred form of address, color theme and light/dark mode; texts are personalized with this data.
- **Local-first**: data stored in SQLite on the device (see [DATABASE.md](DATABASE.md)).

### Technologies

Vue 3, Quasar (Vite), Pinia, Vue Router, Capacitor (Android), SQLite (`@capacitor-community/sqlite` / `sql.js`), Firebase (see [FIREBASE_RULES.md](FIREBASE_RULES.md)) and Vitest.

### Credits

- Researcher: Obstetric Nurse Glória Cibele Bezerra Siqueira Frota
- Developer: Levi Frota

---

## Development

## Install the dependencies

```bash
yarn
# or
npm install
```

### Start the app in development mode (hot-code reloading, error reporting, etc.)

```bash
quasar dev
```

### Lint the files

```bash
yarn lint
# or
npm run lint
```

### Format the files

```bash
yarn format
# or
npm run format
```

### Run the tests

```bash
yarn test
# or
npm test
```

### Build the app for production

```bash
quasar build
```

### Customize the configuration

See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-js).
