package com.taskmanager.service;

import com.taskmanager.exception.TaskNotFoundException;
import com.taskmanager.model.Task;
import com.taskmanager.model.TaskStatus;
import com.taskmanager.model.User;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TaskServiceTest {

    @Mock
    private TaskRepository taskRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private TaskService taskService;

    private Task sampleTask;
    private User sampleUser;

    @BeforeEach
    void setUp() {
        sampleTask = new Task("Write report", "Quarterly report", null, TaskStatus.PENDING);
        sampleTask.setId(1L);
        sampleTask.setUserId(1L);

        sampleUser = new User("testuser", "test@example.com", "password123");
        sampleUser.setId(1L);
    }

    @Test
    void createTask_setsDefaultStatusWhenNull() {
        Task newTask = new Task("New task", "desc", null, null);
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(sampleUser));
        when(taskRepository.save(any(Task.class))).thenReturn(newTask);

        Task result = taskService.createTask(newTask, "testuser");

        assertEquals(TaskStatus.PENDING, result.getStatus());
        verify(taskRepository, times(1)).save(newTask);
    }

    @Test
    void getTaskById_returnsTask_whenFound() {
        when(taskRepository.findById(1L)).thenReturn(Optional.of(sampleTask));

        Task result = taskService.getTaskById(1L);

        assertEquals("Write report", result.getTitle());
    }

    @Test
    void getTaskById_throwsException_whenNotFound() {
        when(taskRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(TaskNotFoundException.class, () -> taskService.getTaskById(99L));
    }

    @Test
    void getAllTasks_returnsListFromRepository() {
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(sampleUser));
        when(taskRepository.findByUserId(1L)).thenReturn(List.of(sampleTask));

        List<Task> result = taskService.getAllTasks("testuser");

        assertEquals(1, result.size());
        verify(taskRepository, times(1)).findByUserId(1L);
    }

    @Test
    void updateStatus_updatesAndSaves() {
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(sampleUser));
        when(taskRepository.findById(1L)).thenReturn(Optional.of(sampleTask));
        when(taskRepository.save(any(Task.class))).thenReturn(sampleTask);

        Task result = taskService.updateStatus(1L, TaskStatus.DONE, "testuser");

        assertEquals(TaskStatus.DONE, result.getStatus());
        verify(taskRepository, times(1)).save(sampleTask);
    }

    @Test
    void deleteTask_throwsException_whenNotFound() {
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(sampleUser));
        when(taskRepository.findById(5L)).thenReturn(Optional.empty());

        assertThrows(TaskNotFoundException.class, () -> taskService.deleteTask(5L, "testuser"));
    }
}
