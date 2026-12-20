const { createApp, ref, computed, onMounted } = Vue;

createApp({
  setup() {
    const orders = ref([]);
    const filter = ref('all');
    const opened = ref(null);
    const statuses = {
      new: 'Новый', paid: 'Оплачен', assembling: 'Собирается',
      shipping: 'Доставляется', delivered: 'Доставлен', cancelled: 'Отменён'
    };
    onMounted(async () => {
      const res = await fetch('./data/orders.json');
      orders.value = (await res.json()).orders;
    });
    const filtered = computed(() =>
      filter.value === 'all' ? orders.value : orders.value.filter(o => o.status === filter.value));
    const total = computed(() => filtered.value.reduce((s, o) => s + o.total, 0));
    const fmt = n => n.toLocaleString('ru-RU') + ' ₽';
    return { orders, filter, opened, statuses, filtered, total, fmt };
  }
}).mount('#app');