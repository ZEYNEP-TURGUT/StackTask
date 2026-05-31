package com.taskmanager.service.impl;

import com.taskmanager.dto.TaskDTO;
import com.taskmanager.dto.TaskFilterDTO;
import com.taskmanager.dto.TaskStatsDTO;
import com.taskmanager.entity.Task;
import com.taskmanager.entity.TaskCategory;
import com.taskmanager.entity.TaskStatus;
import com.taskmanager.mapper.TaskMapper;
import com.taskmanager.entity.User;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.repository.UserRepository;
import com.taskmanager.service.TaskService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;
    private final TaskMapper taskMapper;

    @Override
    @Transactional(readOnly = true)
    public List<TaskDTO> getAllTasks(Long userId) {
        log.debug("Fetching all tasks for user id: {}", userId);
        List<Task> tasks = taskRepository.findByUserId(userId);
        return taskMapper.toDTOList(tasks);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskDTO> getFilteredTasks(Long userId, TaskFilterDTO filter) {
        log.debug("Fetching filtered tasks for user id: {} with status: {}, category: {}", 
                  userId, filter.getStatus(), filter.getCategory());
        
        List<Task> tasks;
        if (filter.getStatus() != null && filter.getCategory() != null) {
            tasks = taskRepository.findByUserIdAndStatusAndCategory(
                userId, filter.getStatus(), filter.getCategory());
        } else if (filter.getStatus() != null) {
            tasks = taskRepository.findByUserIdAndStatus(userId, filter.getStatus());
        } else if (filter.getCategory() != null) {
            tasks = taskRepository.findByUserIdAndCategory(userId, filter.getCategory());
        } else {
            tasks = taskRepository.findByUserId(userId);
        }
        
        return taskMapper.toDTOList(tasks);
    }

    @Override
    @Transactional(readOnly = true)
    public TaskDTO getTaskById(Long id, Long userId) {
        log.debug("Fetching task with id: {} for user id: {}", id, userId);
        Task task = taskRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        
        // Kullanıcının kendi görevini kontrol et
        if (task.getUser() == null || !task.getUser().getId().equals(userId)) {
            throw new RuntimeException("Task not found or access denied");
        }
        
        return taskMapper.toDTO(task);
    }

    @Override
    public TaskDTO createTask(TaskDTO taskDTO, Long userId) {
        log.debug("Creating new task with title: {} for user id: {}", taskDTO.getTitle(), userId);
        
        // User'ı bul
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        
        Task task = taskMapper.toEntity(taskDTO);
        if (task.getStatus() == null) {
            task.setStatus(TaskStatus.PENDING);
        }
        task.setUser(user); // User'ı set et
        
        Task savedTask = taskRepository.save(task);
        log.info("Task created successfully with id: {} for user id: {}", savedTask.getId(), userId);
        return taskMapper.toDTO(savedTask);
    }

    @Override
    public TaskDTO updateTask(Long id, TaskDTO taskDTO, Long userId) {
        log.debug("Updating task with id: {} for user id: {}", id, userId);
        Task existingTask = taskRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        
        // Kullanıcının kendi görevini kontrol et
        if (existingTask.getUser() == null || !existingTask.getUser().getId().equals(userId)) {
            throw new RuntimeException("Task not found or access denied");
        }
        
        taskMapper.updateEntityFromDTO(taskDTO, existingTask);
        Task updatedTask = taskRepository.save(existingTask);
        log.info("Task updated successfully with id: {}", updatedTask.getId());
        return taskMapper.toDTO(updatedTask);
    }

    @Override
    public void deleteTask(Long id, Long userId) {
        log.debug("Deleting task with id: {} for user id: {}", id, userId);
        Task task = taskRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        
        // Kullanıcının kendi görevini kontrol et
        if (task.getUser() == null || !task.getUser().getId().equals(userId)) {
            throw new RuntimeException("Task not found or access denied");
        }
        
        taskRepository.deleteById(id);
        log.info("Task deleted successfully with id: {}", id);
    }

    @Override
    public TaskDTO updateTaskStatus(Long id, String status, Long userId) {
        log.debug("Updating task status with id: {} to status: {} for user id: {}", id, status, userId);
        Task task = taskRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        
        // Kullanıcının kendi görevini kontrol et
        if (task.getUser() == null || !task.getUser().getId().equals(userId)) {
            throw new RuntimeException("Task not found or access denied");
        }
        
        try {
            TaskStatus taskStatus = TaskStatus.valueOf(status.toUpperCase());
            task.setStatus(taskStatus);
            Task updatedTask = taskRepository.save(task);
            log.info("Task status updated successfully for id: {}", updatedTask.getId());
            return taskMapper.toDTO(updatedTask);
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid task status: " + status);
        }
    }

    @Override
    @Transactional(readOnly = true)
    public TaskStatsDTO getTaskStatistics(Long userId) {
        log.debug("Fetching task statistics for user id: {}", userId);
        
        List<Task> allTasks;
        if (userId != null) {
            allTasks = taskRepository.findByUserId(userId);
        } else {
            allTasks = taskRepository.findAll();
        }

        long totalTasks = allTasks.size();
        long completedTasks = allTasks.stream()
                .filter(t -> t.getStatus() == TaskStatus.COMPLETED)
                .count();
        long pendingTasks = allTasks.stream()
                .filter(t -> t.getStatus() == TaskStatus.PENDING)
                .count();
        long inProgressTasks = allTasks.stream()
                .filter(t -> t.getStatus() == TaskStatus.IN_PROGRESS)
                .count();
        long cancelledTasks = allTasks.stream()
                .filter(t -> t.getStatus() == TaskStatus.CANCELLED)
                .count();

        // Kategori bazında sayım
        Map<String, Long> tasksByCategory = allTasks.stream()
                .collect(Collectors.groupingBy(
                    task -> task.getCategory().name(),
                    Collectors.counting()
                ));

        // Durum bazında sayım
        Map<String, Long> tasksByStatus = allTasks.stream()
                .collect(Collectors.groupingBy(
                    task -> task.getStatus().name(),
                    Collectors.counting()
                ));

        return TaskStatsDTO.builder()
                .totalTasks(totalTasks)
                .completedTasks(completedTasks)
                .pendingTasks(pendingTasks)
                .inProgressTasks(inProgressTasks)
                .cancelledTasks(cancelledTasks)
                .tasksByCategory(tasksByCategory)
                .tasksByStatus(tasksByStatus)
                .build();
    }
}
