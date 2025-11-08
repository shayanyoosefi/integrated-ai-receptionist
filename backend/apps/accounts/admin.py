from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import Role, User

@admin.register(Role)
class RoleAdmin(admin.ModelAdmin):
    list_display = ("id", "name")  # Show id and name in the list view
    search_fields = ("name",)      # Add a search bar for role names


class CustomerInline(admin.TabularInline):  # or StackedInline if you like
    model = User
    fk_name = "customer_of"
    extra = 0
    fields = ("username", "email", "agent")  # only real fields
    readonly_fields = ("get_full_name",)     # computed field

    def get_full_name(self, obj):
        return obj.full_name
    get_full_name.short_description = "Full Name"


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ('username', 'full_name', 'email', 'get_agent_title','get_roles')
    search_fields = ('username', 'first_name', 'last_name', 'email', 'agent__title')
    ordering = ('username',)
    list_filter = ('roles', 'agent')

    fieldsets = (
        (None, {'fields': ('username', 'password')}),
        ('Personal Info', {'fields': ('first_name', 'last_name', 'email','roles')}),
        ('Agent Info', {'fields': ('agent','customer_of')}),
        ('Important dates', {'fields': ('last_login', 'date_joined')}),
    )

    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('username', 'first_name', 'last_name', 'email', 'password1', 'password2', 'agent'),
        }),
    )

    inlines = [CustomerInline]  # ✅ show customers inline

    def get_agent_title(self, obj):
        return obj.agent.title if obj.agent else "-"
    get_agent_title.short_description = 'Agent'

    def get_customer_of(self, obj):
        return obj.customer_of.full_name if obj.customer_of else "-"
    get_customer_of.short_description = 'Customer Of'

    def get_roles(self, obj):
        return ", ".join(r.name for r in obj.roles.all())
    get_roles.short_description = "Roles"