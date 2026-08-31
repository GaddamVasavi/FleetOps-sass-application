package com.fleetops.documents;

import com.fleetops.documents.criteria.DocumentsCriteria;
import com.fleetops.documents.query.DocumentsQuerySpec;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class DocumentsRepositoryDataJpaTest {

    @Test
    void testQuerySpecBuildsValidSpecification() {
        DocumentsCriteria criteria = new DocumentsCriteria();
        criteria.setTenantId(UUID.randomUUID());
        criteria.setStatus("ACTIVE");
        criteria.setSearchKeyword("Freight");

        Specification<?> spec = DocumentsQuerySpec.buildSpecification(criteria);
        assertNotNull(spec);
    }
}
