package com.eventmanagement.event.entity.repository;

import com.eventmanagement.config.JpaAuditoriaConfig;
import com.eventmanagement.event.entity.Event;
import com.eventmanagement.event.repository.EventRepository;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.ActiveProfiles;

import java.time.OffsetDateTime;

import static org.assertj.core.api.Assertions.assertThat;


@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@ActiveProfiles("test")
@Import(JpaAuditoriaConfig.class)

class EventRepositoryTest {

    @Autowired
    private EventRepository eventRepository;
    @Autowired
    private EntityManager entityManager;

    @Test
    @DisplayName("Deve persistir o evento com ID gerado e campos de auditoria")
    void deveSalvarEventoComIdGeradoECamposDeAuditoria(){

        Event event = new Event(
                "Conferência Java",
                "Evento sobre arquitetura de software",
                OffsetDateTime.now().plusDays(10),
                "Rio de Janeiro - Niteroi"
        );
        Event savedEvent = eventRepository.saveAndFlush(event);

        assertThat(savedEvent.getId()).isNotNull();
        assertThat(savedEvent.getTitulo()).isEqualTo("Conferência Java");
        assertThat(savedEvent.getCreatAt()).isNotNull();
        assertThat(savedEvent.getUpdateAt()).isNotNull();
        assertThat(savedEvent.isDeletado()).isFalse();

    }

    @Test
    @DisplayName("Deve buscar evento ativo por ID")
    void deveBuscarEventoAtivoPorId(){
        Event event = eventRepository.saveAndFlush(
                createEvent("Conferência Java")
        );

        Long id = event.getId();
        entityManager.clear();

        var resultado = eventRepository.findById(id);

        assertThat(resultado).isPresent();
        assertThat(resultado.orElseThrow().getTitulo()).isEqualTo("Conferência Java");
    }


    @Test
    @DisplayName("Deve excluir evento logicamente")
    void deveExcluirEventoLogicamente() {
        Event savedEvent = eventRepository.saveAndFlush(createEvent("Workshop Angular"));
        Long id = savedEvent.getId();

        entityManager.clear();

        Event resultado = eventRepository.findByIdAndDeletadoFalse(id).orElseThrow();
        resultado.marqueComoDeletado();

        entityManager.flush();
        entityManager.clear();

        assertThat(eventRepository.findByIdAndDeletadoFalse(id).isPresent());
        assertThat(eventRepository.findById(id).isPresent());

        Event deletedEvent = eventRepository.findById(id).orElseThrow();
        assertThat(deletedEvent.isDeletado()).isTrue();




    }

    private Event createEvent(String title) {
        return new Event(
                title,
                "Evento sobre tecnologia",
                OffsetDateTime.now().plusDays(10),
                "Rio de Janeiro"
        );
    }




}