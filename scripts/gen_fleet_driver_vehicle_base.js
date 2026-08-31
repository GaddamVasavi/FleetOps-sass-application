const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. Fleets
write('backend/src/main/java/com/fleetops/fleets/FleetStatus.java', `
package com.fleetops.fleets;
public enum FleetStatus { ACTIVE, INACTIVE, MAINTENANCE, ARCHIVED }
`);

write('backend/src/main/java/com/fleetops/fleets/FleetType.java', `
package com.fleetops.fleets;
public enum FleetType { GENERAL, LONG_HAUL, LAST_MILE, REFRIGERATED, HEAVY_DUTY }
`);

write('backend/src/main/java/com/fleetops/fleets/Fleet.java', `
package com.fleetops.fleets;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "fleets")
public class Fleet extends TenantAwareEntity {
    @Column(name = "name", nullable = false)
    private String name;
    @Column(name = "code", nullable = false)
    private String code;
    @Column(name = "description", length = 500)
    private String description;
    @Enumerated(EnumType.STRING)
    @Column(name = "fleet_type", nullable = false)
    private FleetType fleetType = FleetType.GENERAL;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private FleetStatus status = FleetStatus.ACTIVE;
    @Column(name = "manager_user_id")
    private UUID managerUserId;
    @Column(name = "operating_region")
    private String operatingRegion;
    @Column(name = "color_code", length = 20)
    private String colorCode = "#3B82F6";

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public FleetType getFleetType() { return fleetType; }
    public void setFleetType(FleetType fleetType) { this.fleetType = fleetType; }
    public FleetStatus getStatus() { return status; }
    public void setStatus(FleetStatus status) { this.status = status; }
    public UUID getManagerUserId() { return managerUserId; }
    public void setManagerUserId(UUID managerUserId) { this.managerUserId = managerUserId; }
    public String getOperatingRegion() { return operatingRegion; }
    public void setOperatingRegion(String operatingRegion) { this.operatingRegion = operatingRegion; }
    public String getColorCode() { return colorCode; }
    public void setColorCode(String colorCode) { this.colorCode = colorCode; }
}
`);

write('backend/src/main/java/com/fleetops/fleets/FleetRepository.java', `
package com.fleetops.fleets;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface FleetRepository extends JpaRepository<Fleet, UUID> {
    Page<Fleet> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Fleet> findByTenantIdAndCode(UUID tenantId, String code);
    boolean existsByTenantIdAndCode(UUID tenantId, String code);
}
`);

write('backend/src/main/java/com/fleetops/fleets/FleetService.java', `
package com.fleetops.fleets;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface FleetService {
    Fleet createFleet(Fleet fleet);
    Fleet getFleetById(UUID id);
    Page<Fleet> getFleetsByTenant(UUID tenantId, Pageable pageable);
    Fleet updateFleet(UUID id, Fleet fleet);
    void deleteFleet(UUID id);
}
`);

write('backend/src/main/java/com/fleetops/fleets/FleetServiceImpl.java', `
package com.fleetops.fleets;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class FleetServiceImpl implements FleetService {
    private final FleetRepository fleetRepository;
    public FleetServiceImpl(FleetRepository fleetRepository) { this.fleetRepository = fleetRepository; }

    @Override
    public Fleet createFleet(Fleet fleet) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) fleet.setTenantId(tenantId);
        if (fleetRepository.existsByTenantIdAndCode(fleet.getTenantId(), fleet.getCode())) {
            throw new Exceptions.ConflictException("Fleet with code " + fleet.getCode() + " already exists");
        }
        return fleetRepository.save(fleet);
    }

    @Override
    @Transactional(readOnly = true)
    public Fleet getFleetById(UUID id) {
        return fleetRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Fleet not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Fleet> getFleetsByTenant(UUID tenantId, Pageable pageable) {
        return fleetRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Fleet updateFleet(UUID id, Fleet updated) {
        Fleet existing = getFleetById(id);
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setFleetType(updated.getFleetType());
        existing.setStatus(updated.getStatus());
        existing.setManagerUserId(updated.getManagerUserId());
        existing.setOperatingRegion(updated.getOperatingRegion());
        existing.setColorCode(updated.getColorCode());
        return fleetRepository.save(existing);
    }

    @Override
    public void deleteFleet(UUID id) {
        Fleet fleet = getFleetById(id);
        fleet.setDeleted(true);
        fleetRepository.save(fleet);
    }
}
`);

write('backend/src/main/java/com/fleetops/fleets/FleetController.java', `
package com.fleetops.fleets;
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
@RequestMapping("/api/v1/fleets")
public class FleetController {
    private final FleetService fleetService;
    public FleetController(FleetService fleetService) { this.fleetService = fleetService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Fleet>>> getFleets(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(fleetService.getFleetsByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Fleet>> createFleet(@Valid @RequestBody Fleet fleet) {
        return new ResponseEntity<>(ApiResponse.created("Fleet created", fleetService.createFleet(fleet)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Fleet>> getFleet(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(fleetService.getFleetById(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Fleet>> updateFleet(@PathVariable UUID id, @Valid @RequestBody Fleet fleet) {
        return ResponseEntity.ok(ApiResponse.ok("Fleet updated", fleetService.updateFleet(id, fleet)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteFleet(@PathVariable UUID id) {
        fleetService.deleteFleet(id);
        return ResponseEntity.ok(ApiResponse.ok("Fleet deleted", null));
    }
}
`);

// 2. Vehicles
write('backend/src/main/java/com/fleetops/vehicles/VehicleStatus.java', `
package com.fleetops.vehicles;
public enum VehicleStatus { AVAILABLE, ASSIGNED, ON_TRIP, MAINTENANCE, OUT_OF_SERVICE, RETIRED }
`);

write('backend/src/main/java/com/fleetops/vehicles/VehicleType.java', `
package com.fleetops.vehicles;
public enum VehicleType { TRUCK, VAN, PICKUP, TRAILER, BUS, MOTORCYCLE, CAR }
`);

write('backend/src/main/java/com/fleetops/vehicles/FuelType.java', `
package com.fleetops.vehicles;
public enum FuelType { DIESEL, GASOLINE, ELECTRIC, HYBRID, CNG, LPG }
`);

write('backend/src/main/java/com/fleetops/vehicles/Vehicle.java', `
package com.fleetops.vehicles;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "vehicles")
public class Vehicle extends TenantAwareEntity {
    @Column(name = "fleet_id")
    private UUID fleetId;
    @Column(name = "registration_number", nullable = false)
    private String registrationNumber;
    @Column(name = "vin", nullable = false)
    private String vin;
    @Column(name = "make", nullable = false)
    private String make;
    @Column(name = "model", nullable = false)
    private String model;
    @Column(name = "year", nullable = false)
    private int year;
    @Enumerated(EnumType.STRING)
    @Column(name = "vehicle_type", nullable = false)
    private VehicleType vehicleType = VehicleType.TRUCK;
    @Enumerated(EnumType.STRING)
    @Column(name = "fuel_type", nullable = false)
    private FuelType fuelType = FuelType.DIESEL;
    @Column(name = "cargo_capacity_kg", nullable = false)
    private double cargoCapacityKg = 1000.0;
    @Column(name = "cargo_volume_m3", nullable = false)
    private double cargoVolumeM3 = 10.0;
    @Column(name = "current_odometer_km", nullable = false)
    private double currentOdometerKm = 0.0;
    @Column(name = "fuel_efficiency_km_per_liter")
    private double fuelEfficiencyKmPerLiter = 10.0;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private VehicleStatus status = VehicleStatus.AVAILABLE;
    @Column(name = "purchase_date")
    private LocalDate purchaseDate;
    @Column(name = "insurance_policy_number")
    private String insurancePolicyNumber;
    @Column(name = "insurance_expiry_date")
    private LocalDate insuranceExpiryDate;
    @Column(name = "registration_expiry_date")
    private LocalDate registrationExpiryDate;

    public UUID getFleetId() { return fleetId; }
    public void setFleetId(UUID fleetId) { this.fleetId = fleetId; }
    public String getRegistrationNumber() { return registrationNumber; }
    public void setRegistrationNumber(String registrationNumber) { this.registrationNumber = registrationNumber; }
    public String getVin() { return vin; }
    public void setVin(String vin) { this.vin = vin; }
    public String getMake() { return make; }
    public void setMake(String make) { this.make = make; }
    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }
    public int getYear() { return year; }
    public void setYear(int year) { this.year = year; }
    public VehicleType getVehicleType() { return vehicleType; }
    public void setVehicleType(VehicleType vehicleType) { this.vehicleType = vehicleType; }
    public FuelType getFuelType() { return fuelType; }
    public void setFuelType(FuelType fuelType) { this.fuelType = fuelType; }
    public double getCargoCapacityKg() { return cargoCapacityKg; }
    public void setCargoCapacityKg(double cargoCapacityKg) { this.cargoCapacityKg = cargoCapacityKg; }
    public double getCargoVolumeM3() { return cargoVolumeM3; }
    public void setCargoVolumeM3(double cargoVolumeM3) { this.cargoVolumeM3 = cargoVolumeM3; }
    public double getCurrentOdometerKm() { return currentOdometerKm; }
    public void setCurrentOdometerKm(double currentOdometerKm) { this.currentOdometerKm = currentOdometerKm; }
    public double getFuelEfficiencyKmPerLiter() { return fuelEfficiencyKmPerLiter; }
    public void setFuelEfficiencyKmPerLiter(double fuelEfficiencyKmPerLiter) { this.fuelEfficiencyKmPerLiter = fuelEfficiencyKmPerLiter; }
    public VehicleStatus getStatus() { return status; }
    public void setStatus(VehicleStatus status) { this.status = status; }
    public LocalDate getPurchaseDate() { return purchaseDate; }
    public void setPurchaseDate(LocalDate purchaseDate) { this.purchaseDate = purchaseDate; }
    public String getInsurancePolicyNumber() { return insurancePolicyNumber; }
    public void setInsurancePolicyNumber(String insurancePolicyNumber) { this.insurancePolicyNumber = insurancePolicyNumber; }
    public LocalDate getInsuranceExpiryDate() { return insuranceExpiryDate; }
    public void setInsuranceExpiryDate(LocalDate insuranceExpiryDate) { this.insuranceExpiryDate = insuranceExpiryDate; }
    public LocalDate getRegistrationExpiryDate() { return registrationExpiryDate; }
    public void setRegistrationExpiryDate(LocalDate registrationExpiryDate) { this.registrationExpiryDate = registrationExpiryDate; }
}
`);

write('backend/src/main/java/com/fleetops/vehicles/VehicleRepository.java', `
package com.fleetops.vehicles;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, UUID> {
    Page<Vehicle> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Vehicle> findByTenantIdAndRegistrationNumber(UUID tenantId, String regNumber);
    boolean existsByTenantIdAndRegistrationNumber(UUID tenantId, String regNumber);
    boolean existsByTenantIdAndVin(UUID tenantId, String vin);
}
`);

write('backend/src/main/java/com/fleetops/vehicles/VehicleService.java', `
package com.fleetops.vehicles;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface VehicleService {
    Vehicle createVehicle(Vehicle vehicle);
    Vehicle getVehicleById(UUID id);
    Page<Vehicle> getVehiclesByTenant(UUID tenantId, Pageable pageable);
    Vehicle updateVehicle(UUID id, Vehicle vehicle);
    void deleteVehicle(UUID id);
    Vehicle updateStatus(UUID id, VehicleStatus status);
}
`);

write('backend/src/main/java/com/fleetops/vehicles/VehicleServiceImpl.java', `
package com.fleetops.vehicles;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class VehicleServiceImpl implements VehicleService {
    private final VehicleRepository vehicleRepository;
    public VehicleServiceImpl(VehicleRepository vehicleRepository) { this.vehicleRepository = vehicleRepository; }

    @Override
    public Vehicle createVehicle(Vehicle vehicle) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) vehicle.setTenantId(tenantId);
        if (vehicleRepository.existsByTenantIdAndRegistrationNumber(vehicle.getTenantId(), vehicle.getRegistrationNumber())) {
            throw new Exceptions.ConflictException("Vehicle registration number already exists");
        }
        return vehicleRepository.save(vehicle);
    }

    @Override
    @Transactional(readOnly = true)
    public Vehicle getVehicleById(UUID id) {
        return vehicleRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Vehicle not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Vehicle> getVehiclesByTenant(UUID tenantId, Pageable pageable) {
        return vehicleRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Vehicle updateVehicle(UUID id, Vehicle updated) {
        Vehicle existing = getVehicleById(id);
        existing.setFleetId(updated.getFleetId());
        existing.setMake(updated.getMake());
        existing.setModel(updated.getModel());
        existing.setYear(updated.getYear());
        existing.setVehicleType(updated.getVehicleType());
        existing.setFuelType(updated.getFuelType());
        existing.setCargoCapacityKg(updated.getCargoCapacityKg());
        existing.setCargoVolumeM3(updated.getCargoVolumeM3());
        existing.setCurrentOdometerKm(updated.getCurrentOdometerKm());
        existing.setStatus(updated.getStatus());
        existing.setInsuranceExpiryDate(updated.getInsuranceExpiryDate());
        existing.setRegistrationExpiryDate(updated.getRegistrationExpiryDate());
        return vehicleRepository.save(existing);
    }

    @Override
    public void deleteVehicle(UUID id) {
        Vehicle vehicle = getVehicleById(id);
        vehicle.setDeleted(true);
        vehicleRepository.save(vehicle);
    }

    @Override
    public Vehicle updateStatus(UUID id, VehicleStatus status) {
        Vehicle vehicle = getVehicleById(id);
        vehicle.setStatus(status);
        return vehicleRepository.save(vehicle);
    }
}
`);

write('backend/src/main/java/com/fleetops/vehicles/VehicleController.java', `
package com.fleetops.vehicles;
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
@RequestMapping("/api/v1/vehicles")
public class VehicleController {
    private final VehicleService vehicleService;
    public VehicleController(VehicleService vehicleService) { this.vehicleService = vehicleService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Vehicle>>> getVehicles(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(vehicleService.getVehiclesByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Vehicle>> createVehicle(@Valid @RequestBody Vehicle vehicle) {
        return new ResponseEntity<>(ApiResponse.created("Vehicle created", vehicleService.createVehicle(vehicle)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Vehicle>> getVehicle(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(vehicleService.getVehicleById(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Vehicle>> updateVehicle(@PathVariable UUID id, @Valid @RequestBody Vehicle vehicle) {
        return ResponseEntity.ok(ApiResponse.ok("Vehicle updated", vehicleService.updateVehicle(id, vehicle)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteVehicle(@PathVariable UUID id) {
        vehicleService.deleteVehicle(id);
        return ResponseEntity.ok(ApiResponse.ok("Vehicle deleted", null));
    }
}
`);

// 3. Drivers
write('backend/src/main/java/com/fleetops/drivers/DriverStatus.java', `
package com.fleetops.drivers;
public enum DriverStatus { AVAILABLE, ASSIGNED, ON_TRIP, OFF_DUTY, SUSPENDED, INACTIVE }
`);

write('backend/src/main/java/com/fleetops/drivers/LicenseType.java', `
package com.fleetops.drivers;
public enum LicenseType { CLASS_A_CDL, CLASS_B_CDL, CLASS_C_CDL, COMMERCIAL, STANDARD, MOTORCYCLE }
`);

write('backend/src/main/java/com/fleetops/drivers/DriverProfile.java', `
package com.fleetops.drivers;
import com.fleetops.common.TenantAwareEntity;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "drivers")
public class DriverProfile extends TenantAwareEntity {
    @Column(name = "user_id")
    private UUID userId;
    @Column(name = "first_name", nullable = false)
    private String firstName;
    @Column(name = "last_name", nullable = false)
    private String lastName;
    @Column(name = "email", nullable = false)
    private String email;
    @Column(name = "phone_number", nullable = false)
    private String phoneNumber;
    @Column(name = "employee_code", nullable = false)
    private String employeeCode;
    @Column(name = "license_number", nullable = false)
    private String licenseNumber;
    @Enumerated(EnumType.STRING)
    @Column(name = "license_type", nullable = false)
    private LicenseType licenseType = LicenseType.CLASS_A_CDL;
    @Column(name = "license_expiry_date", nullable = false)
    private LocalDate licenseExpiryDate;
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private DriverStatus status = DriverStatus.AVAILABLE;
    @Column(name = "safety_score", nullable = false)
    private int safetyScore = 100;
    @Column(name = "total_trips_completed", nullable = false)
    private int totalTripsCompleted = 0;
    @Column(name = "total_distance_driven_km", nullable = false)
    private double totalDistanceDrivenKm = 0.0;

    public String getFullName() {
        return ((firstName != null ? firstName : "") + " " + (lastName != null ? lastName : "")).trim();
    }
    public UUID getUserId() { return userId; }
    public void setUserId(UUID userId) { this.userId = userId; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    public String getEmployeeCode() { return employeeCode; }
    public void setEmployeeCode(String employeeCode) { this.employeeCode = employeeCode; }
    public String getLicenseNumber() { return licenseNumber; }
    public void setLicenseNumber(String licenseNumber) { this.licenseNumber = licenseNumber; }
    public LicenseType getLicenseType() { return licenseType; }
    public void setLicenseType(LicenseType licenseType) { this.licenseType = licenseType; }
    public LocalDate getLicenseExpiryDate() { return licenseExpiryDate; }
    public void setLicenseExpiryDate(LocalDate licenseExpiryDate) { this.licenseExpiryDate = licenseExpiryDate; }
    public DriverStatus getStatus() { return status; }
    public void setStatus(DriverStatus status) { this.status = status; }
    public int getSafetyScore() { return safetyScore; }
    public void setSafetyScore(int safetyScore) { this.safetyScore = safetyScore; }
    public int getTotalTripsCompleted() { return totalTripsCompleted; }
    public void setTotalTripsCompleted(int totalTripsCompleted) { this.totalTripsCompleted = totalTripsCompleted; }
    public double getTotalDistanceDrivenKm() { return totalDistanceDrivenKm; }
    public void setTotalDistanceDrivenKm(double totalDistanceDrivenKm) { this.totalDistanceDrivenKm = totalDistanceDrivenKm; }
}
`);

write('backend/src/main/java/com/fleetops/drivers/DriverRepository.java', `
package com.fleetops.drivers;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface DriverRepository extends JpaRepository<DriverProfile, UUID> {
    Page<DriverProfile> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<DriverProfile> findByTenantIdAndEmployeeCode(UUID tenantId, String employeeCode);
    boolean existsByTenantIdAndEmployeeCode(UUID tenantId, String employeeCode);
    boolean existsByTenantIdAndLicenseNumber(UUID tenantId, String licenseNumber);
}
`);

write('backend/src/main/java/com/fleetops/drivers/DriverService.java', `
package com.fleetops.drivers;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface DriverService {
    DriverProfile createDriver(DriverProfile driver);
    DriverProfile getDriverById(UUID id);
    Page<DriverProfile> getDriversByTenant(UUID tenantId, Pageable pageable);
    DriverProfile updateDriver(UUID id, DriverProfile driver);
    void deleteDriver(UUID id);
    DriverProfile updateStatus(UUID id, DriverStatus status);
}
`);

write('backend/src/main/java/com/fleetops/drivers/DriverServiceImpl.java', `
package com.fleetops.drivers;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class DriverServiceImpl implements DriverService {
    private final DriverRepository driverRepository;
    public DriverServiceImpl(DriverRepository driverRepository) { this.driverRepository = driverRepository; }

    @Override
    public DriverProfile createDriver(DriverProfile driver) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) driver.setTenantId(tenantId);
        if (driverRepository.existsByTenantIdAndEmployeeCode(driver.getTenantId(), driver.getEmployeeCode())) {
            throw new Exceptions.ConflictException("Driver with employee code already exists");
        }
        return driverRepository.save(driver);
    }

    @Override
    @Transactional(readOnly = true)
    public DriverProfile getDriverById(UUID id) {
        return driverRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Driver not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<DriverProfile> getDriversByTenant(UUID tenantId, Pageable pageable) {
        return driverRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public DriverProfile updateDriver(UUID id, DriverProfile updated) {
        DriverProfile existing = getDriverById(id);
        existing.setFirstName(updated.getFirstName());
        existing.setLastName(updated.getLastName());
        existing.setEmail(updated.getEmail());
        existing.setPhoneNumber(updated.getPhoneNumber());
        existing.setLicenseNumber(updated.getLicenseNumber());
        existing.setLicenseType(updated.getLicenseType());
        existing.setLicenseExpiryDate(updated.getLicenseExpiryDate());
        existing.setStatus(updated.getStatus());
        return driverRepository.save(existing);
    }

    @Override
    public void deleteDriver(UUID id) {
        DriverProfile driver = getDriverById(id);
        driver.setDeleted(true);
        driverRepository.save(driver);
    }

    @Override
    public DriverProfile updateStatus(UUID id, DriverStatus status) {
        DriverProfile driver = getDriverById(id);
        driver.setStatus(status);
        return driverRepository.save(driver);
    }
}
`);

write('backend/src/main/java/com/fleetops/drivers/DriverController.java', `
package com.fleetops.drivers;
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
@RequestMapping("/api/v1/drivers")
public class DriverController {
    private final DriverService driverService;
    public DriverController(DriverService driverService) { this.driverService = driverService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<DriverProfile>>> getDrivers(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(driverService.getDriversByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<DriverProfile>> createDriver(@Valid @RequestBody DriverProfile driver) {
        return new ResponseEntity<>(ApiResponse.created("Driver created", driverService.createDriver(driver)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DriverProfile>> getDriver(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(driverService.getDriverById(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<DriverProfile>> updateDriver(@PathVariable UUID id, @Valid @RequestBody DriverProfile driver) {
        return ResponseEntity.ok(ApiResponse.ok("Driver updated", driverService.updateDriver(id, driver)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDriver(@PathVariable UUID id) {
        driverService.deleteDriver(id);
        return ResponseEntity.ok(ApiResponse.ok("Driver deleted", null));
    }
}
`);

console.log('Fleets, Vehicles, Drivers base generated');
