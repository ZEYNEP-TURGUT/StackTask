package com.taskmanager.service;

import com.taskmanager.dto.TaskDTO;
import com.taskmanager.dto.TaskFilterDTO;

import java.util.List;

import com.taskmanager.dto.TaskStatsDTO;

public interface TaskService {
    List<TaskDTO> getAllTasks(Long userId);
    List<TaskDTO> getFilteredTasks(Long userId, TaskFilterDTO filter);
    TaskDTO getTaskById(Long id, Long userId);
    TaskDTO createTask(TaskDTO taskDTO, Long userId);
    TaskDTO updateTask(Long id, TaskDTO taskDTO, Long userId);
    void deleteTask(Long id, Long userId);
    TaskDTO updateTaskStatus(Long id, String status, Long userId);
    TaskStatsDTO getTaskStatistics(Long userId);
}
