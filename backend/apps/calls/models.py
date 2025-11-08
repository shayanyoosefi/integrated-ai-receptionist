from django.db import models
from django.core.validators import RegexValidator
# Create your models here.
class Agent(models.Model):
    id = models.AutoField(primary_key=True)
    agent_id = models.CharField(max_length=255, unique=True)
    title = models.CharField(max_length=255)
    phone_number = models.CharField(
        max_length=20,
        blank=True,
        null=True,
        validators=[RegexValidator(regex=r'^\+?\d{7,15}$', message="Enter a valid phone number.")]
    )
    created_by = models.ForeignKey(
        "accounts.User",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="agents_created"
    )

    class Meta:
        ordering = ["id"]

    def __str__(self):
        return self.title


class AgentPromptSettings(models.Model):
    agent = models.OneToOneField(Agent, on_delete=models.CASCADE, related_name='prompt_settings')
    long_prompt = models.TextField()
    short_prompt = models.TextField(null=True,blank=True)

    def __str__(self):
        return f"Prompts for {self.agent.title}"


class Call(models.Model):
    id = models.AutoField(primary_key=True)
    call_id = models.CharField(max_length=255, unique=True, db_index=True)
    call_type = models.CharField(max_length=50)
    agent = models.ForeignKey(
        Agent,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="calls"
    )
    call_status = models.CharField(max_length=50)
    start_timestamp = models.DateTimeField()
    end_timestamp = models.DateTimeField(null=True, blank=True)
    duration_ms = models.BigIntegerField(null=True, blank=True)
    transcript = models.TextField(blank=True)

    class Meta:
        db_table = "calls"
        ordering = ["-start_timestamp"]

    def __str__(self):
        return f"Call {self.call_id} ({self.call_type}) - {self.call_status}"