package com.eventmanagement.event.service;

import com.eventmanagement.event.dto.EventRequest;
import com.eventmanagement.event.dto.EventResponse;
import com.eventmanagement.event.entity.Event;
import com.eventmanagement.event.exception.EventNotFoundException;
import com.eventmanagement.event.mapper.EventMapper;
import com.eventmanagement.event.repository.EventRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.OffsetDateTime;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class EventServiceTest {

    @Mock
    private EventRepository eventRepository;

    private EventService eventService;

    @BeforeEach
    void setUp() {
        eventService= new EventService(eventRepository, new EventMapper());
    }


    @Test
    void criarEvento() {

        EventRequest eventRequest = new EventRequest(
                "Conferência Java",
                "Evento sobre arquitetura de Software",
                OffsetDateTime.now().plusDays(10),
                "Rio de Janeiro - Niteroi"
        );

        when(eventRepository.save(any(Event.class)))
                .thenAnswer(invocation -> invocation.getArgument(0, Event.class));

        EventResponse eventResponse = eventService.createEvent(eventRequest);

        assertThat(eventResponse).isNotNull();
        assertThat(eventResponse.titulo()).isEqualTo(eventRequest.titulo());
        assertThat(eventResponse.dataHora()).isEqualTo(eventRequest.dataHora());
        assertThat(eventResponse.descricao()).isEqualTo(eventRequest.descricao());
        assertThat(eventResponse.local()).isEqualTo(eventRequest.local());

        verify(eventRepository).save(any(Event.class));

    }

    @Test
    void deveLancarExcecaoQuandoEventoNaoEncontrado(){
        Long idEvent = 99L;
        when(eventRepository.findByIdAndDeletadoFalse(idEvent))
                .thenReturn(Optional.empty());

        assertThatThrownBy(() -> eventService.findById(idEvent))
                .isInstanceOf(EventNotFoundException.class)
                        .hasMessage("Evento não encontrado! Id: ");

        verify(eventRepository).findByIdAndDeletadoFalse(idEvent);

    }
}
