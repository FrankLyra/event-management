package com.eventmanagement.event.controller;

import com.eventmanagement.event.dto.EventRequest;
import com.eventmanagement.event.dto.EventResponse;
import com.eventmanagement.event.dto.PageResponse;
import com.eventmanagement.event.service.EventService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    @GetMapping
    public ResponseEntity<PageResponse<EventResponse>> getAllEvents(
            @RequestParam(defaultValue = "0")  @Min(0) int page,
            @RequestParam(defaultValue = "10") @Min(1) @Max(100) int size
    ) {
        Pageable pageable = PageRequest.of(page,size, Sort.by("id").ascending());
        return ResponseEntity.ok(PageResponse.from(eventService.findAll(pageable)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EventResponse> getEventById(@PathVariable Long id) {
        return ResponseEntity.ok(eventService.findById(id));
    }

    @PostMapping
    public ResponseEntity<EventResponse> createEvent(@Valid @RequestBody EventRequest eventRequest) {
        EventResponse eventResponse = eventService.createEvent(eventRequest);

        URI location = ServletUriComponentsBuilder
                .fromCurrentRequestUri()
                .path("/{id}")
                .buildAndExpand(eventResponse.id())
                .toUri();

        return ResponseEntity.created(location).body(eventResponse);

    }

    @PutMapping("/{id}")
    public ResponseEntity<EventResponse> updateEvent(@Valid @RequestBody EventRequest eventRequest,@PathVariable Long id) {
        EventResponse updaEvent = eventService.updateEvent(id, eventRequest);
        return ResponseEntity.ok(updaEvent);

    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long id) {
         eventService.deleteEvent(id);
         return ResponseEntity.noContent().build();
    }
}
