from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import Agent, AgentPromptSettings, Call

class AgentPromptSettingsInline(admin.TabularInline):
    model = AgentPromptSettings
    extra = 1  # Number of empty forms to show
    min_num = 0
    can_delete = True

class AgentAdmin(admin.ModelAdmin):
    list_display = ('title', 'agent_id','phone_number')
    search_fields = ('title', 'agent_id','phone_number')
    inlines = [AgentPromptSettingsInline]

admin.site.register(Agent, AgentAdmin)


@admin.register(Call)
class CallAdmin(admin.ModelAdmin):
    list_display = (
        "call_id",
        "call_type",
        "agent",
        "call_status",
        "start_timestamp",
        "end_timestamp",
        "duration_ms",
    )
    list_filter = ("call_type", "call_status", "agent")
    search_fields = ("call_id", "agent__title", "transcript")
    ordering = ("-start_timestamp",)