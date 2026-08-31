package com.fleetops.orders;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.UUID;

@Service
@Transactional
public class OrderServiceImpl implements OrderService {
    private final OrderRepository orderRepository;
    public OrderServiceImpl(OrderRepository orderRepository) { this.orderRepository = orderRepository; }

    @Override
    public Order createOrder(Order order) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) {
            order.setTenantId(tenantId);
            if (order.getItems() != null) {
                order.getItems().forEach(i -> {
                    i.setTenantId(tenantId);
                    i.setOrder(order);
                    if (i.getTotalPrice().compareTo(BigDecimal.ZERO) == 0 && i.getUnitPrice() != null) {
                        i.setTotalPrice(i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity())));
                    }
                });
            }
        }
        if (order.getOrderNumber() == null || order.getOrderNumber().isBlank()) {
            order.setOrderNumber("ORD-" + System.currentTimeMillis() % 1000000);
        }
        order.setStatus(OrderStatus.CONFIRMED);
        return orderRepository.save(order);
    }

    @Override
    @Transactional(readOnly = true)
    public Order getOrderById(UUID id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Order not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Order> getOrdersByTenant(UUID tenantId, Pageable pageable) {
        return orderRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Order updateStatus(UUID id, OrderStatus status) {
        Order order = getOrderById(id);
        order.setStatus(status);
        return orderRepository.save(order);
    }
}
