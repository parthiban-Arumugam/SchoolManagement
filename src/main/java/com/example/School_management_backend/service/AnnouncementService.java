package com.example.School_management_backend.service;

import com.example.School_management_backend.entity.Announcement;
import com.example.School_management_backend.repository.AnnouncementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AnnouncementService {

    @Autowired
    private AnnouncementRepository announcementRepo;

    public Announcement createAnnouncement(Announcement announcement){
        announcement.setCreatedAt(LocalDateTime.now()); // set current timestamp
        return announcementRepo.save(announcement);
    }

    public List<Announcement> getAllAnnouncements(){
        return announcementRepo.findAll();
    }

    public List<Announcement> getAnnouncementsByRole(String targetRole){
        return announcementRepo.findByTargetRole(targetRole);
    }
    public void deleteAnnouncement(Long id) {
        if (!announcementRepo.existsById(id)) {
            throw new RuntimeException("Announcement not found with id: " + id);
        }
        announcementRepo.deleteById(id);
    }
}
