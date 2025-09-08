using MentalHealthTasksBackend.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

using System.Collections.Generic;
using System.Linq;

namespace MentalHealthTasksBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TasksController : ControllerBase
    {
        private static List<TaskModel> tasks = new List<TaskModel>();
        private static int idCounter = 1;

        [HttpPost]
        public IActionResult AddTask([FromBody] TaskModel task)
        {
            task.Id = idCounter++;
            tasks.Add(task);
            return Ok(task);
        }

        [HttpGet]
        public IActionResult GetAllTasks()
        {
            return Ok(tasks);
        }

        [HttpPatch("{id}")]
        public IActionResult UpdateTaskStatus(int id, [FromBody] string newStatus)
        {
            var task = tasks.FirstOrDefault(t => t.Id == id);
            if (task == null) return NotFound();
            // Conversion string -> enum StatutTask
            if (!Enum.TryParse<StatutTask>(newStatus, ignoreCase: true, out var statutEnum))
            {
                return BadRequest($"Statut invalide : '{newStatus}'. Les valeurs valides sont : A_Faire, En_Cours, Complete.");
            }
            task.Statut = statutEnum;
            return Ok(task);
        }
    }
    }
