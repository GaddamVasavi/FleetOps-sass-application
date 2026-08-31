const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. FUEL DOMAIN
write('backend/src/main/java/com/fleetops/fuel/FuelTransaction.java', `
package com.fleetops.fuel;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "fuel_transactions")
public class FuelTransaction extends TenantAwareEntity {
    @Column(name = "vehicle_id", nullable = false)
    private UUID vehicleId;
    @Column(name = "driver_id", nullable = false)
    private UUID driverId;
    @Column(name = "station_id")
    private UUID stationId;
    @Column(name = "trip_id")
    private UUID tripId;
    @Column(name = "fuel_type", nullable = false)
    private String fuelType = "DIESEL";
    @Column(name = "quantity_liters", nullable = false)
    private double quantityLiters;
    @Column(name = "price_per_liter", nullable = false)
    private BigDecimal pricePerLiter;
    @Column(name = "total_cost", nullable = false)
    private BigDecimal totalCost;
    @Column(name = "odometer_km", nullable = false)
    private double odometerKm;
    @Column(name = "is_anomaly", nullable = false)
    private boolean anomaly = false;
    @Column(name = "anomaly_reason")
    private String anomalyReason;
    @Column(name = "transaction_date", nullable = false)
    private Instant transactionDate = Instant.now();

    public UUID getVehicleId() { return vehicleId; }
    public void setVehicleId(UUID vehicleId) { this.vehicleId = vehicleId; }
    public UUID getDriverId() { return driverId; }
    public void setDriverId(UUID driverId) { this.driverId = driverId; }
    public UUID getStationId() { return stationId; }
    public void setStationId(UUID stationId) { this.stationId = stationId; }
    public UUID getTripId() { return tripId; }
    public void setTripId(UUID tripId) { this.tripId = tripId; }
    public String getFuelType() { return fuelType; }
    public void setFuelType(String fuelType) { this.fuelType = fuelType; }
    public double getQuantityLiters() { return quantityLiters; }
    public void setQuantityLiters(double quantityLiters) { this.quantityLiters = quantityLiters; }
    public BigDecimal getPricePerLiter() { return pricePerLiter; }
    public void setPricePerLiter(BigDecimal pricePerLiter) { this.pricePerLiter = pricePerLiter; }
    public BigDecimal getTotalCost() { return totalCost; }
    public void setTotalCost(BigDecimal totalCost) { this.totalCost = totalCost; }
    public double getOdometerKm() { return odometerKm; }
    public void setOdometerKm(double odometerKm) { this.odometerKm = odometerKm; }
    public boolean isAnomaly() { return anomaly; }
    public void setAnomaly(boolean anomaly) { this.anomaly = anomaly; }
    public String getAnomalyReason() { return anomalyReason; }
    public void setAnomalyReason(String anomalyReason) { this.anomalyReason = anomalyReason; }
    public Instant getTransactionDate() { return transactionDate; }
    public void setTransactionDate(Instant transactionDate) { this.transactionDate = transactionDate; }
}
`);

write('backend/src/main/java/com/fleetops/fuel/FuelTransactionRepository.java', `
package com.fleetops.fuel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;

@Repository
public interface FuelTransactionRepository extends JpaRepository<FuelTransaction, UUID> {
    Page<FuelTransaction> findAllByTenantId(UUID tenantId, Pageable pageable);
}
`);

write('backend/src/main/java/com/fleetops/fuel/FuelService.java', `
package com.fleetops.fuel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface FuelService {
    FuelTransaction logFuel(FuelTransaction transaction);
    Page<FuelTransaction> getFuelLogs(UUID tenantId, Pageable pageable);
}
`);

write('backend/src/main/java/com/fleetops/fuel/FuelServiceImpl.java', `
package com.fleetops.fuel;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.UUID;

@Service
@Transactional
public class FuelServiceImpl implements FuelService {
    private final FuelTransactionRepository repository;
    public FuelServiceImpl(FuelTransactionRepository repository) { this.repository = repository; }

    @Override
    public FuelTransaction logFuel(FuelTransaction transaction) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) transaction.setTenantId(tenantId);
        if (transaction.getTotalCost() == null && transaction.getPricePerLiter() != null) {
            transaction.setTotalCost(transaction.getPricePerLiter().multiply(BigDecimal.valueOf(transaction.getQuantityLiters())));
        }
        if (transaction.getQuantityLiters() > 600.0) {
            transaction.setAnomaly(true);
            transaction.setAnomalyReason("Fuel volume exceeds single-tank capacity limits");
        }
        return repository.save(transaction);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<FuelTransaction> getFuelLogs(UUID tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable);
    }
}
`);

write('backend/src/main/java/com/fleetops/fuel/FuelController.java', `
package com.fleetops.fuel;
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
@RequestMapping("/api/v1/fuel")
public class FuelController {
    private final FuelService fuelService;
    public FuelController(FuelService fuelService) { this.fuelService = fuelService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<FuelTransaction>>> getLogs(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(fuelService.getFuelLogs(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<FuelTransaction>> logFuel(@Valid @RequestBody FuelTransaction tx) {
        return new ResponseEntity<>(ApiResponse.created("Fuel log created", fuelService.logFuel(tx)), HttpStatus.CREATED);
    }
}
`);

// 2. MAINTENANCE DOMAIN
write('backend/src/main/java/com/fleetops/maintenance/MaintenanceWorkOrder.java', `
package com.fleetops.maintenance;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "maintenance_work_orders")
public class MaintenanceWorkOrder extends TenantAwareEntity {
    @Column(name = "work_order_number", nullable = false)
    private String workOrderNumber;
    @Column(name = "vehicle_id", nullable = false)
    private UUID vehicleId;
    @Column(name = "maintenance_type", nullable = false)
    private String maintenanceType = "PREVENTIVE";
    @Column(name = "status", nullable = false)
    private String status = "OPEN";
    @Column(name = "priority", nullable = false)
    private String priority = "MEDIUM";
    @Column(name = "scheduled_date", nullable = false)
    private LocalDate scheduledDate;
    @Column(name = "completed_date")
    private LocalDate completedDate;
    @Column(name = "labor_cost", nullable = false)
    private BigDecimal laborCost = BigDecimal.ZERO;
    @Column(name = "parts_cost", nullable = false)
    private BigDecimal partsCost = BigDecimal.ZERO;
    @Column(name = "total_cost", nullable = false)
    private BigDecimal totalCost = BigDecimal.ZERO;
    @Column(name = "downtime_hours", nullable = false)
    private double downtimeHours = 0.0;
    @Column(name = "description", nullable = false)
    private String description;

    public String getWorkOrderNumber() { return workOrderNumber; }
    public void setWorkOrderNumber(String workOrderNumber) { this.workOrderNumber = workOrderNumber; }
    public UUID getVehicleId() { return vehicleId; }
    public void setVehicleId(UUID vehicleId) { this.vehicleId = vehicleId; }
    public String getMaintenanceType() { return maintenanceType; }
    public void setMaintenanceType(String maintenanceType) { this.maintenanceType = maintenanceType; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
    public LocalDate getScheduledDate() { return scheduledDate; }
    public void setScheduledDate(LocalDate scheduledDate) { this.scheduledDate = scheduledDate; }
    public LocalDate getCompletedDate() { return completedDate; }
    public void setCompletedDate(LocalDate completedDate) { this.completedDate = completedDate; }
    public BigDecimal getLaborCost() { return laborCost; }
    public void setLaborCost(BigDecimal laborCost) { this.laborCost = laborCost; }
    public BigDecimal getPartsCost() { return partsCost; }
    public void setPartsCost(BigDecimal partsCost) { this.partsCost = partsCost; }
    public BigDecimal getTotalCost() { return totalCost; }
    public void setTotalCost(BigDecimal totalCost) { this.totalCost = totalCost; }
    public double getDowntimeHours() { return downtimeHours; }
    public void setDowntimeHours(double downtimeHours) { this.downtimeHours = downtimeHours; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
`);

write('backend/src/main/java/com/fleetops/maintenance/MaintenanceRepository.java', `
package com.fleetops.maintenance;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;

@Repository
public interface MaintenanceRepository extends JpaRepository<MaintenanceWorkOrder, UUID> {
    Page<MaintenanceWorkOrder> findAllByTenantId(UUID tenantId, Pageable pageable);
}
`);

write('backend/src/main/java/com/fleetops/maintenance/MaintenanceService.java', `
package com.fleetops.maintenance;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface MaintenanceService {
    MaintenanceWorkOrder createWorkOrder(MaintenanceWorkOrder wo);
    Page<MaintenanceWorkOrder> getWorkOrders(UUID tenantId, Pageable pageable);
    MaintenanceWorkOrder completeWorkOrder(UUID id, double downtimeHours);
}
`);

write('backend/src/main/java/com/fleetops/maintenance/MaintenanceServiceImpl.java', `
package com.fleetops.maintenance;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.UUID;

@Service
@Transactional
public class MaintenanceServiceImpl implements MaintenanceService {
    private final MaintenanceRepository repository;
    public MaintenanceServiceImpl(MaintenanceRepository repository) { this.repository = repository; }

    @Override
    public MaintenanceWorkOrder createWorkOrder(MaintenanceWorkOrder wo) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) wo.setTenantId(tenantId);
        if (wo.getWorkOrderNumber() == null || wo.getWorkOrderNumber().isBlank()) {
            wo.setWorkOrderNumber("WO-" + System.currentTimeMillis() % 100000);
        }
        wo.setTotalCost(wo.getLaborCost().add(wo.getPartsCost()));
        return repository.save(wo);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<MaintenanceWorkOrder> getWorkOrders(UUID tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public MaintenanceWorkOrder completeWorkOrder(UUID id, double downtimeHours) {
        MaintenanceWorkOrder wo = repository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Work order not found"));
        wo.setStatus("COMPLETED");
        wo.setCompletedDate(LocalDate.now());
        wo.setDowntimeHours(downtimeHours);
        return repository.save(wo);
    }
}
`);

write('backend/src/main/java/com/fleetops/maintenance/MaintenanceController.java', `
package com.fleetops.maintenance;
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
@RequestMapping("/api/v1/maintenance")
public class MaintenanceController {
    private final MaintenanceService maintenanceService;
    public MaintenanceController(MaintenanceService maintenanceService) { this.maintenanceService = maintenanceService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<MaintenanceWorkOrder>>> getWorkOrders(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(maintenanceService.getWorkOrders(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<MaintenanceWorkOrder>> createWorkOrder(@Valid @RequestBody MaintenanceWorkOrder wo) {
        return new ResponseEntity<>(ApiResponse.created("Work order created", maintenanceService.createWorkOrder(wo)), HttpStatus.CREATED);
    }

    @PostMapping("/{id}/complete")
    public ResponseEntity<ApiResponse<MaintenanceWorkOrder>> complete(@PathVariable UUID id, @RequestParam double downtimeHours) {
        return ResponseEntity.ok(ApiResponse.ok("Work order completed", maintenanceService.completeWorkOrder(id, downtimeHours)));
    }
}
`);

// 3. EXPENSES DOMAIN
write('backend/src/main/java/com/fleetops/expenses/Expense.java', `
package com.fleetops.expenses;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "expenses")
public class Expense extends TenantAwareEntity {
    @Column(name = "expense_number", nullable = false)
    private String expenseNumber;
    @Column(name = "driver_id")
    private UUID driverId;
    @Column(name = "vehicle_id")
    private UUID vehicleId;
    @Column(name = "trip_id")
    private UUID tripId;
    @Column(name = "expense_type", nullable = false)
    private String expenseType = "TOLL";
    @Column(name = "amount", nullable = false)
    private BigDecimal amount;
    @Column(name = "expense_date", nullable = false)
    private LocalDate expenseDate = LocalDate.now();
    @Column(name = "status", nullable = false)
    private String status = "PENDING";
    @Column(name = "description")
    private String description;

    public String getExpenseNumber() { return expenseNumber; }
    public void setExpenseNumber(String expenseNumber) { this.expenseNumber = expenseNumber; }
    public UUID getDriverId() { return driverId; }
    public void setDriverId(UUID driverId) { this.driverId = driverId; }
    public UUID getVehicleId() { return vehicleId; }
    public void setVehicleId(UUID vehicleId) { this.vehicleId = vehicleId; }
    public UUID getTripId() { return tripId; }
    public void setTripId(UUID tripId) { this.tripId = tripId; }
    public String getExpenseType() { return expenseType; }
    public void setExpenseType(String expenseType) { this.expenseType = expenseType; }
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
    public LocalDate getExpenseDate() { return expenseDate; }
    public void setExpenseDate(LocalDate expenseDate) { this.expenseDate = expenseDate; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
`);

write('backend/src/main/java/com/fleetops/expenses/ExpenseRepository.java', `
package com.fleetops.expenses;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense, UUID> {
    Page<Expense> findAllByTenantId(UUID tenantId, Pageable pageable);
}
`);

write('backend/src/main/java/com/fleetops/expenses/ExpenseService.java', `
package com.fleetops.expenses;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface ExpenseService {
    Expense submitExpense(Expense expense);
    Page<Expense> getExpenses(UUID tenantId, Pageable pageable);
    Expense updateStatus(UUID id, String status);
}
`);

write('backend/src/main/java/com/fleetops/expenses/ExpenseServiceImpl.java', `
package com.fleetops.expenses;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class ExpenseServiceImpl implements ExpenseService {
    private final ExpenseRepository repository;
    public ExpenseServiceImpl(ExpenseRepository repository) { this.repository = repository; }

    @Override
    public Expense submitExpense(Expense expense) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) expense.setTenantId(tenantId);
        if (expense.getExpenseNumber() == null || expense.getExpenseNumber().isBlank()) {
            expense.setExpenseNumber("EXP-" + System.currentTimeMillis() % 100000);
        }
        expense.setStatus("PENDING");
        return repository.save(expense);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Expense> getExpenses(UUID tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Expense updateStatus(UUID id, String status) {
        Expense expense = repository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Expense not found"));
        expense.setStatus(status);
        return repository.save(expense);
    }
}
`);

write('backend/src/main/java/com/fleetops/expenses/ExpenseController.java', `
package com.fleetops.expenses;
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
@RequestMapping("/api/v1/expenses")
public class ExpenseController {
    private final ExpenseService expenseService;
    public ExpenseController(ExpenseService expenseService) { this.expenseService = expenseService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Expense>>> getExpenses(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(expenseService.getExpenses(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Expense>> submit(@Valid @RequestBody Expense expense) {
        return new ResponseEntity<>(ApiResponse.created("Expense submitted", expenseService.submitExpense(expense)), HttpStatus.CREATED);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Expense>> updateStatus(@PathVariable UUID id, @RequestParam String status) {
        return ResponseEntity.ok(ApiResponse.ok("Expense status updated", expenseService.updateStatus(id, status)));
    }
}
`);

// 4. BILLING DOMAIN
write('backend/src/main/java/com/fleetops/billing/Invoice.java', `
package com.fleetops.billing;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "invoices")
public class Invoice extends TenantAwareEntity {
    @Column(name = "invoice_number", nullable = false)
    private String invoiceNumber;
    @Column(name = "customer_id", nullable = false)
    private UUID customerId;
    @Column(name = "status", nullable = false)
    private String status = "ISSUED";
    @Column(name = "issue_date", nullable = false)
    private LocalDate issueDate = LocalDate.now();
    @Column(name = "due_date", nullable = false)
    private LocalDate dueDate = LocalDate.now().plusDays(30);
    @Column(name = "subtotal", nullable = false)
    private BigDecimal subtotal = BigDecimal.ZERO;
    @Column(name = "tax_amount", nullable = false)
    private BigDecimal taxAmount = BigDecimal.ZERO;
    @Column(name = "total_amount", nullable = false)
    private BigDecimal totalAmount = BigDecimal.ZERO;
    @Column(name = "paid_amount", nullable = false)
    private BigDecimal paidAmount = BigDecimal.ZERO;
    @Column(name = "balance_amount", nullable = false)
    private BigDecimal balanceAmount = BigDecimal.ZERO;

    public String getInvoiceNumber() { return invoiceNumber; }
    public void setInvoiceNumber(String invoiceNumber) { this.invoiceNumber = invoiceNumber; }
    public UUID getCustomerId() { return customerId; }
    public void setCustomerId(UUID customerId) { this.customerId = customerId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDate getIssueDate() { return issueDate; }
    public void setIssueDate(LocalDate issueDate) { this.issueDate = issueDate; }
    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }
    public BigDecimal getSubtotal() { return subtotal; }
    public void setSubtotal(BigDecimal subtotal) { this.subtotal = subtotal; }
    public BigDecimal getTaxAmount() { return taxAmount; }
    public void setTaxAmount(BigDecimal taxAmount) { this.taxAmount = taxAmount; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }
    public BigDecimal getPaidAmount() { return paidAmount; }
    public void setPaidAmount(BigDecimal paidAmount) { this.paidAmount = paidAmount; }
    public BigDecimal getBalanceAmount() { return balanceAmount; }
    public void setBalanceAmount(BigDecimal balanceAmount) { this.balanceAmount = balanceAmount; }
}
`);

write('backend/src/main/java/com/fleetops/billing/InvoiceRepository.java', `
package com.fleetops.billing;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, UUID> {
    Page<Invoice> findAllByTenantId(UUID tenantId, Pageable pageable);
}
`);

write('backend/src/main/java/com/fleetops/billing/BillingService.java', `
package com.fleetops.billing;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.math.BigDecimal;
import java.util.UUID;

public interface BillingService {
    Invoice createInvoice(Invoice invoice);
    Page<Invoice> getInvoices(UUID tenantId, Pageable pageable);
    Invoice recordPayment(UUID invoiceId, BigDecimal paymentAmount);
}
`);

write('backend/src/main/java/com/fleetops/billing/BillingServiceImpl.java', `
package com.fleetops.billing;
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
public class BillingServiceImpl implements BillingService {
    private final InvoiceRepository invoiceRepository;
    public BillingServiceImpl(InvoiceRepository invoiceRepository) { this.invoiceRepository = invoiceRepository; }

    @Override
    public Invoice createInvoice(Invoice invoice) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) invoice.setTenantId(tenantId);
        if (invoice.getInvoiceNumber() == null || invoice.getInvoiceNumber().isBlank()) {
            invoice.setInvoiceNumber("INV-" + System.currentTimeMillis() % 1000000);
        }
        invoice.setTotalAmount(invoice.getSubtotal().add(invoice.getTaxAmount()));
        invoice.setBalanceAmount(invoice.getTotalAmount().subtract(invoice.getPaidAmount()));
        return invoiceRepository.save(invoice);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Invoice> getInvoices(UUID tenantId, Pageable pageable) {
        return invoiceRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Invoice recordPayment(UUID invoiceId, BigDecimal paymentAmount) {
        Invoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Invoice not found"));
        BigDecimal newPaid = invoice.getPaidAmount().add(paymentAmount);
        invoice.setPaidAmount(newPaid);
        invoice.setBalanceAmount(invoice.getTotalAmount().subtract(newPaid));
        if (invoice.getBalanceAmount().compareTo(BigDecimal.ZERO) <= 0) {
            invoice.setStatus("PAID");
        } else {
            invoice.setStatus("PARTIALLY_PAID");
        }
        return invoiceRepository.save(invoice);
    }
}
`);

write('backend/src/main/java/com/fleetops/billing/BillingController.java', `
package com.fleetops.billing;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/billing")
public class BillingController {
    private final BillingService billingService;
    public BillingController(BillingService billingService) { this.billingService = billingService; }

    @GetMapping("/invoices")
    public ResponseEntity<ApiResponse<PagedResponse<Invoice>>> getInvoices(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(billingService.getInvoices(tenantId, pageable))));
    }

    @PostMapping("/invoices")
    public ResponseEntity<ApiResponse<Invoice>> createInvoice(@Valid @RequestBody Invoice invoice) {
        return new ResponseEntity<>(ApiResponse.created("Invoice generated", billingService.createInvoice(invoice)), HttpStatus.CREATED);
    }

    @PostMapping("/invoices/{id}/pay")
    public ResponseEntity<ApiResponse<Invoice>> pay(@PathVariable UUID id, @RequestParam BigDecimal amount) {
        return ResponseEntity.ok(ApiResponse.ok("Payment recorded", billingService.recordPayment(id, amount)));
    }
}
`);

console.log('Fuel, Maintenance, Expenses and Billing packages generated');
