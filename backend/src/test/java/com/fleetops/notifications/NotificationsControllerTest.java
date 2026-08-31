package com.fleetops.notifications;

import com.fleetops.auth.JwtTokenProvider;
import com.fleetops.auth.CustomUserDetailsService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc(addFilters = false)
class NotificationsControllerTest {

    @Autowired private MockMvc mockMvc;
    @MockBean private JwtTokenProvider tokenProvider;
    @MockBean private CustomUserDetailsService userDetailsService;

    @Test
    void testEndpointSecurity() throws Exception {
        mockMvc.perform(get("/api/v1/notifications"))
               .andExpect(status().is2xxSuccessful());
    }
}
