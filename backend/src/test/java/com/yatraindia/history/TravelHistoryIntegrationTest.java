package com.yatraindia.history;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

@ActiveProfiles("test")
@SpringBootTest
@AutoConfigureMockMvc
class TravelHistoryIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void visitedStatesShouldRejectRequestWithoutJwt() throws Exception {

        mockMvc.perform(get("/api/history/states"))
                .andExpect(status().isForbidden());
    }
}