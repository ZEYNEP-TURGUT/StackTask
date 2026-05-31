package com.taskmanager.controller;

import com.taskmanager.dto.TaskDTO;
import com.taskmanager.dto.TaskFilterDTO;
import com.taskmanager.dto.TaskStatsDTO;
import com.taskmanager.service.TaskService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000", "http://127.0.0.1:5173"})
public class TaskController {

    private final TaskService taskService;

    @GetMapping
    public ResponseEntity<List<TaskDTO>> getAllTasks(
            @RequestParam Long userId,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String category) {
        
        log.debug("GET /api/tasks - userId: {}, status: {}, category: {}", userId, status, category);
        
        if (status != null || category != null) {
            TaskFilterDTO filter = TaskFilterDTO.builder()
                .status(status != null ? 
                    com.taskmanager.entity.TaskStatus.valueOf(status.toUpperCase()) : null)
                .category(category != null ? 
                    com.taskmanager.entity.TaskCategory.valueOf(category.toUpperCase()) : null)
                .build();
            return ResponseEntity.ok(taskService.getFilteredTasks(userId, filter));
        }
        
        return ResponseEntity.ok(taskService.getAllTasks(userId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskDTO> getTaskById(
            @PathVariable Long id,
            @RequestParam Long userId) {
        log.debug("GET /api/tasks/{} - userId: {}", id, userId);
        TaskDTO task = taskService.getTaskById(id, userId);
        return ResponseEntity.ok(task);
    }

    @PostMapping
    public ResponseEntity<TaskDTO> createTask(
            @Valid @RequestBody TaskDTO taskDTO,
            @RequestParam Long userId) {
        log.debug("POST /api/tasks - Creating task: {} for userId: {}", taskDTO.getTitle(), userId);
        TaskDTO createdTask = taskService.createTask(taskDTO, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdTask);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskDTO> updateTask(
            @PathVariable Long id,
            @Valid @RequestBody TaskDTO taskDTO,
            @RequestParam Long userId) {
        log.debug("PUT /api/tasks/{} - Updating task for userId: {}", id, userId);
        TaskDTO updatedTask = taskService.updateTask(id, taskDTO, userId);
        return ResponseEntity.ok(updatedTask);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<TaskDTO> updateTaskStatus(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestParam Long userId) {
        log.debug("PATCH /api/tasks/{}/status - Updating status to: {} for userId: {}", id, status, userId);
        TaskDTO updatedTask = taskService.updateTaskStatus(id, status, userId);
        return ResponseEntity.ok(updatedTask);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(
            @PathVariable Long id,
            @RequestParam Long userId) {
        log.debug("DELETE /api/tasks/{} - userId: {}", id, userId);
        taskService.deleteTask(id, userId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/stats")
    public ResponseEntity<TaskStatsDTO> getTaskStatistics(
            @RequestParam(required = false) Long userId) {
        log.debug("GET /api/tasks/stats - userId: {}", userId);
        TaskStatsDTO stats = taskService.getTaskStatistics(userId);
        return ResponseEntity.ok(stats);
    }
}
