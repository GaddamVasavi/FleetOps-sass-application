package com.fleetops.orders;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface OrderService {
    Order createOrder(Order order);
    Order getOrderById(UUID id);
    Page<Order> getOrdersByTenant(UUID tenantId, Pageable pageable);
    Order updateStatus(UUID id, OrderStatus status);
}
