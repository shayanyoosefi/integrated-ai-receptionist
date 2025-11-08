from rest_framework import permissions

class IsAgentCreatedOrAssigned(permissions.BasePermission):
    """
    Allows access if the agent was created by the user OR assigned to the user.
    """

    def has_object_permission(self, request, view, obj):
        # obj is expected to be an Agent instance
        if request.user.has_role("Admin"):
            return True
        
        return obj.created_by == request.user or getattr(request.user, "agent", None) == obj

    def has_permission(self, request, view):
        # Optional: only enforce object-level permission
        return True
