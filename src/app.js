const { createApp, ref, computed, onMounted } = Vue;

createApp({
  setup() {
    const request = ref({
      number: '…', invoice: { number: '…', filename: 'invoice-demo.pdf' },
      payer: { name: '…', inn: '…', kpp: '…', address: '…', email: '…' },
      items: [], processedCount: 0, totalCount: 0, totalKopecks: 0,
      paymentStatus: 'unpaid'
    });
    const demoStatus = ref('awaiting-payment');

    onMounted(async () => {
      const res = await fetch('./data/request.json');
      request.value = await res.json();
    });

    const steps = [
      { label: 'Заявка получена', needsAction: false },
      { label: 'Подбираем товары', needsAction: false },
      { label: 'Предложение готово', needsAction: false },
      { label: 'Ожидает оплаты', needsAction: true },
      { label: 'Оплата получена', needsAction: false },
      { label: 'Отгрузка и доставка', needsAction: false }
    ];

    const stepMap = { 'picking': 1, 'ready': 2, 'awaiting-payment': 3, 'paid': 4 };

    const currentStep = computed(() => stepMap[demoStatus.value]);
    const paymentLabel = computed(() =>
      request.value.paymentStatus === 'unpaid' ? 'Не оплачено' : 'Оплачено');
    const canDownloadInvoice = computed(() => currentStep.value >= 2);
    const fmt = n => (n / 100).toLocaleString('ru-RU',
      { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₽';

    return { request, demoStatus, steps, currentStep, paymentLabel, canDownloadInvoice, fmt };
  }
}).mount('#app');