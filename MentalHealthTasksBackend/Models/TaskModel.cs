using System.ComponentModel.DataAnnotations;

namespace MentalHealthTasksBackend.Models
{
    public class TaskModel
    {
        public int Id { get; set; }

        [Required]
        public string Titre { get; set; } = "";
        public string? Description { get; set; }
        public StatutTask Statut { get; set; } = StatutTask.A_Faire;

        public string? UtilisateurAssigne { get; set; }
    }
}
