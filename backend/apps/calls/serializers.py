# serializers.py
from rest_framework import serializers
from .models import Agent, Call

class AgentSerializer(serializers.ModelSerializer):
    created_by_full_name = serializers.SerializerMethodField(read_only = True)
    class Meta:
        model = Agent
        fields = ["id", "agent_id", "title", "created_by","created_by_full_name",'phone_number']

    
    def get_created_by_full_name(self, obj):
        if obj.created_by:
            return obj.created_by.get_full_name() or obj.created_by.username
        return None


class CallSerializer(serializers.ModelSerializer):
    class Meta:
        model = Call
        fields = [
            "id",
            "call_id",
            "call_type",
            "call_status",
            "start_timestamp",
            "end_timestamp",
            "duration_ms",
            "transcript",
        ]