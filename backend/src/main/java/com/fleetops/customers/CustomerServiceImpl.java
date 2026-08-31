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
