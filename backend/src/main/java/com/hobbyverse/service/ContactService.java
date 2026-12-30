package com.hobbyverse.service;

import com.hobbyverse.dto.ContactRequest;
import com.hobbyverse.dto.MessageResponse;
import com.hobbyverse.model.ContactMessage;
import com.hobbyverse.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
public class ContactService {

    private final ContactMessageRepository contactMessageRepository;

    public ContactService(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    @Transactional
    public MessageResponse submit(ContactRequest request) {
        ContactMessage message = new ContactMessage();
        message.setName(request.name().trim());
        message.setEmail(request.email().trim());
        message.setMessage(request.message().trim());
        message.setCreatedAt(Instant.now());
        contactMessageRepository.save(message);
        return new MessageResponse("Thank you, " + message.getName()
                + "! Your message has been received. We will get back to you soon.");
    }
}
