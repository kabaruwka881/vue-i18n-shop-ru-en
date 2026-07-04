<script>
import { menu } from './data/menu.js'
import MenuCard from './components/MenuCard.vue'

export default {
  name: 'App',
  components: {
    MenuCard,
  },
  data() {
    return {
      menu: menu,
      userName: 'Анна',
      today: new Date(),
      count: 0,
    }
  },
  methods: {
    setLocale(locale) {
      this.$i18n.locale = locale
    },
  },
}
</script>

<template>
  <div class="page">
    <header class="header">
      <div>
        <h1 class="title">{{ $t('app.title') }}</h1>
        <p class="subtitle">{{ $t('app.subtitle') }}</p>
      </div>

      <div class="controls">
        <div class="langs">
          <button
            class="lang"
            :class="{ active: $i18n.locale === 'ru' }"
            @click="setLocale('ru')"
          >
            RU
          </button>
          <button
            class="lang"
            :class="{ active: $i18n.locale === 'en' }"
            @click="setLocale('en')"
          >
            EN
          </button>
        </div>
        <div class="cart">🛒 {{ $tc('order', count) }}</div>
      </div>
    </header>

    <p class="greeting">{{ $t('greeting', { name: userName }) }}</p>
    <p class="today">{{ $t('today', { date: $d(today, 'short') }) }}</p>

    <div class="grid">
      <MenuCard
        v-for="item in menu"
        :key="item.id"
        :item="item"
        @add="count++"
      />
    </div>
  </div>
</template>

<style scoped>
.page {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px 20px 48px;
}

.header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.title {
  margin: 0;
  color: #4a3427;
}

.subtitle {
  margin: 4px 0 0;
  color: #8b7565;
}

.controls {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.langs {
  display: flex;
  gap: 6px;
}

.lang {
  padding: 6px 12px;
  border: 1px solid #d8c7b5;
  background: #ffffff;
  color: #6f4e37;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
}

.lang.active {
  background: #6f4e37;
  color: #ffffff;
  border-color: #6f4e37;
}

.cart {
  font-weight: 600;
  color: #4a3427;
}

.greeting {
  margin: 20px 0 2px;
  font-size: 18px;
  color: #4a3427;
}

.today {
  margin: 0 0 20px;
  color: #8b7565;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}
</style>
