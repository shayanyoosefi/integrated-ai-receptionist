from django.urls import path
from .views import AgentCallHistoryView, AgentDetailView, CallCreateView, CallDetailView, CreateWebCallAPIView, CreateAgentView, DeleteAgentAPIView, GetVoiceIdView, LLMDetailView, ListVoicesView, UpdateBeginMessageView, UpdatePromptView, UpdateVoiceView
from .views import AgentListView
urlpatterns = [
    path("create-web-call/", CreateWebCallAPIView.as_view(), name="create_web_call"),
    path("create-agent/", CreateAgentView.as_view(), name="create_agent"),
    path("delete-agent/", DeleteAgentAPIView.as_view(), name="create_agent"),
    path("agent-detail/", AgentDetailView.as_view(), name="agent-detail"),
    path("llm-detail/", LLMDetailView.as_view(), name="llm-detail"),
    path("update-prompt/", UpdatePromptView.as_view(), name="update-prompt"),
    path("update-begin-message/", UpdateBeginMessageView.as_view(), name="update-begin-message"),
    path('agent/voice-id/', GetVoiceIdView.as_view(), name='get-voice-id'),
    path('agent/update-voice/', UpdateVoiceView.as_view(), name='list-voices'),
    path("agents/<str:agent_id>/call-history/", AgentCallHistoryView.as_view(), name="agent-call-history"),
    path('voices/', ListVoicesView.as_view(), name='list-voices'),
    path("agents/", AgentListView.as_view(), name="agent-list"),
    path("create-call/", CallCreateView.as_view(), name="agent-list"),
    path("<str:call_id>/", CallDetailView.as_view(), name="call-detail"),
]