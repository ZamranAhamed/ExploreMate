package com.exploremate.service;

import com.exploremate.model.Task;
import com.exploremate.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TaskService {
    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // Get all Tasks
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    // Get Task by ID
    public Optional<Task> getTask(Long id) {
        return taskRepository.findById(id);
    }

    // Save or Update Task
    public Task saveTask(Task task) {
        return taskRepository.save(task);
    }

    // Delete Task by ID
    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }
}
