from django.contrib.auth.models import AbstractUser
from django.db import models
from apps.calls.models import Agent


class Role(models.Model):
    name = models.CharField(max_length=50, unique=True, help_text="Name of the role")

    def __str__(self):
        return self.name


class User(AbstractUser):
    username = models.CharField(
        max_length=150,
        unique=True,
        help_text="Use email or cell phone as username"
    )
    roles = models.ManyToManyField(Role, related_name='users')
    agent = models.ForeignKey(
        Agent,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='users'
    )
    customer_of = models.ForeignKey(
        "self",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="customers"  # allows salesman.customers.all()
    )


    USERNAME_FIELD = 'username'
    REQUIRED_FIELDS = ['first_name', 'last_name']

    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}".strip()
    

    def has_role(self, role_name):
        if hasattr(self, "_prefetched_roles"):
            return any(role.name == role_name for role in self._prefetched_roles)
        return self.roles.filter(name=role_name).exists()
    
    def has_any_role(self, role_names: list[str]) -> bool:
        if hasattr(self, "_prefetched_roles"):
            return any(role.name in role_names for role in self._prefetched_roles)
        return self.roles.filter(name__in=role_names).exists()
    

    def __str__(self):
        return self.full_name
