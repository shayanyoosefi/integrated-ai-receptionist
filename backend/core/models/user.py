from django.db import models
from django.contrib.auth.models import AbstractUser, Group, Permission
from django.utils.translation import gettext_lazy as _

from core.models.base import CustomForeignKey

# from core.managers import UserManager

class CustomAbstractUser(AbstractUser):
    
    groups = models.ManyToManyField(
        Group,
        related_name='custom_user_set',  # Unique related name to avoid clash
        blank=True,
        help_text='The groups this user belongs to.'
    )
    
    user_permissions = models.ManyToManyField(
        Permission,
        related_name='custom_user_permissions',  # Unique related name to avoid clash
        blank=True,
        help_text='Specific permissions for this user.'
    )

    # objects = UserManager()
    is_active = models.BooleanField( # duplicate name `is_active` in BaseModel and DjangoUserAdmin
        _('active'),
        default=True,
        help_text=_(
            'Designates whether this user should be treated as active. '
            'Unselect this instead of deleting accounts.'
        ),
    )

    created_by = CustomForeignKey(
        null=True,
        to="accounts.User",
        on_delete=models.CASCADE,
        editable=False,
        related_name="created_{underscore_name}",
        verbose_name=_("created by")
    )
    updated_by = CustomForeignKey(
        null=True,
        to="accounts.User",
        on_delete=models.CASCADE,
        related_name="updated_{underscore_name}",
        verbose_name=_("updated by")
    )
    created_at = models.DateTimeField(auto_now_add=True,verbose_name=_("created at"))
    updated_at = models.DateTimeField(auto_now=True,verbose_name=_("updated at"))

    class Meta:
        abstract = True
