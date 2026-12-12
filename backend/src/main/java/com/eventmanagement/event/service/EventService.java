package com.eventmanagement.event.service;

import com.eventmanagement.event.dto.EventRequest;
import com.eventmanagement.event.dto.EventResponse;
import com.eventmanagement.event.entity.Event;
import com.eventmanagement.event.exception.EventNotFoundException;
import com.eventmanagement.event.mapper.EventMapper;
import com.eventmanagement.event.repository.EventRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


@Service
@Transactional(readOnly = true)
public class EventService {

    private final EventRepository eventRepository;
    private final EventMapper eventMapper;

    public EventService(EventRepository eventRepository, EventMapper eventMapper) {
        this.eventRepository = eventRepository;
        this.eventMapper = eventMapper;
    }

    public Page<EventResponse> findAll(Pageable pageable) {
        return eventRepository.findAllByDeletadoFalse(pageable)
                .map(eventMapper::toEventResponse);
    }

    public EventResponse findById(Long id) {
        Event event = buscaEventAtivo(id);
        return eventMapper.toEventResponse(event);
    }

    @Transactional
    public EventResponse createEvent(EventRequest eventRequest) {
        Event event = eventMapper.toEvent(eventRequest);
        Event createdEvent = eventRepository.save(event);
        return eventMapper.toEventResponse(createdEvent);
    }

    @Transactional
    public EventResponse updateEvent(Long id,EventRequest eventRequest) {
       Event event = buscaEventAtivo(id);
       event.update(
               eventRequest.titulo(),
               eventRequest.descricao(),
               eventRequest.dataHora(),
               eventRequest.local()
       );

       return eventMapper.toEventResponse(event);
    }

    @Transactional
    public void deleteEvent(Long id) {
        Event event = buscaEventAtivo(id);
        event.marqueComoDeletado();
    }

    public Event buscaEventAtivo(Long id) {
        return eventRepository.findByIdAndDeletadoFalse(id).orElseThrow(() -> new EventNotFoundException(id));
    }
}
