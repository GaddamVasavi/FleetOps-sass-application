export type OrderStatus = 'DRAFT' | 'CONFIRMED' | 'ASSIGNED' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELIVERED' | 'FAILED' | 'CANCELLED';
export type ShipmentStatus = 'CREATED' | 'READY' | 'PICKED_UP' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'RETURNED' | 'LOST' | 'CANCELLED';

export interface OrderItem {
  id?: string;
  sku: string;
  description: string;
  quantity: number;
  unitWeightKg: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  tenantId: string;
  orderNumber: string;
  customerId: string;
  status: OrderStatus;
  priority: string;
  pickupAddress: string;
  deliveryAddress: string;
  deliveryWindowStart?: string;
  deliveryWindowEnd?: string;
  totalAmount: number;
  currency: string;
  items: OrderItem[];
  createdAt: string;
}

export interface Shipment {
  id: string;
  tenantId: string;
  orderId?: string;
  trackingNumber: string;
  status: ShipmentStatus;
  tripId?: string;
  totalWeightKg: number;
  totalVolumeM3: number;
  packagesCount: number;
  originAddress: string;
  destinationAddress: string;
  dispatchedAt?: string;
  deliveredAt?: string;
  createdAt: string;
}
