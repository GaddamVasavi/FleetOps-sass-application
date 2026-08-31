package com.fleetops.orders;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "orders")
public class Order extends TenantAwareEntity {
    @Column(name = "order_number", nullable = false)
    private String orderNumber;
    @Column(name = "customer_id", nullable = false)
    private UUID customerId;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private OrderStatus status = OrderStatus.DRAFT;
    @Column(name = "priority", nullable = false)
    private String priority = "MEDIUM";
    @Column(name = "pickup_address", nullable = false)
    private String pickupAddress;
    @Column(name = "delivery_address", nullable = false)
    private String deliveryAddress;
    @Column(name = "delivery_window_start")
    private Instant deliveryWindowStart;
    @Column(name = "delivery_window_end")
    private Instant deliveryWindowEnd;
    @Column(name = "total_amount", nullable = false)
    private BigDecimal totalAmount = BigDecimal.ZERO;
    @Column(name = "currency", nullable = false)
    private String currency = "USD";
    @Column(name = "special_instructions")
    private String specialInstructions;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<OrderItem> items = new ArrayList<>();

    public String getOrderNumber() { return orderNumber; }
    public void setOrderNumber(String orderNumber) { this.orderNumber = orderNumber; }
    public UUID getCustomerId() { return customerId; }
    public void setCustomerId(UUID customerId) { this.customerId = customerId; }
    public OrderStatus getStatus() { return status; }
    public void setStatus(OrderStatus status) { this.status = status; }
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
    public String getPickupAddress() { return pickupAddress; }
    public void setPickupAddress(String pickupAddress) { this.pickupAddress = pickupAddress; }
    public String getDeliveryAddress() { return deliveryAddress; }
    public void setDeliveryAddress(String deliveryAddress) { this.deliveryAddress = deliveryAddress; }
    public Instant getDeliveryWindowStart() { return deliveryWindowStart; }
    public void setDeliveryWindowStart(Instant deliveryWindowStart) { this.deliveryWindowStart = deliveryWindowStart; }
    public Instant getDeliveryWindowEnd() { return deliveryWindowEnd; }
    public void setDeliveryWindowEnd(Instant deliveryWindowEnd) { this.deliveryWindowEnd = deliveryWindowEnd; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }
    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }
    public String getSpecialInstructions() { return specialInstructions; }
    public void setSpecialInstructions(String specialInstructions) { this.specialInstructions = specialInstructions; }
    public List<OrderItem> getItems() { return items; }
    public void setItems(List<OrderItem> items) { this.items = items; }
}
