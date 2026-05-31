package com.taskmanager.dto;

import com.taskmanager.entity.TaskCategory;
import com.taskmanager.entity.TaskStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TaskFilterDTO {

    private TaskStatus status;
    private TaskCategory category;
}
