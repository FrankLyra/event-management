package com.eventmanagement.event.controller;

import com.eventmanagement.event.entity.Event;
import com.eventmanagement.event.repository.EventRepository;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@Transactional
@ActiveProfiles("test")
@AutoConfigureMockMvc
public class EventControllerTest {

    @Autowired
    private MockMvc mockMvc;
    @Autowired
    private EventRepository eventRepository;

    @Test
    public void deveRetornarPaginaDeEventos() throws Exception {
        Event event1 = createEvent("Conferência Java");
        Event event2 = createEvent("Workshop Angular");
        Event event3 = createEvent("Encontro de Arquitetura");

        Event event4 = createEvent("Evento excluído");
        event4.marqueComoDeletado();

        eventRepository.saveAllAndFlush(
                List.of(event1, event2, event3, event4)
        );

        mockMvc.perform(
                        get("/api/events")
                                .param("page", "0")
                                .param("size", "2")
                )
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(2))
                .andExpect(jsonPath("$.page").value(0))
                .andExpect(jsonPath("$.size").value(2))
                .andExpect(jsonPath("$.totalElements").value(3))
                .andExpect(jsonPath("$.totalPages").value(2))
                .andExpect(jsonPath("$.first").value(true))
                .andExpect(jsonPath("$.last").value(false));


    }

    @Test
    public void deveRejeitarQuandoEventoInvalido() throws Exception {
        String requestBody = """
                {
                    "title": "",
                    "description": "Evento sobre tecnologia",
                    "eventDate": "%s",
                    "location": "Rio de Janeiro"
                }
                """.formatted(OffsetDateTime.now().plusDays(10));

        mockMvc.perform(
                        post("/api/events")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(requestBody)
                )
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.title").value("Bad Request"));

    }

    private Event createEvent(String titulo){
        return new Event(
            titulo,
            "Evento sobre tecnologia",
                OffsetDateTime.now().plusDays(10),
                "São Paulo"
        );
    }
}
