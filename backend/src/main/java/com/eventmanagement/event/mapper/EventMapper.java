package com.eventmanagement.event.mapper;

import com.eventmanagement.event.dto.EventRequest;
import com.eventmanagement.event.dto.EventResponse;
import com.eventmanagement.event.entity.Event;
import org.springframework.stereotype.Component;

@Component
public class EventMapper {

    public Event toEvent(EventRequest eventRequest) {
        return new Event(
                eventRequest.titulo(),
                eventRequest.descricao(),
                eventRequest.dataHora(),
                eventRequest.local()
        );
    }

    public EventResponse toEventResponse(Event event) {
        return new EventResponse(
          event.getId(),
          event.getTitulo(),
                event.getDescricao(),
                event.getDataHora(),
                event.getLocal(),
                event.getCreatAt(),
                event.getUpdateAt()
        );
    }
}
