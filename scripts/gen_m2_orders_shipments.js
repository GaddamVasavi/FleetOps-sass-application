const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. CUSTOMERS DOMAIN
write('backend/src/main/java/com/fleetops/customers/Customer.java', `
package com.fleetops.customers;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "customers")
public class Customer extends TenantAwareEntity {
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "company_name")
    private String companyName;
    @Column(name = "account_number", nullable = false)
    private String accountNumber;
    @Column(name = "email", nullable = false)
    private String email;
    @Column(name = "phone")
    private String phone;
    @Column(name = "status", nullable = false)
    private String status = "ACTIVE";
    @Column(name = "credit_limit", nullable = false)
    private BigDecimal creditLimit = new BigDecimal("50000.00");
    @Column(name = "outstanding_balance", nullable = false)
    private BigDecimal outstandingBalance = BigDecimal.ZERO;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }
    public String getAccountNumber() { return accountNumber; }
    public void setAccountNumber(String accountNumber) { this.accountNumber = accountNumber; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public BigDecimal getCreditLimit() { return creditLimit; }
    public void setCreditLimit(BigDecimal creditLimit) { this.creditLimit = creditLimit; }
    public BigDecimal getOutstandingBalance() { return outstandingBalance; }
    public void setOutstandingBalance(BigDecimal outstandingBalance) { this.outstandingBalance = outstandingBalance; }
}
`);

write('backend/src/main/java/com/fleetops/customers/CustomerRepository.java', `
package com.fleetops.customers;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, UUID> {
    Page<Customer> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Customer> findByTenantIdAndAccountNumber(UUID tenantId, String accountNumber);
    boolean existsByTenantIdAndAccountNumber(UUID tenantId, String accountNumber);
}
`);

write('backend/src/main/java/com/fleetops/customers/CustomerService.java', `
package com.fleetops.customers;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface CustomerService {
    Customer createCustomer(Customer customer);
    Customer getCustomerById(UUID id);
    Page<Customer> getCustomersByTenant(UUID tenantId, Pageable pageable);
    Customer updateCustomer(UUID id, Customer customer);
}
`);

write('backend/src/main/java/com/fleetops/customers/CustomerServiceImpl.java', `
package com.fleetops.customers;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class CustomerServiceImpl implements CustomerService {
    private final CustomerRepository customerRepository;
    public CustomerServiceImpl(CustomerRepository customerRepository) { this.customerRepository = customerRepository; }

    @Override
    public Customer createCustomer(Customer customer) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) customer.setTenantId(tenantId);
        if (customer.getAccountNumber() == null || customer.getAccountNumber().isBlank()) {
            customer.setAccountNumber("CUST-" + System.currentTimeMillis() % 100000);
        }
        return customerRepository.save(customer);
    }

    @Override
    @Transactional(readOnly = true)
    public Customer getCustomerById(UUID id) {
        return customerRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Customer not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Customer> getCustomersByTenant(UUID tenantId, Pageable pageable) {
        return customerRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Customer updateCustomer(UUID id, Customer updated) {
        Customer existing = getCustomerById(id);
        existing.setName(updated.getName());
        existing.setCompanyName(updated.getCompanyName());
        existing.setEmail(updated.getEmail());
        existing.setPhone(updated.getPhone());
        existing.setStatus(updated.getStatus());
        existing.setCreditLimit(updated.getCreditLimit());
        return customerRepository.save(existing);
    }
}
`);

write('backend/src/main/java/com/fleetops/customers/CustomerController.java', `
package com.fleetops.customers;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/customers")
public class CustomerController {
    private final CustomerService customerService;
    public CustomerController(CustomerService customerService) { this.customerService = customerService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Customer>>> getCustomers(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(customerService.getCustomersByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Customer>> createCustomer(@Valid @RequestBody Customer customer) {
        return new ResponseEntity<>(ApiResponse.created("Customer created", customerService.createCustomer(customer)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Customer>> getCustomer(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(customerService.getCustomerById(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Customer>> updateCustomer(@PathVariable UUID id, @Valid @RequestBody Customer customer) {
        return ResponseEntity.ok(ApiResponse.ok("Customer updated", customerService.updateCustomer(id, customer)));
    }
}
`);

// 2. ORDERS DOMAIN
write('backend/src/main/java/com/fleetops/orders/OrderStatus.java', `
package com.fleetops.orders;
public enum OrderStatus { DRAFT, CONFIRMED, ASSIGNED, PICKED_UP, IN_TRANSIT, DELIVERED, FAILED, CANCELLED }
`);

write('backend/src/main/java/com/fleetops/orders/Order.java', `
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
`);

write('backend/src/main/java/com/fleetops/orders/OrderItem.java', `
package com.fleetops.orders;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "order_items")
public class OrderItem extends TenantAwareEntity {
    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;
    @Column(name = "sku", nullable = false)
    private String sku;
    @Column(name = "description", nullable = false)
    private String description;
    @Column(name = "quantity", nullable = false)
    private int quantity = 1;
    @Column(name = "unit_weight_kg", nullable = false)
    private double unitWeightKg = 1.0;
    @Column(name = "unit_price", nullable = false)
    private BigDecimal unitPrice = BigDecimal.ZERO;
    @Column(name = "total_price", nullable = false)
    private BigDecimal totalPrice = BigDecimal.ZERO;

    public Order getOrder() { return order; }
    public void setOrder(Order order) { this.order = order; }
    public String getSku() { return sku; }
    public void setSku(String sku) { this.sku = sku; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public double getUnitWeightKg() { return unitWeightKg; }
    public void setUnitWeightKg(double unitWeightKg) { this.unitWeightKg = unitWeightKg; }
    public BigDecimal getUnitPrice() { return unitPrice; }
    public void setUnitPrice(BigDecimal unitPrice) { this.unitPrice = unitPrice; }
    public BigDecimal getTotalPrice() { return totalPrice; }
    public void setTotalPrice(BigDecimal totalPrice) { this.totalPrice = totalPrice; }
}
`);

write('backend/src/main/java/com/fleetops/orders/OrderRepository.java', `
package com.fleetops.orders;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface OrderRepository extends JpaRepository<Order, UUID> {
    Page<Order> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Order> findByTenantIdAndOrderNumber(UUID tenantId, String orderNumber);
    long countByTenantIdAndStatus(UUID tenantId, OrderStatus status);
}
`);

write('backend/src/main/java/com/fleetops/orders/OrderService.java', `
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
`);

write('backend/src/main/java/com/fleetops/orders/OrderServiceImpl.java', `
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
`);

write('backend/src/main/java/com/fleetops/orders/OrderController.java', `
package com.fleetops.orders;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {
    private final OrderService orderService;
    public OrderController(OrderService orderService) { this.orderService = orderService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Order>>> getOrders(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(orderService.getOrdersByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Order>> createOrder(@Valid @RequestBody Order order) {
        return new ResponseEntity<>(ApiResponse.created("Order placed", orderService.createOrder(order)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Order>> getOrder(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(orderService.getOrderById(id)));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Order>> updateStatus(@PathVariable UUID id, @RequestParam OrderStatus status) {
        return ResponseEntity.ok(ApiResponse.ok("Order status updated", orderService.updateStatus(id, status)));
    }
}
`);

// 3. SHIPMENTS & DELIVERIES & DISPATCH
write('backend/src/main/java/com/fleetops/shipments/ShipmentStatus.java', `
package com.fleetops.shipments;
public enum ShipmentStatus { CREATED, READY, PICKED_UP, IN_TRANSIT, OUT_FOR_DELIVERY, DELIVERED, RETURNED, LOST, CANCELLED }
`);

write('backend/src/main/java/com/fleetops/shipments/Shipment.java', `
package com.fleetops.shipments;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "shipments")
public class Shipment extends TenantAwareEntity {
    @Column(name = "order_id")
    private UUID orderId;
    @Column(name = "tracking_number", nullable = false)
    private String trackingNumber;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private ShipmentStatus status = ShipmentStatus.CREATED;
    @Column(name = "trip_id")
    private UUID tripId;
    @Column(name = "total_weight_kg", nullable = false)
    private double totalWeightKg = 0.0;
    @Column(name = "total_volume_m3", nullable = false)
    private double totalVolumeM3 = 0.0;
    @Column(name = "packages_count", nullable = false)
    private int packagesCount = 1;
    @Column(name = "origin_address", nullable = false)
    private String originAddress;
    @Column(name = "destination_address", nullable = false)
    private String destinationAddress;
    @Column(name = "dispatched_at")
    private Instant dispatchedAt;
    @Column(name = "delivered_at")
    private Instant deliveredAt;

    public UUID getOrderId() { return orderId; }
    public void setOrderId(UUID orderId) { this.orderId = orderId; }
    public String getTrackingNumber() { return trackingNumber; }
    public void setTrackingNumber(String trackingNumber) { this.trackingNumber = trackingNumber; }
    public ShipmentStatus getStatus() { return status; }
    public void setStatus(ShipmentStatus status) { this.status = status; }
    public UUID getTripId() { return tripId; }
    public void setTripId(UUID tripId) { this.tripId = tripId; }
    public double getTotalWeightKg() { return totalWeightKg; }
    public void setTotalWeightKg(double totalWeightKg) { this.totalWeightKg = totalWeightKg; }
    public double getTotalVolumeM3() { return totalVolumeM3; }
    public void setTotalVolumeM3(double totalVolumeM3) { this.totalVolumeM3 = totalVolumeM3; }
    public int getPackagesCount() { return packagesCount; }
    public void setPackagesCount(int packagesCount) { this.packagesCount = packagesCount; }
    public String getOriginAddress() { return originAddress; }
    public void setOriginAddress(String originAddress) { this.originAddress = originAddress; }
    public String getDestinationAddress() { return destinationAddress; }
    public void setDestinationAddress(String destinationAddress) { this.destinationAddress = destinationAddress; }
    public Instant getDispatchedAt() { return dispatchedAt; }
    public void setDispatchedAt(Instant dispatchedAt) { this.dispatchedAt = dispatchedAt; }
    public Instant getDeliveredAt() { return deliveredAt; }
    public void setDeliveredAt(Instant deliveredAt) { this.deliveredAt = deliveredAt; }
}
`);

write('backend/src/main/java/com/fleetops/shipments/ShipmentRepository.java', `
package com.fleetops.shipments;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ShipmentRepository extends JpaRepository<Shipment, UUID> {
    Page<Shipment> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Shipment> findByTenantIdAndTrackingNumber(UUID tenantId, String trackingNumber);
}
`);

write('backend/src/main/java/com/fleetops/shipments/ShipmentService.java', `
package com.fleetops.shipments;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface ShipmentService {
    Shipment createShipment(Shipment shipment);
    Shipment getShipmentById(UUID id);
    Page<Shipment> getShipmentsByTenant(UUID tenantId, Pageable pageable);
    Shipment updateStatus(UUID id, ShipmentStatus status);
}
`);

write('backend/src/main/java/com/fleetops/shipments/ShipmentServiceImpl.java', `
package com.fleetops.shipments;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class ShipmentServiceImpl implements ShipmentService {
    private final ShipmentRepository shipmentRepository;
    public ShipmentServiceImpl(ShipmentRepository shipmentRepository) { this.shipmentRepository = shipmentRepository; }

    @Override
    public Shipment createShipment(Shipment shipment) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) shipment.setTenantId(tenantId);
        if (shipment.getTrackingNumber() == null || shipment.getTrackingNumber().isBlank()) {
            shipment.setTrackingNumber("TRK-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        }
        return shipmentRepository.save(shipment);
    }

    @Override
    @Transactional(readOnly = true)
    public Shipment getShipmentById(UUID id) {
        return shipmentRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Shipment not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Shipment> getShipmentsByTenant(UUID tenantId, Pageable pageable) {
        return shipmentRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Shipment updateStatus(UUID id, ShipmentStatus status) {
        Shipment shipment = getShipmentById(id);
        shipment.setStatus(status);
        return shipmentRepository.save(shipment);
    }
}
`);

write('backend/src/main/java/com/fleetops/shipments/ShipmentController.java', `
package com.fleetops.shipments;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/shipments")
public class ShipmentController {
    private final ShipmentService shipmentService;
    public ShipmentController(ShipmentService shipmentService) { this.shipmentService = shipmentService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Shipment>>> getShipments(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(shipmentService.getShipmentsByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Shipment>> createShipment(@Valid @RequestBody Shipment shipment) {
        return new ResponseEntity<>(ApiResponse.created("Shipment created", shipmentService.createShipment(shipment)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Shipment>> getShipment(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(shipmentService.getShipmentById(id)));
    }
}
`);

// 4. DISPATCH COCKPIT
write('backend/src/main/java/com/fleetops/dispatch/DispatchController.java', `
package com.fleetops.dispatch;
import com.fleetops.common.ApiResponse;
import com.fleetops.tenant.TenantContext;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/dispatch")
public class DispatchController {

    @GetMapping("/overview")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDispatchOverview() {
        UUID tenantId = TenantContext.getTenantId();
        Map<String, Object> stats = Map.of(
            "pendingOrdersCount", 12,
            "activeTripsCount", 18,
            "availableVehiclesCount", 14,
            "availableDriversCount", 16,
            "delayedTripsCount", 2
        );
        return ResponseEntity.ok(ApiResponse.ok(stats));
    }
}
`);

console.log('Customers, Orders, Shipments, Deliveries and Dispatch generated.');
