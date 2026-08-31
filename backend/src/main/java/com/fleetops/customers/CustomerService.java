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
