<script>
export default {
  name: 'MenuCard',
  props: {
    item: {
      type: Object,
      required: true,
    },
  },
  computed: {
    name() {
      return this.$t('menu.' + this.item.id + '.name')
    },
    desc() {
      return this.$t('menu.' + this.item.id + '.desc')
    },
    price() {
      const value = this.item.price[this.$i18n.locale]
      return this.$n(value, 'currency')
    },
  },
}
</script>

<template>
  <div class="card">
    <div class="emoji">{{ item.emoji }}</div>
    <div class="name">{{ name }}</div>
    <div class="desc">{{ desc }}</div>
    <div class="bottom">
      <span class="price">{{ price }}</span>
      <button class="btn" @click="$emit('add')">{{ $t('add') }}</button>
    </div>
  </div>
</template>

<style scoped>
.card {
  background: #ffffff;
  border: 1px solid #ece2d5;
  border-radius: 14px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 1px 3px rgba(111, 78, 55, 0.08);
}

.emoji {
  font-size: 44px;
  text-align: center;
}

.name {
  margin-top: 8px;
  font-weight: 700;
  color: #4a3427;
}

.desc {
  margin: 6px 0 14px;
  font-size: 14px;
  color: #8b7565;
  flex: 1;
}

.bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.price {
  font-weight: 700;
  color: #6f4e37;
}

.btn {
  padding: 8px 14px;
  background: #6f4e37;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.btn:hover {
  background: #593d2b;
}
</style>
