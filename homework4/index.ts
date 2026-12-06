type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  unitPrice: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  isUrgent: boolean;
}

function calculateOrder(order: Order) {
  const subtotal = order.unitPrice * order.quantity;
  const delivery = order.deliveryMethod === "courier" ? 300 : 0;
  const urgency = order.isUrgent ? 500 : 0;
  const total = subtotal + delivery + urgency;

  return { subtotal, delivery, urgency, total };
}

function validateOrder(order: Order): string | null {
  if (order.name.trim().length === 0) {
    return "название не должно быть пустым";
  }

  if (!Number.isFinite(order.unitPrice) || order.unitPrice < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

function printOrder(order: Order): void {
  const validationError = validateOrder(order);

  if (validationError !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${validationError}`);
    return;
  }

  const { subtotal, delivery, urgency, total } = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${subtotal} | доставка: ${delivery} | ` +
      `срочность: ${urgency} | итого: ${total}`,
  );
}

const orders: Order[] = [
  {
    name: "Набор стикеров",
    unitPrice: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    name: "Футболка",
    unitPrice: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    isUrgent: true,
  },
  {
    name: "Значок",
    unitPrice: 150,
    quantity: 0,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    name: "Плакат",
    unitPrice: -100,
    quantity: 1,
    deliveryMethod: "courier",
    isUrgent: false,
  },
];

for (const order of orders) {
  printOrder(order);
}
